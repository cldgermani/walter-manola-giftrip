const {chromium}=require('playwright');const U=process.argv[2]||'http://localhost:8767/anteprima/rel20.html';let err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
(async()=>{const b=await chromium.launch();
const vis=(p,s)=>p.evaluate(s=>{const x=document.querySelector(s);return !!x&&x.getBoundingClientRect().height>0},s);
const H=p=>p.evaluate(()=>Math.round(document.getElementById('quando').getBoundingClientRect().height));
for(const [nm,vp] of [['pc',{viewport:{width:1366,height:900}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
 const c=await b.newContext(vp);const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
 await p.goto(U);await p.evaluate(()=>{localStorage.clear();['gs-mai','gx-open'].forEach(k=>localStorage.setItem(k,'1'))});await p.reload();await p.waitForTimeout(2000);
 const h0=await H(p);ok(await vis(p,'#quando .cz-qtg')&&await vis(p,'#quando .gt-qy'),`${nm}: aperta di partenza, c'è «Riduci» (${h0}px)`);
 const close=async()=>{await p.evaluate(()=>document.querySelector('#quando .cz-qtg').scrollIntoView({block:'center'}));await p.click('#quando .cz-qtg');await p.waitForTimeout(400)};
 await close();const h1=await H(p);
 const st=await p.evaluate(()=>{const t=document.querySelector('#quando .cz-qtg');return {txt:t.innerText,ar:t.getAttribute('aria-expanded')}});
 ok(h1<h0/3&&!(await vis(p,'#quando .gt-qy'))&&!(await vis(p,'#quando .gt-qs'))&&await vis(p,'#quando .gt-qhero')&&await vis(p,'#quando>.w>h2')&&/Apri/.test(st.txt)&&st.ar==='false',`${nm}: chiusa restano titolo, introduzione e consiglio (${h0} → ${h1}px) ${JSON.stringify(st)}`);
 await p.screenshot({path:require('os').tmpdir()+`/czq_${nm}_chiusa.png`});
 await p.reload();await p.waitForTimeout(2000);ok((await H(p))===h1,`${nm}: dopo il refresh resta chiusa`);
 await p.click('#quando .cz-qtg');await p.waitForTimeout(400);ok(Math.abs((await H(p))-h0)<4&&await vis(p,'#quando .gt-qy'),`${nm}: «Apri» la riapre`);
 // il menu
 await close();
 if(nm==='pc'){
  for(const s of ['nav.nav .scroll a[href="#quando"]','.gt-ix a[href="#quando"]']){
   const ex=await p.evaluate(s=>{const a=document.querySelector(s);return a?a.getBoundingClientRect().height>0:null},s);
   if(ex===null){console.log('-- non c\'è '+s);continue}
   if(!ex){await close();console.log('-- non visibile '+s+', provo il clic via script');await p.evaluate(s=>document.querySelector(s).click(),s)}else await p.click(s);
   await p.waitForTimeout(900);const top=await p.evaluate(()=>Math.round(document.getElementById('quando').getBoundingClientRect().top));
   ok(await vis(p,'#quando .gt-qy')&&top<300,`pc menu ${s}: apre la sezione e ci porta (top ${top})`);await close()}
 }else{
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);
  const mb='.gt-mnav [data-m="#quando"]';const ex=await vis(p,mb);
  if(ex)await p.click(mb);else{console.log('-- menu del telefono non visibile in cima, clic via script');await p.evaluate(s=>document.querySelector(s).click(),mb)}
  await p.waitForTimeout(900);const top=await p.evaluate(()=>Math.round(document.getElementById('quando').getBoundingClientRect().top));
  ok(await vis(p,'#quando .gt-qy')&&top<300,`tel menu «Quando»: apre la sezione e ci porta (top ${top})`);await close()}
 // bottone della prima schermata
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await p.click('header.hero .gt-hq');await p.waitForTimeout(900);
 ok(await vis(p,'#quando .gt-qy'),`${nm}: il bottone «Quando andare?» della prima schermata la apre`);await close();
 // link nel testo del regalo: finestra con il contenuto intero
 const lk=await p.evaluate(()=>{const L=[...document.querySelectorAll('a[href="#quando"]')].filter(a=>!a.closest('nav,.gt-ix,.gt-mnav,#quando,#peek'));const a=L.find(a=>a.getBoundingClientRect().height>0)||L[0];if(!a)return null;a.scrollIntoView({block:'center'});a.setAttribute('data-tq','1');return a.textContent.slice(0,40)});
 if(lk){await p.waitForTimeout(300);if(await vis(p,'[data-tq]'))await p.click('[data-tq]');else{console.log('-- link non visibile, clic via script');await p.evaluate(()=>document.querySelector('[data-tq]').click())}await p.waitForTimeout(900);
  const pk=await p.evaluate(()=>{const d=document.getElementById('peek');const y=d&&d.querySelector('.gt-qy');return {open:!!(d&&d.open),qy:!!y&&y.getBoundingClientRect().height>0,tg:!!d&&[...d.querySelectorAll('.cz-qtg')].some(x=>x.getBoundingClientRect().height>0)}});
  ok(pk.open&&pk.qy&&!pk.tg,`${nm}: link «${lk}» apre la finestra con l'anno intero, senza bottone ${JSON.stringify(pk)}`);
  await p.keyboard.press('Escape');await p.waitForTimeout(400);ok(await vis(p,'#quando .gt-qy'),`${nm}: e la sezione è aperta anche nella pagina`);await close()}
 else ok(false,`${nm}: nessun link #quando nel testo visibile`);
 // indirizzo con #quando
 await p.goto('about:blank');await p.goto(U.split('#')[0]+'#quando');await p.waitForTimeout(2000);ok(await vis(p,'#quando .gt-qy'),`${nm}: aprendo l'indirizzo …#quando la sezione è aperta`);
 await close();await p.evaluate(()=>{location.hash='';});await p.waitForTimeout(200);await p.evaluate(()=>{location.hash='quando'});await p.waitForTimeout(700);ok(await vis(p,'#quando .gt-qy'),`${nm}: cambiando l'indirizzo in #quando si apre`);
 // la tastiera
 await close();await p.focus('#quando .cz-qtg');await p.keyboard.press('Enter');await p.waitForTimeout(400);ok(await vis(p,'#quando .gt-qy'),`${nm}: tastiera: Invio su «Apri» riapre`);
 await p.screenshot({path:require('os').tmpdir()+`/czq_${nm}_aperta.png`});
 ok(!pe.length,`${nm} nessun errore ${JSON.stringify(pe)}`);await c.close()}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
