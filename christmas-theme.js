/* Shin AI Christmas seasonal appearance — presentation only */
(()=>{
'use strict';
function init(){
 if(document.getElementById('shin-xmas-toggle'))return;
 const nav=document.getElementById('agentFeatureNavInner');
 if(!nav)return;
 const style=document.createElement('style');
 style.textContent=`
html.shin-xmas body{background:linear-gradient(150deg,#e4edf9,#fafcff 55%,#e6eef8)!important}
html.shin-xmas #agentFeatureNavInner{background:linear-gradient(145deg,#731523,#ac2635)!important;border-radius:14px;padding:8px!important;box-shadow:0 5px 20px #75172b22}
html.shin-xmas #agentFeatureNavInner [data-target]{color:#fff!important;background:transparent!important;border-color:#ffffff28!important}
html.shin-xmas #agentFeatureNavInner [data-target].is-active,html.shin-xmas #agentFeatureNavInner [data-target][aria-selected="true"]{background:#fff4dd!important;color:#871a2d!important}
html.shin-xmas #agentFeatureNavInner [data-target] span{color:inherit!important}
html.shin-xmas .sl-card{border-color:#d5e3ed!important}
#shin-xmas-banner{display:none;position:relative;isolation:isolate;overflow:hidden;min-height:114px;box-sizing:border-box;margin:10px 0 12px;padding:22px 120px 18px 22px;border-radius:16px;background:radial-gradient(ellipse at 25% 105%,#85afdc 0,transparent 48%),linear-gradient(115deg,#102c50,#305f91 68%,#182f52);color:white;text-align:left;box-shadow:0 4px 18px #18355022;pointer-events:none}
html.shin-xmas #shin-xmas-banner{display:block}
#shin-xmas-banner strong{font:italic 700 clamp(24px,4vw,39px) Georgia,serif;color:#fff4db;text-shadow:0 0 12px #ffd286}
#shin-xmas-banner small{display:block;color:#e9f4ff;font-size:12px;margin-top:6px}
#shin-xmas-banner .winter-art{position:absolute;right:8px;bottom:2px;width:118px;height:105px}
#shin-xmas-banner .winter-lights{position:absolute;inset:0 0 auto;display:flex;justify-content:space-around;height:12px;border-top:2px solid #c4a16b}
#shin-xmas-banner .winter-lights i{width:7px;height:10px;background:#ffdf8b;border-radius:50%;box-shadow:0 0 10px 3px #ffd678;animation:shin-twinkle 2.4s infinite alternate}
#shin-xmas-snow{display:none;position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:30}
html.shin-xmas #shin-xmas-snow{display:block}
#shin-xmas-snow i{position:absolute;top:-20px;color:#fff;text-shadow:0 0 3px #8da9cf;font-style:normal;animation:shin-fall linear infinite;opacity:.66}
#shin-xmas-toggle{position:relative;display:block;margin:6px 0;padding:6px 12px;border:1px solid #b5c7d7;border-radius:8px;background:#fff;color:#174c3a;font:600 12px system-ui;cursor:pointer}
@keyframes shin-fall{to{transform:translate(35px,110vh) rotate(240deg)}}
@keyframes shin-twinkle{from{opacity:.45}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#shin-xmas-snow{display:none!important}#shin-xmas-banner *{animation:none!important}}
@media(max-width:500px){#shin-xmas-banner{padding-right:92px}#shin-xmas-banner .winter-art{width:88px}}
`;
 document.head.append(style);
 const banner=document.createElement('div');banner.id='shin-xmas-banner';banner.setAttribute('aria-hidden','true');
 banner.innerHTML=`<div class="winter-lights">${Array.from({length:22},(_,i)=>'<i style="animation-delay:-'+(i%7)*.37+'s;background:'+['#ffdf8b','#ff7885','#8de5b0'][i%3]+'"></i>').join('')}</div><strong>Shin AI · Merry Christmas!</strong><small>Season of light · Laboratory workflow &amp; QC</small><svg class="winter-art" viewBox="0 0 150 132" xmlns="http://www.w3.org/2000/svg"><path fill="#f5fbff" d="M0 122Q50 107 90 117T150 118V132H0Z"/><rect x="110" y="99" width="9" height="23" rx="2" fill="#875239"/><path fill="#1c8053" d="M115 9 91 49h12L82 78h16L73 111h78l-25-33h16l-21-29h12Z"/><path fill="#e6f6ff" d="m115 9-12 22 12-5 12 5Z M103 48l-10 16 20-6 21 6-11-16Z"/><path fill="#ffdb70" d="m115 2 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/><g fill="#ffd56b"><circle cx="108" cy="40" r="3"/><circle cx="123" cy="54" r="3"/><circle cx="99" cy="75" r="3"/><circle cx="130" cy="84" r="3"/><circle cx="115" cy="99" r="3"/></g><g fill="#e84754"><circle cx="120" cy="35" r="3"/><circle cx="109" cy="64" r="4"/><circle cx="93" cy="96" r="4"/></g><path fill="#bb2738" d="M8 121V99Q10 77 36 77T67 99V121Z"/><circle cx="37" cy="63" r="25" fill="#fff4e9"/><circle cx="37" cy="55" r="17" fill="#f5bc9d"/><path fill="#fff" d="M17 61Q10 79 37 88Q64 79 57 61Q44 74 37 65Q30 74 17 61"/><path fill="#c82b3e" d="M12 47Q10 8 42 17Q62 23 61 48Z"/><rect x="10" y="42" width="53" height="10" rx="5" fill="white"/><circle cx="43" cy="17" r="8" fill="white"/><g fill="#44302d"><circle cx="30" cy="55" r="2"/><circle cx="44" cy="55" r="2"/></g><circle cx="37" cy="61" r="4" fill="#e98f83"/><rect x="21" y="106" width="32" height="8" rx="3" fill="#2f2730"/><rect x="33" y="105" width="9" height="10" rx="1" fill="#ffda78"/><rect x="62" y="108" width="22" height="16" rx="2" fill="#d53c47"/><path stroke="#ffdc80" stroke-width="4" d="M73 108v16M62 114h22"/></svg>`;
 nav.before(banner);
 const snow=document.createElement('div');snow.id='shin-xmas-snow';snow.setAttribute('aria-hidden','true');
 for(let i=0;i<32;i++){const f=document.createElement('i');f.textContent=i%3?'❄':'·';f.style.cssText='left:'+(i*37%100)+'%;font-size:'+(9+i%11)+'px;animation-duration:'+(9+i%9)+'s;animation-delay:-'+(i*.71)+'s';snow.append(f)}
 document.body.append(snow);
 const toggle=document.createElement('button');toggle.id='shin-xmas-toggle';toggle.type='button';nav.after(toggle);
 let enabled=new Date().getMonth()===11;try{const v=localStorage.getItem('shin-xmas-theme');if(v!==null)enabled=v==='on'}catch{}
 function apply(){document.documentElement.classList.toggle('shin-xmas',enabled);toggle.textContent=enabled?'Christmas theme: ON — Tắt':'Christmas theme: OFF — Bật';toggle.setAttribute('aria-pressed',String(enabled))}
 toggle.onclick=()=>{enabled=!enabled;try{localStorage.setItem('shin-xmas-theme',enabled?'on':'off')}catch{}apply()};apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
