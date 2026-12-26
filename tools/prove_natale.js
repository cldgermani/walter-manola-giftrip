// Prove d'uso del 24/12/2026 (REGOLE §0: 10-15 prove, come una persona vera, telefono e PC). Uso: node tools/prove_natale.js URL [cartella immagini]
// Le prove 5, 6, 7 e 9 sono fisse: link esterni in una scheda nuova (D-42) e «Copia il link» sul telefono.
const {chromium,devices}=require('playwright');const U=(process.argv[2]||'http://127.0.0.1:8791/index.html').split('#')[0],D=process.argv[3]||require('os').tmpdir();
const locale=/127\.0\.0\.1|localhost/.test(U);let ko=0;const out={};
(async()=>{const b=await chromium.launch();
await Promise.all([['pc',{viewport:{width:1366,height:768}}],['tel',{...devices['Pixel 7']}]].map(async([n,o])=>{const L=out[n]=[];const ok=(k,c,m)=>{L.push(`${c?'ok':'NO'}  ${n} · ${k}. ${m}`);if(!c)ko++};
 const fuori=c=>c.route(u=>u.hostname!==new URL(U).hostname,r=>r.fulfill({status:200,contentType:'text/html',body:'esterno'}));
 const c=await b.newContext({...o,acceptDownloads:true,permissions:['clipboard-read','clipboard-write']});await fuori(c);const p=await c.newPage();p.setDefaultTimeout(8000);const e=[];p.on('pageerror',x=>e.push(x.message));
 const W=ms=>p.waitForTimeout(ms),sh=x=>p.screenshot({path:`${D}/${n}_${x}.png`});const tocca=l=>n==='tel'?l.tap():l.click();
 const vis=s=>p.locator(s+':visible').first();
 const fuoriDa=async(l)=>{const y=await p.evaluate(()=>scrollY);const [q]=await Promise.all([c.waitForEvent('page',{timeout:6000}).catch(()=>null),tocca(l)]);const r=await p.evaluate(()=>({o:document.getElementById('peek').open,y:scrollY,h:location.pathname}));const u=q?q.url():'';if(q)await q.close();return !!q&&r.h===new URL(U).pathname&&Math.abs(r.y-y)<3?{o:r.o,u}:null};
 try{
 // 1
 await p.goto(U);await W(1200);const pac=await p.$('#gs .gs-btn');await tocca(p.locator('#gs .gs-btn'));await W(7000);ok(1,!!pac&&!(await p.$('#gs')),'il regalo si scarta');await sh('01_lettera');
 ok(1,await vis('.gx-act').isVisible(),'la lettera si legge, con «Tre notti a FonteAntica»');
 // 2
 await tocca(p.locator('.rt button[data-t="2"]'));await W(700);
 ok(2,(await p.locator('.cu-num:visible').evaluateAll(a=>a.map(x=>x.getAttribute('href')).join()))==='tel:+393275679456,tel:+393487356565','«Come si usa»: i numeri di Paolo e di Gaia sono pronti da chiamare');await p.locator('.cu-v').first().scrollIntoViewIfNeeded();await W(400);await sh('02_come_si_usa');
 // 3, 4, 5
 for(const [k,id,t] of [[3,'gift-fonte','FonteAntica'],[4,'gift-rafting','rafting']]){
  if(k===3){await tocca(p.locator('.rt button[data-t="1"]'));await W(700)}
  await tocca(vis(`a[href="#${id}"]`));await W(700);
  const r=await p.evaluate(()=>{const d=document.querySelector('#peek .dlb');const i=d.querySelector('.gimg');return {o:document.getElementById('peek').open,i:i&&i.complete&&i.naturalWidth>0?i.getAttribute('src'):'',q:d.querySelectorAll('blockquote').length,tx:/Kneipp|piccolo extra/.test(d.textContent)?'vecchi':'ok',st:/La strada/.test(d.textContent),v:/Google 4,8|Booking 9,1|Staff 9,8|907 foto/.test(d.textContent)}});
  ok(k,r.o&&r.i&&r.q===3&&!r.v&&(k!==3||(r.i==='fonteantica_sera.jpg'&&r.tx==='ok'&&r.st)),`scheda ${t}: foto ${r.i}, ${r.q} frasi degli ospiti, voti ${r.v?'ANCORA PRESENTI':'nessuno'}`);await sh('0'+k+'_scheda');
  const l=p.locator('#peek a:has-text("Foto e recensioni Google")');await l.scrollIntoViewIfNeeded();await W(300);await sh('0'+k+'_recensioni');const f=await fuoriDa(l);ok(5,f&&f.o,`${t}: le recensioni si aprono a parte, la scheda resta aperta`);
  await tocca(p.locator('#peek .dlx').first());await W(500)}
 // 6
 {const a=vis('#cibo a[href="#r-ida"], #mangiare a[href="#r-ida"]');await a.scrollIntoViewIfNeeded();await W(500);const y=await p.evaluate(()=>scrollY);await tocca(a);await W(500);const f=await fuoriDa(p.locator('#peek a[target=_blank]:visible').first());await tocca(p.locator('#peek .dlx').first());await W(500);
  ok(6,f&&f.o&&Math.abs(await p.evaluate(()=>scrollY)-y)<3,'ristorante: link a parte, poi «Indietro» riporta nello stesso punto')}
 // 7
 for(const [h,rx] of [['#tk-macereto',/wikiloc/],['#giro-1',/google\.com\/maps/]]){await p.evaluate(h=>{[...document.querySelectorAll(`a[href="${h}"]`)].find(a=>!a.closest('dialog')).click()},h);await W(500);
  const l=p.locator('#peek a[target=_blank]');const n2=await l.count();let f=null;for(let i=0;i<n2;i++){if(rx.test(await l.nth(i).getAttribute('href'))&&await l.nth(i).isVisible()){f=await fuoriDa(l.nth(i));break}}ok(7,f&&f.o,`${h}: ${rx.source.replace(/\\/g,'')} a parte, scheda aperta`);
  if(h==='#giro-1'){const [d]=await Promise.all([p.waitForEvent('download'),tocca(p.locator('#peek a[href$=".gpx"]:visible').first())]);ok(7,/\.gpx$/.test(d.suggestedFilename()),'GPX scaricato: '+d.suggestedFilename())}
  await tocca(p.locator('#peek .dlx').first());await W(400)}
 // 8
 for(let i=0;i<4;i++){const g=p.locator('.card.pg').nth(i).locator('.pgdb,.pgr').first();await g.scrollIntoViewIfNeeded();await tocca(g);await W(700);const r=await p.evaluate(()=>{const v=document.getElementById('pov');return {o:!v.hidden,m:v.querySelectorAll('a[href*="google.com/maps"]').length,s:[...v.querySelectorAll('a[href^="http"]')].filter(a=>a.target!=='_blank').length,t:v.querySelectorAll('a[href^="tel:"]').length}});
  ok(8,r.o&&r.m>0&&r.t>0&&!r.s,`Proposta ${i+1}: la giornata si legge, ${r.m} link alle mappe tutti a parte, ${r.t} numeri da chiamare`);if(!i)await sh('08_giornata');await tocca(p.locator('#pov .ovx, #pov .dlx, #pov [data-gtb]').locator('visible=true').first());await W(500)}
 // 9
 if(n==='tel'){await tocca(p.locator('.gt-mnav [data-m="pc"]'));await W(1200);const m=decodeURIComponent(await p.locator('.tr-pxm').getAttribute('href'));await tocca(p.locator('.tr-pxc'));await W(400);const cl=await p.evaluate(()=>navigator.clipboard.readText());
  ok(9,m.startsWith('mailto:?')&&m.includes(U.replace(/index\.html$/,''))&&U.startsWith(cl.replace(/index\.html$/,''))&&/Copiato/.test(await p.textContent('.tr-pxs')),'email in bozza e «Copia il link»: '+cl);await sh('09_copia')}
 // 10
 else{await p.evaluate(()=>document.getElementById('componi').scrollIntoView());await W(500);for(let i=0;i<4;i++){const s=await p.evaluate(()=>{const S=__CMP.sel();const i=S.findIndex(x=>!x);if(i<0)return '';const b=[...document.querySelectorAll('#cms-'+i+' .csel')].find(b=>b.getClientRects().length&&!b.disabled&&!b.closest('.off'));return b?(b.scrollIntoView({block:'center'}),b.click(),b.dataset.k):''});await W(700)}
  const s=await p.evaluate(()=>__CMP.sel().join());await sh('10_composto');await p.reload();await W(1800);ok(10,s.split(',').filter(Boolean).length===4&&s===await p.evaluate(()=>__CMP.sel().join()),'viaggio composto di 4 giorni, ritrovato dopo aver ricaricato: '+s)}
 // 11
 {const c2=await b.newContext(o);await fuori(c2);await c2.addInitScript(()=>{window.print=()=>{window.__pr=(window.__pr||0)+1}});const q=await c2.newPage();q.on('pageerror',x=>e.push(x.message));await q.goto(U+'#viaggio-wm16ej-270610');await q.waitForTimeout(2500);const r=await q.evaluate(()=>({v:document.documentElement.classList.contains('gt-vm'),g:document.querySelectorAll('#gt-v details.gt-vd').length,s:[...document.querySelectorAll('#gt-v a[href^="http"]')].filter(a=>a.host!==location.host&&a.host!=='cldgermani.github.io'&&a.target!=='_blank').length}));
  const pdf=q.locator('#gt-v [data-v="pdf"], #gt-v [data-v="print"]').first();let st=false;if(await pdf.count()){await pdf.evaluate(x=>x.click());await q.waitForTimeout(2600);st=await q.evaluate(()=>window.__pr>0)}
  ok(11,r.v&&r.g===4&&!r.s&&st,`pagina del viaggio da un altro dispositivo: ${r.g} giornate, ${r.s} link che chiudono la pagina, PDF ${st?'parte':'NON parte'}`);await q.screenshot({path:`${D}/${n}_11_viaggio.png`});await c2.close()}
 // 12
 {/* dopo aver ricaricato il pacco si ripresenta: si scarta di nuovo */if(await p.$('#gs')){await tocca(p.locator('#gs .gs-btn'));await W(7000)}await p.evaluate(()=>scrollTo(0,0));await tocca(p.locator('.rt button[data-t="3"]'));await W(600);await p.fill('#vpw','parola-sbagliata');await tocca(p.locator('.vlf button'));await W(4000);ok(12,await p.evaluate(()=>document.querySelector('.vlok').hidden),'password sbagliata: i voucher restano chiusi («'+(await p.textContent('.vlmsg')).trim()+'»)');await sh('12_voucher')}
 }catch(x){ok('ERRORE',false,x.message.split('\n').slice(0,3).join(' '))}
 ok('JS',!e.length,'errori JavaScript: '+JSON.stringify(e));await c.close()}));
console.log(out.pc.concat(out.tel).join('\n'));console.log('errori '+(ko?'['+ko+']':'[]'));await b.close();process.exit(ko?1:0)})();
