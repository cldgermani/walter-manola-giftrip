// Solo lettura: finestre, indietro, pila. Nessun link esterno viene aperto davvero.
const {chromium}=require('playwright');const U=process.argv[2];
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});
await c.route(u=>u.hostname!==new URL(U).hostname,r=>r.fulfill({status:200,contentType:'text/html',body:'esterno'}));
const p=await c.newPage();p.setDefaultTimeout(6000);const W=ms=>p.waitForTimeout(ms);
await p.goto(U);await W(500);await p.evaluate(()=>{for(const k of ['gs-mai','gx-open','rg-min'])localStorage.setItem(k,'1')});
const st=()=>p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].map(d=>d.id+' «'+((d.querySelector('h2,h3,b')||{}).textContent||'').trim().slice(0,50)+'» '+d.innerText.length+' car.');const v=document.getElementById('pov');if(v&&!v.hidden)d.push('pov «'+v.innerText.trim().slice(0,60).replace(/\n/g,' ')+'»');return d.join(' + ')||'nessuna finestra'});
const fresh=async h=>{await p.goto('about:blank');await p.goto(U+(h||''));await W(1800)};
const t=async(n,f)=>{try{console.log(n,'→',await f())}catch(e){console.log(n,'→ ERRORE',e.message.split('\n')[0])}};
const cl=async(sel)=>{const l=p.locator(sel).first();await l.evaluate(e=>{let d=e.closest('details');while(d){d.open=true;d=d.parentElement.closest('details')};e.scrollIntoView({block:'center'})});await W(400);await l.click();await W(900);return st()};
const ind=async()=>{await p.goBack();await W(900);return st()};
await fresh();
await t('1 dove>Norcia',()=>cl('button.dsi[data-id="norcia"]'));await t('  indietro',ind);
await t('2 giro in linea>Norcia',()=>cl('#moto a.gt-rr[href="#pl-norcia"], a.gt-rr[href="#pl-norcia"]'));await t('  indietro',ind);
await t('3 quando>Norcia',()=>cl('#quando a.rnt[href="#pl-norcia"], a.rnt[href="#pl-norcia"]'));await t('  indietro',ind);
await t('4 programma>giorno 1',()=>cl('.pgdb'));await t('  indietro',ind);
await t('5 luoghi>«In sella» in breve: candidati',()=>p.evaluate(()=>[...document.querySelectorAll('a[href^="#pp-"],a[href^="#pg-"],a[href*="sella"],a[href*="moto"],a[href^="#prop"]')].slice(0,8).map(x=>x.outerHTML.slice(0,140)+' in '+(x.closest('[id]')||{}).id).join('\n     ')));
await t('6 sentiero>Quando andare',()=>cl('#tk-2 a[href="#quando"], a[href="#quando"].x, details a[href="#quando"]'));await t('  indietro',ind);
await fresh();
await t('7 pila: ristorante',()=>cl('a.gt-rr[href="#r-ida"]'));
await t('   nella finestra i link',()=>p.evaluate(()=>[...document.querySelectorAll('dialog[open] a[href^="#"]')].map(a=>a.getAttribute('href')).join(' ')));
await t('   >giro',()=>cl('dialog[open] a[href^="#giro-"]'));
await t('   >di nuovo Mamma Ida',()=>cl('dialog[open] a[href="#r-ida"]'));
for(let i=1;i<=4;i++)await t('   indietro '+i,ind);
await b.close()})()
