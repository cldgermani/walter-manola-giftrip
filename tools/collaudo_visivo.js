// Collaudo «come lo vede una persona» (21/12/2026, dopo i bug trovati da Claudio):
//  1. ogni link interno della pagina del viaggio e del programma fa qualcosa (il «🔒 I vostri due voucher» non faceva nulla)
//  2. nella giornata la colonna dell'orario (fascia e icona) non finisce sul testo, in tutte le giornate e a più larghezze
//  3. ogni bottone GPX visibile, in ogni punto dove compare un giro, scarica davvero un file GPX
//  4. ogni momento di ogni giornata ha la sua icona
// Uso: node tools/collaudo_visivo.js URL   → righe «ok»/«NO» e «errori [...]»
const {chromium,devices}=require('playwright');const fs=require('fs');
const U=process.argv[2];
(async()=>{const b=await chromium.launch();const R=[];const ok=(n,c)=>R.push((c?'ok  ':'NO  ')+n);const errs=[];
const V=['classico:0','classico:1','moto:2','extra:1'];
const fresh=async(opt)=>{const c=await b.newContext({...opt,acceptDownloads:true});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);
 await p.evaluate(v=>{['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'));localStorage.setItem('wm_viaggio',JSON.stringify({s:v}))},V);await p.reload();await p.waitForTimeout(1800);await p.evaluate(()=>{window.print=()=>{}});return {c,p}};
const viaggio=async p=>{await p.evaluate(()=>__shareTrip());await p.waitForTimeout(700);await p.evaluate(()=>document.querySelector('dialog.pdlg[open] [data-sp="pdf"]').click());await p.waitForTimeout(2500)};
const programma=async p=>{await p.evaluate(()=>{const b=document.querySelector('#cpd .cpdBk')||document.getElementById('cmpgo');b.click()});await p.waitForTimeout(1200)};
const DEV=[['PC',{viewport:{width:1366,height:768}}],['telefono',{...devices['Pixel 7']}]];
for(const [dev,opt] of DEV){
 // 1. link interni
 const snap=p=>p.evaluate(()=>({h:location.hash,y:Math.round(scrollY),vm:document.documentElement.classList.contains('gt-vm'),d:[...document.querySelectorAll('dialog[open]')].map(x=>x.id||x.className).join(','),pov:!document.getElementById('pov').hidden,det:[...document.querySelectorAll('details[open]')].length}));
 for(const [nm,go,root] of [['pagina del viaggio',viaggio,'#gt-v'],['programma',programma,'#pov']]){
  let {c,p}=await fresh(opt);await go(p);const H=await p.evaluate(r=>[...new Set([...document.querySelectorAll(r+' a[href^="#"]')].filter(a=>a.getAttribute('href').length>1&&a.getClientRects().length).map(a=>a.getAttribute('href')))],root);
  const morti=[];for(const h of H){await c.close();({c,p}=await fresh(opt));await go(p);
   const vis=await p.evaluate(([r,h])=>{const a=[...document.querySelectorAll(r+' a[href="'+h+'"]')].find(a=>a.getClientRects().length);if(!a)return false;a.scrollIntoView({block:'center'});return true},[root,h]);if(!vis)continue;
   const s0=await snap(p);await p.evaluate(([r,h])=>[...document.querySelectorAll(r+' a[href="'+h+'"]')].find(a=>a.getClientRects().length).click(),[root,h]);await p.waitForTimeout(900);
   if(JSON.stringify(s0)===JSON.stringify(await snap(p)))morti.push(h)}
  ok(`${dev} · ${nm}: ${H.length} link interni cliccati, nessuno che non fa nulla ${JSON.stringify(morti)}`,H.length>5&&!morti.length);await c.close()}
 // 3. GPX
 const R3=[];const prova=async(p,dove,sel)=>{const n=await p.evaluate(s=>[...document.querySelectorAll(s)].filter(a=>/gpx/i.test(a.textContent)&&a.getClientRects().length).length,sel);if(!n)R3.push(dove+': nessun bottone');
  for(let i=0;i<n;i++){try{const [d]=await Promise.all([p.waitForEvent('download',{timeout:5000}),p.evaluate(([s,i])=>{const a=[...document.querySelectorAll(s)].filter(a=>/gpx/i.test(a.textContent)&&a.getClientRects().length)[i];a.scrollIntoView({block:'center'});a.click()},[sel,i])]);
   const x=fs.readFileSync(await d.path(),'utf8');if(!(/<gpx[\s>]/.test(x)&&/<trkpt|<rtept|<wpt/.test(x)))R3.push(dove+': file non GPX')}catch(e){R3.push(dove+' n. '+(i+1)+': nessun download')}}return n};
 let {c,p}=await fresh(opt);let tot=0;
 await p.evaluate(()=>document.getElementById('giro-2').scrollIntoView());tot+=await prova(p,'sezione In moto','#giro-2 a');
 await p.evaluate(()=>showDay(2,'moto:2'));await p.waitForTimeout(900);tot+=await prova(p,'giornata','#cmpdlg a');
 await p.evaluate(()=>{const a=[...document.querySelectorAll('#cmpdlg a')].find(a=>/Scheda completa/.test(a.textContent)&&/giro-2/.test(a.getAttribute('href')||''));a&&a.click()});await p.waitForTimeout(1200);tot+=await prova(p,'scheda completa','#peek a');
 await c.close();({c,p}=await fresh(opt));await programma(p);await p.evaluate(()=>{const t=[...document.querySelectorAll('#pov .ovtabs button')].find(b=>/Giorno 3/.test(b.textContent));t&&t.click()});await p.waitForTimeout(800);tot+=await prova(p,'programma','#pov a');
 await c.close();({c,p}=await fresh(opt));await viaggio(p);await p.evaluate(()=>document.querySelectorAll('#gt-v details').forEach(d=>d.open=true));await p.waitForTimeout(500);tot+=await prova(p,'pagina del viaggio','#gt-v a');
 ok(`${dev} · GPX: ${tot} bottoni cliccati (sezione, giornata, scheda completa, programma, pagina del viaggio), tutti scaricano un GPX ${JSON.stringify(R3)}`,tot>=8&&!R3.length);await c.close()}
// 2. e 4. colonna dell'orario e icone, tutte le giornate
for(const w of ['tel',1236,1920]){const {c,p}=await fresh(w==='tel'?{...devices['Pixel 7']}:{viewport:{width:w,height:900}});const keys=await p.evaluate(()=>__CMP.OPT.map(o=>o.k));const over=[],senza=[];
 for(const k of keys){await p.evaluate(k=>showDay(1,k),k);await p.waitForTimeout(300);
  const r=await p.evaluate(()=>[...document.querySelectorAll('#cmpdlg .cdb li>.gt-t')].map(t=>{const d=t.nextElementSibling;const tl=t.getBoundingClientRect().left;const dl=d.getBoundingClientRect().left;
   const m=(txt,pe)=>{const cl=document.createElement('span');const cs=getComputedStyle(t,pe);cl.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:'+cs.font+';padding:'+cs.padding;cl.textContent=txt;document.body.appendChild(cl);const x=cl.getBoundingClientRect().width;cl.remove();return x};
   const rg=document.createRange();rg.selectNodeContents(t.firstChild||t);const w=Math.max(m(t.dataset.mzi||'','::before'),m((t.dataset.fi||'')+' '+(t.dataset.fl||''),'::after'),rg.getBoundingClientRect().width);
   return {t:t.textContent.trim(),o:Math.round(tl+w-dl),mz:!!t.dataset.mz}}));
  r.forEach(x=>{if(x.o>-4)over.push(k+' '+x.t);if(!x.mz)senza.push(k+' '+x.t)});await p.keyboard.press('Escape');await p.waitForTimeout(150)}
 ok(`${w} · giornate (${keys.length}): fascia e icona sotto l'orario non toccano il testo ${JSON.stringify(over)}`,keys.length===14&&!over.length);
 ok(`${w} · ogni momento di ogni giornata ha la sua icona ${JSON.stringify(senza)}`,!senza.length);await c.close()}
console.log(R.join('\n'));console.log('errori',JSON.stringify(errs));await b.close();process.exit(R.some(r=>r.startsWith('NO'))||errs.length?1:0)})();
