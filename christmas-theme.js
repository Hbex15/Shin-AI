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
`;
 document.head.append(css);
 const scene=document.createElement('div');scene.id='shin-xmas-scene';scene.setAttribute('aria-hidden','true');
 for(let i=0;i<32;i++){const f=document.createElement('i');f.className='xmas-flake';const size=1+i%3;f.style.cssText='left:'+(i*37%100)+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(3+i%7)+'s;animation-delay:-'+i*.43+'s';scene.append(f)}
 for(let i=0;i<16;i++){const l=document.createElement('i');l.className='xmas-light';l.style.cssText='left:'+(i*6+2)+'%;top:'+(3+Math.sin(i*.9)*4+4)+'px;animation-delay:-'+(i%7)*.29+'s';scene.append(l)}
 h.prepend(scene);
 const content=h.querySelector('.app-heading-content');const kicker=h.querySelector('.app-heading-kicker');
 const titleNode=Array.from(kicker?.childNodes||[]).find(n=>n.nodeType===3&&/SHINOSUKE/i.test(n.nodeValue||''));
 const original=titleNode?.nodeValue;const subtitle=document.createElement('span');subtitle.id='shin-xmas-subtitle';subtitle.textContent='mtDNA Sanger QC & Analysis';content?.append(subtitle);
 const controls=document.createElement('div');controls.id='shin-xmas-controls';const btn=document.createElement('button');btn.type='button';btn.title='Bật/tắt giao diện Giáng sinh';controls.append(btn);
 const existing=h.querySelector('#shin-theme-toggle');if(existing)existing.before(controls);else h.append(controls);
 let on=true;try{const v=localStorage.getItem('shin-xmas-template1');if(v!==null)on=v==='on'}catch{}
 function apply(){document.body.classList.toggle('shin-xmas',on);if(titleNode)titleNode.nodeValue=on?' Shin AI ':original;btn.textContent=on?'Noel: Bật':'Noel: Tắt';btn.setAttribute('aria-pressed',String(on))}
 btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem('shin-xmas-template1',on?'on':'off')}catch{}apply()});apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
