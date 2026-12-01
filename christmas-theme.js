/* Shin AI Christmas — compact, sidebar-safe seasonal theme */
(()=>{
'use strict';
function init(){
 const nav=document.getElementById('agentFeatureNavInner');
 if(!nav||document.getElementById('shin-xmas-toggle'))return;
 const css=document.createElement('style');
 css.id='shin-xmas-style';
 css.textContent=`
html.shin-xmas #agentFeatureNavInner{background:linear-gradient(160deg,#731826,#9d2938)!important;border-radius:10px}
html.shin-xmas #agentFeatureNavInner [data-target]{color:#fff!important;background:transparent!important;border-color:#ffffff32!important}
html.shin-xmas #agentFeatureNavInner [data-target] span{color:inherit!important}
html.shin-xmas #agentFeatureNavInner [data-target].is-active,html.shin-xmas #agentFeatureNavInner [data-target][aria-selected="true"],html.shin-xmas #agentFeatureNavInner [data-target][aria-current="page"]{background:#fff1d9!important;color:#7d1929!important}
html.shin-xmas #agentFeatureNavInner [data-target]:focus-visible{outline:2px solid #f1be55!important;outline-offset:-2px}
#shin-xmas-footer{box-sizing:border-box;display:none;position:relative;isolation:isolate;width:100%;max-width:100%;min-width:0;height:86px;max-height:86px;margin:6px 0;overflow:hidden;border-radius:9px;background:linear-gradient(155deg,#731826,#a02b39);pointer-events:none}
html.shin-xmas #shin-xmas-footer{display:block}
#shin-xmas-footer .winter-art{position:absolute;display:block;left:50%;bottom:0;transform:translateX(-50%);width: min(100%,96px);height:72px;max-width:100%}
#shin-xmas-footer .lights{position:absolute;inset:0 3px auto;display:flex;justify-content:space-around;gap:2px;overflow:hidden;height:12px}
#shin-xmas-footer .lights i{flex:0 1 5px;min-width:2px;height:5px;margin-top:3px;border-radius:50%;background:#ffe5a0;box-shadow:0 0 6px 2px #f8c66e;animation:shinXmasGlow 2.2s ease-in-out infinite alternate}
#shin-xmas-footer .flake{position:absolute;top:-12px;color:#fff;font:10px system-ui;opacity:.75;animation:shinXmasFall linear infinite}
#shin-xmas-footer svg circle[fill="#ffd56b"],#shin-xmas-footer svg g[fill="#ffd56b"] circle{animation:shinXmasGlow 1.7s infinite alternate}
#shin-xmas-toggle{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:4px 0;padding:5px 3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:1px solid #d1d7d8;border-radius:6px;background:#fff;color:#305345;font:600 11px/1.4 system-ui;cursor:pointer}
@keyframes shinXmasGlow{from{opacity:.45}to{opacity:1}}
@keyframes shinXmasFall{to{transform:translate(8px,105px)}}
@media(prefers-reduced-motion:reduce){#shin-xmas-footer *{animation:none!important}#shin-xmas-footer .flake{display:none}}
`;
 document.head.append(css);
 const footer=document.createElement('div');footer.id='shin-xmas-footer';footer.setAttribute('aria-hidden','true');
 footer.innerHTML='<div class="lights">'+Array.from({length:12},(_,i)=>'<i style="animation-delay:-'+(i%6)*.35+'s"></i>').join('')+'</div>'+"<svg class=\"winter-art\" viewBox=\"0 0 150 132\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#f5fbff\" d=\"M0 122Q50 107 90 117T150 118V132H0Z\"/><rect x=\"110\" y=\"99\" width=\"9\" height=\"23\" rx=\"2\" fill=\"#875239\"/><path fill=\"#1c8053\" d=\"M115 9 91 49h12L82 78h16L73 111h78l-25-33h16l-21-29h12Z\"/><path fill=\"#e6f6ff\" d=\"m115 9-12 22 12-5 12 5Z M103 48l-10 16 20-6 21 6-11-16Z\"/><path fill=\"#ffdb70\" d=\"m115 2 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z\"/><g fill=\"#ffd56b\"><circle cx=\"108\" cy=\"40\" r=\"3\"/><circle cx=\"123\" cy=\"54\" r=\"3\"/><circle cx=\"99\" cy=\"75\" r=\"3\"/><circle cx=\"130\" cy=\"84\" r=\"3\"/><circle cx=\"115\" cy=\"99\" r=\"3\"/></g><g fill=\"#e84754\"><circle cx=\"120\" cy=\"35\" r=\"3\"/><circle cx=\"109\" cy=\"64\" r=\"4\"/><circle cx=\"93\" cy=\"96\" r=\"4\"/></g><path fill=\"#bb2738\" d=\"M8 121V99Q10 77 36 77T67 99V121Z\"/><circle cx=\"37\" cy=\"63\" r=\"25\" fill=\"#fff4e9\"/><circle cx=\"37\" cy=\"55\" r=\"17\" fill=\"#f5bc9d\"/><path fill=\"#fff\" d=\"M17 61Q10 79 37 88Q64 79 57 61Q44 74 37 65Q30 74 17 61\"/><path fill=\"#c82b3e\" d=\"M12 47Q10 8 42 17Q62 23 61 48Z\"/><rect x=\"10\" y=\"42\" width=\"53\" height=\"10\" rx=\"5\" fill=\"white\"/><circle cx=\"43\" cy=\"17\" r=\"8\" fill=\"white\"/><g fill=\"#44302d\"><circle cx=\"30\" cy=\"55\" r=\"2\"/><circle cx=\"44\" cy=\"55\" r=\"2\"/></g><circle cx=\"37\" cy=\"61\" r=\"4\" fill=\"#e98f83\"/><rect x=\"21\" y=\"106\" width=\"32\" height=\"8\" rx=\"3\" fill=\"#2f2730\"/><rect x=\"33\" y=\"105\" width=\"9\" height=\"10\" rx=\"1\" fill=\"#ffda78\"/><rect x=\"62\" y=\"108\" width=\"22\" height=\"16\" rx=\"2\" fill=\"#d53c47\"/><path stroke=\"#ffdc80\" stroke-width=\"4\" d=\"M73 108v16M62 114h22\"/></svg>";
 for(let i=0;i<12;i++){const f=document.createElement('span');f.className='flake';f.textContent=i%3?'·':'❄';f.style.cssText='left:'+(i*37%100)+'%;animation-duration:'+(3+i%4)+'s;animation-delay:-'+i*.47+'s';footer.append(f)}
 const toggle=document.createElement('button');toggle.id='shin-xmas-toggle';toggle.type='button';
 // Never put decorations before navigation or inside its list.
 nav.after(toggle,footer);
 let enabled=new Date().getMonth()===11;try{const v=localStorage.getItem('shin-xmas-theme');if(v!==null)enabled=v==='on'}catch{}
 function apply(){document.documentElement.classList.toggle('shin-xmas',enabled);toggle.textContent=enabled?'Noel: Bật':'Noel: Tắt';toggle.title=enabled?'Tắt giao diện Giáng sinh':'Bật giao diện Giáng sinh';toggle.setAttribute('aria-pressed',String(enabled))}
 toggle.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('shin-xmas-theme',enabled?'on':'off')}catch{}apply()});apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
