// 26/12/2026, segnalato da Claudio: «copilota continua a coprire schede». Sul PC la riga del copilota stava SOPRA la fine di ogni scheda:
// le ultime righe (nei sentieri i consigli di sicurezza) non si leggevano nemmeno scorrendo fino in fondo.
// Prova: si apre ogni scheda, si scorre con la rotella fino in fondo e l'ultima riga deve vedersi, sopra il copilota. Sul telefono il copilota non c'è (D-36).
// Uso: node tools/collaudo_copilota_spazio.js http://127.0.0.1:8791/index.html   → righe «ok»/«NO» e «errori [...]»
const {chromium,devices}=require('playwright');
const U=process.argv[2]||'http://127.0.0.1:8791/index.html';
(async()=>{const b=await chromium.launch();const errs=[];const ok=(n,c)=>console.log((c?'ok  ':'NO  ')+n);
const giro=async(dev,opt)=>{const tel=dev==='telefono';const c=await b.newContext(opt);const p=await c.newPage();p.on('pageerror',e=>errs.push(dev+': '+e.message));
 await p.goto(U);await p.evaluate(()=>{for(const k of ['gs-mai','gx-open','rg-min'])localStorage.setItem(k,'1')});await p.reload();await p.waitForTimeout(2000);
 const ids=await p.evaluate(()=>[...new Set([...[...document.querySelectorAll('[id^="tk-"],[id^="giro-"],[id^="pl-"]')].filter(e=>!e.closest('dialog')&&e.querySelector('h3,h4')).map(e=>e.id),...[...document.querySelectorAll('.rcx[data-rk]')].map(e=>'r-'+e.dataset.rk)])]);
 const male=[];let viste=0;
 /* la misura: dopo aver scorso in fondo, l'ultimo pezzo di testo è dentro la zona che scorre, sopra il copilota, e niente gli sta davanti */
 const misura=()=>p.evaluate(()=>{const d=document.querySelector('dialog[open]');if(!d)return {no:'non si apre'};const s=d.querySelector('.dlb'),x=d.querySelector(':scope>.cpr');
  const S=s.getBoundingClientRect(),D=d.getBoundingClientRect(),X=x&&x.getClientRects().length?x.getBoundingClientRect():null;
  const w=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);let r=null,t='';while(w.nextNode()){const n=w.currentNode;if(!n.data.trim()||!n.parentElement.getClientRects().length)continue;const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects())if(q.width>2&&q.height>2&&(!r||q.bottom>r.bottom)){r=q;t=n.data.trim()}}
  if(!r)return {no:'senza testo'};const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  return {cop:!!X,sovr:X?Math.round(S.bottom-X.top):0,fuori:X?Math.round(X.bottom-D.bottom):0,vis:!!e&&s.contains(e)&&r.bottom<=S.bottom+1,alt:Math.round(S.height),win:innerHeight,t:t.slice(-40)}});
 const fondo=async()=>{const q=await p.evaluate(()=>{const s=document.querySelector('dialog[open] .dlb');if(!s)return null;const r=s.getBoundingClientRect();return [r.left+r.width/2,r.top+60]});if(!q)return;
  if(tel)await p.evaluate(()=>{const s=document.querySelector('dialog[open] .dlb');s.scrollTop=s.scrollHeight});else await p.mouse.move(q[0],q[1]);
  /* le foto si caricano mentre si scorre e allungano la scheda: si continua, come farebbe una persona, finché si è davvero in fondo */
  for(let i=0,giu=0;i<12&&giu<2;i++){if(!tel)await p.mouse.wheel(0,20000);await p.waitForTimeout(90);
   giu=await p.evaluate(()=>{const s=document.querySelector('dialog[open] .dlb');return s.scrollTop+s.clientHeight>=s.scrollHeight-2&&[...s.querySelectorAll('img')].every(i=>i.complete)})?giu+1:0}};
 for(const id of ids){await p.evaluate(id=>{openP(0,1);const a=document.createElement('a');a.href='#'+id;document.querySelector('#pov .ovb').append(a);a.click();a.remove()},id);await p.waitForTimeout(250);
  await fondo();const m=await misura();viste++;
  if(m.no||!m.vis||m.sovr>0||m.fuori>0||m.cop===tel||(!tel&&m.alt<m.win*.4))male.push(id+' '+JSON.stringify(m));
  /* «Altro» del copilota aperto: si allarga verso l'alto, ma la scheda resta leggibile fino in fondo */
  if(!tel&&await p.evaluate(()=>{const o=[...document.querySelectorAll('dialog[open]>.cpr .cprMore')].find(e=>e.getClientRects().length);if(o)o.click();return !!o})){await p.waitForTimeout(80);await fondo();const n=await misura();if(n.no||!n.vis||n.sovr>0||n.fuori>0)male.push(id+' con «Altro» '+JSON.stringify(n))}
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());closeP()});await p.waitForTimeout(150)}
/* 26 schede dal 26/12: tre sentieri al posto di sette (D-77) */
 ok(`${dev} · ${viste} schede: ${tel?'niente copilota, e':'il copilota sta sotto e non copre niente;'} in fondo si legge l'ultima riga${male.length?' · '+male.length+' sbagliate: '+male.slice(0,4).join(' | '):''}`,viste===26&&!male.length);
 /* le giornate delle proposte: anche lì il copilota sta sotto il testo, non sopra */
 if(!tel){const g=[];for(let i=0;i<4;i++)for(let d=1;d<=4;d++){await p.evaluate(([i,d])=>openP(i,d),[i,d]);await p.waitForTimeout(150);
   const m=await p.evaluate(()=>{const w=document.querySelector('#pov .ovw'),x=w.querySelector(':scope>.cpr'),s=w.querySelector('.ovgrid');return x&&x.getClientRects().length?Math.round(s.getBoundingClientRect().bottom-x.getBoundingClientRect().top):'senza copilota'});
   if(!(m<=0))g.push('proposta '+(i+1)+' giorno '+d+': '+m);await p.evaluate(()=>closeP());await p.waitForTimeout(80)}
  ok(`${dev} · 16 giornate delle proposte: il copilota sta sotto il testo${g.length?' · '+g.join(' | '):''}`,!g.length)}
 /* 26/12: si cambia giorno cliccando le linguette: la finestra non deve scivolare di lato e tagliare le scritte a sinistra */
 if(!tel){const g=[];for(let i=0;i<4;i++){await p.evaluate(i=>openP(i,1),i);await p.waitForTimeout(150);for(let d=2;d<=4;d++){await p.locator('#pov .ovtabs button').filter({hasText:'Giorno '+d}).first().click();await p.waitForTimeout(350);
   const m=await p.evaluate(()=>{const w=document.querySelector('#pov .ovw'),h=w.querySelector('.ovb');return [w.scrollLeft,Math.round(w.getBoundingClientRect().left-h.getBoundingClientRect().left),document.getElementById('pov').scrollLeft]});
   if(m[0]||m[1]>0||m[2])g.push('proposta '+(i+1)+' giorno '+d+': '+m)}await p.evaluate(()=>closeP());await p.waitForTimeout(80)}
  ok(`${dev} · cliccando i giorni la finestra resta dritta, niente scritte tagliate${g.length?' · '+g.join(' | '):''}`,!g.length)}
 await c.close()};
await Promise.all([giro('PC 1327×825',{viewport:{width:1327,height:825}}),giro('PC 1366×641',{viewport:{width:1366,height:641}}),giro('telefono',{...devices['Pixel 7']})]);
console.log('errori '+JSON.stringify(errs));await b.close()})()
