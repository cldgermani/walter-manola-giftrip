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
const jc=async sel=>{const n=await p.evaluate(s=>{const a=[...document.querySelectorAll(s)].filter(x=>x.offsetParent);if(!a.length)return 0;a[0].scrollIntoView({block:'center'});a[0].click();return a.length},sel);await W(1000);return n+' trovati; '+await st()};
await fresh();
await t('luoghi>proposta in breve',()=>jc('a.lk[href="#prg-moto"]'));await t('  indietro',ind);
await fresh();
await t('A giro (da Quando)',()=>jc('#quando a[href^="#giro-1"], a.rnt[href="#giro-1"], a[href="#giro-1"]'));
await t('B >Mamma Ida',()=>jc('dialog[open] a[href="#r-ida"]'));
await t('  link interni in B',()=>p.evaluate(()=>[...document.querySelectorAll('dialog[open] a[href^="#"]')].map(a=>a.getAttribute('href')).join(' ')));
await t('C >giro di nuovo',()=>jc('dialog[open] a[href="#giro-1"]'));
for(let i=1;i<=4;i++)await t('  indietro '+i,ind);
for(const h of ['#apri-classico','#viaggio-wm147g','#pl-norcia','#giro-1','#r-guaita']){await t('indirizzo '+h,async()=>{await fresh(h);return (await st())+' | pagina viaggio: '+await p.evaluate(()=>document.documentElement.classList.contains('gt-vm'))+' | aperto in linea: '+await p.evaluate(h=>{const e=document.getElementById(h.slice(1));const d=e&&(e.matches('details')?e:e.querySelector('details')||e.closest('details'));return d?d.open:'-'},h)})}
// browser pulito: la prima visita, con il regalo ancora da scartare
{const c2=await b.newContext({viewport:{width:1440,height:900}});const q=await c2.newPage();for(const h of ['#apri-classico','#viaggio-wm147g']){await q.goto('about:blank');await q.goto(U+h);await q.waitForTimeout(2500);console.log('prima visita '+h,'→',await q.evaluate(()=>{const v=document.getElementById('pov');return 'regalo da scartare: '+!!document.getElementById('gs')+', proposta aperta: '+!!(v&&!v.hidden)+', pagina viaggio: '+document.documentElement.classList.contains('gt-vm')}))}}
await b.close()})()
