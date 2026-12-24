// Proposta B (21/12): il copilota propone di mandarsi il link appena salvato, ricorda il link su un browser vuoto, preferiti in «Come si usa» e nella pagina del viaggio. Uso: node tools/collaudo_salva.js URL [prefisso immagini]
// Proposta B: prove e immagini sul sito completo
const {chromium}=require('playwright');const U=process.argv[2],T=process.argv[3]||require('os').tmpdir()+'/salva';let err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
(async()=>{const b=await chromium.launch();
for(const [nm,vp] of [['pc',{viewport:{width:1366,height:768}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
 const c=await b.newContext({...vp,permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
 const prep=async s=>{await p.goto(U);await p.evaluate(s=>{localStorage.clear();['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'));if(s)localStorage.setItem('wm_viaggio',JSON.stringify({s,d:'2027-06-10'}))},s);await p.reload();await p.waitForTimeout(2000)};
 const openCp=async()=>{if(nm==='tel'){await p.tap('#cpd');await p.waitForTimeout(1000);const o=await p.$('#cpd .pp3o >> visible=true');if(o){await o.tap();await p.waitForTimeout(900)}}};
 const shotCpd=async f=>{const h=await p.evaluate(()=>{const d=document.getElementById('cpd');d.style.maxHeight='none';d.style.overflow='visible';return d.scrollHeight});await p.setViewportSize({width:vp.viewport.width,height:Math.max(vp.viewport.height,h+140)});await p.waitForTimeout(500);await (await p.$('#cpd')).screenshot({path:f});await p.setViewportSize(vp.viewport);await p.evaluate(()=>{const d=document.getElementById('cpd');d.style.maxHeight='';d.style.overflow=''})};
 // D-36 (21/12): sul telefono il copilota non c'è; restano la finestra di condivisione e la pagina del viaggio
 if(nm==='tel'){await prep(['classico:0','moto:1','extra:4','lento:3']);ok(await p.evaluate(()=>!document.getElementById('cpd').getClientRects().length),'tel il copilota non si vede');
  await p.evaluate(()=>__shareTrip());await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('dialog[open] .hs-rule')),'tel finestra: la regola in cima');await p.keyboard.press('Escape');
  await p.goto(U+'#viaggio-wm16ej-270610');await p.waitForTimeout(2500);ok(await p.evaluate(()=>/preferiti/.test((document.querySelector('#gt-v .vshs')||{}).textContent||'')),'tel pagina del viaggio: preferiti in «Salvatela sul telefono»');
  ok(!pe.length,'tel nessun errore nella pagina '+JSON.stringify(pe));await c.close();continue}
 // browser vuoto
 await prep(null);await openCp();
 ok(await p.evaluate(()=>!!document.querySelector('#cpd .hs-vuoto')),nm+' browser vuoto: il copilota ricorda il link');await shotCpd(`${T}_${nm}_vuoto.png`);
 // Come si usa
 {const el=await p.$('.cpz-cu .cpz-fin');ok(await p.evaluate(()=>/preferiti/.test(document.querySelector('.cpz-cu .hs-nonp').textContent)),nm+' Come si usa: riquadro con i preferiti');const bb=await el.boundingBox();await p.setViewportSize({width:vp.viewport.width,height:Math.ceil(bb.height)+300});await el.scrollIntoViewIfNeeded();await p.waitForTimeout(500);await el.screenshot({path:`${T}_${nm}_cu.png`});await p.setViewportSize(vp.viewport)}
 // salvataggio
 const S=['classico:0','moto:1','extra:4','lento:3'];await prep(S);await openCp();
 ok(await p.evaluate(()=>!document.querySelector('#cpd .hs-vuoto')&&!document.querySelector('#cpd .hs-snd')),nm+' con un viaggio non salvato: niente avvisi');
 await p.click('#cpd [data-hs="save"]');await p.waitForTimeout(800);
 const sn=await p.evaluate(()=>{const x=document.querySelector('#cpd .hs-snd');if(!x)return null;const a=[...x.querySelectorAll('a')].map(a=>decodeURIComponent(a.href));return {a,t:x.innerText}});
 ok(sn&&sn.a.length===2&&sn.a.every(h=>/#viaggio-wm16ej-270610/.test(h))&&/^mailto:/.test(sn.a[0])&&/wa\.me/.test(sn.a[1]),nm+' dopo «Salva»: Email e WhatsApp con il link della pagina del viaggio '+JSON.stringify(sn&&sn.a.map(x=>x.slice(0,60))));
 await shotCpd(`${T}_${nm}_save.png`);
 await p.waitForTimeout(4500);ok(await p.evaluate(()=>!!document.querySelector('#cpd .hs-snd')),nm+' il riquadro resta dopo 4 secondi');
 await p.click('#cpd .hs-snd [data-hs="copy"]');await p.waitForTimeout(500);
 const cm=await p.evaluate(()=>(document.querySelector('#cpd .hs-cm')||{}).textContent||'');ok(/copiato|a mano/i.test(cm),nm+' Copia il link: '+cm);
 const clip=await p.evaluate(()=>navigator.clipboard.readText().catch(()=>''));ok(!clip||/#viaggio-wm16ej-270610$/.test(clip),nm+' negli appunti: '+clip);
 // cambiando il viaggio sparisce
 await p.evaluate(()=>{__CMP.load(['lento:0','moto:1','extra:4','lento:3'],'2027-06-10')});await p.waitForTimeout(800);
 ok(await p.evaluate(()=>!document.querySelector('#cpd .hs-snd')),nm+' cambiato il viaggio: il riquadro sparisce');
 await p.click('#cpd [data-hs="save"]');await p.waitForTimeout(800);ok(await p.evaluate(()=>/Mandatevelo di nuovo/.test((document.querySelector('#cpd .hs-snd')||{}).textContent||'')),nm+' salvato dopo una modifica: «Mandatevelo di nuovo»');
 // refresh: niente riquadro, niente avviso vuoto (c'è un viaggio salvato)
 await p.reload();await p.waitForTimeout(2000);await openCp();ok(await p.evaluate(()=>!document.querySelector('#cpd .hs-snd')&&!document.querySelector('#cpd .hs-vuoto')),nm+' dopo il refresh: niente riquadro né avviso');
 // finestra di condivisione
 await p.evaluate(()=>__shareTrip());await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('dialog[open] .hs-rule')),nm+' finestra: la regola in cima');
 {const dh=await p.evaluate(()=>document.querySelector('dialog.pdlg[open] .rsb').scrollHeight);await p.setViewportSize({width:vp.viewport.width,height:Math.max(vp.viewport.height,dh+80)});await p.waitForTimeout(400);await (await p.$('dialog.pdlg[open]')).screenshot({path:`${T}_${nm}_share.png`});await p.setViewportSize(vp.viewport)}
 await p.keyboard.press('Escape');
 // pagina del viaggio: preferiti
 await p.goto(U+'#viaggio-wm16ej-270610');await p.waitForTimeout(2500);ok(await p.evaluate(()=>/preferiti/.test((document.querySelector('#gt-v .vshs')||{}).textContent||'')),nm+' pagina del viaggio: preferiti in «Salvatela sul telefono»');
 ok(!pe.length,nm+' nessun errore nella pagina '+JSON.stringify(pe));await c.close()}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
