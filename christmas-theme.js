/* Shin AI Christmas: decoration in unused horizontal header space only. */
(()=>{
'use strict';
function init(){
 if(document.getElementById('shin-xmas-header-art'))return;
 const nav=document.getElementById('agentFeatureNavInner');
 if(!nav)return;
 const style=document.createElement('style');
 style.textContent=`
#shin-xmas-header-art{position:fixed;display:none;box-sizing:border-box;overflow:hidden;pointer-events:none;z-index:20;border-radius:5px;background:linear-gradient(105deg,#92303a,#721b29 46%,#173c59);contain:layout paint}
#shin-xmas-header-art svg{display:block;width:100%;height:100%}
#shin-xmas-header-art .light{animation:shinHeaderGlow 1.8s ease-in-out infinite alternate}
#shin-xmas-header-art .snow{animation:shinHeaderSnow 3s linear infinite}
#shin-xmas-header-art button{pointer-events:auto;position:absolute;right:4px;top:50%;transform:translateY(-50%);padding:3px 5px;background:#fff8e8;color:#70202a;border:1px solid #dbc6a6;border-radius:5px;white-space:nowrap;font:600 10px/1.2 system-ui;cursor:pointer}
#shin-xmas-header-art[data-on="false"]{background:transparent}
#shin-xmas-header-art[data-on="false"] svg{visibility:hidden}
@keyframes shinHeaderGlow{from{opacity:.4}to{opacity:1}}
@keyframes shinHeaderSnow{from{transform:translateY(-12px)}to{transform:translateY(48px)}}
@media(prefers-reduced-motion:reduce){#shin-xmas-header-art *{animation:none!important}}
@media print{#shin-xmas-header-art{display:none!important}}
`;
 document.head.append(style);
 const art=document.createElement('div');art.id='shin-xmas-header-art';
 art.innerHTML=`<svg viewBox="0 0 400 46" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="shinWinterSky"><stop stop-color="#92303a"/><stop offset=".52" stop-color="#74202d"/><stop offset="1" stop-color="#214967"/></linearGradient><radialGradient id="shinWinterGlow"><stop stop-color="#ffe39a"/><stop offset="1" stop-color="#ffdc72" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="46" fill="url(#shinWinterSky)"/>
 <path d="M0 2 Q30 14 60 2T120 2T180 2T240 2T300 2T360 2T420 2" fill="none" stroke="#c8a56a" stroke-width=".8"/>
 ${Array.from({length:24},(_,i)=>'<g class="light" style="animation-delay:-'+(i%5)*.31+'s"><circle cx="'+(i*17+3)+'" cy="'+(4+Math.sin(i*.9)*2+3)+'" r="6" fill="url(#shinWinterGlow)"/><circle cx="'+(i*17+3)+'" cy="'+(4+Math.sin(i*.9)*2+3)+'" r="1.5" fill="#fff0b0"/></g>').join('')}
 <path d="M0 42Q45 35 92 41T184 41T270 40T360 38T420 42V46H0Z" fill="#dceafa"/>
 <g transform="translate(76 12)"><path d="M0 25L14 13 28 25V31H0Z" fill="#83513d"/><path d="M-3 25 14 9 31 25 25 25 14 15 3 25Z" fill="#fff5ed"/><rect x="7" y="24" width="6" height="7" fill="#ffd27b"/><rect x="17" y="24" width="6" height="7" fill="#ffd27b"/></g>
 ${[25,49,117,141,286,310].map((x,i)=>'<g transform="translate('+x+' '+(i%2?13:8)+')"><path d="M10 0 2 12H6L0 22H5L-3 32H23L15 22H20L14 12H18Z" fill="#215d48"/><path d="M10 0 4 10 10 7 16 10Z M6 13 2 20 10 17 18 20 14 13Z" fill="#e3eff7"/><g class="light" fill="#ffdc79"><circle cx="7" cy="14" r="1.5"/><circle cx="14" cy="22" r="1.5"/><circle cx="5" cy="28" r="1.5"/></g></g>').join('')}
 <g transform="translate(169 7)"><path d="M2 39V31Q3 22 19 22T36 31V39Z" fill="#c72c3a"/><circle cx="19" cy="18" r="11" fill="#f2bba0"/><path d="M9 19Q5 31 19 33Q33 31 29 19Q23 26 19 22Q15 26 9 19Z" fill="#fff"/><path d="M6 15Q3 -4 18 -2Q31 0 31 15Z" fill="#e73b46"/><rect x="5" y="12" width="28" height="5" rx="2.5" fill="#fff"/><circle cx="18" cy="0" r="4" fill="#fff"/><circle cx="15" cy="18" r="1.1" fill="#49332f"/><circle cx="23" cy="18" r="1.1" fill="#49332f"/><circle cx="19" cy="21" r="2" fill="#e99085"/><path d="M32 31 41 21" stroke="#c72c3a" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="20" r="4" fill="#fff"/></g>
 <text x="218" y="24" fill="#fff4d9" font-family="Georgia,serif" font-style="italic" font-weight="bold" font-size="12">Merry</text><text x="218" y="35" fill="#fff4d9" font-family="Georgia,serif" font-style="italic" font-weight="bold" font-size="12">Christmas</text>
 ${Array.from({length:22},(_,i)=>'<circle class="snow" style="animation-delay:-'+(i*.19)+'s" cx="'+(i*67%400)+'" cy="'+(i*13%46)+'" r="'+(i%2?.65:1.1)+'" fill="#fff" opacity=".7"/>').join('')}
 </svg><button type="button" title="Bật/tắt trang trí Giáng sinh">Noel</button>`;
 document.body.append(art);
 const btn=art.querySelector('button');let enabled=new Date().getMonth()===11;
 try{const v=localStorage.getItem('shin-xmas-theme');if(v!==null)enabled=v==='on'}catch{}
 function apply(){art.dataset.on=String(enabled);btn.setAttribute('aria-pressed',String(enabled));btn.textContent=enabled?'Noel: on':'Noel: off'}
 btn.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('shin-xmas-theme',enabled?'on':'off')}catch{}apply()});apply();
 // Locate the existing horizontal app header by its real brand text and geometry.
 // Fail closed: never attach to the sidebar or guess a free area over controls.
 function header(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){
   const n=w.currentNode;if(!/^\s*SHINOSUKE\s*$/i.test(n.nodeValue||''))continue;
   for(let e=n.parentElement;e&&e!==document.body;e=e.parentElement){
    const b=e.getBoundingClientRect();
    if(!e.contains(nav)&&!nav.contains(e)&&b.width>=Math.min(innerWidth*.72,650)&&b.height>=28&&b.height<=120&&b.top>=-2&&b.top<140)return e;
   }
  }
  return null;
 }
 let h=null;let raf=0;
 function layout(){
  raf=0;
  if(!h||!h.isConnected)h=header();
  if(!h){art.style.display='none';return}
  const b=h.getBoundingClientRect();if(b.height<28||b.top<0||b.bottom>innerHeight){art.style.display='none';return}
  const start=Math.max(0,b.left)+8,end=Math.min(innerWidth,b.right)-8,used=[];
  function reserve(r){if(r.width>0&&r.height>0&&r.bottom>b.top&&r.top<b.bottom&&r.right>start&&r.left<end)used.push([Math.max(start,r.left-8),Math.min(end,r.right+8)])}
  const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){const n=walker.currentNode;if(!n.nodeValue.trim())continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects())reserve(r)}
  for(const e of h.querySelectorAll('button,a,input,select,textarea,summary,[role="button"],[tabindex],img,svg,canvas,iframe'))reserve(e.getBoundingClientRect());
  used.sort((a,b)=>a[0]-b[0]);let pos=start,best=[0,0];
  for(const [l,r] of [...used,[end,end]]){if(l-pos>best[1]-best[0])best=[pos,l];pos=Math.max(pos,r)}
  const width=Math.min(450,best[1]-best[0]);if(width<180){art.style.display='none';return}
  Object.assign(art.style,{display:'block',left:(best[1]-width)+'px',top:(b.top+2)+'px',width:width+'px',height:(b.height-4)+'px'});
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(layout)}
 window.addEventListener('resize',schedule,{passive:true});window.addEventListener('scroll',schedule,{passive:true});
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-view','class']});
 if(document.fonts?.ready)document.fonts.ready.then(schedule);
 schedule();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
