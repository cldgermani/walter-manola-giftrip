// Solo lettura: ogni indirizzo #… aperto da fuori, in un browser pulito a cui il regalo è già stato scartato. Dice se si apre la scheda giusta.
const {chromium}=require('playwright');const fs=require('fs');const U=process.argv[2];const f=JSON.parse(fs.readFileSync('misura_20261224.json'));
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});
await c.route(u=>u.hostname!==new URL(U).hostname,r=>r.abort());
const p0=await c.newPage();await p0.goto(U);await p0.evaluate(()=>{for(const k of ['gs-mai','gx-open','rg-min'])localStorage.setItem(k,'1')});await p0.close();
const L=[...Object.keys(f.schede).filter(x=>x!=='quando'),'apri-classico','apri-cime','apri-moto','apri-lento','quando','programma','componi','dove-prenotare','moto','trekking','mangiare','luoghi','dove','regalo','come-usare','voucher-lock'];const R={};
await Promise.all([0,1,2].map(async()=>{const p=await c.newPage();while(L.length){const h=L.shift();await p.goto('about:blank');await p.goto(U+'#'+h,{waitUntil:'load'});await p.waitForTimeout(1200);
 R[h]=await p.evaluate(h=>{const d=[...document.querySelectorAll('dialog[open]')].pop();const v=document.getElementById('pov');const e=document.getElementById(h);const r=e&&e.getBoundingClientRect();return {finestra:d?((d.querySelector('h2,h3')||{}).textContent||'').trim():v&&!v.hidden?'proposta':null,in_vista:!!(r&&r.height&&r.top<innerHeight&&r.bottom>0),y:Math.round(scrollY)}},h)}await p.close()}));
f.indirizzi=R;fs.writeFileSync('misura_20261224.json',JSON.stringify(f,null,1));for(const k in R)console.log(k,JSON.stringify(R[k]));await b.close()})()
