import{f as e}from"./rakionI18n-bG53nJU8.js";var t=`rakion.alphaNotice`,n=`rakion-alpha-notice-style`,r=`
.rk-alpha{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:16px;
  background:rgba(0,0,0,.45);box-sizing:border-box}
.rk-alpha *{box-sizing:border-box}
.rk-alpha-box{width:min(420px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column}
.rk-alpha.xp .rk-alpha-box{background:#ece9d8;border:1px solid #0831d9;border-radius:8px 8px 0 0;font:12px Tahoma,Verdana,sans-serif;color:#000;
  box-shadow:2px 3px 14px rgba(0,0,0,.55)}
.rk-alpha.xp .rk-alpha-bar{height:28px;flex:none;display:flex;align-items:center;padding:0 8px;color:#fff;font:bold 13px Tahoma,sans-serif;
  text-shadow:1px 1px #0f1089;border-radius:7px 7px 0 0;
  background:linear-gradient(#0997ff,#0053ee 8%,#0050ee 40%,#06f 88%,#06f 93%,#005bff 95%,#003dd7 96%,#003dd7)}
.rk-alpha.xp .rk-alpha-body{display:flex;gap:14px;padding:16px 16px 6px;align-items:flex-start;line-height:1.45}
.rk-alpha.xp .rk-alpha-icon{width:32px;height:32px;flex:none;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7fb6ff,#1550d8 70%);
  color:#fff;font:bold italic 22px Georgia,serif;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 2px #fff}
.rk-alpha.xp .rk-alpha-actions{display:flex;justify-content:center;padding:10px 16px 14px}
.rk-alpha.xp button{min-width:96px;min-height:30px;padding:2px 14px;font:12px Tahoma,sans-serif;border:1px solid #003c74;border-radius:3px;cursor:pointer;
  background:linear-gradient(#fff,#ecebe6 86%,#d6d0c5);box-shadow:inset 0 0 0 1px #fff}
.rk-alpha.xp button:focus-visible{outline:1px dotted #000;outline-offset:-5px}
.rk-alpha.game .rk-alpha-box{background:linear-gradient(#2b2433,#16121b);border:2px solid #b8913f;border-radius:6px;color:#f4ead2;
  font:13px Arial,Helvetica,sans-serif;box-shadow:0 0 0 1px #000,0 10px 30px rgba(0,0,0,.6)}
.rk-alpha.game .rk-alpha-bar{padding:10px 14px;font:bold 15px Arial,sans-serif;color:#ffd77a;border-bottom:1px solid #6d5427;letter-spacing:.5px}
.rk-alpha.game .rk-alpha-body{padding:14px;line-height:1.5}
.rk-alpha.game .rk-alpha-icon{display:none}
.rk-alpha.game .rk-alpha-actions{display:flex;justify-content:center;padding:0 14px 14px}
.rk-alpha.game button{min-width:140px;min-height:40px;font:bold 14px Arial,sans-serif;color:#2a1600;border:1px solid #6d4a12;border-radius:4px;cursor:pointer;
  background:linear-gradient(#ffe39a,#d9a441)}
.rk-alpha strong{display:block;margin:0 0 6px;font-size:1.08em}
.rk-alpha .rk-alpha-launch{display:block;margin-top:10px;font-weight:bold;color:#b3261e}
.rk-alpha.game .rk-alpha-launch{color:#ffcf5a}
/* The site address in large letters (owner: the first message must say where the game lives). */
.rk-alpha .rk-alpha-domain{display:block;margin:0 0 10px;text-align:center;font:700 clamp(24px,7vw,34px)/1.1 Georgia,'Times New Roman',serif;
  letter-spacing:.06em;color:#0a3aa8;overflow-wrap:anywhere}
.rk-alpha.game .rk-alpha-domain{color:#ffd77a;text-shadow:0 2px 0 #3a1400,0 0 10px #000}
`;function i(){try{return globalThis.sessionStorage??null}catch{return null}}function a(){try{if(globalThis.navigator?.webdriver&&new URLSearchParams(globalThis.location?.search??``).get(`alphaNotice`)!==`1`)return!0}catch{}try{return i()?.getItem(t)===`1`}catch{return!1}}function o(){try{i()?.setItem(t,`1`)}catch{}}function s({skin:t=`game`,parent:i=document.body,force:s=!1}={}){if(!s&&a())return Promise.resolve(!1);if(o(),!document.getElementById(n)){let e=document.createElement(`style`);e.id=n,e.textContent=r,document.head.append(e)}let c=document.createElement(`div`);c.className=`rk-alpha ${t}`,c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-modal`,`true`),c.setAttribute(`aria-labelledby`,`rk-alpha-title`),c.innerHTML=`
    <div class="rk-alpha-box">
      <div class="rk-alpha-bar" id="rk-alpha-title"></div>
      <div class="rk-alpha-body"><div class="rk-alpha-icon" aria-hidden="true">i</div>
        <div><span class="rk-alpha-domain">OPENRAKION.COM</span><strong></strong><span class="rk-alpha-text"></span><span class="rk-alpha-launch"></span></div></div>
      <div class="rk-alpha-actions"><button type="button"></button></div>
    </div>`,c.querySelector(`.rk-alpha-bar`).textContent=e(`alpha.title`),c.querySelector(`strong`).textContent=e(`alpha.heading`),c.querySelector(`.rk-alpha-text`).textContent=e(`alpha.body`),c.querySelector(`.rk-alpha-launch`).textContent=e(`alpha.launch`);let l=c.querySelector(`button`);return l.textContent=e(`alpha.ok`),i.append(c),l.focus(),new Promise(e=>{let t=()=>{document.removeEventListener(`keydown`,n,!0),c.remove(),e(!0)},n=e=>{[`Enter`,`Escape`,` `].includes(e.key)&&(e.preventDefault(),e.stopPropagation(),!e.repeat&&t())};document.addEventListener(`keydown`,n,!0),l.addEventListener(`click`,t)})}export{s as n,a as t};