// Solo sentieri segnati e frequentati (26/12, V33, D-77): tre camminate al posto di sette. Link, codici, viaggi salvati e preferiti di prima si aprono
// con la giornata sostituta e lo dicono; ogni giornata dichiara il pranzo; «Per domani» segue la giornata scelta dopo, in ogni combinazione. Uso: node tools/collaudo_sentieri.js URL
const {chromium}=require('playwright');const U=process.argv[2];const err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
const J=JSON.stringify,NOTA=/chiedete sempre a FonteAntica/i,CAMBIO=/Abbiamo cambiato qualche camminata/;
// i posti delle giornate nei link già mandati: non si spostano mai, le nuove si aggiungono in fondo
const POSTI='classico:0 lento:0 extra:5 classico:1 cime:1 moto:1 classico:2 cime:2 moto:2 extra:1 extra:2 extra:0 extra:3 extra:4 lento:2 classico:3 cime:3 moto:3 lento:3 extra:6 extra:7 extra:8 extra:9'.split(' ');
const TOLTE='extra:5 classico:2 cime:2 extra:3 extra:4 lento:2 classico:3 cime:3 extra:6'.split(' '),TK='tk-1 tk-2 tk-3 tk-4 tk-A tk-B tk-C'.split(' ');
const VIA=/Monte Vettore|Lago di Pilato e|Monte Lieto|Abuzzago|Macchialta|Cima del Lago|Lame Rosse|komoot/i;
(async()=>{const b=await chromium.launch();
await Promise.all([['pc',{viewport:{width:1366,height:768}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]].map(async([nm,o])=>{
 const pe=[];const apri=async(hash,ls)=>{const c=await b.newContext(o);const p=await c.newPage();p.on('pageerror',e=>pe.push(e.message));await p.goto(U);
  await p.evaluate(ls=>{['gs-mai','gx-open','rg-min'].forEach(k=>localStorage.setItem(k,'1'));Object.entries(ls||{}).forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))},ls);
  await p.goto('about:blank');await p.goto(U+(hash||''));await p.waitForTimeout(2200);return p};
 const vista=p=>p.evaluate(()=>{const v=document.querySelector('#gt-v');return {v:!!(v&&v.getClientRects().length),x:v?v.textContent:'',g:[...document.querySelectorAll('#gt-v .gt-vd h2')].map(x=>x.dataset.k),cod:[...new Set([...v.innerHTML.matchAll(/#viaggio-(wm[\w-]+)/gi)].map(m=>m[1].toLowerCase()))]}});
 // 1. le quattro proposte di prima, come link già mandati: si aprono con le proposte di oggi
 for(const [n,cod,att] of [[1,'wm147g',['classico:0','classico:1','extra:7','moto:3']],[2,'wm158h',['classico:0','cime:1','extra:8','lento:3']],[4,'wm24fj',['lento:0','classico:1','extra:9','lento:3']]]){
  const p=await apri(`#viaggio-${cod}-270610-0p`),t=await vista(p);
  ok(t.v&&J(t.g)===J(att),`${nm} link vecchio della Proposta ${n}: si apre con ${J(t.g)}`);ok(CAMBIO.test(t.x)&&/non c'è più/.test(t.x)&&/Al suo posto/.test(t.x),`${nm} link vecchio della Proposta ${n}: dice cosa è cambiato`);
  ok(t.cod.length===1&&t.cod[0]!==`${cod}-270610-0p`&&!/-0p$/.test(t.cod[0].slice(0,12)),`${nm} link vecchio della Proposta ${n}: da qui si condivide il viaggio aggiornato ${J(t.cod)}`);
  const u=t.cod[0];await p.context().close();const q=await apri('#viaggio-'+u),t2=await vista(q);ok(J(t2.g)===J(att)&&!CAMBIO.test(t2.x),`${nm} …e il link aggiornato apre lo stesso viaggio, senza avviso`);await q.context().close()}
 {const p=await apri('#viaggio-wm169i-270610'),t=await vista(p);ok(J(t.g)===J(['classico:0','moto:1','moto:2','moto:3'])&&!CAMBIO.test(t.x),`${nm} link vecchio della Proposta 3: identico, nessun avviso`);await p.context().close()}
 // 2. viaggio in corso, viaggio salvato, preferiti
 const V=['classico:0','cime:1','cime:2','cime:3'],N=['classico:0','cime:1','extra:8','lento:3'];
 let p=await apri('',{wm_viaggio:{s:V,d:'2027-06-10'},wm_segnati:['tk-3','tk-1','giro-1'],wm_storia:[{id:'x1',t:1766700000000,n:'Proposta 2 · Alta quota',s:V,d:'2027-06-10',f:true}]});
 let r=await p.evaluate(()=>({s:__CMP.sel(),d:__CMP.date(),mk:JSON.parse(localStorage.getItem('wm_segnati')),h:__hist.list(),top:document.querySelector('#gt-top')?.textContent||'',cam:__CMP.cam()}));
 ok(J(r.s)===J(N)&&r.d==='2027-06-10',`${nm} viaggio in corso: ${J(r.s)}, la data resta`);ok(J(r.mk)===J(['tk-ghezzi','tk-macereto','giro-1']),`${nm} preferiti: ${J(r.mk)}`);
 ok(CAMBIO.test(r.cam)&&/Monte Lieto/.test(r.cam)&&/Ora la stella è su/.test(r.cam),`${nm} viaggio in corso: l'avviso dice giornate e stelle cambiate`);
 ok(r.h.length===1&&J(r.h[0].s)===J(N)&&/Proposta 2 · Boschi e pascoli/.test(r.h[0].n),`${nm} viaggio salvato: c'è ancora, aggiornato (${r.h[0]&&r.h[0].n})`);
 await p.reload();await p.waitForTimeout(1500);ok(await p.evaluate(()=>/non c'è più/.test(__CMP.cam())),`${nm} dopo il refresh l'avviso c'è ancora`);
 if(nm==='pc'){await p.evaluate(()=>[...document.querySelectorAll('[data-cam]')].find(x=>x.getClientRects().length).click());await p.waitForTimeout(400);await p.reload();await p.waitForTimeout(1500);
  ok(await p.evaluate(()=>!__CMP.cam()&&!document.querySelector('.gt-cam')),'pc «Ho capito»: l\'avviso sparisce e non torna')}
 // 3. ogni giornata tolta e ogni sentiero tolto hanno una sostituta che esiste, senza doppioni, in tutte le combinazioni
 r=await p.evaluate(([T,TK])=>{const O=__CMP.OPT,B=[],R=__CMP.RITIRATI,per=()=>[...O.map(o=>o.k),...T];let n=0;
  const G1=['classico:0','lento:0','extra:5'],G4=['classico:3','cime:3','moto:3','lento:3'],M=per().filter(k=>!G1.includes(k)&&!G4.includes(k));
  const acts=k=>{const {p,d}=__CMP.src(k);return [...new Set([...JSON.stringify(p.dev[d]).matchAll(/#((?:tk|giro)-[\w]+)/g)].map(m=>m[1]))]};
  for(const a of G1)for(const b of M)for(const c of M)for(const e of G4){if(b===c)continue;n++;const s=[a,b,c,e],m=__CMP.MIG(s,[]).s;if(m.some(k=>!__CMP.byK(k)))B.push(['manca',s]);if(new Set(m).size<4)B.push(['doppia',s,m]);
   const av=s.every(k=>!R.g[k]);if(av)continue;const tk=m.flatMap(k=>acts(k).filter(x=>/^tk/.test(x)));if(new Set(tk).size<tk.length)B.push(['sentiero due volte',s,m])}
  return {n,B:B.slice(0,5),nb:B.length,tk:TK.filter(k=>!R.tk[k]||!document.getElementById(R.tk[k][2])),g:T.filter(k=>!R.g[k])}},[TOLTE,TK]);
 ok(!r.nb&&!r.tk.length&&!r.g.length,`${nm} ${r.n} viaggi possibili con le giornate di prima: tutti si aprono, nessuna giornata doppia ${J(r.B)}`);
 r=await p.evaluate(()=>({l:__CMP.LNK,o:__CMP.OPT.map(o=>o.k),fuori:__CMP.OPT.filter(o=>!__CMP.LNK.includes(o.k)).map(o=>o.k)}));ok(J(r.l)===J(POSTI)&&!r.fuori.length&&r.o.length===14,`${nm} i posti nei link sono fissi: 20 di prima più 3 in fondo; giornate da scegliere: ${r.o.length}`);
 // 4. i sentieri: tre, con nota, segnavia, orientamento, telefono del Parco, traccia
 r=await p.evaluate(()=>[...document.querySelectorAll('article[id^="tk-"]')].map(a=>({id:a.id,x:a.textContent,parco:!!a.querySelector('a[href="tel:+390737961014"]'),tr:[...a.querySelectorAll('.tkun a, a.tkun, a[href$=".gpx"], a[href*="wikiloc"]')].map(x=>x.getAttribute('href'))})));
 ok(J(r.map(x=>x.id))===J(['tk-ghezzi','tk-macereto','tk-belvedere']),`${nm} tre camminate: ${r.map(x=>x.id)}`);
 r.forEach(x=>ok(NOTA.test(x.x)&&x.parco&&/Orientamento/.test(x.x)&&/segnavia/i.test(x.x)&&x.tr.length>0,`${nm} ${x.id}: nota FonteAntica, Parco, orientamento, segnavia, traccia ${J(x.tr)}`));
 for(const g of r.flatMap(x=>x.tr).filter(x=>/\.gpx$/.test(x)).filter((x,i,a)=>a.indexOf(x)===i)){const t=await p.evaluate(async g=>{const q=await fetch(g);return q.ok?q.text():''},g);ok((t.match(/<trkpt/g)||[]).length>50&&/OpenStreetMap/.test(t),`${nm} ${g}: si scarica e ha i punti e la licenza`)}
 // 5. le giornate: la nota dove si cammina e solo lì, il pranzo sempre dichiarato, mai cammino e giro in moto insieme
 r=await p.evaluate(()=>__CMP.OPT.map(o=>{const {p,d}=__CMP.src(o.k),x=document.createElement('div');x.innerHTML=__vday(p,d);const j=JSON.stringify(p.dev[d]);return {k:o.k,cam:j.includes('#tk-'),giro:/#giro-\d/.test(j),sacco:p.dev[d].some(e=>e[4]==='sacco'),pz:[...x.querySelectorAll('.gt-pz')].map(y=>y.textContent),t:x.textContent}}));
 ok(r.every(x=>x.cam===NOTA.test(x.t))&&r.filter(x=>x.cam).length===3,`${nm} la nota sta nelle tre giornate a piedi e solo lì`);ok(r.every(x=>!(x.cam&&x.giro)),`${nm} nessuna giornata mescola cammino e giro in moto`);
 ok(r.every(x=>x.pz.length===1&&/al sacco/.test(x.pz[0])===x.sacco),`${nm} pranzo dichiarato in tutte le ${r.length} giornate, al sacco solo in ${r.filter(x=>x.sacco).map(x=>x.k)}`);
 ok(r.every(x=>!VIA.test(x.t.replace(/col Vettore|sotto il Vettore/g,''))),`${nm} niente resti dei percorsi tolti nelle giornate ${r.filter(x=>VIA.test(x.t)).map(x=>x.k)}`);
 ok(await p.evaluate(()=>{const s=document.body.cloneNode(true);s.querySelectorAll('script,style,.gt-cam,.gt-camn,.hs-was').forEach(x=>x.remove());return (s.textContent.match(/Monte Lieto|Abuzzago|Macchialta|Cima del Lago|Lame Rosse|Alta quota|komoot/gi)||[]).join()})==='' ,`${nm} niente resti nella pagina`);
 // 5b. ogni giornata ha la sua icona, e quella giusta (26/12, segnalato da Claudio: sparite nella 1.0.4 dalle schede delle proposte): scheda della proposta, programma, compositore
 r=await p.evaluate(()=>{const B=[],ico=x=>{const t=x&&x.querySelector('.tic');return t&&t.getClientRects().length?t.textContent:''},att=k=>{const {p,d}=__CMP.src(k),j=JSON.stringify(p.dev[d]);return [['🥾',/#tk-/],['🏍️',/#giro-/],['🛶',/#gift-rafting/]].filter(x=>x[1].test(j)).map(x=>x[0])};
  const prova=(dove,k,x)=>{const t=ico(x);if(!t)B.push(dove+': senza icona');else if(['🥾','🏍️','🛶'].some(e=>t.includes(e)!==att(k).includes(e)))B.push(dove+': icona sbagliata '+t)};let n=0;
  __PRG.forEach((q,i)=>{const L=document.querySelectorAll('.card.pg')[i].querySelectorAll('.pgdb');for(let j=0;j<4;j++){const k=__CMP.ALIAS[q.id+':'+j]||q.id+':'+j;prova(`Proposta ${i+1} giorno ${j+1}`,k,L[j]);openP(i,j+1);prova(`programma ${i+1} giorno ${j+1}`,k,document.querySelector('#pov .ovb h4'));n+=2}});closeP();
  __CMP.OPT.forEach(o=>{const x=document.createElement('div');x.innerHTML=icg(o.k);n++;if(!x.textContent.trim())B.push(o.k+': senza icona')});return {n,B}});
 ok(r.n===46&&!r.B.length,`${nm} ogni giornata ha la sua icona, nelle quattro proposte, nel programma e nel compositore (${r.n} controlli) ${J(r.B)}`);
 // 5c. ogni riquadro foto ha davvero una foto dentro (26/12, segnalato da Claudio sul PDF: riquadri bianchi): tutte le immagini della pagina e quelle nominate nei dati si caricano, ognuna delle tre camminate ha la sua
 r=await p.evaluate(async()=>{const B=[],carica=u=>new Promise(k=>{const i=new Image();i.onload=()=>k(i.naturalWidth);i.onerror=()=>k(0);i.src=u}),N=new Set();
  document.querySelectorAll('img').forEach(i=>{const s=i.getAttribute('src');s?N.add(i.src):i.getClientRects().length&&B.push('img senza indirizzo: '+i.className)});
  for(const m of document.documentElement.innerHTML.matchAll(/["'(]([\w-]+\.(?:jpe?g|png|webp|svg))["')]/g))N.add(new URL(m[1],location.href.split('#')[0]).href);
  const L=[...N].filter(u=>u.startsWith(location.origin)||u.startsWith('data:'));for(const [u,w] of await Promise.all(L.map(async u=>[u,await carica(u)])))if(!w)B.push(u.slice(-50));
  const T=['ghezzi','macereto','belvedere'].map(k=>{const e=document.getElementById('tk-'+k),i=e&&(e.matches('.tf img')?e:e.querySelector('.tf img'));return i?i.getAttribute('src'):k+': senza foto'});return {n:L.length,B,T}});
 ok(r.n>=35&&!r.B.length&&r.T.every(x=>/\.jpg$/.test(x)),`${nm} ogni riquadro foto ha la sua foto, e si carica (${r.n} immagini; camminate: ${r.T.join(', ')}) ${J(r.B)}`);
 // 6. «Per domani»: ogni giornata di oggi con ogni giornata di domani possibile, nella pagina del viaggio e nella stampa
 r=await p.evaluate(()=>{const D=window.__domani;if(!D)return {n:0,B:['manca __domani']};const O=__CMP.OPT.map(o=>o.k),fine=['moto:3','lento:3'],in1=['classico:0','lento:0'],B=[];let n=0;
  for(const a of O.filter(k=>!fine.includes(k)))for(const z of O.filter(k=>!in1.includes(k)&&k!==a)){n++;const ul=fine.includes(z),t=D(a,z,ul?2:in1.includes(a)?0:1,'trip').replace(/<[^>]+>/g,''),{p,d}=__CMP.src(z),j=JSON.stringify(p.dev[d]),sac=p.dev[d].some(e=>e[4]==='sacco'),cam=j.includes('#tk-');
   if(/al sacco|panini/i.test(t)!==true)B.push([a,z,'pranzo non detto',t]);if(sac&&/Niente panini/.test(t)||!sac&&!/Niente panini/.test(t))B.push([a,z,'pranzo sbagliato',t]);
   if(cam!==/Parco/.test(t))B.push([a,z,'Parco',t]);if(cam!==/Garmin/.test(t))B.push([a,z,'traccia',t]);if(/#giro-\d/.test(j)!==/GPX sul navigatore/.test(t))B.push([a,z,'gpx',t]);if(ul!==/Domani si riparte/.test(t))B.push([a,z,'bagagli',t])}
  return {n,B}});
 ok(r.n>100&&!r.B.length,`${nm} «Per domani» giusto in tutte le ${r.n} coppie oggi/domani ${J(r.B.slice(0,3))}`);
 await p.context().close();
 // 7. gli indirizzi vecchi delle schede
 for(const [h,n] of [['tk-1','tk-macereto'],['tk-A','tk-belvedere'],['tk-C','tk-ghezzi']]){p=await apri('#'+h);
  r=await p.evaluate(n=>{const c=document.getElementById(n),q=c.querySelector('.gt-camn'),b=(q||c).getBoundingClientRect();return {h:location.hash,t:q?q.textContent:'',vis:!!q&&q.getClientRects().length>0,y:Math.round(b.top)}},n);
  ok(r.h==='#'+n&&/Qui prima c'era/.test(r.t)&&r.vis&&r.y>-200&&r.y<900,`${nm} #${h}: si apre ${n} e dice cosa c'era prima ${J(r)}`);await p.context().close()}
 ok(!pe.length,nm+' nessun errore nella pagina '+J(pe))}));
console.log('errori',J(err));await b.close();process.exit(err.length?1:0)})();
