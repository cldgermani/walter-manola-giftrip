/* Collaudo delle schede uniche e dei collegamenti (19/12/2026).
   Blocca la pubblicazione (esce con codice 1) se:
   - un ristorante, sentiero, giro o luogo ha una scheda diversa da un punto all'altro del sito;
   - un nome di ristorante, in qualunque punto (A tavola, programma, giornate, compositore, promemoria, pagina del viaggio), non si apre;
   - un collegamento interno non porta a niente, o «Indietro» non riporta alla scheda di prima e poi alla pagina;
   - la scheda completa di un ristorante perde un pezzo (foto, Da ordinare con le foto dei piatti, Perché piace, La critica, recensioni, contatti);
   - c'è un errore JavaScript.
   Uso: node tools/collaudo_schede.js [cartella o URL]   (predefinito: anteprima/, servita in locale) */
const {chromium,devices}=require('playwright');const path=require('path'),http=require('http'),fs=require('fs');
const ARG=process.argv[2]||path.join(__dirname,'..','anteprima');
/* dati che oggi non esistono: si dicono, non si inventano (vedi docs/REGOLE.md) */
const SENZA_CRITICA=new Set(['casette','tipico','filanda','laghetto','tavernetta']);
const SENZA_RECENSIONI=new Set(['branca','filanda','laghetto','tavernetta']);
const fails=[],notes=[];const F=(...a)=>fails.push(a.join(' '));
function serve(dir){return new Promise(r=>{const s=http.createServer((q,res)=>{let p=decodeURIComponent(q.url.split('?')[0].split('#')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(dir,p);
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return}const t={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.gpx':'application/gpx+xml','.svg':'image/svg+xml'}[path.extname(f)]||'application/octet-stream';res.writeHead(200,{'content-type':t});res.end(d)})});s.listen(0,()=>r(s))})}
const norm=h=>h.replace(/\s+id="[^"]*"/g,'').replace(/\s+(open|data-from)="?[^"\s>]*"?/g,'').replace(/ aria-expanded="(true|false)"/g,'').replace(/ class="([^"]*)"/g,(m,c)=>' class="'+c.split(/\s+/).filter(x=>x&&!/^(gt-peekr|on|gt-open|gt-flash)$/.test(x)).sort().join(' ')+'"').replace(/\s+/g,' ').trim();
(async()=>{let srv=null,URL0=ARG;if(!/^https?:/.test(ARG)){srv=await serve(ARG);URL0=`http://127.0.0.1:${srv.address().port}/index.html`}
const b=await chromium.launch();
for(const [dev,opt] of [['PC 1280',{viewport:{width:1280,height:900}}],['telefono',{...devices['Pixel 7']}]]){
 const ctx=await b.newContext(opt);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('gs-mai','1');localStorage.setItem('gx-open','1')});await p.goto(URL0+'#collaudo');await p.waitForTimeout(1200);
 await p.evaluate(()=>{document.documentElement.classList.remove('gs-lock');const g=document.getElementById('gs');if(g)g.remove()});
 /* 1. una sola scheda completa per ristorante, con tutti i pezzi */
 const cards=await p.evaluate(()=>[...document.querySelectorAll('.rcx[data-rk]')].map(c=>({k:c.dataset.rk,img:!!c.querySelector('.tvf img'),h:(c.querySelector('h3')||{}).textContent||'',ord:/Da ordinare/.test(c.textContent),dsh:!!c.querySelector('.rdsh img'),y:/Perché piace/.test(c.textContent),n:/La critica/.test(c.textContent),rv:!!c.querySelector('.tvr blockquote'),tel:!!c.querySelector('a[href^="tel:"]'),go:/Portami lì/.test(c.textContent),seg:!!c.querySelector('.inp')})));
 const ks={};cards.forEach(c=>{ks[c.k]=(ks[c.k]||0)+1});
 Object.entries(ks).forEach(([k,n])=>{if(n!==1)F(dev,'scheda',k,'presente',n,'volte invece di una')});
 if(Object.keys(ks).length<12)F(dev,'schede ristoranti',Object.keys(ks).length,'invece di 12');
 cards.forEach(c=>{['img','h','ord','dsh','tel','go','seg'].forEach(x=>{if(!c[x])F(dev,'scheda',c.k,'senza',x)});
  if(!c.y&&!SENZA_CRITICA.has(c.k))F(dev,'scheda',c.k,'senza «Perché piace»');if(!c.n&&!SENZA_CRITICA.has(c.k))F(dev,'scheda',c.k,'senza «La critica»');
  if(!c.rv&&!SENZA_RECENSIONI.has(c.k))F(dev,'scheda',c.k,'senza recensioni');
  if(SENZA_CRITICA.has(c.k)&&c.y&&c.n)notes.push(c.k+': ora ha «Perché piace» e «La critica», toglierlo da SENZA_CRITICA')});
 /* 2. tutti i contesti: proposte giorno per giorno, compositore, Dove prenotare, pagina del viaggio di ogni proposta */
 const NM={guaita:/Guaita/,castoro:/Castoro/,granaro:/Granaro/,sienti:/Sienti['’]n può/,ida:/Mamma Ida/,taverna:/Taverna Castelluccio/,branca:/Brancaleone/,casette:/Casette/,tipico:/Ristorante Tipico/,filanda:/Filanda/,tavernetta:/Tavernetta/,laghetto:/Laghetto/};
 const scan=async ctx=>{const r=await p.evaluate(NMs=>{const NM=Object.fromEntries(Object.entries(NMs).map(([k,v])=>[k,new RegExp(v)]));const out=[];
   const ok='a,button,summary,h1,h2,h3,h4,figcaption,.rvt,nav,.nav,.gt-side,#gt-vp,.gxtop,.pv-p,option,label,title,script,style,code';
   const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const el=n.parentElement;if(!el||!el.getClientRects().length||el.closest(ok))continue;
    for(const [k,rx] of Object.entries(NM))if(rx.test(n.data))out.push(k+' «'+n.data.trim().slice(0,70)+'»')}
   document.querySelectorAll('.rr').forEach(r=>{if(!r.getClientRects().length)return;const f=r.querySelector('[data-rk]');const k=f&&f.dataset.rk;if(!k||!r.querySelector('a[href="#r-'+k+'"]'))out.push('scheda breve senza link: '+r.textContent.trim().slice(0,50))});
   const bad=[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.getClientRects().length).map(a=>a.getAttribute('href')).filter(h=>{if(h==='#'||/^#(apri-|viaggio-|ricomincia|wm|collaudo)/.test(h))return false;if(/^#r-/.test(h))return !document.querySelector('.rcx[data-rk="'+h.slice(3)+'"]');if(/^#ev-/.test(h))return false;return !document.getElementById(h.slice(1))});
   return {out,bad:[...new Set(bad)]}},Object.fromEntries(Object.entries(NM).map(([k,v])=>[k,v.source])));
  r.out.forEach(x=>F(dev,ctx,'nome che non si apre:',x));r.bad.forEach(h=>F(dev,ctx,'collegamento interno che non porta a niente:',h));};
 await scan('pagina');
 const NP=await p.evaluate(()=>typeof PRG!=='undefined'?PRG.length:document.querySelectorAll('.pgy[data-pu]').length);
 const clicks=[];let vpc=false;const vh=new Set();
 const tryLinks=async ctx=>{const hs=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href^="#r-"],a[href^="#tk-"],a[href^="#giro-"],a[href^="#pl-"]')].filter(a=>a.getClientRects().length&&!a.closest('#peek')).map(a=>a.getAttribute('href')))]);
  for(const h of hs){const key=(/^viaggio/.test(ctx)?ctx:ctx.split(' ')[0])+h;if(clicks.includes(key))continue;clicks.push(key);
   const y0=await p.evaluate(()=>scrollY);
   const res=await p.evaluate(h=>{const a=[...document.querySelectorAll('a[href="'+h+'"]')].find(a=>a.getClientRects().length&&!a.closest('#peek'));a.click();const pk=document.getElementById('peek');const c=pk&&pk.open&&pk.querySelector('.dlb').firstElementChild;
    const src=/^#r-/.test(h)?document.querySelector('.rcx[data-rk="'+h.slice(3)+'"]:not(.gt-peekr)'):document.getElementById(h.slice(1));return {open:!!(pk&&pk.open),got:c?c.outerHTML:'',want:src?src.outerHTML:''}},h);
   if(!res.open){F(dev,ctx,h,'non apre la scheda');continue}
   if(norm(res.got)!==norm(res.want))F(dev,ctx,h,'apre una scheda diversa da quella unica');
   await p.waitForTimeout(40);if(await p.evaluate(()=>{const c=document.querySelector('#peek>.cpr');return !!(c&&c.getClientRects().length&&/copilota/i.test(c.textContent))})===(dev==='telefono'))F(dev,ctx,h,dev==='telefono'?'scheda con la riga del copilota: sul telefono non ci deve essere':'scheda aperta senza la riga del copilota');
   await p.evaluate(()=>document.querySelector('#peek .dlx').click());await p.waitForTimeout(60);
   const st=await p.evaluate(()=>({open:document.getElementById('peek').open,y:scrollY}));if(st.open)F(dev,ctx,h,'«Indietro» non chiude');if(Math.abs(st.y-y0)>3)F(dev,ctx,h,'dopo «Indietro» la pagina non è dove era ('+y0+' → '+st.y+')')}};
 await tryLinks('pagina');
 for(let i=0;i<NP;i++)for(let d=1;d<=4;d++){await p.evaluate(([i,d])=>openP(i,d),[i,d]);await p.waitForTimeout(120);if(await p.evaluate(()=>{const c=document.querySelector('#pov .cpr');return !!(c&&c.getClientRects().length)})===(dev==='telefono'))F(dev,`proposta ${i+1} giorno ${d}`,dev==='telefono'?'finestra della proposta con la riga del copilota: sul telefono non ci deve essere':'finestra della proposta senza la riga del copilota');await scan(`proposta ${i+1} giorno ${d}`);await tryLinks(`proposta ${i+1} giorno ${d}`);await p.evaluate(()=>{typeof closeP==='function'&&closeP()})}
 /* 3. il circolo: da una scheda all'alternativa e indietro */
 const circ=await p.evaluate(async()=>{const a=document.querySelector('#cibo a[href="#r-ida"]')||document.querySelector('a[href="#r-ida"]');if(!a)return 'manca il link a Mamma Ida';a.click();const pk=document.getElementById('peek');
  const alt=pk.querySelector('.tva a[href^="#r-"]');if(!alt)return 'nella scheda di Mamma Ida manca l\'alternativa cliccabile';alt.click();await new Promise(r=>setTimeout(r,30));
  const k2=(pk.querySelector('.rcx')||{}).dataset;if(!k2||k2.rk!=='taverna')return 'l\'alternativa non apre la Taverna';pk.querySelector('.dlx').click();await new Promise(r=>setTimeout(r,30));
  if(!pk.open||(pk.querySelector('.rcx')||{dataset:{}}).dataset.rk!=='ida')return '«Indietro» non torna a Mamma Ida';pk.querySelector('.dlx').click();await new Promise(r=>setTimeout(r,30));return pk.open?'«Indietro» non chiude alla fine':''});
 if(circ)F(dev,'circolo:',circ);
 /* 4. pagina del viaggio di ogni proposta, con tutte le giornate aperte */
 for(let i=0;i<NP;i++){await p.evaluate(i=>{location.hash='#collaudo';window.__CMP._set([null,null,null,null]);const b=document.querySelector('.pgy[data-pu="'+i+'"]');b&&b.click()},i);await p.waitForTimeout(300);
  await p.evaluate(()=>{['hsdlg','pdlg','rstdlg'].forEach(x=>{const d=document.getElementById(x);d&&d.open&&d.close()})});
  const h=await p.evaluate(()=>{const a=[...document.querySelectorAll('a[href*="viaggio-wm"]')][0];const m=a&&decodeURIComponent(a.getAttribute('href')).match(/#viaggio-wm[0-9a-z-]+/i);return m&&m[0]});
  if(!h){F(dev,'proposta',i+1,'non genera la pagina del viaggio');continue}
  /* giornate uguali tra proposte hanno la stessa chiave (es. classico:0 nella proposta 2): per questo si confronta il codice del viaggio, che cambia da una proposta all'altra */
  if(vh.has(h))F(dev,'proposta',i+1,'dà la stessa pagina del viaggio di un\'altra proposta ('+h+')');vh.add(h);
  await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(700);await p.evaluate(()=>document.querySelectorAll('#gt-v details').forEach(d=>d.open=true));await p.waitForTimeout(150);
  const sh=await p.evaluate(()=>{const s=document.querySelector('#gt-v .vsh');return s?{qr_o_share:!!(s.querySelector('svg')||s.querySelector('[data-v="share"]')||s.querySelector('a[href*="wa.me"]')),copy:!!s.querySelector('[data-v="copy"]'),mail:!!s.querySelector('a[href^="mailto:"]'),salva:!!s.querySelector('.vshs')}:null});
  if(dev==='telefono'&&await p.evaluate(()=>!!document.querySelector('#gt-v .vshpc')))vpc=true;{const cv=await p.evaluate(()=>({top:!!document.querySelector('#gt-v .gt-vw>.cpr'),days:document.querySelectorAll('#gt-v details.gt-vd').length,cp:document.querySelectorAll('#gt-v details.gt-vd>.cpr').length}));
   if(!cv.top)F(dev,'pagina del viaggio',i+1,'senza il copilota in cima');if(cv.cp!==cv.days)F(dev,'pagina del viaggio',i+1,'copilota in',cv.cp,'giornate su',cv.days)}
  if(!sh)F(dev,'pagina del viaggio',i+1,'senza «Portatela con voi»');else Object.entries(sh).forEach(([k,v])=>{if(!v)F(dev,'pagina del viaggio',i+1,'«Portatela con voi» senza',k)});
  await scan(`pagina del viaggio ${i+1}`);await tryLinks(`viaggio ${i+1}`);
  await p.evaluate(()=>{location.hash='#collaudo'});await p.waitForTimeout(300)}
 if(dev!=='telefono'){/* D-36 (21/12): sul telefono il copilota non c'è: qui si controlla che NON si veda; sul PC le prove restano come sono */
 /* 6. il copilota: viola, e dalla scheda si torna a lui */
 {const v=await p.evaluate(()=>{const V='rgb(122, 75, 158)';const pg=document.querySelector('.pgy');const mk=document.querySelector('.mkb:not(.on)');return {pgy:pg&&getComputedStyle(pg).backgroundColor===V,mkb:mk&&getComputedStyle(mk).borderTopColor===V}});
  Object.entries(v).forEach(([k,x])=>{if(!x)F(dev,'copilota: il bottone',k,'non è viola')});
  const go=await p.evaluate(async()=>{location.hash='#collaudo';await new Promise(r=>setTimeout(r,300));const a=[...document.querySelectorAll('a[href="#tk-2"]')].find(a=>a.getClientRects().length&&!a.closest('dialog'));if(!a)return 'manca un link al Vettore';a.click();await new Promise(r=>setTimeout(r,200));
   const b=document.querySelector('#peek>.cpr .cprGo');if(!b)return 'nella scheda manca «Apri il copilota»';b.click();await new Promise(r=>setTimeout(r,700));const d=document.getElementById('cpd');
   if(document.getElementById('peek').open)return '«Apri il copilota» non chiude la scheda';return d&&!d.hidden&&d.getClientRects().length&&!d.classList.contains('cpd-min')?'':'«Apri il copilota» non mostra il copilota'});
  if(go)F(dev,'copilota:',go)}
 /* 7. la bussola del copilota (19/12 sera): grande nel copilota, e la stessa nell'angolo in alto a sinistra di ogni pannello che parla con lui */
 {await p.evaluate(()=>{location.hash='#collaudo';window.__CMP._set([null,null,null,null]);const b=document.querySelector('.pgy[data-pu="0"]');b&&b.click()});await p.waitForTimeout(500);
  await p.evaluate(()=>{['hsdlg','pdlg','rstdlg'].forEach(x=>{const d=document.getElementById(x);d&&d.open&&d.close()})});await p.waitForTimeout(300);
  const k=await p.evaluate(()=>{const P='rgb(122, 75, 158)';const ok=e=>!!e&&getComputedStyle(e).backgroundImage.includes(P);const kk=s=>ok(document.querySelector(s));
   const A=[...document.querySelectorAll('#cpd .cpA')].filter(e=>e.getClientRects().length).map(e=>Math.round(e.getBoundingClientRect().width));
   const pg=[...document.querySelectorAll('.pgact')];
   return {tripc:kk('.gt-tripc>.gt-k>.cpk'),componi:kk('#componi>h3>.cpk'),riepilogo:kk('#cmpsum>h4>.cpk'),proposte:pg.length>0&&pg.every(a=>ok(a.querySelector(':scope>.cpkP>.cpk'))),fatto:kk('.pgok:not(:empty)>.cpkP>.cpk'),
    avatar:A.length?Math.min(...A):-1,cpdMin:document.getElementById('cpd').classList.contains('cpd-min')}});
  ['tripc','componi','riepilogo','proposte','fatto'].forEach(x=>{if(!k[x])F(dev,'bussola: manca la bussola viola in alto a sinistra in',x)});
  const minA=dev.startsWith('PC')?60:48;if(k.avatar>=0&&k.avatar<minA)F(dev,'bussola: la bussola del copilota è piccola ('+k.avatar+' px, almeno '+minA+')');if(k.avatar<0)F(dev,'bussola: il copilota non si vede dopo «Facciamo questo viaggio»');
  const pos=await p.evaluate(async()=>{location.hash='#collaudo';await new Promise(r=>setTimeout(r,300));const a=[...document.querySelectorAll('a[href="#r-ida"]')].find(a=>a.getClientRects().length&&!a.closest('dialog'));if(!a)return 'manca un link a Mamma Ida';a.click();await new Promise(r=>setTimeout(r,400));
   const c=document.querySelector('#peek>.cpr');if(!c)return 'nella scheda manca la riga del copilota';const A=c.firstElementChild;if(!A||!A.classList.contains('cprA'))return 'la riga del copilota non comincia con la bussola';
   const r=c.getBoundingClientRect(),q=A.getBoundingClientRect();document.getElementById('peek').close();return q.top-r.top<=24&&q.left-r.left<=24?'':'la bussola della riga non è in alto a sinistra ('+Math.round(q.top-r.top)+','+Math.round(q.left-r.left)+')'});
  if(pos)F(dev,'bussola:',pos)}
 }
 if(dev==='telefono'&&await p.evaluate(()=>{const d=document.getElementById('cpd');return !!(d&&d.getClientRects().length)}))F(dev,'il copilota si vede: sul telefono non ci deve essere (D-36)');
 /* 8. giro completo (19/12 sera): bussola su ogni comando viola, nomi delle proposte, stagioni uguali tra schede dello stesso tipo, nomi uguali tra «Quando andare» e le schede */
 {const VIOLA=()=>{const isP=c=>{const m=c&&c.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/);if(!m)return false;if(m[4]!==undefined&&+m[4]<.5)return false;const [r,g,b]=[+m[1]/255,+m[2]/255,+m[3]/255];const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.15)return false;let h;if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360;return h>=255&&h<=310};
   const SKIP='.cprMore,.cprDay,.cpdMin,.pp3o,.dlx,.ovx,.cft';/* .cft: i filtri del compositore restano viola ma senza bussola (Claudio, 20/12) */const out=[];document.querySelectorAll('button,a,summary,[role=button]').forEach(e=>{if(!e.getClientRects().length||e.matches(SKIP))return;const cs=getComputedStyle(e);
    if(!(isP(cs.backgroundColor)||(parseFloat(cs.borderTopWidth)>=1&&isP(cs.borderTopColor))||isP(cs.color)))return;if((getComputedStyle(e,'::before').content||'').includes('🧭')||e.textContent.trim().startsWith('🧭'))return;
    out.push((e.className||e.tagName)+' «'+e.textContent.trim().slice(0,30)+'»')});return [...new Set(out)]};
  const vio=async lab=>{(await p.evaluate(VIOLA)).forEach(x=>F(dev,'bussola: comando viola senza bussola ('+lab+'):',x))};
  await p.evaluate(()=>{location.hash='#collaudo';window.__CMP._set([null,null,null,null]);document.querySelector('.pgy[data-pu="0"]').click()});await p.waitForTimeout(500);
  await p.evaluate(()=>{['hsdlg','pdlg','rstdlg'].forEach(x=>{const d=document.getElementById(x);d&&d.open&&d.close()})});
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.waitForTimeout(300);await vio('pagina');
  await p.evaluate(()=>{const b=document.querySelector('.pgy[data-pu="1"]');b&&b.click()});await p.waitForTimeout(400);await vio('conferma «Avete già un viaggio»');
  await p.evaluate(()=>{['hsdlg','pdlg','rstdlg'].forEach(x=>{const d=document.getElementById(x);d&&d.open&&d.close()})});
  await p.evaluate(()=>openP(0,1));await p.waitForTimeout(400);await vio('finestra della proposta');await p.evaluate(()=>closeP());
  await p.evaluate(()=>{const b=[...document.querySelectorAll('.cdet')].find(x=>x.getClientRects().length);b&&b.click()});await p.waitForTimeout(400);await vio('giornata del compositore');await p.evaluate(()=>{const d=document.getElementById('cmpdlg');d&&d.open&&d.close()});
  await p.evaluate(()=>{const a=[...document.querySelectorAll('a[href="#r-ida"]')].find(a=>a.getClientRects().length&&!a.closest('dialog'));a&&a.click()});await p.waitForTimeout(400);await vio('scheda');await p.evaluate(()=>document.getElementById('peek').close());
  const r=await p.evaluate(()=>{const bad=[];const PR=[];document.querySelectorAll('.pgt').forEach(e=>{const m=e.textContent.trim().match(/^Proposta (\d) · (.+)$/);if(m)PR[m[1]-1]={tag:m[2]}});if(PR.length!==4)bad.push('non trovo i nomi delle 4 proposte');
   document.querySelectorAll('.prgb').forEach(b=>{const m=b.textContent.trim().match(/^Proposta (\d) · (.+?), giorn/);if(!m||!PR[m[1]-1]||PR[m[1]-1].tag!==m[2])bad.push('nome di proposta scritto male: «'+b.textContent.trim()+'»')});
   const T=document.body.innerText;if(/Proposta «/.test(T))bad.push('«Proposta «…»» invece di «Proposta N · nome»');
   const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('script,style,.zbleg'))continue;const t=n.textContent;PR.forEach((p,i)=>{if(p.tag==='Con calma')return;let k=t.indexOf(p.tag);while(k>=0){if(!t.slice(0,k).endsWith('Proposta '+(i+1)+' · '))bad.push('«'+p.tag+'» senza «Proposta '+(i+1)+' ·»: «'+t.trim().slice(0,60)+'»');k=t.indexOf(p.tag,k+1)}})}
   document.querySelectorAll('[id^="giro-"]:not(style):not(script)').forEach(c=>{const x=c.querySelector('.gt-relw');if(!x||!/Meglio di no: da novembre ad aprile/.test(x.textContent))bad.push(c.id+': manca «Meglio di no: da novembre ad aprile»')});
   document.querySelectorAll('[id^="tk-"]:not(style):not(script)').forEach(c=>{const x=c.querySelector('.gt-relw'),f=c.querySelector('.gt-tc small');if(!x||!/Il periodo giusto: da giugno a settembre/.test(x.textContent))bad.push(c.id+': «Il periodo giusto» diverso da «da giugno a settembre»');if(f&&!/da giugno a settembre/.test(f.textContent))bad.push(c.id+': i consigli dicono un altro periodo');const nv=/^tk-[A-Z]$/.test(c.id)?/Meglio di no: .*da novembre ad aprile/:/Meglio di no: .*da novembre a marzo/;if(!x||!nv.test(x.textContent))bad.push(c.id+': manca «Meglio di no: '+(/^tk-[A-Z]$/.test(c.id)?'da novembre ad aprile':'da novembre a marzo')+'»')});
   if(/Altri 1 collegati/.test(T))bad.push('«Altri 1 collegati»');
   document.querySelectorAll('.gt-qa a[href^="#"]').forEach(a=>{const id=a.getAttribute('href').slice(1);const c=document.getElementById(id);if(!c||!/^(tk|giro|pl)-/.test(id))return;const h=(c.querySelector('h3')||{}).textContent||'';const t=a.textContent.replace(/^[^A-Za-zÀ-ú]+/,'');if(!t.includes(h.trim()))bad.push('«Quando andare» chiama «'+t+'» la scheda «'+h.trim()+'»')});
   return [...new Set(bad)]});
  r.forEach(x=>F(dev,'giro:',x));
  /* bordi del copilota: viola e spessi 3 px ovunque; le cose segnate hanno il bordo del copilota */
  const bd=await p.evaluate(async()=>{const isP=c=>{const m=c&&c.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/);if(!m)return false;if(m[4]!==undefined&&+m[4]<.5)return false;const [r,g,b]=[+m[1]/255,+m[2]/255,+m[3]/255];const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.15)return false;let h;if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360;return h>=255&&h<=310};
   [...document.querySelectorAll('.mkb:not(.on)')].filter(b=>b.getClientRects().length).slice(0,2).forEach(b=>b.click());await new Promise(r=>setTimeout(r,400));
   const bad=[];document.querySelectorAll('body *').forEach(e=>{if(!e.getClientRects().length)return;const cs=getComputedStyle(e);['Top','Right','Bottom','Left'].forEach(sd=>{const w=parseFloat(cs['border'+sd+'Width']);if(w>0&&cs['border'+sd+'Style']!=='none'&&isP(cs['border'+sd+'Color'])&&w<2.5)bad.push('bordo viola sottile ('+w+' px): '+(e.id||e.className||e.tagName))})});
   const mk=[...document.querySelectorAll('.cmo.mk')].filter(e=>e.getClientRects().length);if(!mk.length&&innerWidth>760)bad.push('nessuna giornata con cose segnate da controllare');
   mk.forEach(e=>{const cs=getComputedStyle(e);if(!isP(cs.borderTopColor)||parseFloat(cs.borderTopWidth)<2.5)bad.push('giornata con cose segnate senza bordo viola del copilota')});
   document.querySelectorAll('.cmk,.cpR,.mkf').forEach(e=>{if(!e.getClientRects().length)return;const cs=getComputedStyle(e);if(/rgb\((2[0-5]\d), (1[5-9]\d|2[0-4]\d), (\d{1,2}|1[0-4]\d)\)/.test(cs.backgroundColor+cs.borderTopColor)&&!isP(cs.borderTopColor)&&!isP(cs.color))bad.push('segnate ancora in giallo: '+e.className)});
   return [...new Set(bad)]});
  bd.forEach(x=>F(dev,'bordi:',x))}
 /* 5. il passaggio dal telefono al PC non si perde: voce nel menu, riquadro «Mandatevi il link», riquadro nella pagina del viaggio */
 if(dev==='telefono'){const pc=await p.evaluate(()=>({menu:!!document.querySelector('.gt-mnav [data-m="pc"]'),box:!!document.querySelector('.tr-pc .tr-pxm[href^="mailto:"]')&&!!document.querySelector('.tr-pc .tr-pxc')}));
  if(!pc.menu)F(dev,'manca «💻 Al PC» nel menu');if(!pc.box)F(dev,'manca il riquadro «Mandatevi il link» (email e copia)');
  if(pc.menu){await p.evaluate(()=>scrollTo(0,20000));await p.click('.gt-mnav [data-m="pc"]');await p.waitForTimeout(1000);
   const r=await p.evaluate(()=>{const b=document.querySelector('.tr-px').getBoundingClientRect(),n=document.querySelector('.gt-mnav').getBoundingClientRect();return b.height>0&&b.top>=n.bottom-2&&b.top<innerHeight});if(!r)F(dev,'«Al PC» non porta al riquadro «Mandatevi il link» in vista')}
  if(!vpc)F(dev,'pagina del viaggio senza «Dal telefono al PC»')}
 errs.forEach(e=>F(dev,'errore JavaScript:',e));
 console.log(`${dev}: ${cards.length} schede ristorante, ${clicks.length} aperture di schede provate`);
 await ctx.close()}
await b.close();if(srv)srv.close();
notes.forEach(n=>console.log('nota:',n));
if(fails.length){console.log('\n❌ COLLAUDO FALLITO: '+fails.length+' problemi. Non si pubblica.\n'+[...new Set(fails)].slice(0,200).join('\n'));process.exit(1)}
console.log('\n✅ Collaudo delle schede superato: schede uniche, ogni nome si apre, ogni collegamento porta dove deve.');})().catch(e=>{console.error(e);process.exit(1)});
