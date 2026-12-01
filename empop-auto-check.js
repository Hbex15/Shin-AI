(()=>{
'use strict';
const $=id=>document.getElementById(id);
function parse(name,txt,defaults){
 name=name.split(/[\\/]/).pop();
 const m=name.match(/^(LN_\d+_[A-Z0-9]+)(?:-([\d\s-]+))?\.txt$/i);
 if(!m)throw Error('Tên LID không hợp lệ');
 const ranges=m[2]?m[2].trim().split(/\s+/).map(s=>s.split('-').map(Number)):defaults;
 if(ranges&&ranges.some(r=>r.length!==2||!r.every(Number.isInteger)||r[0]<1||r[1]>16569||r[0]>r[1]))throw Error('Range không hợp lệ');
 const h=txt.match(/(\d+)\s+differences?\s+between/i);
 if(!h)throw Error('Thiếu số differences');
 const rows=[...txt.matchAll(/^\s*([\d,]+(?:\.\d+)?)\s+([A-Z:])\s+([A-Z:])\s+(Change base|Delete base|Insert base)[ \t]*\r?$/gm)];
 if(rows.length!==Number(h[1]))throw Error('Số differences không khớp');
 const variants=rows.map(([,p,ref,alt,edit])=>{
 p=p.replace(/,/g,'');const pos=Number(p.split('.')[0]);
 if(!Number.isInteger(pos)||pos<1||pos>16569)throw Error('Tọa độ lỗi');
 if(edit==='Delete base'?alt!==':'||ref===':'||p.includes('.'):edit==='Insert base'?ref!==':'||alt===':'||!p.includes('.'):ref===':'||alt===':'||p.includes('.'))throw Error('Edit không hợp lệ');
 if(!/^[ACGTRYSWKMBDHVN:]$/.test(alt)||!/^[ACGT:]$/.test(ref))throw Error('Base không hợp lệ');
 return {v:p+(edit==='Delete base'?'DEL':alt),outside:ranges&&!ranges.some(([a,b])=>pos>=a&&pos<=b)};
 });
 return {lid:m[1],name,ranges,variants,issue:!ranges?'Chưa xác nhận range':variants.some(v=>v.outside)?'Variant ngoài range':'',source:m[2]?'Filename':ranges?'Confirmed default':'Unconfirmed'};
}

function profile(raw){
 const tokens=String(raw).trim().toUpperCase().split(/\s+/).filter(Boolean).map(x=>x.replace(/DEL$/,'-'));
 if(tokens.some(x=>!/^(\d{1,5})(?:\.[1-9]\d*)?[ACGTRYSWKMBDHVN-]$/.test(x)||Number(x.match(/^\d+/)[0])<1||Number(x.match(/^\d+/)[0])>16569))throw Error('Profile có ký hiệu chưa hỗ trợ; không tự bỏ biến thể.');
 const positions=tokens.map(x=>x.slice(0,-1));if(new Set(positions).size!==positions.length)throw Error('Profile có tọa độ trùng.');
 return tokens.sort();
}
function compare(a,b){const x=profile(a),y=profile(b);const removed=x.filter(t=>!y.includes(t)),added=y.filter(t=>!x.includes(t));return {removed,added,status:removed.length||added.length?'Different':'Concordant'};}

function mount(){
 const nav=$('agentFeatureNavInner'),main=$('workspaceLearn')?.parentElement;
 if(!nav||!main||$('workspaceEmpop'))return;
 const host=document.createElement('section');host.id='workspaceEmpop';host.className='workspace-pane';main.append(host);
 const tab=document.createElement('button');tab.type='button';tab.className='agent-feature-tab nav-feature-card';tab.dataset.target='empop';tab.innerHTML='<span class="nav-card-heading"><span>EMPOP Auto Check</span></span>';
 const learn=nav.querySelector('[data-target="learn"]');if(learn)learn.before(tab);else nav.append(tab);
 const style=document.createElement('style');style.textContent='body:not([data-view="empop"]) #workspaceEmpop{display:none!important}body[data-view="empop"] #workspaceEmpop{display:block!important}body[data-view="empop"] .workspace-pane:not(#workspaceEmpop){display:none!important}#workspaceEmpop .ep-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}#workspaceEmpop .ep-table{overflow:auto;max-height:480px}#workspaceEmpop table{min-width:850px}#workspaceEmpop td{white-space:normal;overflow-wrap:anywhere}#workspaceEmpop input[type=text]{width:100%;max-width:500px}';document.head.append(style);
 const sync=()=>{const a=document.body.dataset.view==='empop';tab.classList.toggle('is-active',a);tab.setAttribute('aria-selected',String(a));if(a){tab.setAttribute('aria-current','page');const title=$('shin-sidebar-title')?.querySelector('h2');if(title)title.textContent='EMPOP Auto Check';}else tab.removeAttribute('aria-current');};
 tab.onclick=()=>{document.body.dataset.view='empop';nav.querySelectorAll('[data-target]').forEach(t=>{if(t!==tab){t.classList.remove('is-active');t.setAttribute('aria-selected','false');t.removeAttribute('aria-current');}});history.replaceState(null,'','#empop');sync();window.scrollTo(0,0);};
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-view']});
 nav.addEventListener('click',e=>{const t=e.target.closest('[data-target]');if(t&&t!==tab&&location.hash==='#empop')history.replaceState(null,'','#'+t.dataset.target);});
 host.innerHTML='<section class="sl-card"><h2>EMPOP Auto Check</h2><p>Chuẩn bị hồ sơ truy vấn từ ZIP Sequencher TXT. Dữ liệu chỉ xử lý trong bộ nhớ trình duyệt; module không gửi dữ liệu qua mạng.</p><label>Batch ZIP <input id="epZip" type="file" accept=".zip"></label><p><label>Range mặc định cho file không ghi range<br><input id="epRange" type="text" value="73-340 438-576 16024-16365"></label><br><label><input type="checkbox" id="epConfirm"> Tôi xác nhận range mặc định đúng với các mẫu không ghi range</label></p><div class="ep-actions"><button id="epRead">Đọc ZIP</button><button id="epClear">Xóa dữ liệu</button><button id="epExport" disabled>Xuất CSV theo bộ lọc</button></div><p id="epStatus" role="status">Chưa nhập ZIP.</p><div class="ep-actions"><a href="https://empop.online/" target="_blank" rel="noopener noreferrer">Mở EMPOP / đăng nhập</a><button disabled>Start Auto Check — chưa kết nối</button></div><div class="ep-actions"><label>LID <select id="epLid"></select></label><button id="epCopy">Copy query</button></div><label>Input Profile từ EMPOP<textarea id="epInput" rows="2"></textarea></label><label>Phylogenetic alignment<textarea id="epAligned" rows="2"></textarea></label><label>Warnings<textarea id="epWarning" rows="2"></textarea></label><div class="ep-actions"><button id="epCompare">Lưu và so sánh Alignment</button><label>Filter <select id="epFilter"><option value="All">All</option><option>Different</option><option>Concordant</option><option>Pending</option><option>Review</option></select></label></div><p id="epCompareStatus" role="status"></p><p>Chưa có Local Engine. Ready chỉ nghĩa là qua kiểm tra đầu vào, không phải kết quả EMPOP. Không lưu tài khoản hoặc token.</p><div class="ep-table"><table><thead><tr><th>LID / File</th><th>Range</th><th>Variants</th><th>Trạng thái đầu vào</th><th>EMPOP Input Profile</th><th>Phylogenetic alignment</th><th>Difference</th><th>Warnings</th><th>EMPOP status</th></tr></thead><tbody id="epRows"></tbody></table></div></section>';
 let data=[],batch='',generation=0;
 const status=r=>r.issue?'Review':r.result?.status||'Pending';
 const filtered=()=>data.filter(r=>$('epFilter').value==='All'||status(r)===$('epFilter').value);
 const selected=()=>data.find(r=>r.lid===$('epLid').value&&!r.issue);
 const render=()=>{
 const body=$('epRows');body.replaceChildren();
 for(const r of filtered()){
 const tr=document.createElement('tr');const values=[r.lid||r.name,r.ranges?.map(a=>a.join('-')).join(' ')||'',r.variants?.map(a=>a.v).join(' ')||'',r.issue||'Ready',r.result?.input||'',r.result?.aligned||'',r.result?'Original only: '+r.result.removed.join(' ')+' | EMPOP only: '+r.result.added.join(' '):'',r.result?.warning||'',status(r)];
 values.forEach((v,i)=>{const td=document.createElement('td');if(i===5&&r.result){for(const t of r.result.aligned.split(/\s+/)){const sp=document.createElement('span');sp.textContent=t+' ';if(r.result.added.includes(t)){sp.style.color='#b91c1c';sp.style.fontWeight='bold';}td.append(sp);}}else{td.textContent=v;if(i===6&&r.result?.status==='Different'){td.style.color='#b91c1c';td.style.fontWeight='bold';}}tr.append(td);});body.append(tr);
 }
 const select=$('epLid'),previous=select.value;select.replaceChildren();for(const r of data.filter(r=>!r.issue)){const o=document.createElement('option');o.value=r.lid;o.textContent=r.lid;select.append(o);}if([...select.options].some(o=>o.value===previous))select.value=previous;
 $('epExport').disabled=!data.length;$('epStatus').textContent=batch?batch+' | '+data.length+' TXT | '+data.filter(r=>status(r)==='Concordant').length+' Concordant | '+data.filter(r=>status(r)==='Different').length+' Different | '+data.filter(r=>status(r)==='Pending').length+' Pending | '+data.filter(r=>status(r)==='Review').length+' Review':'Chưa nhập ZIP.';
 };
 function clearFields(){for(const id of ['epInput','epAligned','epWarning'])$(id).value='';$('epCompareStatus').textContent='';}
 $('epFilter').onchange=render;$('epLid').onchange=clearFields;
 $('epCopy').onclick=async()=>{try{const r=selected();if(!r)throw Error('Chọn LID hợp lệ');await navigator.clipboard.writeText(r.ranges.map(a=>a.join('-')).join(' ')+'\n'+profile(r.variants.map(v=>v.v).join(' ')).join(' '));$('epCompareStatus').textContent='Đã copy range và profile (không kèm LID).';}catch(e){$('epCompareStatus').textContent=e.message;}};
 $('epCompare').onclick=()=>{try{const r=selected();if(!r)throw Error('Chọn LID hợp lệ');const input=$('epInput').value,aligned=$('epAligned').value;if(!input.trim()||!aligned.trim())throw Error('Cần hai profile không trống; hồ sơ không biến thể cần review thủ công.');const original=r.variants.map(v=>v.v).join(' ');if(compare(original,input).status!=='Concordant')throw Error('Input Profile không khớp TXT của LID đã chọn. Kiểm tra lại mẫu.');const result=compare(original,aligned);r.result={...result,input:profile(input).join(' '),aligned:profile(aligned).join(' '),warning:$('epWarning').value.trim()};clearFields();render();$('epCompareStatus').textContent=r.lid+' — '+result.status+' (kết quả nhập thủ công)';}catch(e){$('epCompareStatus').textContent=e.message;}};

 $('epClear').onclick=()=>{generation++;data=[];batch='';$('epZip').value='';clearFields();render();};
 for(const id of ['epRange','epConfirm','epZip'])$(id).addEventListener('change',()=>{generation++;data=[];batch='';clearFields();render();});
 $('epRead').onclick=async()=>{const g=++generation;const b=$('epRead');b.disabled=true;data=[];batch='';render();try{
 const f=$('epZip').files[0];if(!f)throw Error('Chọn ZIP');if(f.size>30*1024*1024)throw Error('ZIP vượt 30 MB');if(typeof JSZip==='undefined')throw Error('Thiếu JSZip');
 const defaults=$('epConfirm').checked?$('epRange').value.trim().split(/\s+/).map(x=>x.split('-').map(Number)):null;
 if(defaults&&defaults.some(r=>r.length!==2||!r.every(Number.isInteger)||r[0]<1||r[1]>16569||r[0]>r[1]))throw Error('Range mặc định sai');
 const zip=await JSZip.loadAsync(await f.arrayBuffer());const files=Object.values(zip.files).filter(x=>!x.dir&&/\.txt$/i.test(x.name)&&!x.name.startsWith('__MACOSX/'));
 if(!files.length||files.length>1000)throw Error('Cần 1–1000 TXT');
 const next=[];for(const x of files){if(g!==generation)return;try{if(!Number.isFinite(x._data?.uncompressedSize)||x._data.uncompressedSize>256*1024)throw Error('TXT vượt giới hạn hoặc không rõ kích thước');next.push(parse(x.name,await x.async('string'),defaults));}catch(e){next.push({name:x.name,issue:e.message});}}
 const counts=new Map();for(const r of next)if(r.lid)counts.set(r.lid.toUpperCase(),(counts.get(r.lid.toUpperCase())||0)+1);
 for(const r of next)if(r.lid&&counts.get(r.lid.toUpperCase())>1)r.issue=[r.issue,'LID trùng'].filter(Boolean).join('; ');
 if(g!==generation)return;data=next;batch=f.name.replace(/\.zip$/i,'');render();
 }catch(e){if(g===generation)$('epStatus').textContent='Lỗi: '+e.message;}finally{b.disabled=false;}};
 $('epExport').onclick=()=>{const q=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const rows=[['Batch','LID','File','Range','Range source','Variants (lab notation)','Input status','EMPOP input','EMPOP alignment','Original only','EMPOP only','Warnings','EMPOP status'],...filtered().map(r=>[batch,r.lid,r.name,r.ranges?.map(a=>a.join('-')).join(' '),r.source,r.variants?.map(a=>a.v).join(' '),r.issue||'Ready',r.result?.input,r.result?.aligned,r.result?.removed.join(' '),r.result?.added.join(' '),r.result?.warning,status(r)])];const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=batch+'_EMPOP_precheck.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 if(location.hash==='#empop')tab.click();else sync();
}
mount();if(!$('workspaceEmpop'))document.addEventListener('DOMContentLoaded',mount,{once:true});
})();

/* Load optional seasonal UI without changing EMPOP logic. */
(()=>{const s=document.createElement('script');s.src=new URL('christmas-theme.js?v=20261201-3',document.currentScript?.src||location.href).href;s.async=true;document.head.append(s);})();
