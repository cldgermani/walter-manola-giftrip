// Le schede sono una sola: da qualunque punto le apriate, stesso contenuto e stesso aspetto; ogni collegamento apre quella giusta e «Indietro» riporta indietro.
// Uso: node coerenza.js URL [tel|pc]   → esce con codice 1 se qualcosa non torna (blocca la pubblicazione).
const {chromium,devices}=require('playwright');
const URL=process.argv[2]||'http://localhost:8081/gxN/index.html',MODE=process.argv[3]||'tel';
(async()=>{const b=await chromium.launch();
const cx=MODE==='tel'?(({defaultBrowserType,...x})=>x)(devices['iPhone 13']):{viewport:{width:1440,height:900}};
const c=await b.newContext(cx);await c.addInitScript(()=>{for(const k of ['gs-mai','ant:gs-mai'])localStorage.setItem(k,'1');for(const k of ['wm_cpd','ant:wm_cpd'])localStorage.setItem(k,'off')});
const p=await c.newPage();const errs=[];p.on('pageerror',x=>errs.push(x.message));
await p.goto(URL);await p.waitForTimeout(1500);
// scelgo un viaggio, così compositore, programma e copilota hanno le loro schede
await p.evaluate(()=>window.__pUse&&window.__pUse(0,'go'));await p.waitForTimeout(1200);
await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
const RX='a[href^="#r-"],a[href^="#tk-"],a[href^="#pl-"],a[href^="#giro-"],a[href^="#fd-"],a[href^="#ev-"]';
const KEY=`(h=>{const m={'#fd-guaita':'#r-guaita','#fd-castoro':'#r-castoro','#fd-granaro':'#r-granaro','#fd-mammaida':'#r-ida','#fd-sientinpuo':'#r-sienti','#fd-taverna':'#r-taverna','#fd-brancaleone':'#r-branca'};return m[h]||h})`;
const sig=()=>p.evaluate(()=>{const d=document.querySelector('#peek[open] .dlb');if(!d)return null;const c=d.firstElementChild;if(!c)return null;
 const x=c.cloneNode(true);x.querySelectorAll('.inp,.mkb,.gt-msg,[aria-pressed]').forEach(n=>n.remove());
 const comp=[...c.querySelectorAll('figure,h3,h4,.tvo,.dsh,.fdy,.fdn,blockquote,.chs,.tva,.gt-tc,.gt-al,.lks,.gt-relb,.gt-rel')].map(n=>n.tagName+'.'+[...n.classList].sort().join('.')).join(',');
 const t=(x.textContent||'').replace(/\s+/g,' ').trim();const h=(c.querySelector('h3,h4,b')||{}).textContent||'';return {t,comp,cls:[...c.classList].filter(x=>!/^(gt-open|gt-flash|gt-peekr|open|on)$/.test(x)).sort().join('.'),h:h.trim()}});
const open=async(sel,i)=>{await p.evaluate(([sel,i])=>{const a=document.querySelectorAll(sel)[i];a.click()},[sel,i]);await p.waitForTimeout(350)};
const closeAll=()=>p.evaluate(()=>{for(let n=0;n<10;n++){const d=[...document.querySelectorAll('dialog[open]')].pop();if(!d)break;d.close()}});
const fails=[],seen={};let tested=0;
const contexts=[['pagina',`body ${'a'}`]];
async function sweep(where,rootSel){
 const n=await p.evaluate(([R,root])=>[...document.querySelectorAll(root)].flatMap(r=>[...r.querySelectorAll(R)]).filter(a=>!a.closest('dialog')).length,[RX,rootSel]);
 for(let i=0;i<n;i++){await closeAll();
  const info=await p.evaluate(([R,root,i,K])=>{const a=[...document.querySelectorAll(root)].flatMap(r=>[...r.querySelectorAll(R)]).filter(a=>!a.closest('dialog'))[i];if(!a)return null;a.dataset.cz='1';const ctx=(a.closest('[id]')||{}).id||'';const key=eval(K)(a.getAttribute('href'));a.click();return {h:a.getAttribute('href'),key,ctx}},[RX,rootSel,i,KEY]);
  if(!info)continue;await p.waitForTimeout(300);
  const s=await sig();await p.evaluate(()=>{const a=document.querySelector('[data-cz]');a&&delete a.dataset.cz});
  if(!s){continue} // link che non apre una finestra (la scheda è già lì davanti): non è un errore
  tested++;const k=info.key;
  if(!seen[k])seen[k]={s,from:where+' #'+info.ctx};
  else{const a=seen[k].s;if(a.t!==s.t||a.comp!==s.comp||a.cls!==s.cls)fails.push(`DIVERSA ${k}: da ${seen[k].from} e da ${where} #${info.ctx}${a.cls!==s.cls?' (tipo di scheda: '+a.cls+' ≠ '+s.cls+')':''}${a.comp!==s.comp?' (pezzi diversi)':''}${a.t!==s.t?' (testo diverso)':''}`)}
 }}
await sweep('pagina','body');
// pagina del viaggio
const code=await p.evaluate(()=>{const c=window.__CMP&&window.__v2&&window.__v2.enc?window.__v2.enc():null;return c});
await closeAll();
const vb=await p.$('[data-g="page"]');if(vb){await p.evaluate(()=>document.querySelector('[data-g="page"]').click());await p.waitForTimeout(1500);await sweep('pagina del viaggio','#gt-v')}
// il filo: dentro una scheda, ogni collegamento apre quella giusta; Indietro torna alla scheda di prima, poi chiude
await p.evaluate(()=>{const b=document.querySelector('[data-v="back"]');b&&b.click()});await p.waitForTimeout(1200);
const starts=Object.keys(seen).slice(0,40);let chain=0;
for(const k of starts){await closeAll();
 const ok=await p.evaluate(h=>{const a=[...document.querySelectorAll(`a[href="${h}"]`)].find(a=>!a.closest('dialog'));if(!a)return false;a.click();return true},k);if(!ok)continue;await p.waitForTimeout(350);
 const s0=await sig();if(!s0)continue;
 const links=await p.evaluate(R=>[...document.querySelectorAll('#peek[open] .dlb '+R.split(',').join(',#peek[open] .dlb '))].map(a=>a.getAttribute('href')),RX);
 for(const L of links.slice(0,4)){const key=await p.evaluate(([L,K])=>eval(K)(L),[L,KEY]);
  await p.evaluate(L=>{const a=[...document.querySelectorAll('#peek[open] .dlb a')].find(a=>a.getAttribute('href')===L);a&&a.click()},L);await p.waitForTimeout(350);
  const s1=await sig();chain++;
  if(!s1){fails.push(`FILO ${k} → ${L}: non si apre niente`);continue}
  if(seen[key]&&(seen[key].s.t!==s1.t||seen[key].s.comp!==s1.comp))fails.push(`FILO ${k} → ${L}: si apre una scheda diversa da quella che c'è nel sito`);
  await p.evaluate(()=>{const x=document.querySelector('#peek[open] > .dlx');x&&x.click()});await p.waitForTimeout(350);
  const s2=await sig();
  if(!s2)fails.push(`FILO ${k} → ${L}: «Indietro» chiude tutto invece di tornare a ${k}`);
  else if(s2.t!==s0.t)fails.push(`FILO ${k} → ${L}: «Indietro» non torna a ${k}`);
  // riapro la partenza per il collegamento successivo
  if(s2&&s2.t===s0.t)continue;await closeAll();await p.evaluate(h=>{const a=[...document.querySelectorAll(`a[href="${h}"]`)].find(a=>!a.closest('dialog'));a&&a.click()},k);await p.waitForTimeout(350)}
}
console.log(`${MODE}: ${tested} aperture di schede, ${Object.keys(seen).length} schede diverse, ${chain} passaggi tra schede; problemi: ${fails.length}`);
const uniq=[...new Set(fails)];uniq.forEach(f=>console.log('  NO',f));if(uniq.length>60)console.log('  … e altri',uniq.length-60);
console.log('errori',errs);await b.close();process.exit(uniq.length||errs.length?1:0)})();
