// Solo lettura: per ogni scheda del sito online, i link «Collegati» che mostra. Più: pila con ritorno sulla stessa scheda, clic senza effetto.
const {chromium}=require('playwright');const U=process.argv[2];
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});
await c.route(u=>u.hostname!==new URL(U).hostname,r=>r.fulfill({status:200,contentType:'text/html',body:'esterno'}));
const p=await c.newPage();const W=ms=>p.waitForTimeout(ms);
await p.goto(U);await p.evaluate(()=>{for(const k of ['gs-mai','gx-open','rg-min'])localStorage.setItem(k,'1')});await p.reload();await W(1800);
const ids=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(x=>/^(r|tk|giro|pl|ev|gift)-/.test(x)))]);
const J=()=>p.evaluate(()=>{const d=document.getElementById('peek');if(!d)return {aperta:false,titolo:'(uscito dal sito)',link:[],proposte:[]};return {aperta:d.open,titolo:((d.querySelector('h2,h3')||{}).textContent||'').trim(),link:[...new Set([...d.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)))],proposte:[...new Set([...d.querySelectorAll('.prgb')].map(b=>+b.dataset.p))],fuori:[...new Set([...d.querySelectorAll('a[href]')].filter(a=>a.host!==location.host||!/^http/.test(a.protocol)).map(a=>/^tel|^mailto/.test(a.protocol)||/wa\.me/.test(a.host)?'telefono':/google|goo\.gl/.test(a.host)?'mappe':/komoot/.test(a.host)?'komoot':'altri siti'))],gpx:!!d.querySelector('a[href$=".gpx"]')}});
const apri=async id=>{await p.evaluate(id=>{const a=document.createElement('a');a.href='#'+id;a.textContent='x';a.id='_t';document.querySelector('main,body').append(a);a.click();a.remove()},id);await W(250);return J()};


const P={};const col=q=>p.evaluate(q=>[...new Set([...document.querySelectorAll(q+' a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(x=>x))],q);
for(let i=0;i<4;i++){const L=new Set();for(let g=1;g<5;g++){await p.evaluate(([i,g])=>openP(i,g),[i,g]);await W(300);(await col('#pov')).forEach(x=>L.add(x))}P[i]=[...L];await p.evaluate(()=>{const x=document.querySelector('#pov .ovx');x&&x.click()});await W(400)}
console.log(JSON.stringify(P));const eu=await apri('pl-eutizio');console.log('eutizio',JSON.stringify(eu));await p.keyboard.press('Escape');await W(300);
const n=await p.evaluate(()=>[...document.querySelectorAll('[href="#pl-eutizio"],[data-id="eutizio"],[id="pl-eutizio"]')].map(e=>e.outerHTML.slice(0,90)));console.log(n);
const st=async()=>{const j=await J();return j.aperta?j.titolo:(j.titolo[0]==='('?j.titolo:'chiusa')};const cl=async h=>{const n=await p.evaluate(h=>{const a=document.querySelector('#peek a[href="'+h+'"]');if(a)a.click();return !!a},h);await W(700);return (n?'':'LINK ASSENTE ')+await st()};
console.log('PILA',await (async()=>{const r=[];await apri('r-ida');await W(500);r.push(await st());r.push(await cl('#r-taverna'));r.push(await cl('#r-ida'));for(let i=0;i<3;i++){await p.evaluate(()=>history.back()).catch(()=>{});await W(700);r.push('ind '+await st().catch(()=>'uscito'))}return r.join(' > ')})());

await p.goto('about:blank');await p.goto(U+'#viaggio-wm147g');await W(1800);const pv=await col('#gt-v');console.log('pagviaggio',JSON.stringify(pv));
const f=JSON.parse(require('fs').readFileSync('misura_20261224.json'));f.proposte=P;f.schede['pl-eutizio']=eu;f.pagina_viaggio=pv;require('fs').writeFileSync('misura_20261224.json',JSON.stringify(f,null,1));await b.close()})()
