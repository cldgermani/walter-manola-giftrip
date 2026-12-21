// Una spunta sola (21/12): «non mostrare più» sul pacco vale anche per la lettera. Uso: node tools/collaudo_lettera.js URL
const {chromium}=require('playwright');const U=process.argv[2];
let err=[];const ok=(c,m)=>{console.log((c?'ok ':'NO ')+m);if(!c)err.push(m)};
(async()=>{const b=await chromium.launch();
for(const [nm,vp] of [['pc',{viewport:{width:1366,height:768}}],['tel',{viewport:{width:412,height:915},isMobile:true,hasTouch:true}]]){
const st=async p=>p.evaluate(()=>({pacco:!!document.getElementById('gs'),aperta:!!document.querySelector('#regalo .rtp.on[data-p="1"]'),chiusa:!document.querySelector('#regalo .rtp.on'),rl:[...document.querySelectorAll('#regalo .rt button')].filter(x=>x.getBoundingClientRect().height>0).length===3,spunta:document.querySelector('#regalo .rmai input').checked,ls:{gs:localStorage.getItem('gs-mai'),rg:localStorage.getItem('rg-min')}}));
const apri=async p=>{await p.waitForTimeout(800);const ck=await p.$('#gs .gs-btn');if(!ck)return false;await ck.click();await p.waitForTimeout(7000);return true};
// 1 con la spunta sul pacco
{const c=await b.newContext(vp);const p=await c.newPage();await p.goto(U);await p.waitForTimeout(1200);
 let s=await st(p);ok(s.pacco,nm+' 1. prima volta: c\'è il pacco');
 await p.click('#gs .gs-mai input');await apri(p);s=await st(p);ok(!s.pacco&&s.aperta&&s.rl,nm+' 1. dopo il pacco: lettera aperta, niente bottone '+JSON.stringify(s));ok(s.spunta,nm+' 1. la spunta si vede anche sotto la lettera');
 await p.reload();await p.waitForTimeout(2000);s=await st(p);ok(!s.pacco&&s.chiusa&&s.rl,nm+' 1. refresh: niente pacco, sezione chiusa, tre bottoni visibili '+JSON.stringify(s));
 for(const t of ['2','3','1']){await p.click('#regalo .rt button[data-t="'+t+'"]');await p.waitForTimeout(500);const o=await p.evaluate(t=>!!document.querySelector('#regalo .rtp.on[data-p="'+t+'"]'),t);ok(o,nm+' 1. bottone '+t+' apre il suo pannello');if(t!=='1'){await p.click('#regalo .rt button[data-t="'+t+'"]');await p.waitForTimeout(400);ok((await st(p)).chiusa,nm+' 1. stesso bottone lo richiude')}}s=await st(p);ok(s.aperta&&s.spunta,nm+' 1. lettera riaperta a mano, spunta messa');
 await p.click('#regalo .rt button[data-t="1"]');await p.waitForTimeout(400);s=await st(p);ok(s.chiusa&&s.rl,nm+' 1. richiusa: restano i tre bottoni');
 await p.click('#regalo .rt button[data-t="1"]');await p.waitForTimeout(400);
 await p.click('#regalo .rmai input');await p.waitForTimeout(300);s=await st(p);ok(!s.ls.gs&&!s.ls.rg,nm+' 1. tolta la spunta: preferenze cancellate');
 await p.reload();await p.waitForTimeout(1500);s=await st(p);ok(s.pacco,nm+' 1. refresh dopo averla tolta: torna il pacco');await apri(p);s=await st(p);ok(s.aperta,nm+' 1. e la lettera aperta');
 await c.close()}
// 2 senza spunta
{const c=await b.newContext(vp);const p=await c.newPage();await p.goto(U);await apri(p);let s=await st(p);ok(s.aperta&&!s.spunta,nm+' 2. senza spunta: lettera aperta');
 await p.reload();await p.waitForTimeout(1500);s=await st(p);ok(s.pacco,nm+' 2. refresh senza spunta: pacco di nuovo');await apri(p);s=await st(p);ok(s.aperta,nm+' 2. lettera aperta');
 // spunta solo sulla lettera
 await p.click('#regalo .rmai input');await p.reload();await p.waitForTimeout(1800);s=await st(p);ok(!s.pacco&&s.chiusa&&s.rl&&s.spunta===true,nm+' 2. spunta solo sulla lettera: niente pacco, lettera chiusa '+JSON.stringify(s));
 await c.close()}
// 3 link della pagina del viaggio in un browser nuovo
{const c=await b.newContext(vp);const p=await c.newPage();await p.goto(U+'#viaggio-wm16ej-270610');await p.waitForTimeout(2500);let s=await st(p);ok(!s.pacco,nm+' 3. link del viaggio: niente pacco');
 await p.click('#gt-v [data-v="back"] >> visible=true >> nth=0');await p.waitForTimeout(1500);s=await st(p);ok(s.aperta,nm+' 3. tornati alla pagina completa (mai spuntato): lettera aperta');
 await p.evaluate(()=>localStorage.setItem('gs-mai','1'));await p.goto(U+'#viaggio-wm16ej-270610');await p.reload();await p.waitForTimeout(2500);
 await p.click('#gt-v [data-v="back"] >> visible=true >> nth=0');await p.waitForTimeout(1500);s=await st(p);ok(!s.pacco&&s.chiusa&&s.rl,nm+' 3. con la spunta: dalla pagina del viaggio si torna con la lettera chiusa');
 // link al voucher dalla pagina del viaggio con lettera chiusa
 await p.goto(U+'#viaggio-wm16ej-270610');await p.waitForTimeout(2000);await p.evaluate(()=>{const a=document.querySelector('#gt-v a[href="#voucher-lock"]');const d=a&&a.closest('details');if(d)d.open=true});await p.waitForTimeout(400);const v=await p.$('#gt-v a[href="#voucher-lock"] >> visible=true');if(v){await v.click();await p.waitForTimeout(1500);s=await p.evaluate(()=>({t3:!!document.querySelector('#regalo .rtp.on[data-p="3"]'),}));ok(s.t3,nm+' 3. voucher dalla pagina del viaggio: si apre, niente bottone '+JSON.stringify(s))}else ok(false,nm+' 3. link voucher non trovato');
 // #ricomincia
 await p.goto(U+'#ricomincia');await p.waitForTimeout(500);await p.goto(U);await p.waitForTimeout(1500);s=await st(p);ok(s.pacco,nm+' 3. #ricomincia: torna il pacco');
 await c.close()}
}
console.log('errori',JSON.stringify(err));await b.close();process.exit(err.length?1:0)})();
