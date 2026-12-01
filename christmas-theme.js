/* Template 01: Winter Night. Presentation only; no data/auth changes. */
(()=>{
'use strict';
function mount(){
 const h=document.querySelector('body > header.app-heading');
 const nav=document.getElementById('agentFeatureNav');
 if(!h||!nav||document.getElementById('shin-xmas-controls'))return;
 const css=document.createElement('style');
 css.textContent=`
body.lv3.shin-sidebar-compact.shin-xmas{--xmas-header:96px;--lv3-nav-height:var(--xmas-header)!important;--lv3-grid-height:clamp(280px,calc(100dvh - 338px),900px)!important}
body.lv3.shin-sidebar-compact.shin-xmas header.app-heading{height:var(--xmas-header)!important;min-height:var(--xmas-header)!important;max-height:var(--xmas-header)!important;background:linear-gradient(115deg,#0b2347,#102c53)!important;border:0!important;border-bottom:2px solid #dceafb!important;padding:0 24px!important;gap:12px!important;overflow:hidden!important;isolation:isolate}
body.lv3.shin-sidebar-compact.shin-xmas main{margin-top:var(--xmas-header)!important}
body.lv3.shin-sidebar-compact.shin-xmas #agentFeatureNav{top:var(--xmas-header)!important;height:calc(100dvh - var(--xmas-header))!important}
body.lv3.shin-sidebar-compact.shin-xmas header.app-heading .app-heading-content{position:relative!important;z-index:2;flex:0 0 auto!important;min-width:0!important;max-width:55%!important}
body.lv3.shin-sidebar-compact.shin-xmas header.app-heading .app-heading-kicker{font:italic 700 34px/1 Georgia,serif!important;letter-spacing:.2px!important;gap:12px!important;color:#fff!important;text-shadow:0 1px 6px #061c38}
body.lv3.shin-sidebar-compact.shin-xmas header.app-heading .app-heading-version{font:600 11px/1.3 Arial,sans-serif!important;border:1px solid #91a9c4!important;color:#fff!important;background:#0e274dcc!important;border-radius:6px!important;text-shadow:none}
#shin-xmas-scene,#shin-xmas-subtitle{display:none}
body.shin-xmas #shin-xmas-scene{display:block;position:absolute;inset:0 0 0 29%;background-image:linear-gradient(90deg,#0b2347 0%,transparent 13%,transparent 77%,#102c53 100%),url("./christmas-winter.webp");background-size:100% 100%,auto 100%;background-position:center,right 90px center;background-repeat:no-repeat;pointer-events:none;z-index:0;overflow:hidden}
body.shin-xmas #shin-xmas-subtitle{display:inline-block;font:600 13px/1.4 system-ui;color:#edf5ff;white-space:nowrap;border-left:1px solid #6d87a6;padding-left:16px;margin-left:2px}
#shin-xmas-controls{display:inline-flex;align-items:center;flex:0 0 auto;position:relative;z-index:3;margin-left:auto}
#shin-xmas-controls button{border:1px solid #8aa6c1!important;background:#112b50!important;color:#fff!important;border-radius:7px!important;padding:6px 9px!important;white-space:nowrap;font:600 11px/1.3 system-ui!important;box-shadow:none!important;cursor:pointer}
body.shin-xmas #shin-theme-toggle{position:relative!important;z-index:3!important;margin-left:0!important;background:#132d50!important;color:white!important;border:1px solid #8aa6c1!important;box-shadow:none!important}
#shin-xmas-scene .xmas-flake{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 4px #fff;animation:xmasSnow linear infinite;opacity:.8}
#shin-xmas-scene .xmas-light{position:absolute;top:3px;width:5px;height:5px;border-radius:50%;background:#ffe3a0;box-shadow:0 0 8px 3px #ffd275;animation:xmasGlow 2s ease-in-out infinite alternate}
@keyframes xmasSnow{to{transform:translate(13px,115px)}}
@keyframes xmasGlow{from{opacity:.25}to{opacity:1}}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]){--comic-bg:#f6f8fb;--comic-paper:#fff;--comic-alt:#f0f4f8;--comic-line:#d5e0ec;--comic-ink:#102943;--comic-muted:#526780;--comic-blue:#eef3f8;--comic-yellow:#dbeafa;--lv3-primary:#20598e;--lv3-hover:#184674;--lv3-control-line:#c8d4e0;--lv3-line:#dce4ed;--lv3-accent:#20598e}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) #agentFeatureNav{background:#f5f7fa!important;border-right:1px solid #d7e1ec!important;box-shadow:none!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) #agentFeatureNav .agent-feature-tab{color:#18354f!important;border:1px solid transparent!important;box-shadow:none!important;border-radius:7px!important;font-weight:600!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) #agentFeatureNav .agent-feature-tab:is(.is-active,[aria-current="page"]){color:#fff!important;background:#20598e!important;border:1px solid #20598e!important;box-shadow:none!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) #agentNavToggle{border:1px solid #d3deea!important;box-shadow:none!important;color:#18354f!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) .shin-sidebar-title h2{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;color:#102943!important;border-radius:0!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) :is(.box,.sl-card,.pipeline-results,.sd-panel,.spf-panel,.lv3-empty,#agentMainInput){border:1px solid #dce4ed!important;box-shadow:0 1px 3px #1a3b6210!important;border-radius:10px!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) button.lv3-primary{background:#20598e!important;border:1px solid #20598e!important;box-shadow:none!important;color:#fff!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) button.lv3-primary:hover:not(:disabled){background:#184674!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) :is(button.lv3-button,label.pick){border-width:1px!important;box-shadow:none!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) :is(th,thead){border-bottom:1px solid #dce4ed!important}
body.lv3.shin-sidebar-compact.shin-xmas:not([data-shin-theme="dark"]) tbody tr:is(:hover,:focus-within,.selected,.active,.is-active){background:#e8f1fb!important;color:#102943!important}
body.shin-xmas #shin-mascot-footer{display:none!important}
@media(max-width:1100px){body.shin-xmas #shin-xmas-subtitle{display:none}}
@media(max-width:700px){body.lv3.shin-sidebar-compact.shin-xmas{--xmas-header:64px}body.lv3.shin-sidebar-compact.shin-xmas header.app-heading{padding:0 10px!important;gap:6px!important}body.lv3.shin-sidebar-compact.shin-xmas header.app-heading .app-heading-kicker{font-size:22px!important;gap:4px!important}body.shin-xmas #shin-xmas-scene{inset:0 0 0 30%;background-position:center,right -80px center}body.shin-xmas #shin-xmas-scene .xmas-light{display:none}}
@media(max-width:420px){body.shin-xmas #shin-xmas-scene{display:none}body.lv3.shin-sidebar-compact.shin-xmas header.app-heading .app-heading-version{display:none!important}}
@media(prefers-reduced-motion:reduce){#shin-xmas-scene *{animation:none!important}}
@media print{#shin-xmas-scene,#shin-xmas-controls{display:none!important}}
body.shin-xmas #shin-xmas-scene{inset:0!important;background:linear-gradient(100deg,#101b40,#142d5d 65%,#101c40)!important}
#shin-xmas-scene>svg{position:absolute;right:0;top:0;height:100%;width:70%;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 18%)}
#shin-xmas-controls{position:static!important;margin:8px auto!important;display:flex!important;justify-content:center;flex-shrink:0}
#shin-xmas-controls button{font-size:11px!important;padding:5px 8px!important}
#shin-xmas-snow,#shin-xmas-tree{display:none;pointer-events:none!important;user-select:none;position:fixed}
body.shin-xmas #shin-xmas-snow{display:block;inset:0;z-index:80;overflow:hidden}
#shin-xmas-snow i{position:absolute;top:-24px;font-style:normal;color:#c0d7f5;text-shadow:0 0 2px white;animation:shinSnowfall linear infinite;opacity:.48}
@keyframes shinSnowfall{0%{transform:translate3d(0,-20px,0) rotate(0deg)}100%{transform:translate3d(55px,calc(100dvh + 45px),0) rotate(150deg)}}
body.shin-xmas #shin-xmas-tree{display:block;right:12px;bottom:12px;width:clamp(65px,7vw,115px);z-index:81;filter:drop-shadow(0 3px 5px #152c4530)}
#shin-xmas-tree .bulb{animation:shinTwinkle 2.2s ease-in-out infinite alternate}
@keyframes shinTwinkle{0%,20%{opacity:.35}100%{opacity:1;filter:drop-shadow(0 0 4px #ffe19b)}}
@media(max-width:700px){body.shin-xmas #shin-xmas-tree{width:60px;right:5px;bottom:5px}#shin-xmas-scene>svg{width:80%}}
@media(prefers-reduced-motion:reduce){#shin-xmas-snow i,#shin-xmas-tree .bulb{animation:none!important}#shin-xmas-snow i{display:none}}
@media print{#shin-xmas-snow,#shin-xmas-tree{display:none!important}}

`;
 document.head.append(css);
 const scene=document.createElement('div');scene.id='shin-xmas-scene';scene.setAttribute('aria-hidden','true');
 for(let i=0;i<32;i++){const f=document.createElement('i');f.className='xmas-flake';const size=1+i%3;f.style.cssText='left:'+(i*37%100)+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(3+i%7)+'s;animation-delay:-'+i*.43+'s';scene.append(f)}
 for(let i=0;i<16;i++){const l=document.createElement('i');l.className='xmas-light';l.style.cssText='left:'+(i*6+2)+'%;top:'+(3+Math.sin(i*.9)*4+4)+'px;animation-delay:-'+(i%7)*.29+'s';scene.append(l)}
 h.prepend(scene);

 const ns='http://www.w3.org/2000/svg';
 const pine=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-3 0V-12H3V0" fill="#5b4c48"/><path d="M0 -68L-15 -39H-8L-23 -18H-12L-30 -4H30L12 -18H23L8 -39H15Z" fill="#284966"/><path d="M0 -68L-15 -39L0 -46L15 -39ZM0 -40L-23 -18L0 -26L23 -18ZM0 -20L-30 -4L0 -11L30 -4Z" fill="#e6f3ff"/></g>';
 const panorama=document.createElementNS(ns,'svg');panorama.setAttribute('viewBox','0 0 1050 100');panorama.setAttribute('preserveAspectRatio','xMidYMid slice');
 panorama.innerHTML='<defs><linearGradient id="shinDrift" x2="0" y2="1"><stop stop-color="#f1f7ff"/><stop offset="1" stop-color="#9abbe5"/></linearGradient></defs>'+Array.from({length:65},(_,i)=>'<circle cx="'+(i*137%1050)+'" cy="'+(i*31%77)+'" r="'+(i%4===0?1.3:.65)+'" fill="#e8f5ff" opacity=".7"/>').join('')+'<path d="M0 92Q130 75 260 92T520 89T780 84T1050 88V100H0Z" fill="url(#shinDrift)"/>'+[ [615,94,.48],[650,95,.85],[690,95,.57],[730,96,1.15],[770,96,.65],[895,96,.9],[935,95,1.25],[980,96,.7],[1020,97,1.1] ].map(p=>pine(...p)).join('')+'<g transform="translate(785 52)"><path d="M0 18L34 -7L72 18V42H0Z" fill="#73584c"/><path d="M-7 18L34 -12L80 18L69 20L34 -2L0 23Z" fill="#f5f8ff"/><path d="M48 42V24H60V42" fill="#342e37"/><path d="M9 23H25V35H9ZM31 23H43V35H31Z" fill="#ffd484"/><path d="M61 5V-8H68V11" fill="#70666d"/></g><g transform="translate(250 10)"><text x="0" y="53" font-size="48">🎅</text><path d="M-5 47Q20 76 61 49L57 63Q25 85 0 62Z" fill="#bd2d35" stroke="#f6ca76" stroke-width="2"/><path d="M-10 72Q30 83 67 66" fill="none" stroke="#f6ca76" stroke-width="3" stroke-linecap="round"/><path d="M60 50L101 30L155 30" fill="none" stroke="#e6b96a" stroke-width="1.5"/><text x="93" y="50" font-size="43">🦌</text><text x="148" y="43" font-size="43">🦌</text></g><path d="M0 0Q100 25 200 0T400 0T600 0T800 0T1050 0" fill="none" stroke="#b99a68" stroke-width="1"/>';
 scene.prepend(panorama);
 const snow=document.createElement('div');snow.id='shin-xmas-snow';snow.setAttribute('aria-hidden','true');
 for(let i=0;i<40;i++){const f=document.createElement('i');f.textContent=i%3?'·':'❄';f.style.cssText='left:'+(i*137%997/10)+'%;font-size:'+(7+i%9)+'px;animation-duration:'+(13+i%12)+'s;animation-delay:-'+(i*1.71%22)+'s';snow.append(f)}
 document.body.append(snow);
 const tree=document.createElementNS(ns,'svg');tree.id='shin-xmas-tree';tree.setAttribute('viewBox','0 0 120 170');tree.setAttribute('aria-hidden','true');
 tree.innerHTML='<defs><linearGradient id="shinFir"><stop stop-color="#0b4939"/><stop offset=".55" stop-color="#287853"/><stop offset="1" stop-color="#0b4939"/></linearGradient></defs><ellipse cx="60" cy="157" rx="53" ry="8" fill="#dce9f6"/><path d="M54 126H66V153H54Z" fill="#755038"/><path d="M60 17L34 66H45L22 100H38L8 143Q60 153 112 143L82 100H98L75 66H86Z" fill="url(#shinFir)"/><path d="M35 66Q60 77 85 66M23 100Q60 113 97 100M12 135Q60 148 108 135" fill="none" stroke="#e4bb72" stroke-width="2"/><path class="bulb" d="M60 1L64 12L76 12L66 19L70 31L60 24L50 31L54 19L44 12L56 12Z" fill="#ffd86b" stroke="#fff2b8"/>'+[[60,43],[43,65],[74,64],[55,78],[33,94],[81,93],[66,107],[23,127],[47,130],[91,128],[75,139]].map(([x,y],i)=>'<circle class="bulb" cx="'+x+'" cy="'+y+'" r="3.1" fill="'+['#ffe69b','#ff8a86','#c9eaff'][i%3]+'" style="animation-delay:-'+i*.43+'s"/>').join('')+'<g stroke="#f9d482" stroke-width="2"><rect x="12" y="139" width="24" height="19" rx="2" fill="#b42d3a"/><path d="M24 139V158M12 146H36"/><rect x="82" y="143" width="23" height="16" rx="2" fill="#315b9d"/><path d="M93 143V159M82 150H105"/></g>';
 document.body.append(tree);

 // Approved raster artwork; keep the existing theme intact until the asset is available.
 const artStyle=document.createElement('style');
 artStyle.textContent=`
 body.shin-xmas.shin-xmas-original #shin-xmas-scene{background-color:#0c173c!important;background-image:var(--shin-approved-banner),linear-gradient(90deg,#0b1639,#101d49)!important;background-size:66% 100%,100% 100%!important;background-position:right 5% center,center!important;background-repeat:no-repeat!important}
 body.shin-xmas.shin-xmas-original #shin-xmas-scene>svg,body.shin-xmas.shin-xmas-original #shin-xmas-scene .xmas-light{display:none!important}
 body.shin-xmas.shin-xmas-original #shin-xmas-tree{width:clamp(100px,10vw,190px);right:0;bottom:0;aspect-ratio:284/366;filter:none}
 #shin-xmas-tree .approved-tree{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 #shin-xmas-tree .approved-light{position:absolute;width:3%;aspect-ratio:1;border-radius:50%;background:#fff8c8;box-shadow:0 0 7px 3px #ffcf58;animation:shinTwinkle 2.8s ease-in-out infinite alternate;opacity:.3}
 @media(max-width:700px){body.shin-xmas.shin-xmas-original #shin-xmas-tree{width:76px}body.shin-xmas.shin-xmas-original #shin-xmas-scene{background-size:80% 100%,100% 100%!important}}
 @media(prefers-reduced-motion:reduce){#shin-xmas-tree .approved-light{animation:none!important;opacity:0}}
 `;
 document.head.append(artStyle);
 const artScript=document.createElement('script');
 artScript.src=new URL('./christmas-art.js',document.baseURI).href;
 artScript.onload=()=>{
   const art=window.SHIN_XMAS_ART;
   if(!art?.banner||!art?.tree)return;
   const headerImage=new Image(),treeImage=new Image();
   headerImage.src=art.banner;treeImage.src=art.tree;
   Promise.all([headerImage.decode(),treeImage.decode()]).then(()=>{
     scene.style.setProperty('--shin-approved-banner','url("'+art.banner+'")');
     const wrap=document.createElement('div');wrap.id='shin-xmas-tree';wrap.setAttribute('aria-hidden','true');
     treeImage.className='approved-tree';treeImage.alt='';wrap.append(treeImage);
     [[64,8],[60,24],[53,33],[70,36],[45,47],[78,51],[58,55],[36,65],[68,70],[88,72],[55,79]].forEach(([x,y],i)=>{const l=document.createElement('i');l.className='approved-light';l.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+(i*.61)+'s';wrap.append(l)});
     tree.replaceWith(wrap);document.body.classList.add('shin-xmas-original');
   }).catch(()=>{});
 };
 artScript.onerror=()=>{};
 document.head.append(artScript);


 const content=h.querySelector('.app-heading-content');const kicker=h.querySelector('.app-heading-kicker');
 const titleNode=Array.from(kicker?.childNodes||[]).find(n=>n.nodeType===3&&/SHINOSUKE/i.test(n.nodeValue||''));
 const original=titleNode?.nodeValue;const subtitle=document.createElement('span');subtitle.id='shin-xmas-subtitle';subtitle.textContent='mtDNA Sanger QC & Analysis';content?.append(subtitle);
 const controls=document.createElement('div');controls.id='shin-xmas-controls';const btn=document.createElement('button');btn.type='button';btn.title='Bật/tắt giao diện Giáng sinh';controls.append(btn);
 nav.append(controls);
 let on=true;try{const v=localStorage.getItem('shin-xmas-template1');if(v!==null)on=v==='on'}catch{}
 function apply(){document.body.classList.toggle('shin-xmas',on);if(titleNode)titleNode.nodeValue=on?' Shin AI ':original;btn.textContent=on?'❄ Tắt Noel':'❄ Bật Noel';btn.setAttribute('aria-pressed',String(on))}
 btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem('shin-xmas-template1',on?'on':'off')}catch{}apply()});apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
