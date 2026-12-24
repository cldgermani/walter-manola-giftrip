// utente vero sul telefono (e PC): stato salvato da prima, tocchi veri, la pagina non deve mai muoversi da sola
const {chromium,devices}=require('playwright');
const U=process.argv[2]||'http://localhost:8081/gxN/index.html';
(async()=>{const b=await chromium.launch();
for(const [nm,opt] of [['tel',{...devices['Pixel 7']}],['pc',{viewport:{width:1440,height:900}}]]){
const c=await b.newContext(opt);const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));const R=[];const ok=(n,v)=>R.push((v?'OK  ':'NO  ')+n);
// 1) prima visita, poi stato "vecchio": già scartato, copilota ridotto, segnate
await p.goto(U);await p.waitForTimeout(500);
await p.evaluate(()=>{localStorage.setItem('gx-open','1');localStorage.setItem('wm_cpd','min');localStorage.setItem('wm_segnati','["pl-visso"]')});
await p.reload();await p.waitForTimeout(3000);
ok('regalo si mostra anche a chi l\'aveva già scartato',await p.evaluate(()=>!!document.getElementById('gs')));
const tap=async s=>{if(nm==='tel')await p.tap(s);else await p.click(s)};
await tap('#gs .gs-btn');await p.waitForTimeout(6500);ok('il regalo si scarta',await p.evaluate(()=>!document.getElementById('gs')));
/* D-36 (21/12): sul telefono il copilota non c'è: qui si controlla che NON si veda; sul PC le prove restano come sono */
if(nm==='tel'){for(const s of ['regalo','luoghi','trekking','mangiare']){await p.evaluate(s=>document.getElementById(s).scrollIntoView(),s);await p.waitForTimeout(700);const v=await p.evaluate(()=>[...document.querySelectorAll('#cpd,.cpr,.mkb,#componi,#cmpbar')].filter(e=>e.getClientRects().length).map(e=>e.id||e.className));ok('telefono, in «'+s+'»: niente copilota '+v,!v.length)}
const c2=await b.newContext(opt);const p2=await c2.newPage();await p2.goto(U);await p2.waitForTimeout(1200);ok('prima visita: giorni vuoti',await p2.evaluate(()=>__CMP.sel().every(x=>!x)));await c2.close();
console.log('==',nm);console.log(R.join('\n'));console.log('errori',e);await c.close();continue}
// in mezzo alla pagina (luoghi)
await p.evaluate(()=>{document.getElementById('luoghi').scrollIntoView()});await p.waitForTimeout(900);
const Y=()=>p.evaluate(()=>scrollY<5?0:-Math.round(document.getElementById('luoghi').getBoundingClientRect().top)); /* àncora visiva: le immagini lazy sopra spostano scrollY senza muovere ciò che si vede */const st=()=>p.evaluate(()=>document.getElementById('cpd').className);
let y=await Y();
/* pp3: sul telefono il copilota aperto è una riga; «Apri ▴» lo apre tutto (e lì c'è ▾ per ridurlo a icona) */
const full=async()=>{if(await p.evaluate(()=>{const o=document.querySelector('#cpd .pp3o');return !!(o&&o.offsetParent&&!document.documentElement.classList.contains('pp3-open'))})){const y0=await Y();await tap('#cpd .pp3o');await p.waitForTimeout(700);ok('«Apri ▴» apre il copilota intero',await p.evaluate(()=>document.documentElement.classList.contains('pp3-open')));ok('«Apri ▴»: la pagina resta ferma',Math.abs(await Y()-y0)<3)}};
if(nm==='tel'){ok('copilota a icona',/cpd-min/.test(await st()));
 await tap('#cpd .cpdOpen');await p.waitForTimeout(1000);ok('icona: si apre',!/cpd-min/.test(await st()));ok('icona: la pagina resta ferma',Math.abs(await Y()-y)<3);
 await full();if(await p.evaluate(()=>document.documentElement.classList.contains('pp3'))){const yr=await Y();await tap('#cpd .pp3o');await p.waitForTimeout(700);ok('«Riduci ▾» torna a una riga',await p.evaluate(()=>!document.documentElement.classList.contains('pp3-open')));ok('«Riduci ▾»: la pagina resta ferma',Math.abs(await Y()-yr)<3)}else await tap('#cpd .cpdMin');await p.waitForTimeout(800);if(!await p.evaluate(()=>document.documentElement.classList.contains('pp3'))){ok('▾: si riduce',/cpd-min/.test(await st()));ok('▾: la pagina resta ferma',Math.abs(await Y()-y)<3)}
 // in cima alla pagina: l'icona apre comunque
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(900);if(/cpd-min/.test(await st()))await tap('#cpd .cpdOpen');await p.waitForTimeout(900);ok('in cima: l\'icona apre',!/cpd-min/.test(await st()));ok('in cima: pagina ferma',await Y()<3);
 await full();if(await p.evaluate(()=>document.documentElement.classList.contains('pp3'))){const yr=await Y();await tap('#cpd .pp3o');await p.waitForTimeout(700);ok('«Riduci ▾» torna a una riga',await p.evaluate(()=>!document.documentElement.classList.contains('pp3-open')));ok('«Riduci ▾»: la pagina resta ferma',Math.abs(await Y()-yr)<3)}else await tap('#cpd .cpdMin');await p.waitForTimeout(600);
 await p.evaluate(()=>{document.getElementById('luoghi').scrollIntoView()});await p.waitForTimeout(900);y=await Y();
 if(/cpd-min/.test(await st()))await tap('#cpd .cpdOpen');await p.waitForTimeout(900);}
await p.screenshot({path:`/tmp/dk/user_${nm}_aperto.png`});
// «Vi suggerisco… Mettila nel giorno N»: mette la giornata e porta a «Il vostro viaggio», con «Annulla» (Claudio, 20/12: prima doveva lasciare la pagina ferma)
{await full();const el=await p.$('#cpd .cpS');if(el){const a=await p.evaluate(()=>{window.__ps=[...__CMP.sel()];return __CMP.sel().filter(Boolean).length});await el.click();await p.waitForTimeout(1000);ok('tocco «Vi suggerisco»: mette la giornata',await p.evaluate(a=>__CMP.sel().filter(Boolean).length===a+1,a));await p.waitForTimeout(800);ok('tocco «Vi suggerisco»: porta al giorno cambiato (sul telefono a «Il vostro viaggio»), con «Annulla»',await p.evaluate(()=>{/* l'elemento deve vedersi: uno nascosto ha posizione 0 e il controllo passerebbe a pagina ferma (20/12) */const s=document.getElementById('cmpsum');const i=__CMP.sel().findIndex((k,j)=>k!==window.__ps[j]);const t=s&&s.getClientRects().length?s:document.getElementById('cms-'+i);if(!t||!t.getClientRects().length)return false;const y=t.getBoundingClientRect().top;return y>=-5&&y<innerHeight*.6&&!!document.getElementById('cmpundo')}))}}
for(const s of ['.cpDay']){const el=await p.$('#cpd '+s);if(!el){R.push('--  manca '+s);continue}await el.click();await p.waitForTimeout(1200);ok('tocco '+s+' (bottone vostro): porta al giorno nel compositore',await p.evaluate(()=>{const r=document.getElementById('componi').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}));await p.evaluate(()=>document.getElementById('luoghi').scrollIntoView());await p.waitForTimeout(900)}
// «Componete il vostro viaggio» porta al compositore
const bk=await p.$('#cpd .cpdBack');if(bk&&await bk.isVisible()){await bk.click();await p.waitForTimeout(1500);ok('bottone Componete: porta al compositore',await p.evaluate(()=>{const r=document.getElementById('componi').getBoundingClientRect();return r.top<200&&r.bottom>200}))}else R.push(nm==='pc'?'--  (PC: bottone non serve, il compositore è a destra)':'NO  manca bottone Componete');
// arrivando nel compositore (scorrendo) con copilota ridotto: si apre, senza muovere la pagina
if(nm==='tel'){await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.evaluate(()=>{const b=document.querySelector('#cpd .cpdMin');b&&b.click()});await p.waitForTimeout(600);
 for(let i=0;i<60;i++){await p.mouse.wheel(0,600);await p.waitForTimeout(60);if(await p.evaluate(()=>{const r=document.getElementById('componi').getBoundingClientRect();return r.top<innerHeight*.4}))break}
 y=await Y();await p.waitForTimeout(1200);ok('nel compositore si apre da solo',!/cpd-min/.test(await st()));ok('nel compositore: pagina ferma',Math.abs(await Y()-y)<3);
 await p.screenshot({path:`/tmp/dk/user_tel_componi.png`});}
// giorni: partono vuoti per chi arriva la prima volta
const c2=await b.newContext(opt);const p2=await c2.newPage();await p2.goto(U);await p2.waitForTimeout(1200);ok('prima visita: giorni vuoti',await p2.evaluate(()=>__CMP.sel().every(x=>!x)));await c2.close();
console.log('==',nm);console.log(R.join('\n'));console.log('errori',e);await c.close()}
await b.close()})();
