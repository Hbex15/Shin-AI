// Run with node --test tests/ab1-zip-explorer.test.js
// All fixtures are synthetic and generated from the public mtDNA reference.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const core=require('../ab1-zip-explorer.js');
const ref=core.REFERENCE;
const complement={A:'T',C:'G',G:'C',T:'A',N:'N'};
const rc=s=>Array.from(s).reverse().map(b=>complement[b]).join('');
const circular=(p,n)=>Array.from({length:n},(_,i)=>ref[(p-1+i)%ref.length]).join('');
function fixture(bases){
 const n=bases.length,peaks=Array.from({length:n},(_,i)=>15+i*10),scan=peaks.at(-1)+20,order='GATC';
 const short=values=>{const b=Buffer.alloc(values.length*2);values.forEach((v,i)=>b.writeInt16BE(v,2*i));return b;};
 const t=[['PBAS',2,2,1,Buffer.from(bases)],['PLOC',2,4,2,short(peaks)],['PCON',2,1,1,Buffer.alloc(n,35)],['FWO_',1,2,1,Buffer.from(order)]];
 for(let i=0;i<4;i++){
  const vals=Array(scan).fill(2);
  peaks.forEach((p,k)=>{vals[p]=bases[k]===order[i]?800:60;});
  t.push(['DATA',9+i,4,2,short(vals)]);
 }
 let at=34+t.length*28;
 const head=Buffer.alloc(at);head.write('ABIF');head.writeUInt16BE(101,4);head.write('tdir',6);head.writeUInt32BE(1,10);head.writeUInt16BE(1023,14);head.writeUInt16BE(28,16);head.writeUInt32BE(t.length,18);head.writeUInt32BE(t.length*28,22);head.writeUInt32BE(34,26);
 const data=[];
 t.forEach(([tag,num,type,elem,b],i)=>{
  const p=34+i*28;head.write(tag,p);head.writeUInt32BE(num,p+4);head.writeUInt16BE(type,p+8);head.writeUInt16BE(elem,p+10);head.writeUInt32BE(b.length/elem,p+12);head.writeUInt32BE(b.length,p+16);
  if(b.length<=4)b.copy(head,p+20);else{head.writeUInt32BE(at,p+20);at+=b.length;data.push(b);}
 });
 return Buffer.concat([head,...data]);
}
function zipLibrary(){
 const index=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
 // Use the exact JSZip copy already bundled in the SPF iframe; no npm dependencies.
 const start=index.indexOf('<template id="shinSPFExplorerModule"');
 const src=start>=0?index.slice(start):index;
 const html=src.replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
 const script=[...html.matchAll(/<script(?:\s[^>]*?)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('JSZip v3.10.1'));
 assert.ok(script,'Bundled JSZip');
 const mod={exports:{}};new Function('module','exports','require',script)(mod,mod.exports,require);
 return mod.exports;
}
test('verified reference and ABIF C/G/T/A channel order',()=>{
 assert.equal(ref.length,16569);
 assert.equal(crypto.createHash('md5').update(ref).digest('hex'),'c68f52674c9fb33aef52dcf399755519');
 const s=circular(15980,500),d=core.parseAb1(fixture(s));
 assert.equal(d.bases,s);assert.equal(d.quality.length,s.length);assert.equal(d.peaks.length,s.length);
 for(let i=0;i<s.length;i++)if('ACGT'.includes(s[i]))assert.equal(d.traces['ACGT'.indexOf(s[i])][d.peaks[i]],800);
 assert.throws(()=>core.parseAb1(Buffer.from('bad')),/ABIF/);
});
test('ZIP groups LIDs, maps forward/reverse peaks and preserves insertion columns',async()=>{
 const Zip=zipLibrary(),z=new Zip(),r1=circular(15990,450),raw=circular(45,600),r2=raw.slice(0,269)+'C'+raw.slice(269);
 for(const [name,s] of [
  ['first/LN_26_TEST1234_HV1-15930F.ab1',r1],['first/LN_26_TEST1234_HV1-16431R.ab1',rc(r1)],
  ['first/LN_26_TEST1234_HV2-6F.ab1',r2],['first/LN_26_TEST1234_HV3R.ab1',rc(r2)],
  ['other/LN_26_TEST5678_HV2-6F.abi',circular(40,550)]])z.file(name,fixture(s));
 z.file('first/LN_26_TEST1234_BAD.ab1','not ABIF');z.file('notes.txt','ignored');
 const bytes=await z.generateAsync({type:'uint8array'}),file={name:'synthetic.zip',size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};
 const result=await core.readArchive(file,Zip);
 assert.equal(result.reads.length,5);assert.equal(result.contigs.length,2);assert.equal(result.errors.length,1);
 const a=result.assemblies.get('LN_26_TEST1234');
 assert.equal(a.alignment.filter(x=>x.orientation==='-').length,2);
 assert.ok(a.alignment.every(x=>!x.error&&x.identity>.98));
 assert.equal(a.ref.replace(/-/g,'').length,16569);assert.ok(a.ref.includes('-'));
 let p=0,col=0;for(let i=0;i<a.ref.length;i++){if(a.ref[i]!=='-')p++;if(p===291){col=i+1;break;}}
 for(const row of a.alignment.filter(x=>/HV2|HV3/.test(x.name))){
  const d=result.reads.find(x=>x.name===row.name).data,orientedIndex=row.readIndices.get(col),rawIndex=row.orientation==='-'?d.bases.length-orientedIndex:orientedIndex-1;
  assert.ok(rawIndex>=0&&rawIndex<d.peaks.length);
  assert.ok(Math.max(...d.traces.map(x=>x[d.peaks[rawIndex]]))>0);
 }
 assert.throws(()=>core.groupId('LN_26_TEST1234/LN_26_TEST5678_HV1.ab1','x.zip'),/LID khác nhau/);
 assert.equal(core.groupId('F/HV1.ab1','x.zip').uncertain,true);
});
test('low-quality and conflicting calls are not imputed from reference',()=>{
 const p=100,seq=circular(p,100),changed=seq.slice(0,50)+('ACGT'.replace(seq[50],'')[0])+seq.slice(51);
 const a=core.parseAb1(fixture(seq)),b=core.parseAb1(fixture(changed)),rows=[core.alignRead({name:'a',data:a}),core.alignRead({name:'b',data:b})];
 assert.ok(rows.every(x=>!x.error));
 const merged=core.createAssembly('test',rows,false);
 assert.equal(merged.consensus.map.get(150),'N');
 assert.equal(merged.consensus.map.has(5000),false);
 assert.equal(merged.gapped[4999],'N');
});
