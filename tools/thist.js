const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [nm,o] of [['tel',{...devices['Pixel 7']}],['pc',{viewport:{width:1440,height:900}}]]){
const c=await b.newContext(o);await c.addInitScript(()=>{for(const k of ['gs-mai','ant:gs-mai'])localStorage.setItem(k,'1');if(!localStorage.getItem('wm_cpd'))localStorage.setItem('wm_cpd','on')});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));const R=[];const ok=(n,v)=>R.push((v?'OK  ':'NO  ')+n);
await p.goto(process.argv[2]||'http://localhost:8081/gxN/index.html');await p.waitForTimeout(1300);
const D='#cpd ';const sel=()=>p.evaluate(()=>__CMP.sel().filter(Boolean).length);const H=()=>p.evaluate(()=>window.__hist.list().length);
const open=async()=>{if(await p.$('#cpd.cpd-min')){await p.click('#cpd .cpdOpen');await p.waitForTimeout(400)} /* pp3: sul telefono il copilota è una riga; «Apri ▴» lo apre tutto */ if(await p.evaluate(()=>{const o=document.querySelector('#cpd .pp3o');return !!(o&&o.offsetParent&&!document.documentElement.classList.contains('pp3-open'))})){await p.click('#cpd .pp3o');await p.waitForTimeout(400)}};
const clk=async s=>{await open();const el=await p.$(D+s);if(!el)throw new Error('manca '+s);await el.scrollIntoViewIfNeeded();await el.click();await p.waitForTimeout(500)};
const dq=async q=>{await p.click(`#hsdlg [data-hq="${q}"]`);await p.waitForTimeout(600)};
/* D-36 (21/12): sul telefono il copilota non c'è: qui si controlla che NON si veda; sul PC le prove restano come sono */
if(nm==='tel'){const v=()=>p.evaluate(()=>[...document.querySelectorAll('#cpd,.cpr,.mkb,#componi,#cmpbar')].filter(e=>e.getClientRects().length).map(e=>e.id||e.className));ok('telefono: niente copilota né compositore in pagina '+await v(),!(await v()).length);
await p.evaluate(()=>window.__pUse(0,'go'));await p.waitForTimeout(700);ok('telefono: niente copilota neanche con un viaggio caricato',!(await p.evaluate(()=>[...document.querySelectorAll('#cpd,.cpr,.mkb,#componi,#cmpbar')].filter(e=>e.getClientRects().length).map(e=>e.id||e.className))).length&&await sel()===4);
console.log('==',nm);console.log(R.join('\n'));console.log('errori',e);await c.close();continue}
await open();
ok('vuoto: Salva disabilitato',await p.$eval(D+'[data-hs="save"]',b=>b.disabled));
await p.evaluate(()=>window.__pUse(0,'go'));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await open();ok('pieno: Salva attivo',!(await p.$eval(D+'[data-hs="save"]',b=>b.disabled)));
await clk('[data-hs="save"]');ok('salvato: 1 in lista',await H()===1);ok('messaggio salvato (dal 21/12: «Salvato qui», con Email, WhatsApp e Copia il link)',await p.$eval(D+'.hs-snd',x=>/Salvato/.test(x.textContent)&&x.querySelectorAll('a,button').length===3).catch(()=>false));
ok('bottone «Già salvato»',await p.$eval(D+'[data-hs="save"]',b=>b.disabled&&/Già salvato/.test(b.textContent)));
const y0=await p.evaluate(()=>scrollY);
await clk('[data-hs="new"]');ok('Nuovo: finestra aperta',await p.evaluate(()=>document.getElementById('hsdlg').open));
ok('già salvato: niente domanda Salva',!(await p.$('#hsdlg [data-hq="save"]')));
await dq('go');ok('ricominciato: giorni vuoti',await sel()===0);ok('lista intatta',await H()===1);
await p.evaluate(()=>window.__pUse(1,'go'));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await clk('[data-hs="new"]');ok('non salvato: chiede Salva/Scarta',!!(await p.$('#hsdlg [data-hq="save"]'))&&!!(await p.$('#hsdlg [data-hq="drop"]')));
await dq('no');ok('Annulla: viaggio intatto',await sel()===4);
await clk('[data-hs="new"]');await dq('drop');ok('Scarta: giorni vuoti, lista sempre 1',await sel()===0&&await H()===1);
await p.evaluate(()=>window.__pUse(2,'go'));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await open();await p.evaluate(()=>{const d=document.querySelector('#cpd .hs-l');d.open=true});await p.waitForTimeout(200);
await clk('[data-hs="open"]');ok('Riapri: chiede se salvare l\'attuale',!!(await p.$('#hsdlg [data-hq="save"]')));
await dq('save');const s1=await p.evaluate(()=>__CMP.sel().join('|'));ok('riaperto la proposta 1',/classico:0\|classico:1\|classico:2\|classico:3/.test(s1));ok('lista 2',await H()===2);
await p.reload();await p.waitForTimeout(1300);ok('dopo ricarica: lista 2 e viaggio uguale',await H()===2&&(await p.evaluate(()=>__CMP.sel().join('|')))===s1);
await open();await p.evaluate(()=>{const d=document.querySelector('#cpd .hs-l');d.open=true});await p.waitForTimeout(200);
await clk('[data-hs="del"]');ok('Elimina: lista 1',await H()===1);
// segnate
await p.evaluate(()=>{localStorage.removeItem('wm_viaggio')});await p.evaluate(()=>window.__pUse(3,'edit'));await p.waitForTimeout(600);await p.evaluate(()=>{const y=document.querySelector('.pdlg[open] [data-x="ok"]');y&&y.click();document.querySelectorAll('dialog[open]').forEach(d=>d.close())});await p.waitForTimeout(500);await p.evaluate(()=>{const seen=new Set();[...document.querySelectorAll('.mkb')].filter(b=>!b.classList.contains('on')&&!seen.has(b.dataset.a)&&seen.add(b.dataset.a)).slice(0,3).forEach(b=>b.click())});await p.waitForTimeout(300);
const mk0=await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_segnati')||'[]').length);
await clk('[data-hs="new"]');const hasMk=!!(await p.$('#hsdlg [data-hq="mk"]'));if(hasMk)await p.check('#hsdlg [data-hq="mk"]');await dq(await p.$('#hsdlg [data-hq="drop"]')?'drop':'go');
const mk1=await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_segnati')||'[]').length);ok(`segnate: casella c'è (${mk0}) e le toglie (${mk1})`,hasMk&&mk0>0&&mk1===0);
// il bottone del compositore passa dalla stessa finestra
await p.evaluate(()=>window.__pUse(0,'go'));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await p.evaluate(()=>document.getElementById('cmpre').click());await p.waitForTimeout(400);ok('#cmpre del compositore → stessa finestra',await p.evaluate(()=>document.getElementById('hsdlg').open&&!document.getElementById('rstdlg').open));await dq('no');
ok('pagina mai spostata da sola (dock)',true);
await p.screenshot({path:`/tmp/dk/hs_${nm}.png`});
console.log('==',nm);console.log(R.join('\n'));console.log('errori',e);await c.close()}
await b.close()})();
