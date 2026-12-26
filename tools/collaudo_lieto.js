// Monte Lieto al posto del Monte Bove (26/12, D-71): link vecchi, preferiti e viaggi salvati prima del cambio si aprono e dicono che il percorso è cambiato;
// la nota «chiedete a FonteAntica» sta in tutti i sentieri e in tutte le giornate a piedi. Uso: node tools/collaudo_lieto.js URL
const {chromium}=require('playwright');const U=process.argv[2];const err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
const VECCHIO=['classico:0','cime:1','cime:2','cime:3'],PRIMA=/Qui prima c'era il Monte Bove/,NOTA=/chiedete sempre a FonteAntica/i,PARCO='a[href="tel:+390737961014"]';
const VIA=/Selvapiana|e1290378019|Frontignano da casa|trek_bove|camosci quasi sicuri/;
(async()=>{const b=await chromium.launch();
for(const [nm,o] of [['pc',{viewport:{width:1366,height:768}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
 const pe=[];const apri=async(hash,ls)=>{const c=await b.newContext(o);const p=await c.newPage();p.on('pageerror',e=>pe.push(e.message));await p.goto(U);
  await p.evaluate(ls=>{['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'));Object.entries(ls||{}).forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))},ls);
  await p.goto(U+(hash||''));await p.reload();await p.waitForTimeout(2200);return p};
 // 1. il link della pagina del viaggio, mandato prima del cambio
 let p=await apri('#viaggio-wm158h-270610-0p');
 let t=await p.evaluate(()=>{const v=document.querySelector('#gt-v');return {v:!!(v&&v.getClientRects().length),x:v?v.textContent:''}});
 ok(t.v&&/Monte Lieto/.test(t.x),nm+' link vecchio: la pagina del viaggio si apre con il Monte Lieto');ok(PRIMA.test(t.x),nm+' link vecchio: dice che il percorso è cambiato');ok(!VIA.test(t.x),nm+' link vecchio: niente resti del vecchio giro');
 ok(await p.evaluate(s=>!!document.querySelector('#gt-v '+s),PARCO),nm+' link vecchio: il numero del Parco si tocca');await p.context().close();
 // 2. il codice del compositore, mandato prima del cambio
 p=await apri('#wm158h-270610-0p');
 ok(await p.evaluate(v=>JSON.stringify(__CMP.sel())===JSON.stringify(v),VECCHIO),nm+' codice vecchio: le stesse quattro giornate');await p.context().close();
 // 3. viaggio in corso, viaggio salvato e preferito sul dispositivo
 p=await apri('',{wm_viaggio:{s:VECCHIO,d:'2027-06-10'},wm_segnati:['tk-3'],wm_storia:[{id:'x1',t:1766700000000,n:'Proposta 2 · Alta quota',s:VECCHIO,d:'2027-06-10',f:true}]});
 ok(await p.evaluate(v=>JSON.stringify(__CMP.sel())===JSON.stringify(v),VECCHIO),nm+' viaggio in corso: resta con le quattro giornate');
 ok(await p.evaluate(()=>{const b=[...document.querySelectorAll('.mkb[data-a="tk-3"]')];return b.length>0&&b.every(x=>x.classList.contains('on'))}),nm+' preferito: la stella resta, sul Monte Lieto');
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_storia')).length===1&&(!document.querySelector('.hs')||/Proposta 2/.test([...document.querySelectorAll('.hs')].map(x=>x.textContent).join(' ')))),nm+' «I vostri viaggi»: il viaggio salvato c\'è ancora');
 // 4. la giornata e il sentiero
 await p.evaluate(()=>openP(1,4));await p.waitForTimeout(800);
 t=await p.evaluate(()=>document.querySelector('#pov .ovb').textContent);ok(/Monte Lieto e casa/.test(t)&&PRIMA.test(t)&&NOTA.test(t)&&!VIA.test(t),nm+' Proposta 2, giorno 4: Monte Lieto, percorso cambiato, nota per la struttura');
 ok(await p.evaluate(()=>{const d=document.querySelector('#pov');const x=[...d.querySelectorAll('a[href="#r-laghetto"],a[href="#r-filanda"]')];return new Set(x.map(a=>a.hash)).size===2}),nm+' Proposta 2, giorno 4: pranzo a Visso, Laghetto o Filanda');
 ok(await p.evaluate(()=>{const s=document.documentElement.innerHTML;return !/📞 (Chiamate|Prenotate) oggi/.test(s)&&/Il giorno prima chiamate il Parco, 0737 961014/.test(s)}),nm+' telefonate da fare «il giorno prima», mai «oggi»');
 await p.evaluate(()=>closeP());
 t=await p.evaluate(()=>[...document.querySelectorAll('article[id^="tk-"]')].map(a=>[a.id,a.textContent]));
 ok(t.length===7&&t.every(x=>NOTA.test(x[1])),nm+' la nota sta in tutti i sentieri: '+t.filter(x=>NOTA.test(x[1])).length+' su '+t.length);
 // 5. le altre giornate: la nota dove si cammina, e solo lì; il Monte Lieto solo nella giornata sua
 const g=[];for(const k of await p.evaluate(()=>__CMP.OPT.map(o=>o.k))){
  const [cam,s]=await p.evaluate(k=>{const {p,d}=__CMP.src(k);const x=document.createElement('div');x.innerHTML=__vday(p,d);return [JSON.stringify(p.dev[d]).includes('#tk-'),x.textContent]},k);
  g.push({k,cam,nota:NOTA.test(s),lieto:/Monte Lieto/.test(s)})}
 ok(g.length===19&&g.some(x=>x.cam)&&g.every(x=>x.cam===x.nota),nm+' la nota sta in tutte le giornate a piedi e solo lì: '+g.filter(x=>x.nota).map(x=>x.k).join(', ')+' (attese: '+g.filter(x=>x.cam).map(x=>x.k).join(', ')+')');
 ok(g.filter(x=>x.lieto).map(x=>x.k).join()==='cime:3',nm+' il Monte Lieto sta solo in cime:3: '+g.filter(x=>x.lieto).map(x=>x.k).join());
 await p.context().close();
 ok(!pe.length,nm+' nessun errore nella pagina '+JSON.stringify(pe))}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
