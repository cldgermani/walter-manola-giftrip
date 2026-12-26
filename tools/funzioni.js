// Elenco delle funzioni del sito: ogni pubblicazione deve averle tutte (confronto con tests/funzioni_base.json)
// uso: node funzioni.js URL [salva]
const {chromium,devices}=require('playwright');const fs=require('fs');
const U=process.argv[2],SAVE=process.argv[3]==='salva',BASE=__dirname+'/funzioni_base.json';
(async()=>{const b=await chromium.launch();const R={};
for(const [nm,opt] of [['tel',{...devices['Pixel 7']}],['pc',{viewport:{width:1280,height:850}}]]){
 const c=await b.newContext(opt);await c.addInitScript(()=>{if(!sessionStorage.x){localStorage.clear();localStorage.setItem('gx-open','1');localStorage.setItem('gs-mai','1');sessionStorage.x=1}});const p=await c.newPage();const errs=[];p.on('pageerror',x=>errs.push(x.message));
 await p.goto(U);await p.waitForTimeout(1500);
 const F=await p.evaluate(async()=>{const S=ms=>new Promise(r=>setTimeout(r,ms));const q=s=>document.querySelectorAll(s).length;const t=re=>[...document.querySelectorAll('button,a')].some(x=>re.test(x.textContent));const o={};
  o['regalo: rincarta']=t(/rincart/i);o['regalo: tre bottoni (regalo, come si usa, voucher)']=q('#regalo .rt button')===3;o['compositore: righe per tipo e riga ⭐ in cima']=q('#cmpg .cmrow')>0&&q('#cmpg .cms > .cmos > .cmrow.cmstar:first-child')===q('#cmpg .cms');o['regalo: PDF riepilogo']=q('a[href*="riepilogo.pdf"]')>0;o['regalo: voucher con password']=q('#voucher-lock #vpw')>0&&q('a[href*="voucher_"]')===0;
  o['giri: GPX (4)']=new Set([...document.querySelectorAll('a[href$=".gpx"]')].map(a=>a.getAttribute('href'))).size>=4;
  o['giornate: «Per domani»']=document.body.innerHTML.includes('Per domani');
  o['proposte: 4 schede']=q('.card.pg')===4;o['proposte: avvisi 🚧 nell\'elenco']=[...document.querySelectorAll('.card.pg .gt-pgr,.card.pg .gt-riskt')].some(x=>/Sant'Eutizio in restauro/.test(x.textContent))/* erano 2 fino al 26/12: il cantiere del Bove non c'è più (D-71) */;o['proposte: avviso 🚧 una volta sola']=[...document.querySelectorAll('.card.pg .pgdb')].every(b=>b.querySelectorAll('.gt-pgr,.gt-riskt').length<=1);
  o['feste: righe con foto']=q('.gt-qeim')>0;o['dove prenotare: miniature']=q('.zbim')>0;
  o['ristoranti: tutte le schede con foto']=q('.rr')>0&&q('.rr:not(.rrp)')===0;
  o['segna: bottoni']=q('.mkb')>=20;
  const mk=document.querySelector('.mkb[data-a="pl-visso"]');mk.click();await S(200);o['segna: funziona']=JSON.parse(localStorage.getItem('wm_segnati')||'[]').includes('pl-visso');
  o['compositore: giornate']=q('#cmpg .csel')>=20;o['compositore: filtri «Solo le segnate»']=t(/Solo le segnate/);
  o['compositore: scambia giorni 2 e 3']=!!document.getElementById('cmpsw');o['compositore: data di arrivo']=q('#cmpdate')>0;
  o['compositore: WhatsApp']=/wa\.me|whatsapp/i.test((document.getElementById('cmpwa')||{}).href||'');
  document.querySelector('#cmpg .csel').click();await S(200);o['compositore: scegli']=window.__CMP.sel().some(Boolean);
  document.getElementById('cmpre').click();await S(300);const rd=document.getElementById('hsdlg')||document.getElementById('rstdlg');o['svuota: scelta giornate/segnate']=rd.open&&(!!rd.querySelector('[data-hq="mk"]')||!!(rd.querySelector('[data-clear]')||{}).offsetParent)&&!!rd.querySelector('[data-hq="go"],[data-hq="drop"],[data-keep]');rd.close();await S(100);
  o['copilota: pannello']=!!document.getElementById('cp');o['copilota: sempre presente']=!!document.getElementById('cpd');o['copilota: niente ✕']=!document.querySelector('#cpd .cpdX');
  o['copilota: componete voi']=!!document.querySelector('#cp .cpAuto');
  const pl=[...document.querySelectorAll('a[href="#pl-norcia"]')].find(a=>!a.closest('dialog,#pl'));if(pl){pl.scrollIntoView();await S(100);document.getElementById('pl-norcia').scrollIntoView();window.scrollBy(0,-3000);await S(100);pl.click();await S(300)}
  const pk=document.getElementById('peek');o['pannelli: si aprono sopra']=!!(pk&&pk.open);o['pannelli: «Indietro»']=!!(pk&&pk.querySelector('.gxback'));if(pk&&pk.open)pk.close();
  o['contatti: «Tutti i contatti»']=t(/Tutti i contatti/);
  o['pagina del viaggio']=!!document.querySelector('[data-g="page"]');
  return o});
 // la pagina del viaggio si apre e ha gli avvisi nelle schede compatte
 await p.evaluate(()=>{__CMP._set(['lento:0','','','']);__CMP.draw();document.querySelector('[data-g="page"]').click()});await p.waitForTimeout(800);
 F['pagina del viaggio: si apre']=await p.evaluate(()=>document.documentElement.classList.contains('gt-vm'));
 F['schede compatte: avvisi (restauro)']=await p.evaluate(()=>document.querySelectorAll('#gt-v .gt-alc').length>0);
 F['nessun errore JS']=errs.length===0;
 for(const k in F)R[nm+' · '+k]=F[k];await c.close()}
await b.close();
const fail=Object.entries(R).filter(([k,v])=>!v).map(([k])=>k);
let lost=[];if(fs.existsSync(BASE)){const B=JSON.parse(fs.readFileSync(BASE));lost=Object.keys(B).filter(k=>!(k in R))}
if(SAVE)fs.writeFileSync(BASE,JSON.stringify(R,null,1));
console.log(`${Object.keys(R).length} controlli, ${fail.length} falliti${fail.length?': '+fail.join(' | '):''}${lost.length?' · SPARITI: '+lost.join(' | '):''}`);process.exit(fail.length||lost.length?1:0)})();
