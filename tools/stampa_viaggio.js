/* Collaudo della stampa della pagina del viaggio (19/12/2026): per ognuna delle 4 proposte, da PC e da telefono,
   il PDF deve stare in 5 pagine al massimo. Esce con codice 1 se no.
   Uso: node tools/stampa_viaggio.js URL_della_index.html [cartella dove salvare i PDF] */
const {chromium,devices}=require('playwright');const fs=require('fs'),path=require('path');
const U=process.argv[2],OUT=process.argv[3]||'';const MAX=5;let bad=0;
(async()=>{const b=await chromium.launch();
for(const [dev,opt] of [['pc',{viewport:{width:1440,height:900}}],['telefono',{...devices['Pixel 7']}]]){
 const ctx=await b.newContext(opt);const p=await ctx.newPage();
 await p.goto(U);await p.evaluate(()=>{for(const k of ['gs-mai','ant:gs-mai'])localStorage.setItem(k,'1');localStorage.setItem('gx-open','1')});await p.goto(U+'#x');await p.waitForTimeout(900);
 await p.evaluate(()=>{document.documentElement.classList.remove('gs-lock');const g=document.getElementById('gs');if(g)g.remove()});
 for(let i=0;i<4;i++){
  await p.evaluate(i=>{location.hash='#x';document.querySelector('.pgy[data-pu="'+i+'"]').click()},i);await p.waitForTimeout(500);
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close())});
  const h=await p.evaluate(()=>{const a=[...document.querySelectorAll('a[href*="viaggio-wm"]')][0];const m=a&&decodeURIComponent(a.getAttribute('href')).match(/#viaggio-wm[0-9a-z-]+/i);return m&&m[0]});
  if(!h){console.log(dev,'proposta',i+1,'senza pagina del viaggio');bad++;continue}
  await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(1200);
  await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await p.emulateMedia({media:'print'});
  const buf=await p.pdf({format:'A4',printBackground:true});await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  const n=(buf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g)||[]).length;
  if(OUT){fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,`viaggio_proposta${i+1}_${dev}.pdf`),buf)}
  console.log(`${n<=MAX&&n>0?'OK':'NO'}  ${dev} proposta ${i+1}: ${n} pagine`);if(!(n<=MAX&&n>0))bad++}
 await ctx.close()}
await b.close();if(bad){console.log('❌ stampa: '+bad+' casi fuori misura');process.exit(1)}console.log('✅ stampa della pagina del viaggio: tutte entro '+MAX+' pagine')})().catch(e=>{console.error(e);process.exit(1)});
