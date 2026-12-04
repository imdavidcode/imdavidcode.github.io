import {createAssetStore,validateManifest,digest,resourceKey,ASSET_CACHE,META_CACHE} from './rakion-cache-core.v1.js';

const origin=self.location.origin;
const store=createAssetStore({origin});
const bindings=new Map(),jobs=new Map();
const metaKey=key=>`${origin}/__rakion_metadata_v1__/${key}`;
const jsonResponse=value=>new Response(JSON.stringify(value),{headers:{'Content-Type':'application/json'}});
const validRef=ref=>ref && /^[a-f0-9]{64}$/.test(ref.sha256)
  && ref.url===`/assets/rakion-cache-manifest-${ref.sha256.slice(0,16)}.json`;

async function manifestFor(ref) {
  if(!validRef(ref))throw Error('INVALID_MANIFEST_REFERENCE');
  const meta=await caches.open(META_CACHE),key=metaKey(`manifest/${ref.sha256}`);
  let response=await meta.match(key);
  if(!response) {
    response=await fetch(ref.url,{cache:'no-cache',credentials:'omit',signal:AbortSignal.timeout(15000)});
    if(!response.ok || response.redirected)throw Error('MANIFEST_UNAVAILABLE');
    const bytes=await response.arrayBuffer();
    if(await digest(bytes)!==ref.sha256)throw Error('RESOURCE_VERSION_CHANGED');
    const manifest=validateManifest(JSON.parse(new TextDecoder().decode(bytes)));
    await meta.put(key,jsonResponse(manifest));return manifest;
  }
  return validateManifest(await response.json());
}
async function bindingFor(id) {
  if(!id)return null;
  if(bindings.has(id))return bindings.get(id);
  const meta=await caches.open(META_CACHE),saved=await meta.match(metaKey(`client/${id}`));
  if(!saved)return null;
  const ref=await saved.json(),manifest=await manifestFor(ref);
  const binding={ref,manifest};bindings.set(id,binding);return binding;
}
// Retain resources for the latest two manifests AND every still-open client. Clean only our caches.
async function prune() {
  const meta=await caches.open(META_CACHE),clients=await self.clients.matchAll({includeUncontrolled:true});
  const live=new Set(clients.map(c=>c.id)),refs=new Map();
  const historyResponse=await meta.match(metaKey('history'));
  for(const ref of historyResponse?await historyResponse.json():[])refs.set(ref.sha256,ref);
  for(const request of await meta.keys()) {
    if(!request.url.startsWith(metaKey('client/')))continue;
    const id=request.url.slice(metaKey('client/').length);
    if(!live.has(id)){await meta.delete(request);bindings.delete(id);continue;}
    const ref=await (await meta.match(request)).json();refs.set(ref.sha256,ref);
  }
  const keep=new Set();
  for(const ref of refs.values()) {
    const manifest=await manifestFor(ref);
    for(const [path,row] of Object.entries(manifest.assets))keep.add(resourceKey(origin,path,row));
  }
  const cache=await caches.open(ASSET_CACHE);
  for(const request of await cache.keys())if(!keep.has(request.url))await cache.delete(request);
  for(const request of await meta.keys())if(request.url.startsWith(metaKey('manifest/'))
    && !refs.has(request.url.slice(metaKey('manifest/').length)))await meta.delete(request);
}
let bindQueue=Promise.resolve();
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  const id=event.source?.id,port=event.ports[0],data=event.data;
  if(!id || !port)return;
  event.waitUntil((async()=>{
    try {
      if(data.type==='CANCEL') {
        for(const controller of jobs.get(id)??[])controller.abort();
        port.postMessage({ok:true});return;
      }
      if(data.type==='BIND') {
        const work=bindQueue.catch(()=>{}).then(async()=>{
          const manifest=await manifestFor(data.ref),meta=await caches.open(META_CACHE);
          // Test access before binding: blocked/private storage must leave normal fetching intact.
          await store.status(manifest);
          await meta.put(metaKey(`client/${id}`),jsonResponse(data.ref));
          bindings.set(id,{ref:data.ref,manifest});
          const previous=await meta.match(metaKey('history'));
          const history=previous?await previous.json():[];
          await meta.put(metaKey('history'),jsonResponse([data.ref,...history.filter(r=>r.sha256!==data.ref.sha256)].slice(0,2)));
          await prune();return {...await store.status(manifest),assets:manifest.assets};
        });
        bindQueue=work;port.postMessage({ok:true,...await work});return;
      }
      const binding=await bindingFor(id),row=binding?.manifest.assets[data.path];
      if(data.type!=='PRELOAD' || !row)throw Error('UNKNOWN_RESOURCE');
      const controller=new AbortController();
      const active=jobs.get(id)??new Set();jobs.set(id,active);active.add(controller);
      const timer=setTimeout(()=>controller.abort(),30000);
      try {
        const result=await store.read(data.path,row,{signal:controller.signal});
        if(!result.stored)throw Error('STORAGE_FULL');
        port.postMessage({ok:true,bytes:row.bytes,cached:result.cached});
      }finally {clearTimeout(timer);active.delete(controller);}
    }catch(error){port.postMessage({ok:false,error:error.message});}
    finally {port.close();}
  })());
});
// Only the resource kinds a manifest can list (rakion-cache-core validateManifest). Code (.js/.css) is NEVER answered by
// this worker: on 2026-11-10 a Safari profile with older sessions failed every `import()` of the page ("Importing a
// module script failed") while a private window, without this worker, loaded the same release.
const STORED_KINDS=/\.(json|glb|png|jpg|jpeg|webp|svg|woff2?|ttf|wav|ogg|mp3|bin|ranim|fnt|dat)$/i;
const within=(promise,ms)=>Promise.race([promise,new Promise(resolve=>setTimeout(()=>resolve(undefined),ms))]);
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET' || url.origin!==origin || !url.pathname.startsWith('/assets/')
    || !STORED_KINDS.test(url.pathname) || event.request.headers.has('range'))return;
  event.respondWith((async()=>{
    let binding;
    try {
      // Cache storage that does not answer must not hold the request: after 3 s it goes to the network.
      binding=await within(bindingFor(event.clientId),3000);
      if(binding===undefined)return fetch(event.request);
      // A dedicated prediction worker is a separate Client. Only inherit when every live bound
      // page agrees on the resource version; ambiguous versions use ordinary network fetching.
      if(!binding && event.clientId) {
        const client=await self.clients.get(event.clientId);
        if(client?.type==='worker') {
          const windows=await self.clients.matchAll({type:'window'}),versions=new Map();
          for(const window of windows) {
            const owner=await bindingFor(window.id);
            if(owner)versions.set(owner.ref.sha256,owner);
          }
          if(versions.size===1)binding=versions.values().next().value;
        }
      }
    }catch {return fetch(event.request);}
    const row=binding?.manifest.assets[decodeURIComponent(url.pathname)];
    if(!row)return fetch(event.request);
    try {return (await store.read(decodeURIComponent(url.pathname),row,{signal:AbortSignal.timeout(30000)})).response;}
    catch(error) {
      // Never serve different release bytes under the old client's expected identity.
      return new Response(error.message,{status:503,headers:{'Content-Type':'text/plain','Cache-Control':'no-store'}});
    }
  })());
});
