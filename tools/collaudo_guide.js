const {chromium}=require('playwright');const U=process.argv[2]||'http://localhost:8767/anteprima/rel20.html';let err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
(async()=>{const b=await chromium.launch();
for(const [nm,vp] of [['pc',{viewport:{width:1366,height:900}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
 const c=await b.newContext(vp);const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
 await p.goto(U);await p.evaluate(()=>{localStorage.clear();['gs-mai','gx-open'].forEach(k=>localStorage.setItem(k,'1'))});await p.reload();await p.waitForTimeout(2000);
 await p.click('#regalo .rt button[data-t="2"]');await p.waitForTimeout(400);
 const proposte=async()=>{const l=await p.evaluate(()=>{const x=document.querySelectorAll('.pp6line');const d=document.querySelector('#programma .dpm');return {n:x.length,cp:document.querySelectorAll('.pp6cp').length,ok:!!x[0]&&!!d&&x[0].nextElementSibling===d&&x[0].previousElementSibling.matches('p.lead')&&/Toccate un giorno/.test(x[0].textContent)&&/TripAdvisor/.test(x[0].textContent)}});ok(l.n===1&&l.cp===0&&l.ok,`${nm} quattro proposte: niente guida viola, una riga con legenda e voti sotto il testo ${JSON.stringify(l)}`)};
 // D-36 (21/12): sul telefono il copilota non c'è: qui si controlla che le sue guide NON si vedano; sul PC le prove restano come sono
 if(nm==='tel'){const v=await p.evaluate(()=>['.cpz-cu','.cpz-s','#cpd'].filter(s=>[...document.querySelectorAll(s)].some(x=>x.getClientRects().length)));ok(!v.length,'tel: le guide del copilota non si vedono '+JSON.stringify(v));
  await proposte();ok(!pe.length,'tel nessun errore '+JSON.stringify(pe));await c.close();continue}
 const H=sel=>p.evaluate(s=>{const x=document.querySelector(s);return x?Math.round(x.getBoundingClientRect().height):-1},sel);
 for(const [k,sel] of [['cu','.cpz-cu'],['s','.cpz-s']]){
  const h0=await H(sel);const has=await p.evaluate(s=>!!document.querySelector(s+'>.cz-tg'),sel);ok(has,`${nm} ${k}: c'è «Riduci»`);
  await p.evaluate(s=>{document.querySelector(s).scrollIntoView({block:'center'})},sel);await p.waitForTimeout(300);
  await p.click(sel+'>.cpz-h>.cpz-a');await p.waitForTimeout(400);const h1=await H(sel);
  const tg=await p.evaluate(s=>{const t=document.querySelector(s+'>.cz-tg');return {vis:t.getBoundingClientRect().height>0,txt:t.innerText,ar:t.getAttribute('aria-expanded')}},sel);
  ok(h1<h0&&h1<200&&tg.vis&&/Apri/.test(tg.txt)&&tg.ar==='false',`${nm} ${k}: toccando la bussola si chiude (${h0} → ${h1}px) ${JSON.stringify(tg)}`);
  await p.screenshot({path:require('os').tmpdir()+`/czt_${nm}_${k}_chiuso.png`});
  await p.click(sel+'>.cz-tg');await p.waitForTimeout(400);const h2=await H(sel);ok(Math.abs(h2-h0)<4,`${nm} ${k}: «Apri la guida» la riapre (${h2}px)`);
  await p.click(sel+'>.cz-tg');await p.waitForTimeout(300);}
 await p.reload();await p.waitForTimeout(2000);await p.click('#regalo .rt button[data-t="2"]').catch(()=>{});await p.waitForTimeout(400);
 const after=await p.evaluate(()=>['.cpz-cu','.cpz-s'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().height)));ok(after.every(h=>h<200),`${nm} dopo il refresh restano chiusi ${after}`);
 // il riquadro «Come si usa» viene ridisegnato quando si sceglie un giorno e poi si torna vuoti: resta chiuso
 await p.evaluate(()=>{__CMP.load(['classico:0',null,null,null],'')});await p.waitForTimeout(600);await p.evaluate(()=>{__CMP.load([null,null,null,null],'')});await p.waitForTimeout(800);
 const cu=await H('.cpz-cu');ok(cu>0&&cu<200,`${nm} cu ridisegnato: resta chiuso (${cu}px)`);
 // tastiera
 await p.focus('.cpz-cu>.cpz-h>.cpz-a');await p.keyboard.press('Enter');await p.waitForTimeout(300);ok(await H('.cpz-cu')>200,`${nm} tastiera: Invio sulla bussola riapre`);
 await proposte();
 ok(!pe.length,`${nm} nessun errore ${JSON.stringify(pe)}`);await c.close()}
// pulsazione: prime 3 visite sì, poi no; con riduci animazioni mai
{const c=await b.newContext({viewport:{width:1366,height:900}});const p=await c.newPage();await p.goto(U);await p.evaluate(()=>{localStorage.clear();['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'))});
 const res=[];for(let i=0;i<4;i++){await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>document.querySelector('.cpz-cu .cpz-a').scrollIntoView({block:'center'}));await p.waitForTimeout(600);res.push(await p.evaluate(()=>document.querySelector('.cpz-cu .cpz-a').classList.contains('cz-pulse')))}
 ok(JSON.stringify(res)==='[true,true,true,false]',`pulsazione nelle prime 3 visite e non dopo ${JSON.stringify(res)}`);await c.close()}
{const c=await b.newContext({viewport:{width:1366,height:900},reducedMotion:'reduce'});const p=await c.newPage();await p.goto(U);await p.evaluate(()=>{localStorage.clear();['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'))});await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>document.querySelector('.cpz-cu .cpz-a').scrollIntoView({block:'center'}));await p.waitForTimeout(600);
 ok(!(await p.evaluate(()=>document.querySelector('.cpz-cu .cpz-a').classList.contains('cz-pulse'))),'con «riduci animazioni» niente pulsazione');await c.close()}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
