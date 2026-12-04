// Shared by the service worker and its independent cache/integrity tests.
export const ASSET_CACHE = 'rakion-resource-bytes-v1';
export const META_CACHE = 'rakion-resource-manifests-v1';
const HASH = /^[a-f0-9]{64}$/;
export async function digest(bytes) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
}
export function validateManifest(value) {
  if(value?.schema!==1 || !value.assets || Array.isArray(value.assets))throw Error('INVALID_MANIFEST');
  const rows=Object.entries(value.assets);
  if(!rows.length || rows.length>10000)throw Error('INVALID_MANIFEST');
  for(const [path,row] of rows) {
    if(!/^\/assets\/[a-zA-Z0-9_./ -]+$/.test(path) || path.includes('..')
      || !/\.(json|glb|png|jpg|jpeg|webp|svg|woff2?|ttf|wav|ogg|mp3|bin|ranim|fnt|dat)$/i.test(path)
      || !HASH.test(row?.sha256) || !Number.isSafeInteger(row.bytes) || row.bytes<0 || row.bytes>64*1024*1024)throw Error('INVALID_MANIFEST');
  }
  return value;
}
export function resourceKey(origin,path,row) {
  return `${origin}/__rakion_resource_v1__/${row.sha256}${path.slice(path.lastIndexOf('.')).toLowerCase()}`;
}
export function createAssetStore({origin,storage=globalThis.caches,fetchImpl=globalThis.fetch}) {
  const pending=new Map();
  async function download(path,signal) {
    for(let attempt=0;attempt<3;attempt++) {
      try {
        signal?.throwIfAborted();
        const response=await fetchImpl(new URL(path,origin).href,{cache:'no-cache',credentials:'omit',signal});
        if(response.status!==200||response.redirected) {
          const error=Error(`DOWNLOAD_FAILED:${response.status}`);
          error.retryable=!response.redirected&&([408,429].includes(response.status)||response.status>=500);
          // A cloned/teed body may wait for its other reader to cancel.
          // Request cancellation without delaying this failed download.
          response.body?.cancel().catch(()=>{});throw error;
        }
        return {response,bytes:await response.arrayBuffer()};
      } catch(error) {
        if(signal?.aborted||error.retryable===false||attempt===2)throw error;
        // A failed connection/body must not abort a 500 MB preparation. Keep
        // the same shared download and retry only transient transport errors.
        await new Promise(resolve=>setTimeout(resolve,200*(attempt+1)));
      }
    }
  }
  async function read(path,row,{signal}={}) {
    const key=resourceKey(origin,path,row),cache=await storage.open(ASSET_CACHE);
    const hit=await cache.match(key);
    if(hit)return {response:hit,cached:true,stored:true};
    if(pending.has(key)) {
      const result=await pending.get(key);return {...result,response:result.response.clone()};
    }
    const work=(async()=>{
      const {response,bytes}=await download(path,signal);
      if(bytes.byteLength!==row.bytes || await digest(bytes)!==row.sha256)throw Error('RESOURCE_VERSION_CHANGED');
      const headers=new Headers(response.headers);
      headers.delete('content-encoding');headers.delete('content-length');
      headers.set('X-Rakion-Resource-SHA256',row.sha256);
      const verified=new Response(bytes,{status:200,headers});
      let stored=true;
      try {await cache.put(key,verified.clone());}catch {stored=false;}
      return {response:verified,cached:false,stored};
    })();
    pending.set(key,work);
    try {const result=await work;return {...result,response:result.response.clone()};}
    finally {pending.delete(key);}
  }
  async function status(manifest) {
    const cache=await storage.open(ASSET_CACHE),keys=new Set((await cache.keys()).map(r=>r.url));
    const missing=[];let cachedBytes=0,totalBytes=0;
    for(const [path,row]of Object.entries(manifest.assets)) {
      totalBytes+=row.bytes;
      if(keys.has(resourceKey(origin,path,row)))cachedBytes+=row.bytes;else missing.push(path);
    }
    return {missing,cachedBytes,totalBytes,totalFiles:Object.keys(manifest.assets).length};
  }
  return {read,status};
}
