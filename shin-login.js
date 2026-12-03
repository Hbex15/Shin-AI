(()=>{
'use strict';
// The app login is independent of previously saved Primer Rerun data.
const clean=v=>String(v??'').trim();
const $=id=>document.getElementById(id);
function mount(){
 if($('shinLoginGate'))return;
 const emailField=document.createElement('label');
 emailField.innerHTML='Email<input id="srCloudEmail" type="email" autocomplete="username">';
 const passwordField=document.createElement('label');
 passwordField.innerHTML='Mật khẩu<input id="srCloudPass" type="password" autocomplete="current-password">';
 const login=document.createElement('button');
 login.id='srCloudLogin';
 login.textContent='Đăng nhập';
 const projectUrl='https://dvqafnpyprcfulmftiwb.supabase.co';
 const publishableKey='sb_publishable_OPVZrBGjwzmoDn5N2eBT2Q_acSCT0Ib';
 const gate=document.createElement('div');gate.id='shinLoginGate';gate.setAttribute('role','dialog');gate.setAttribute('aria-modal','true');gate.setAttribute('aria-label','Đăng nhập Shin AI');
 gate.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#eef4f7;display:grid;place-items:center;padding:20px;color:#18374d;font:16px system-ui,sans-serif;overflow:auto;';
 const panel=document.createElement('form');panel.style.cssText='width:min(420px,100%);box-sizing:border-box;background:white;border:1px solid #cbdbe5;border-radius:16px;padding:32px;box-shadow:0 12px 40px #18374d18;display:grid;gap:14px;';
 panel.innerHTML='<h1 style="margin:0;font-size:30px">SHIN AI</h1><p style="margin:0;color:#526b7c">Đăng nhập để mở không gian làm việc.</p>';
 for(const label of [emailField,passwordField]){const input=label.querySelector('input');label.style.cssText='display:grid;gap:6px;font-weight:500;';input.required=true;input.style.cssText='width:100%;box-sizing:border-box;padding:12px;border:1px solid #b9cbd7;border-radius:8px;font:inherit;color:#18374d;background:white;';panel.append(label);}
 login.type='submit';login.style.cssText='background:#276d93;color:white;border:0;border-radius:8px;padding:12px;font:600 16px system-ui;cursor:pointer;';panel.append(login);
 const gateStatus=document.createElement('p');gateStatus.setAttribute('role','status');gateStatus.style.cssText='margin:0;font-size:13px;color:#526b7c;';panel.append(gateStatus);gate.append(panel);document.body.append(gate);
 const logout=document.createElement('button');logout.type='button';logout.textContent='Đăng xuất';logout.style.cssText='position:fixed;right:16px;top:12px;z-index:10000;padding:7px 12px;border:1px solid #b9cbd7;border-radius:8px;background:white;color:#18374d;cursor:pointer;display:none';document.body.append(logout);
 let lockedNodes=new Map(),expiryTimer=null;
 function lock(){gate.style.display='grid';logout.style.display='none';for(const el of document.body.children){if(el===gate||el===logout||['SCRIPT','STYLE','LINK'].includes(el.tagName))continue;if(!lockedNodes.has(el))lockedNodes.set(el,el.inert);el.inert=true;}document.body.style.overflow='hidden';$('srCloudEmail').focus();}
 function unlock(){gate.style.display='none';logout.style.display='';for(const [el,old] of lockedNodes)el.inert=old;lockedNodes.clear();document.body.style.overflow=originalOverflow;}
 const originalOverflow=document.body.style.overflow;
 new MutationObserver(()=>{if(gate.style.display!=='none')for(const el of document.body.children){if(el===gate||el===logout||['SCRIPT','STYLE','LINK'].includes(el.tagName))continue;if(!lockedNodes.has(el)){lockedNodes.set(el,el.inert);el.inert=true;}}}).observe(document.body,{childList:true});
 lock();
 let session=null, busy=false;
 const cs=m=>{gateStatus.textContent=m;};
 function controls(){login.disabled=busy||!!session;logout.disabled=busy||!session;}
 function config(){const u=new URL(projectUrl),k=publishableKey;
  if(u.protocol!=='https:'||!(/^[a-z0-9]+\.supabase\.co$/i.test(u.hostname))||u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Chỉ chấp nhận Project URL HTTPS chuẩn supabase.co.');
  if(!k)throw Error('Thiếu publishable / anon key.');
  if(!k.startsWith('sb_publishable_')){try{const a=k.split('.')[1];if(!a||JSON.parse(atob(a.replace(/-/g,'+').replace(/_/g,'/'))).role!=='anon')throw Error();}catch(_){throw Error('Chỉ chấp nhận publishable hoặc anon key.');}}
  return {url:u.origin,key:k};}
 async function req(c,path,options={},token=''){const headers={'apikey':c.key,'Content-Type':'application/json',...(options.headers||{})};if(token)headers.Authorization='Bearer '+token;
  const response=await fetch(c.url+path,{...options,headers,cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Supabase HTTP '+response.status+'; kiểm tra quyền, kết nối hoặc phiên đăng nhập.');
  const body=await response.text();return body?JSON.parse(body):null;}
 async function task(fn){if(busy)return;busy=true;controls();try{await fn();}catch(e){cs(e.message);}finally{busy=false;controls();}}
 panel.onsubmit=e=>{e.preventDefault();task(async()=>{const c=config(),email=clean($('srCloudEmail').value),password=$('srCloudPass').value;$('srCloudPass').value='';
  const x=await req(c,'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})});
  if(!x?.access_token||!x?.user?.id)throw Error('Không nhận được phiên đăng nhập.');
  session={...c,token:x.access_token};clearTimeout(expiryTimer);expiryTimer=setTimeout(()=>{session=null;controls();lock();cs('Phiên đã hết hạn. Vui lòng đăng nhập lại.');},Math.max(1000,(Number(x.expires_in)||3600)*1000-5000));cs('Đã đăng nhập.');unlock();});};
 logout.onclick=()=>task(async()=>{
  const old=session;session=null;clearTimeout(expiryTimer);lock();
  try{await req(old,'/auth/v1/logout',{method:'POST'},old.token);}
  finally{cs('Đã đăng xuất khỏi Shin AI.');}
 });
 controls();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
else mount();
})();
