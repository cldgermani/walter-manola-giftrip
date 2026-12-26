// «← Torna alla pagina completa» dalla pagina del viaggio (21/12): con un altro viaggio sul dispositivo chiede, come il link #wm…; senza, carica il viaggio del link con la data. Uso: node tools/collaudo_torna.js URL
const {chromium}=require('playwright');const U=process.argv[2];let err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
(async()=>{const b=await chromium.launch();
for(const [nm,vp] of [['pc',{viewport:{width:1366,height:768}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
for(const [caso,mio,scelta] of [['viaggio a metà, «tengo il mio»',['lento:0','cime:1',null,null],'keep'],['viaggio a metà, «mettete quello del link»',['lento:0','cime:1',null,null],'ok'],['nessun viaggio',null,null],['stesso viaggio',['classico:0','moto:1','extra:4','lento:3'],null]]){
 const c=await b.newContext(vp);const p=await c.newPage();await p.goto(U);await p.evaluate(m=>{['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'));if(m)localStorage.setItem('wm_viaggio',JSON.stringify({s:m,d:''}))},mio);
 await p.goto(U+'#viaggio-wm16ej-270610');await p.reload();await p.waitForTimeout(2500);
 await p.click('#gt-v [data-v="back"] >> visible=true >> nth=0');await p.waitForTimeout(1500);
 const dlg=await p.evaluate(()=>{const d=document.querySelector('dialog[open]');return d?d.innerText.slice(0,60):''});
 const L=['classico:0','moto:1','extra:9','lento:3'];/* il link è di prima del 26/12: extra:4 si apre con la sostituta */
 if(scelta){ok(/Vi hanno mandato/.test(dlg),`${nm} ${caso}: chiede`);await p.click(`dialog[open] [data-x="${scelta}"]`);await p.waitForTimeout(1000);
  const r=await p.evaluate(()=>({sel:__CMP.sel(),ls:JSON.parse(localStorage.getItem('wm_viaggio')).s,vm:document.documentElement.classList.contains('gt-vm'),h:location.hash}));
  const att=scelta==='keep'?mio:L;ok(JSON.stringify(r.sel)===JSON.stringify(att)&&JSON.stringify(r.ls)===JSON.stringify(att)&&!r.vm,`${nm} ${caso}: ${JSON.stringify(r)}`);
  await p.reload();await p.waitForTimeout(1800);const s2=await p.evaluate(()=>__CMP.sel());ok(JSON.stringify(s2)===JSON.stringify(att),`${nm} ${caso}: resta dopo il refresh`)}
 else{ok(!dlg,`${nm} ${caso}: non chiede`);const r=await p.evaluate(()=>({sel:__CMP.sel(),d:__CMP.date()}));ok(JSON.stringify(r.sel)===JSON.stringify(L)&&(r.d==='2027-06-10'),`${nm} ${caso}: viaggio del link con la data ${JSON.stringify(r)}`)}
 await c.close()}}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
