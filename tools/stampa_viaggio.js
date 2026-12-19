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
  await p.evaluate(i=>{location.hash='#x';window.__CMP._set([null,null,null,null]);window.__pUse(i,'go')},i);await p.waitForTimeout(500);
  await p.evaluate(()=>{const ok=document.querySelector('dialog[open] [data-x="ok"]');if(ok)ok.click()});await p.waitForTimeout(500);
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close())});
  await p.evaluate(()=>{const g=document.querySelector('[data-g="page"]');g&&g.click()});await p.waitForTimeout(1300);
  const h=await p.evaluate(()=>/^#viaggio-wm/i.test(location.hash)?location.hash:null);
  if(!h){console.log(dev,'proposta',i+1,'senza pagina del viaggio');bad++;continue}
  await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await p.emulateMedia({media:'print'});
  const tit=await p.evaluate(()=>((document.querySelector('#gt-v h1')||{}).textContent||'').trim());
  const buf=await p.pdf({format:'A4',printBackground:true});await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  const n=(buf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g)||[]).length;
  if(OUT){fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,`viaggio_proposta${i+1}_${dev}.pdf`),buf)}
  console.log(`${n<=MAX&&n>0?'OK':'NO'}  ${dev} proposta ${i+1} («${tit}», ${h}): ${n} pagine`);if(!(n<=MAX&&n>0))bad++}
 await ctx.close()}
await b.close();if(bad){console.log('❌ stampa: '+bad+' casi fuori misura');process.exit(1)}console.log('✅ stampa della pagina del viaggio: tutte entro '+MAX+' pagine')})().catch(e=>{console.error(e);process.exit(1)});
