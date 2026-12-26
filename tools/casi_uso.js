// Casi d'uso reali (20/12/2026): tutto quello che Claudio ha toccato il 20/12, provato come lo userebbero Walter e Manola.
// Per ogni caso: PC (1366×641, lo schermo visibile di un portatile) e telefono (Pixel 7).
// Uso: [DEV=PC|telefono] node tools/casi_uso.js http://127.0.0.1:8791/index.html   → righe «ok»/«NO» e «errori [...]»
const {chromium,devices}=require('playwright');
const U=process.argv[2]||'http://localhost:8767/anteprima/rel3.html';
(async()=>{const b=await chromium.launch();const R=[];const ok=(n,c)=>{const l=(c?'ok  ':'NO  ')+n;R.push(l);if(process.env.V)console.error(l)};const errs=[];
const nuova=async(dev,opt)=>{const c=await b.newContext(opt);await c.grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{});const p=await c.newPage();
 p.on('pageerror',e=>{if(!/Access is denied/.test(e.message))errs.push(dev+': '+e.message)});
 await p.goto(U);await p.waitForTimeout(400);await p.evaluate(()=>{for(const k of ['gs-mai','gx-open','rg-min'])localStorage.setItem(k,'1')});await p.reload();await p.waitForTimeout(2500);return {c,p}};
// ── proporzioni del PC (20/12 sera): colonna del copilota più larga e caratteri più grandi; il copilota si vede sul portatile
for(const [w,h,min,max] of [[1366,768,370,400],[1536,864,400,430],[1920,1080,500,540],[2560,1440,590,640]]){const {c,p}=await nuova('PC '+w,{viewport:{width:w,height:h}});
 const r=await p.evaluate(()=>{const s=document.querySelector('.gt-side').getBoundingClientRect(),d=document.getElementById('cpd').getBoundingClientRect(),a=document.querySelector('#cpd .cpA').getBoundingClientRect();
  return {sw:Math.round(s.width),top:Math.round(d.top),pl:parseFloat(getComputedStyle(document.body).paddingLeft),aw:Math.round(a.width)}});
 ok(`PC ${w}×${h} · colonna del copilota ${r.sw}px (pagina da ${r.pl}px), copilota a ${r.top}px dall'alto, bussola ${r.aw}px`,r.sw>=min&&r.sw<=max&&Math.abs(r.pl-r.sw)<2&&r.top<h*0.55&&r.aw>=60);
 await c.close()}
// ── 21/12, domanda di Claudio: il link di un viaggio si apre uguale da un altro PC (browser pulito, senza memoria), anche se creato con la versione precedente
{const S=['classico:0','moto:1','extra:9','lento:3'];/* dal 26/12 i link vecchi con extra:4 (Macchialta) si aprono con extra:9 (Belvedere) */const {c,p}=await nuova('PC',{viewport:{width:1366,height:768}});
 await p.evaluate(s=>localStorage.setItem('wm_viaggio',JSON.stringify({s,d:'2027-06-10'})),S);await p.reload();await p.waitForTimeout(2000);
 await p.evaluate(()=>__shareTrip());await p.waitForTimeout(800);
 const L=await p.evaluate(()=>{const d=document.querySelector('dialog.pdlg[open]');const m=decodeURIComponent((d.querySelector('[data-sp="mail"]')||{}).href||'');return {comp:([...d.querySelectorAll('code')].map(c=>c.textContent).find(x=>/#viaggio-wm/i.test(x))||'').replace(/^[^#]*/,''),vg:(m.match(/#viaggio-[\w-]+/)||[''])[0]}});
 await c.close();
 // link scritti con la versione pubblicata il 20/12 (anteprima 692d5a5): devono restare validi
 ok(`link unico (21/12): la finestra mostra un link solo, quello della pagina del viaggio, uguale a quello dell'email ${L.comp}`,!!L.comp&&L.comp===L.vg);
 for(let [nome,h] of [['link mostrato, poi «Modificate il viaggio»',L.comp],['pagina del viaggio',L.vg],['composizione, link del 20/12','#wm16ej-270610'],['pagina del viaggio, link del 20/12','#viaggio-wm16ej-270610']]){
  const c2=await b.newContext({viewport:{width:1366,height:768}});const q=await c2.newPage();q.on('pageerror',e=>errs.push('link: '+e.message));
  await q.goto(U.replace(/#.*$/,'')+h);await q.waitForTimeout(2500);
  if(/Modificate/.test(nome)){await q.click('#gt-v [data-v="back"] >> visible=true >> nth=0');await q.waitForTimeout(1500);h='#wm-riaperto'}
  const r=await q.evaluate(()=>({sel:__CMP.sel(),d:__CMP.date?__CMP.date():'',vm:document.documentElement.classList.contains('gt-vm'),g:[...document.querySelectorAll('#gt-v .gt-vd h2')].map(x=>x.dataset.k+'|'+x.textContent)}));
  const giusto=/viaggio/.test(h)?r.vm&&JSON.stringify(r.g.map(x=>x.split('|')[0]))===JSON.stringify(S)&&/10/.test(r.g[0]||''):JSON.stringify(r.sel)===JSON.stringify(S)&&r.d==='2027-06-10';
  ok(`un altro PC, browser pulito · ${nome} ${h}: stesse giornate${/viaggio/.test(h)?' e stessa data':' e data'} ${JSON.stringify(/viaggio/.test(h)?r.g.map(x=>x.slice(0,40)):r.sel)}`,!!h&&giusto);await c2.close()}}
// ── note del 21/12: il mezzo di ogni momento, il pomeriggio dopo il pranzo, Prenotazioni in alto, giornata larga sul PC, giri nelle schede dei luoghi
for(const [dev,opt] of [['PC',{viewport:{width:1366,height:768}}],['telefono',{...devices['Pixel 7']}]].filter(([d])=>!process.env.DEV||d===process.env.DEV)){const {c,p}=await nuova(dev,opt);try{
 await p.evaluate(()=>showDay(1,'extra:1'));await p.waitForTimeout(1000);
 const g=await p.evaluate(()=>{const d=document.getElementById('cmpdlg');const L=[...d.querySelectorAll('.cdb li')].filter(l=>l.querySelector(':scope>.gt-t'));
  return {w:Math.round(d.getBoundingClientRect().width),m:L.map(l=>{const t=l.querySelector('.gt-t');return t.textContent.trim()+'='+(t.dataset.mz||'')}),
   pill:(()=>{const t=L.find(l=>/sosta a Forca di Presta/.test(l.textContent));return t?getComputedStyle(t.querySelector('.gt-t'),'::before').content:''})(),
   tx:(L.find(l=>/sosta a Forca di Presta/.test(l.textContent))||{}).textContent||''}});
 ok(`${dev} · giornata «Giro in moto n. 1»: ogni momento ha la sua icona sotto l'orario (🏍️ in moto, 🍽️ a tavola, 🏡 a casa) ${g.m.join(' ')}`,g.m.join(' ')==='10:00=moto 12:30=tavola 14:30=moto 17:00=casa 20:00=tavola'&&/🏍️ in moto/.test(g.pill));
 ok(`${dev} · 14:30: si legge che è una sosta in moto partendo da Castelluccio`,/Di nuovo in moto: sosta a Forca di Presta/.test(g.tx)&&/Da Castelluccio al valico sotto il Vettore sono 7 km e 9 minuti di moto/.test(g.tx));
 if(dev==='PC')ok(`PC · la giornata è larga ${g.w}px su 1366 (prima 720)`,g.w>=1000);
 await p.keyboard.press('Escape');await p.waitForTimeout(500);
 for(const k of ['extra:7','extra:9']){await p.evaluate(k=>showDay(1,k),k);await p.waitForTimeout(900);
  const m=await p.evaluate(()=>[...document.querySelectorAll('#cmpdlg .cdb li>.gt-t')].map(t=>t.textContent.trim()+'='+(t.dataset.mz||'')+'·'+(t.nextElementSibling.querySelector('b')||{}).textContent).join(' | '));
  ok(`${dev} · ${k}: dopo il pranzo c'è il pomeriggio (15:00, di nuovo in moto, a casa) prima della cena`,/13:30=tavola·Pranzo da Mamma Ida \| 15:(00|15)=moto·Di nuovo in moto: a casa, sauna e vasca calda \| 20:00=tavola·Cena/.test(m)&&/=sentiero·A piedi/.test(m));
  await p.keyboard.press('Escape');await p.waitForTimeout(500)}
 // le icone in tutte le giornate: rafting, trekking, a piedi
 const all=await p.evaluate(()=>{const C=__CMP,o={};C.OPT.forEach(x=>{const {p,d}=C.src(x.k);(p.dev[d]||[]).forEach(e=>{if(e[4])o[e[4]]=(o[e[4]]||0)+1})});return o});
 ok(`${dev} · il mezzo c'è nelle giornate: ${JSON.stringify(all)}`,all.moto>=20&&all.sentiero===3&&all.rafting===3&&all.paese>=3);
 // la scheda di Forca di Presta: prima i giri in moto che ci passano (anche il n. 1), poi i trekking
 const rel=await p.evaluate(()=>{const h=__relHTML('pl-presta');const d=document.createElement('div');d.innerHTML=h;return [...d.querySelectorAll('.gt-relk,.gt-rr')].map(x=>x.classList.contains('gt-relk')?'['+x.textContent+']':(x.getAttribute('href')||'')).join(' ')});
 ok(`${dev} · scheda di Forca di Presta: ${rel}`,/^\[🏍️ I giri in moto che ci passano\] #giro-1 #giro-3 #giro-4 \[🥾 A piedi, qui intorno\] #tk-/.test(rel));
 // Prenotazioni in alto nel programma, il cassetto si apre dentro il riquadro
 await p.evaluate(()=>{localStorage.setItem('wm_viaggio',JSON.stringify({s:['classico:0','classico:1','extra:7','extra:1']}))});await p.reload();await p.waitForTimeout(2000);
 await p.evaluate(()=>{const b=document.querySelector('#cpd .cpdBk')||document.getElementById('cmpgo');b.click()});await p.waitForTimeout(1200);
 await p.evaluate(()=>document.querySelector('#pov .bktTop').click());await p.waitForTimeout(800);
 const bk=await p.evaluate(()=>{const o=document.getElementById('pov'),s=o.querySelector('.ovside').getBoundingClientRect(),w=o.querySelector('.ovw').getBoundingClientRect(),t=o.querySelector('.bktTop').getBoundingClientRect();
  return {on:o.classList.contains('bk-on'),dentro:s.left>=w.left-1&&s.right<=w.right+1,top:Math.round(t.top),n:o.querySelector('.bktTop b').textContent}});
 ok(`${dev} · programma: «Prenotazioni» in alto (${bk.n}) apre il cassetto dentro il riquadro`,bk.on&&bk.dentro&&bk.top<120&&+bk.n>0);
 await p.keyboard.press('Escape');await p.waitForTimeout(500);
}catch(e){ok(`${dev} · note del 21/12 · ERRORE: ${e.message.split('\n')[0].slice(0,160)}`,false)}await c.close()}
for(const [dev,opt] of [['PC',{viewport:{width:1366,height:641}}],['telefono',{...devices['Pixel 7']}]].filter(([d])=>!process.env.DEV||d===process.env.DEV)){
 // ── stato visibile: finestre aperte (dall'alto), titolo della scheda in primo piano, pagina del viaggio, posizione
 const S=p=>p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].map(x=>x.id||x.className.split(' ')[0]);const pk=document.getElementById('peek');
  const pt=pk&&pk.open?((pk.querySelector('.dlb h2,.dlb h3')||{}).textContent||'').trim().slice(0,40):'';const pov=document.getElementById('pov');
  return {d,pt,pov:!!(pov&&!pov.hidden),vm:document.documentElement.classList.contains('gt-vm'),y:Math.round(scrollY),url:location.pathname}});
 const top=p=>p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d)return d.id||'dlg';const v=document.getElementById('pov');return v&&!v.hidden?'pov':''});
 const indietro=async(p,m)=>{if(m==='bottone')await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();const v=document.getElementById('pov');
   const host=d||(v&&!v.hidden?v:null);if(!host)return;const x=[...host.querySelectorAll('.dlx,.ovx,[data-gtb]')].find(e=>e.getClientRects().length&&!e.closest('.cpr'));x&&x.click()});
  else if(m==='Esc')await p.keyboard.press('Escape');else await p.goBack().catch(()=>{});await p.waitForTimeout(900)};
 // apre il primo link a una scheda visibile nel livello in primo piano (salta la riga del copilota)
 const apriScheda=(p,pref)=>p.evaluate(pref=>{const d=[...document.querySelectorAll('dialog[open]')].pop();const v=document.getElementById('pov');const host=d||(v&&!v.hidden?v:document.getElementById('programma'));
  const a=[...host.querySelectorAll(pref.map(x=>'a[href^="#'+x+'"]').join(','))].find(x=>x.getClientRects().length&&!x.closest('.cpr,.cprDL'));if(!a)return '';a.click();return a.getAttribute('href')},pref);
 const uguale=(a,b2)=>JSON.stringify(a.d)===JSON.stringify(b2.d)&&a.pt===b2.pt&&a.pov===b2.pov&&a.vm===b2.vm&&a.url===b2.url;
 const desc=s=>'['+(s.d.join('>')||'pagina')+(s.pov?' +programma':'')+(s.pt?' «'+s.pt+'»':'')+']';
 for(const m of ['bottone','Esc','browser']){
  const {c,p}=await nuova(dev,opt);try{
  // 1) giornata → scheda → Indietro → giornata → Indietro → pagina, nello stesso punto
  await p.evaluate(()=>{document.getElementById('componi').scrollIntoView();scrollBy(0,300)});await p.waitForTimeout(500);
  const s0=await S(p);await p.evaluate(()=>document.querySelector('.cdet[data-k="extra:7"]').click());await p.waitForTimeout(900);const s1=await S(p);
  const h1=await apriScheda(p,['tk-','pl-','r-','giro-']);await p.waitForTimeout(900);const s2=await S(p);
  await indietro(p,m);const s3=await S(p);ok(`${dev} · ${m} · giornata → scheda ${h1} → Indietro: torna alla giornata ${desc(s3)}`,s2.pt&&uguale(s3,s1));
  await indietro(p,m);const s4=await S(p);ok(`${dev} · ${m} · … → Indietro: torna alla pagina, nello stesso punto (y ${s0.y}→${s4.y})`,uguale(s4,s0)&&Math.abs(s4.y-s0.y)<4);
  // 2) giornata → scheda → scheda dentro la scheda → Indietro ×3
  await p.evaluate(()=>document.querySelector('.cdet[data-k="moto:2"]').click());await p.waitForTimeout(900);const g=await S(p);
  await apriScheda(p,['giro-']);await p.waitForTimeout(900);const k1=await S(p);
  const h2=await apriScheda(p,['r-','pl-','tk-']);await p.waitForTimeout(900);const k2=await S(p);
  await indietro(p,m);const k3=await S(p);ok(`${dev} · ${m} · giornata → giro → ${h2} → Indietro: torna al giro «${k1.pt}» ${desc(k3)}`,k2.pt&&k2.pt!==k1.pt&&uguale(k3,k1));
  await indietro(p,m);const k4=await S(p);ok(`${dev} · ${m} · → Indietro: torna alla giornata ${desc(k4)}`,uguale(k4,g));
  await indietro(p,m);const k5=await S(p);ok(`${dev} · ${m} · → Indietro: pagina ${desc(k5)}`,uguale(k5,s0));
  // 3) pagina (Luoghi) → scheda → Indietro: stesso punto
  await p.evaluate(()=>{const a=[...document.querySelectorAll('#luoghi a[href^="#r-"],#luoghi a[href^="#tk-"],#luoghi a[href^="#giro-"]')].find(x=>x.getClientRects().length);a.scrollIntoView({block:'center'});a.dataset.cuT='1'});await p.waitForTimeout(800);const l0=await S(p);
  const hl=await p.evaluate(()=>{const a=document.querySelector('[data-cu-t]');if(!a)return '';a.click();return a.getAttribute('href')});
  await p.waitForTimeout(900);const l1=await S(p);if(l1.d.length)await indietro(p,m);const l2=await S(p);
  ok(`${dev} · ${m} · Luoghi → scheda ${hl} → Indietro: stesso punto della pagina (y ${l0.y}→${l2.y})`,!!hl&&l1.d.length===1&&uguale(l2,l0)&&Math.abs(l2.y-l0.y)<4);
  // 4) programma di una proposta → scheda → Indietro: resta nel programma
  await p.evaluate(()=>openP(0,3));await p.waitForTimeout(900);const v0=await S(p);const hv=await apriScheda(p,['tk-','r-','pl-']);await p.waitForTimeout(900);const v1=await S(p);
  await indietro(p,m);const v2=await S(p);ok(`${dev} · ${m} · programma della proposta → scheda ${hv} → Indietro: resta nel programma ${desc(v2)}`,v0.pov&&v1.d.length===1&&uguale(v2,v0));
  await indietro(p,m);const v3=await S(p);ok(`${dev} · ${m} · programma → Indietro: si chiude ${desc(v3)}`,!v3.pov&&v3.d.length===0&&v3.url===v0.url);
  // 5) copilota, un giorno scelto: «vedi» → giornata → scheda → Indietro → giornata
  await p.evaluate(()=>document.querySelector('#cms-1 .csel[data-k="moto:2"]').click());await p.waitForTimeout(800);
  await p.evaluate(()=>{const v=document.querySelector('#cmpls .cmpv');v&&v.click()});await p.waitForTimeout(900);const w0=await S(p);
  await apriScheda(p,['giro-','r-']);await p.waitForTimeout(900);await indietro(p,m);const w1=await S(p);
  ok(`${dev} · ${m} · copilota «vedi» → giornata → scheda → Indietro: torna alla giornata ${desc(w1)}`,w0.d.includes('cmpdlg')&&uguale(w1,w0));
  await indietro(p,m);
  // 6) Condividete → Indietro
  const z0=await S(p);await p.evaluate(()=>window.__shareTrip());await p.waitForTimeout(700);const z1=await S(p);await indietro(p,m);const z2=await S(p);
  ok(`${dev} · ${m} · Condividete → Indietro: pagina, stesso punto`,z1.d.length===1&&uguale(z2,z0)&&Math.abs(z2.y-z0.y)<4);
  ok(`${dev} · ${m} · si resta sempre nel sito (nessun Indietro esce dalla pagina)`,(await S(p)).url===new URL(U).pathname);
  }catch(e){ok(`${dev} · ${m} · ERRORE: ${e.message.split('\n')[0].slice(0,140)} — stato ${JSON.stringify(await S(p).catch(()=>null))}`,false)}
  await c.close()}
 // ── il copilota segue la giornata mentre la scorrete (Claudio: «queste cose le adoro»)
 {const {c,p}=await nuova(dev,opt);await p.evaluate(()=>document.querySelector('.cdet[data-k="extra:7"]').click());await p.waitForTimeout(900);
  const n=await p.evaluate(()=>document.querySelectorAll('#cmpdlg .gt-vt>li').length);const viste=[];
  for(let i=0;i<n;i++){await p.evaluate(i=>document.querySelectorAll('#cmpdlg .gt-vt>li')[i].scrollIntoView({block:'start'}),i);await p.waitForTimeout(700);
   viste.push(await p.evaluate(i=>({t:document.querySelectorAll('#cmpdlg .gt-vt>li')[i].querySelector('.gt-t').textContent.trim(),c:((document.querySelector('#cmpdlg .cpr .cprC')||{}).textContent||'').trim(),m:((document.querySelector('#cmpdlg .cpr .cprB p, #cmpdlg .cpr .cprB li')||{}).textContent||'').trim().slice(0,60)}),i))}
  const giusti=viste.filter(v=>v.c.includes(v.t)).length;
  ok(`${dev} · copilota che segue la giornata: riconosce ${giusti} momenti su ${n} (${viste.map(v=>v.t+(v.c.includes(v.t)?'✓':'✗')).join(' ')})`,n>=4&&giusti>=n-1);
  ok(`${dev} · …e cambia consiglio scorrendo (${new Set(viste.map(v=>v.m)).size} consigli diversi)`,new Set(viste.map(v=>v.m)).size>=3);
  // sotto ogni ora precisa: mattina, pomeriggio, sera
  const fasce=await p.evaluate(()=>[...document.querySelectorAll('#cmpdlg .gt-t')].map(s=>[s.textContent.trim(),s.dataset.fl||'']));
  const atteso=t=>{const m=t.match(/^(\d{1,2})[:.](\d{2})/);if(!m)return '';const h=+m[1];return h<12?'mattina':h<18?'pomeriggio':'sera'};
  ok(`${dev} · orari con mattina/pomeriggio/sera giusti (${fasce.map(f=>f.join('→')).join(', ')})`,fasce.length>3&&fasce.every(f=>f[1]===atteso(f[0])));
  // ⭐ dell'attività principale nella riga del copilota della giornata
  const st=await p.evaluate(()=>[...document.querySelectorAll('#cmpdlg .cpr .cprMk')].map(b=>b.dataset.a+'|'+!!b.getClientRects().length));
  ok(`${dev} · giornata della Capanna Ghezzi: ${dev==='PC'?'nel copilota «☆ Segnate: Capanna Ghezzi»':'sul telefono la riga del copilota non si vede (D-36)'} ${JSON.stringify(st)}`,JSON.stringify(st)===(dev==='PC'?'["tk-ghezzi|true"]':'["tk-ghezzi|false"]'));
  await p.evaluate(()=>document.querySelector('#cmpdlg .cpr .cprMk').click());await p.waitForTimeout(500);
  const sg=await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_segnati')||'[]'));ok(`${dev} · segnato dalla giornata: lo ritrovo tra le segnate ${JSON.stringify(sg)}`,sg.includes('tk-ghezzi'));
  await p.keyboard.press('Escape');await p.waitForTimeout(500);
  const r3=await p.evaluate(()=>[...document.querySelectorAll('#cms-1 .cmstar .cmo,#cms-2 .cmstar .cmo')].map(o=>(o.querySelector('.cdet')||{}).dataset?.k).filter(Boolean));
  ok(`${dev} · …e il compositore mette la giornata della Capanna Ghezzi nella riga ⭐ ${JSON.stringify(r3)}`,r3.includes('extra:7'));
  // ⭐ nella scheda singola: nella riga del copilota, non nel corpo; segno e tolgo; la pagina lo sa
  await p.evaluate(()=>{const a=document.createElement('a');a.href='#r-guaita';a.textContent='.';document.getElementById('programma').appendChild(a);a.click()});await p.waitForTimeout(900);
  const sc=await p.evaluate(()=>({b:(document.querySelector('#peek .cpr .cprMk')||{}).textContent,corpo:[...document.querySelectorAll('#peek .dlb .mkb')].filter(x=>x.getClientRects().length).length}));
  ok(`${dev} · scheda di un ristorante: ⭐ solo nella riga del copilota ${JSON.stringify(sc)}`,/Segna per il viaggio/.test(sc.b||'')&&sc.corpo===0);
  await p.evaluate(()=>document.querySelector('#peek .cpr .cprMk').click());await p.waitForTimeout(500);
  const s5=await p.evaluate(()=>({t:document.querySelector('#peek .cpr .cprMk').textContent,ls:JSON.parse(localStorage.getItem('wm_segnati')||'[]'),pg:[...document.querySelectorAll('.mkb[data-a="r-guaita"]')].filter(x=>!x.closest('dialog')).every(x=>x.classList.contains('on'))}));
  ok(`${dev} · segno Guaita dalla riga: «${s5.t}», salvato, e la lista della pagina lo mostra`,/togli/.test(s5.t)&&s5.ls.includes('r-guaita')&&s5.pg);
  await p.evaluate(()=>document.querySelector('#peek .cpr .cprMk').click());await p.waitForTimeout(500);
  ok(`${dev} · lo tolgo dalla riga`,!(await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_segnati')||'[]'))).includes('r-guaita'));
  await p.keyboard.press('Escape');await p.waitForTimeout(400);
  const q=await p.evaluate(()=>new Promise(r=>{let n=0;const o=new MutationObserver(m=>n+=m.length);o.observe(document.body,{childList:true,subtree:true,attributes:true,characterData:true});setTimeout(()=>{o.disconnect();r(n)},1500)}));
  ok(`${dev} · a riposo la pagina è ferma (${q} modifiche in 1,5 s)`,q<20);
  await c.close()}
 // ── i vostri viaggi (20/12 sera): due viaggi salvati, riaperti, condivisi uno per uno; email e PDF della pagina del viaggio
 {const {c,p}=await nuova(dev,opt);
  const A=["classico:0","classico:1","extra:7","moto:3"],B=["classico:0","extra:7","classico:1","moto:3"];
  const dlgOk=async()=>{const h=await p.evaluate(()=>{const d=document.getElementById('hsdlg');if(d&&d.open){(d.querySelector('[data-hq="save"]')||d.querySelector('[data-hq="go"]')).click();return 1}return 0});if(h)await p.waitForTimeout(700)};
  const salva=async()=>{if(!await p.evaluate(()=>!!document.querySelector('.hs-sv'))){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('#cpd .pp3o')?.click());await p.waitForTimeout(500)}
   const u=await p.evaluate(()=>{const b=document.querySelector('.hs-sv');if(b){b.click();return 'bottone'}return 'nessun bottone'});ok(`${dev} · «💾 Salva questo viaggio» dal copilota (${u})`,u==='bottone');await p.waitForTimeout(600)};
  await p.evaluate(()=>__pUse(0,'go'));await p.waitForTimeout(1200);await dlgOk();
  await salva();
  await p.evaluate(()=>document.querySelector('.cmpsw').click());await p.waitForTimeout(900);
  ok(`${dev} · «Scambia giorno 2 e giorno 3» fa il secondo viaggio`,JSON.stringify(await p.evaluate(()=>__CMP.sel()))===JSON.stringify(B));
  await salva();
  const L=await p.evaluate(()=>__hist.list().map(x=>({id:x.id,s:x.s.join()})));
  ok(`${dev} · in «I vostri viaggi» ci sono tutti e due ${L.length}`,L.length===2&&L.some(x=>x.s===A.join())&&L.some(x=>x.s===B.join()));
  const idA=(L.find(x=>x.s===A.join())||{}).id,idB=(L.find(x=>x.s===B.join())||{}).id;
  await p.evaluate(id=>document.querySelector(`[data-hs="open"][data-id="${id}"]`).click(),idA);await p.waitForTimeout(900);await dlgOk();
  ok(`${dev} · «Riaprite questo» riporta il primo viaggio`,JSON.stringify(await p.evaluate(()=>__CMP.sel()))===JSON.stringify(A));
  await p.evaluate(id=>document.querySelector(`[data-hs="share"][data-id="${id}"]`).click(),idB);await p.waitForTimeout(700);
  const sh=await p.evaluate(()=>{const d=document.querySelector('dialog.pdlg[open]');if(!d)return null;return {l:(d.querySelector('.gt-vl code')||{}).textContent||'',m:(d.querySelector('[data-q="mail"]')||{}).href||'',pdf:!!d.querySelector('[data-q="pdf"]'),open:!!d.querySelector('[data-q="open"]')}});
  ok(`${dev} · «📤 Condividi» su un viaggio salvato: finestra con il suo link, email in bozza e PDF ${sh&&sh.l}`,!!sh&&/#viaggio-wm/i.test(sh.l)&&sh.m.startsWith('mailto:')&&decodeURIComponent(sh.m).includes(sh.l)&&sh.pdf&&sh.open);
  if(sh){const p2=await c.newPage();await p2.goto(U+sh.l.slice(sh.l.indexOf('#')));await p2.waitForTimeout(2000);
   const v=await p2.evaluate(()=>({vm:document.documentElement.classList.contains('gt-vm'),g:[...document.querySelectorAll('#gt-v .gt-vd h2')].map(h=>h.textContent)}));
   ok(`${dev} · quel link apre la pagina di quel viaggio (giorno 2 Capanna Ghezzi, giorno 3 Rafting) ${JSON.stringify(v.g.map(x=>x.slice(-28)))}`,v.vm&&/Capanna Ghezzi/.test(v.g[1]||'')&&/Rafting e Norcia/.test(v.g[2]||''));await p2.close()}
  await p.evaluate(()=>{window.__pr=0;window.print=()=>{window.__pr=1}});
  await p.evaluate(()=>document.querySelector('dialog.pdlg[open] [data-q="pdf"]').click());await p.waitForTimeout(2600);
  const pr=await p.evaluate(()=>({pr:window.__pr,h:location.hash,vm:document.documentElement.classList.contains('gt-vm'),dl:!!document.querySelector('dialog[open]')}));
  ok(`${dev} · «📄 Salvate il PDF» apre la pagina di quel viaggio e la stampa ${JSON.stringify(pr)}`,pr.pr===1&&/^#viaggio-wm/i.test(pr.h)&&pr.vm&&!pr.dl);
  await p.goBack().catch(()=>{});await p.waitForTimeout(1200);
  ok(`${dev} · Indietro dalla pagina del viaggio torna al sito, viaggio aperto intatto`,!(await p.evaluate(()=>document.documentElement.classList.contains('gt-vm')))&&JSON.stringify(await p.evaluate(()=>__CMP.sel()))===JSON.stringify(A));
  await p.evaluate(()=>{window.__pr=0;__shareTrip()});await p.waitForTimeout(700);
  const st=await p.evaluate(()=>{const d=document.querySelector('dialog.pdlg[open]');return d?{m:(d.querySelector('[data-sp="mail"]')||{}).href||'',pdf:!!d.querySelector('[data-sp="pdf"]')}:null});
  ok(`${dev} · «Condividete il viaggio», per la vacanza: email in bozza con il link della pagina e PDF`,!!st&&st.m.startsWith('mailto:')&&/viaggio-wm/i.test(decodeURIComponent(st.m))&&st.pdf);
  if(st){await p.evaluate(()=>document.querySelector('dialog.pdlg[open] [data-sp="pdf"]').click());await p.waitForTimeout(2600);
  ok(`${dev} · …e il suo «📄 Salvate il PDF» stampa la pagina del viaggio`,await p.evaluate(()=>window.__pr===1&&document.documentElement.classList.contains('gt-vm')));
  await p.goBack().catch(()=>{});await p.waitForTimeout(1000)}
  await c.close()}
 // ── la zona del copilota (20/12 sera): nel regalo, passo 3, e i bottoni di «Come si usa» funzionano
 if(dev==='telefono'){/* D-36 (21/12): sul telefono il copilota non c'è: qui si controlla che NON si veda; sul PC le prove restano come sono */
  const {c,p}=await nuova(dev,opt);const v=await p.evaluate(()=>[...document.querySelectorAll('.cpz,#componi,#cpd')].filter(e=>e.getClientRects().length).map(e=>e.id||e.className));ok(`telefono · niente zona del copilota né compositore ${JSON.stringify(v)}`,!v.length);
  ok('telefono · regalo, passo 3: porta alle quattro proposte',await p.evaluate(()=>!!document.querySelector('.tr-cu a[href="#programma"]')));await c.close()}
 else {const {c,p}=await nuova(dev,opt);
  const inV=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.getClientRects().length)return false;const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0},sel);
  await p.evaluate(()=>[...document.querySelectorAll('.rt button')].find(x=>x.dataset.t=='2').click());await p.waitForTimeout(600);
  ok(`${dev} · regalo, passo 3: la zona del copilota con bussola e due bande`,await p.evaluate(()=>{const z=document.querySelector('.cpz-s');return !!z&&!!z.getClientRects().length&&z.querySelectorAll('.cpz-band').length===2&&!!z.querySelector('.cpz-a').getClientRects().length}));
  await p.evaluate(()=>document.querySelector('.cpz-s .cu-go').click());await p.waitForTimeout(1200);
  ok(`${dev} · «Scegliete il vostro viaggio» porta a «Come completare il viaggio»`,await inV('.cpz-cu'));
  await p.evaluate(()=>document.querySelector('.cpz-cu [data-g="prop"]').click());await p.waitForTimeout(1200);
  ok(`${dev} · «Le nostre quattro proposte» porta alle proposte`,await inV('#programma h2')||await inV('.card.pg'));
  await p.evaluate(()=>document.querySelector('.cpz-cu [data-g="edit"]').click());await p.waitForTimeout(1200);
  ok(`${dev} · «Componete il vostro viaggio» porta al compositore`,await inV('#componi'));
  await c.close()}
 // ── l'esempio di «Come si usa», rifatto davvero: le frasi dell'esempio sono quelle che il copilota dice
 if(dev==='PC'){const {c,p}=await nuova(dev,opt);
  const ex=await p.evaluate(()=>[...document.querySelectorAll('.cpz-cu .gt-bub')].map(x=>x.textContent));
  ok(`${dev} · «Come si usa» è del copilota: riquadro viola con la bussola, due bande parallele di 3 passi e il passo 4 comune, con 4 esempi del copilota`,await p.evaluate(()=>{const z=document.querySelector('.cpz-cu');const v=x=>!!x&&!!x.getClientRects().length;return v(z)&&v(z.querySelector('.cpz-a'))&&getComputedStyle(z).borderTopColor==='rgb(122, 75, 158)'&&[...z.querySelectorAll('.cpz-band')].filter(v).length===2&&z.querySelectorAll('.cpz-ba .cpz-row>li').length===3&&z.querySelectorAll('.cpz-bb .cpz-row>li').length===3&&v(z.querySelector('.cpz-fin'))&&v(z.querySelector('[data-g="prop"]'))&&v(z.querySelector('[data-g="edit"]'))})&&ex.length===4);
  if(dev==='telefono'){const fs=await p.evaluate(async()=>{localStorage.setItem('wm_cpd','min');const d=document.getElementById('cpd');const w=ms=>new Promise(r=>setTimeout(r,ms));
    if(!d.classList.contains('cpd-min'))return 'non ridotto';const o=()=>+getComputedStyle(d).opacity;scrollBy(0,300);await w(250);const a=o();await w(700);const b=o();return [a,b]});
   ok(`${dev} · la bussola ridotta si fa trasparente mentre si scorre e torna quando ci si ferma ${JSON.stringify(fs)}`,fs==='non ridotto'||(fs[0]<0.5&&fs[1]===1))}
  ok(`${dev} · «Come si usa»: la striscia dei 4 giorni in ogni passo (7) e il passo 4 con link, email, PDF e viaggi salvati`,await p.evaluate(()=>document.querySelectorAll('.cpz-cu .cpz-ss').length===7&&document.querySelectorAll('.cpz-cu .cpz-fl>li').length===4&&[...document.querySelectorAll('.cpz-cu .cpz-ss')].every(x=>x.children.length===4)));
  ok(`${dev} · la bussola ridotta non ha il quadrato attorno`,await p.evaluate(()=>{const d=document.getElementById('cpd');return !d.classList.contains('cpd-min')||getComputedStyle(d).borderTopStyle==='none'}));
  await p.evaluate(()=>{const b=[...document.querySelectorAll('.mkb[data-a="giro-1"]')].find(x=>!x.closest('dialog'));b.click()});await p.waitForTimeout(800);
  if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
  const t1=await p.evaluate(()=>document.getElementById('cpd').textContent);
  ok(`${dev} · passo 2: il copilota dice «C'è in 2 giornate, nei giorni 1, 2 e 3» e «Ve la metto qui: Arrivo e anello dei Piani»`,/C'è in 2 giornate, nei giorni 1, 2 e 3/.test(t1)&&/Ve la metto qui: Arrivo e anello dei Piani/.test(t1)&&/Mettila nel giorno 1/.test(t1));
  await p.evaluate(()=>[...document.querySelectorAll('#cpd button')].find(x=>/Mettila nel giorno 1/.test(x.textContent)).click());await p.waitForTimeout(1200);
  const off=await p.evaluate(()=>[1,2].map(i=>[...document.querySelectorAll('#cms-'+i+' .cmo.off')].map(o=>o.textContent.includes('Giro in moto n. 1 è già nel giorno 1')).some(Boolean)));
  ok(`${dev} · …nei giorni 2 e 3 la giornata con lo stesso giro si mette da parte ${JSON.stringify(off)}`,off.every(Boolean));
  if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
  const t2=await p.evaluate(()=>document.getElementById('cpd').textContent);
  ok(`${dev} · passo 3: «Qui o nel giorno 3 va il rafting» e «Per il giorno 2 vi suggerisco Rafting e Norcia»`,/Qui o nel giorno 3 va il rafting, che è uno dei due regali/.test(t2)&&/Per il giorno 2 vi suggerisco Rafting e Norcia/.test(t2));
  // completo il viaggio, poi prenotazioni e programma dal copilota
  for(const [i,k] of [[1,'classico:1'],[2,'moto:2'],[3,'moto:3']]){await p.evaluate(([i,k])=>document.querySelector(`#cms-${i} .csel[data-k="${k}"]`).click(),[i,k]);await p.waitForTimeout(600);
   const dl=await p.evaluate(()=>document.getElementById('autodlg')?.open);if(dl){await p.evaluate(()=>document.querySelector('#autodlg [data-si]').click());await p.waitForTimeout(600)}}
  if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
  const vd=await p.evaluate(()=>[...document.querySelectorAll('#cmpls .cmpv')].map(x=>x.dataset.k));ok(`${dev} · copilota: «vedi» su tutti e 4 i giorni ${JSON.stringify(vd)}`,vd.length===4);
  await p.evaluate(()=>document.querySelector('#cpd .cpdBk').click());await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelector('#pov .bkt').click());await p.waitForTimeout(700);
  const bk=await p.evaluate(()=>{const o=document.getElementById('pov');const sd=o.querySelector('.ovside').innerText;return {on:o.classList.contains('bk-on'),fa:/Chiama FonteAntica/.test(sd),gaia:/Chiama Gaia/.test(sd),rist:/I ristoranti del vostro viaggio/.test(sd),guaita:/Guaita/.test(sd),gran:/Granaro/.test(sd)}});
  ok(`${dev} · «Prenotazioni e programma»: FonteAntica, Gaia e i ristoranti del vostro viaggio ${JSON.stringify(bk)}`,Object.values(bk).every(Boolean));
  await p.evaluate(()=>document.querySelector('#pov .bkt').click());await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(600);
  // Condividete: due link giusti; quello «insieme» apre lo stesso viaggio su un altro telefono; «Apritela» apre la pagina
  if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
  await p.evaluate(()=>document.querySelector('#cpd .cpdSh').click());await p.waitForTimeout(700);
  await p.evaluate(()=>[...document.querySelectorAll('dialog[open] [data-sc]')].pop().click());await p.waitForTimeout(400);const l1=await p.evaluate(()=>navigator.clipboard.readText().catch(()=>''));
  const code=(l1.split('#viaggio-')[1]||'');const nl=await p.evaluate(()=>[...document.querySelectorAll('dialog[open] code')].length);
  ok(`${dev} · Condividete: un link solo, quello della pagina del viaggio #viaggio-${code}`,/^wm/.test(code)&&nl===1);
  {const c2=await b.newContext(opt);const p2=await c2.newPage();await p2.goto(U.split('#')[0]+'#viaggio-'+code);await p2.waitForTimeout(2800);await p2.click('#gt-v [data-v="back"] >> visible=true >> nth=0');await p2.waitForTimeout(1500);
   const a=await p.evaluate(()=>JSON.stringify(window.__CMP.sel())),a2=await p2.evaluate(()=>JSON.stringify(window.__CMP.sel()));const m2=await p2.evaluate(()=>localStorage.getItem('wm_segnati'));
   ok(`${dev} · il link aperto su un altro telefono, con «Modificate il viaggio», ritrova lo stesso viaggio e le segnate (${a2}, ${m2})`,a===a2&&/giro-1/.test(m2||''));await c2.close()}
  await p.evaluate(()=>[...document.querySelectorAll('dialog[open] [data-sp="open"]')].pop().click());await p.waitForTimeout(2200);
  const pg=await S(p);ok(`${dev} · «Apritela»: si apre la pagina del viaggio e resta aperta`,pg.vm&&pg.d.length===0);
  await p.goBack();await p.waitForTimeout(1200);const pg2=await S(p);ok(`${dev} · dalla pagina del viaggio, Indietro del browser torna al sito`,!pg2.vm&&pg2.url===new URL(U).pathname);
  await c.close()}
}
// ── strade incrociate: parto da una proposta, poi cambio con le ⭐; dal programma alle schede e ritorno
for(const [dev,opt] of [['PC',{viewport:{width:1366,height:641}}],['telefono',{...devices['Pixel 7']}]].filter(([d])=>!process.env.DEV||d===process.env.DEV)){
 const {c,p}=await nuova(dev,opt);try{
 const sel=()=>p.evaluate(()=>JSON.stringify(window.__CMP.sel()));
 const conf=async()=>{for(let i=0;i<3;i++){const d=await p.evaluate(()=>{const x=[...document.querySelectorAll('dialog[open]')].pop();if(!x)return 0;const b=x.querySelector('[data-x="ok"],[data-si],[data-hq="save"]');if(b){b.click();return 1}return 0});if(!d)break;await p.waitForTimeout(600)}};
 // A) «Prima leggetelo, ora per ora» della Proposta 3 (bottone vero) → scheda di un giro (non un ristorante) → Indietro → programma
 await p.evaluate(()=>{const b=document.querySelectorAll('.pgr')[2];b.scrollIntoView({block:'center'});b.click()});await p.waitForTimeout(1000);
 const a0=await p.evaluate(()=>!document.getElementById('pov').hidden);
 const hg=await p.evaluate(()=>{const v=document.getElementById('pov');const a=[...v.querySelectorAll('a[href^="#giro-"],a[href^="#tk-"],a[href^="#pl-"]')].find(x=>x.getClientRects().length&&!x.closest('.cpr'));if(!a)return '';a.click();return a.getAttribute('href')});await p.waitForTimeout(900);
 const a1=await p.evaluate(()=>({pov:!document.getElementById('pov').hidden,pk:document.getElementById('peek').open}));
 ok(`${dev} · programma della Proposta 3 → scheda ${hg}: si apre sopra il programma, il programma resta ${JSON.stringify(a1)}`,a0&&!!hg&&a1.pov&&a1.pk);
 await p.goBack();await p.waitForTimeout(900);const a2=await p.evaluate(()=>({pov:!document.getElementById('pov').hidden,pk:document.getElementById('peek').open}));
 ok(`${dev} · …tasto indietro: chiude la scheda, resta il programma ${JSON.stringify(a2)}`,a2.pov&&!a2.pk);
 // B) dal programma, «Facciamo questo viaggio» nella pagina della proposta: carico la Proposta 3 intera
 await p.goBack();await p.waitForTimeout(900);ok(`${dev} · …tasto indietro: chiude il programma e resta nel sito`,await p.evaluate(()=>document.getElementById('pov').hidden)&&new URL(p.url()).pathname===new URL(U).pathname);
 await p.evaluate(()=>window.__pUse(2,'go'));await p.waitForTimeout(1200);await conf();
 const s1=await sel();ok(`${dev} · «Facciamo questo viaggio» (Proposta 3): i 4 giorni sono nel viaggio (il giorno 1 è uguale a quello del Classico) ${s1}`,s1==='["classico:0","moto:1","moto:2","moto:3"]');
 if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
 const cp=await p.evaluate(()=>({vedi:document.querySelectorAll('#cmpls .cmpv').length,bk:!!document.querySelector('#cpd .cpdBk'),sh:(document.querySelector('#cpd .cpdSh')||{}).textContent}));
 ok(`${dev} · copilota con la proposta caricata: 4 «vedi», «Prenotazioni» e «Condividete» ${JSON.stringify(cp)}`,cp.vedi===4&&cp.bk&&/Condividete/.test(cp.sh||''));
 // C) la cambio con le ⭐: dalla scheda di Macereto segno il sentiero nella riga del copilota
 await p.evaluate(()=>{const a=document.createElement('a');a.href='#tk-macereto';a.textContent='.';document.getElementById('programma').appendChild(a);a.click()});await p.waitForTimeout(900);
 await p.evaluate(()=>document.querySelector('#peek .cpr .cprMk').click());await p.waitForTimeout(500);await p.keyboard.press('Escape');await p.waitForTimeout(600);
 const st=await p.evaluate(()=>[0,1,2,3].map(i=>[...document.querySelectorAll('#cms-'+i+' .cmstar .cmo')].map(o=>(o.querySelector('.cdet')||{dataset:{}}).dataset.k).filter(Boolean)));
 ok(`${dev} · ho segnato Macereto: la riga ⭐ lo propone nei giorni giusti ${JSON.stringify(st)}`,st[1].includes('extra:8')&&st[2].includes('extra:8')&&!st[0].length&&!st[3].length);
 // lo metto nel giorno 3 al posto di Fiastra (il rafting resta nel giorno 2)
 await p.evaluate(()=>document.querySelector('#cms-2 .cmstar .csel[data-k="extra:8"]').click());await p.waitForTimeout(900);await conf();
 const s2=await sel();ok(`${dev} · lo metto nel giorno 3: il rafting resta nel giorno 2 ${s2}`,s2==='["classico:0","moto:1","extra:8","moto:3"]');
 const off=await p.evaluate(()=>[...document.querySelectorAll('#cms-1 .cmo.off')].some(o=>o.querySelector('.cdet[data-k="extra:8"]')&&/giorno 3/i.test(o.textContent)));
 ok(`${dev} · nel giorno 2 la giornata di Macereto ora è messa da parte («… giorno 3»)`,off);
 // la giornata del giorno 3 si riapre da «vedi» e la ⭐ dice «togli»
 if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
 await p.evaluate(()=>document.querySelectorAll('#cmpls .cmpv')[2].click());await p.waitForTimeout(900);
 const g3=await p.evaluate(()=>({t:(document.querySelector('#cmpdlg .cdh [data-k]')||{}).dataset?.k,mk:[...document.querySelectorAll('#cmpdlg .cpr .cprMk')].map(b=>b.textContent)}));
 ok(`${dev} · «vedi» del giorno 3 apre Macereto, e il copilota sa che è già segnato ${JSON.stringify(g3)}`,g3.t==='extra:8'&&g3.mk.length===1&&/togli/.test(g3.mk[0]));
 await p.keyboard.press('Escape');await p.waitForTimeout(600);
 // D) prenotazioni del viaggio misto: ci sono i ristoranti del giorno 3 nuovo (Mamma Ida o Taverna) e quelli dei giorni della proposta
 if(dev==='telefono'){await p.evaluate(()=>document.querySelector('#cpd .cpdOpen')?.click());await p.waitForTimeout(600)}
 await p.evaluate(()=>document.querySelector('#cpd .cpdBk').click());await p.waitForTimeout(1200);
 const bk=await p.evaluate(()=>{const o=document.getElementById('pov');return {aperto:!o.hidden,tab:[...o.querySelectorAll('.ovtabs button')].map(b=>b.textContent.trim()).join(' | '),side:o.querySelector('.ovside').textContent}});
 ok(`${dev} · Prenotazioni del viaggio misto: i 4 giorni giusti (${bk.tab})`,bk.aperto&&/Giorno 3 · Macereto/.test(bk.tab)&&/Giorno 2 · Rafting/.test(bk.tab));
 ok(`${dev} · …e la cena del giorno di Macereto (Guaita) è tra le prenotazioni`,/Guaita/.test(bk.side));
 // E) dal programma un link a una sezione chiude il programma e porta lì; il tasto indietro non esce dal sito
 const sec=await p.evaluate(()=>{const a=[...document.querySelectorAll('#pov a[href^="#"]')].find(x=>!/^#(tk-|giro-|pl-|r-|fd-|gift-|prg-|ev-)/.test(x.getAttribute('href'))&&x.getClientRects().length);if(!a)return '';a.click();return a.getAttribute('href')});await p.waitForTimeout(1000);
 if(sec){const e1=await p.evaluate(()=>document.getElementById('pov').hidden);await p.goBack();await p.waitForTimeout(1000);
  ok(`${dev} · dal programma il link ${sec} chiude il programma; poi il tasto indietro resta nel sito`,e1&&new URL(p.url()).pathname===new URL(U).pathname)}
 else{await p.keyboard.press('Escape');await p.waitForTimeout(500);ok(`${dev} · programma: Esc lo chiude`,await p.evaluate(()=>document.getElementById('pov').hidden))}
 // F) «Partiamo da questo e lo cambiamo» con un viaggio già fatto: chiede conferma e non perde le ⭐
 await p.evaluate(()=>window.__pUse(0,'edit'));await p.waitForTimeout(900);const ask=await p.evaluate(()=>!![...document.querySelectorAll('dialog[open]')].length);await conf();
 const s3=await sel();const mk=await p.evaluate(()=>JSON.parse(localStorage.getItem('wm_segnati')||'[]'));
 ok(`${dev} · «Partiamo da questo» (Proposta 1) sopra un viaggio già fatto: ${ask?'chiede conferma, ':''}carica la proposta, tiene le ⭐ e salva il viaggio di prima ${s3} ${JSON.stringify(mk)}`,s3==='["classico:0","classico:1","extra:7","moto:3"]'&&mk.includes('tk-macereto')&&/extra:8/.test(await p.evaluate(()=>localStorage.getItem('wm_storia')||'')));
 }catch(e){ok(`${dev} · strade incrociate · ERRORE: ${e.message.split('\n')[0].slice(0,160)}`,false)}
 await c.close()}
console.log(R.join('\n'));console.log('errori',JSON.stringify(errs));await b.close();process.exit(R.some(r=>r.startsWith('NO'))||errs.length?1:0)})();
