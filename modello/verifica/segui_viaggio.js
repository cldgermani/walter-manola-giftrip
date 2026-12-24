// Segue un viaggio vero dai dati al link condiviso, sul sito com'è (nessuna modifica): proposta «Il classico», arrivo martedì 22/06/2027.
// Uso: node modello/verifica/segui_viaggio.js            (dalla radice del repository; serve Playwright)
// Stampa cosa arriva e cosa si perde a ogni passaggio. Non giudica il sito: misura.
'use strict';
const { chromium, devices } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const RAD = path.join(__dirname, '../..');
const base = JSON.parse(execFileSync('python3', ['-c', 'import yaml,json,sys;print(json.dumps(yaml.safe_load(open(sys.argv[1])),default=str))', path.join(RAD, 'trips/sibillini/trip.yaml')], { maxBuffer: 1 << 26 }));
const html = fs.readFileSync(path.join(RAD, 'index.html'), 'utf8');
// la stessa pagina con una giornata in più in cima all'elenco: è quello che succede quando il catalogo cresce
const opt = '[{"k":"classico:0"', n = html.split(opt).length - 1;
const cresciuta = n === 1 ? html.replace(opt, '[{"k":"extra:4","slot":"a","ic":"🥾","l":"Giornata nuova"},{"k":"classico:0"') : null;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split(/[?#]/)[0]);
  if (u === '/cresciuta.html') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(cresciuta || ''); }
  const f = path.join(RAD, path.normalize(u)); fs.readFile(f, (e, b) => { if (e) { r.statusCode = 404; return r.end(); } if (f.endsWith('.html')) r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(b); }); });
const DATA = '270622', esiti = [], di = (che, x) => { esiti.push([che, x]); console.log(`${che}\n   ${typeof x === 'string' ? x : JSON.stringify(x)}`); };

(async () => {
  await new Promise(r => srv.listen(0, r)); const U = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch(), err = [];
  const apri = async (opz, url, prima) => { const c = await b.newContext(opz), p = await c.newPage(); p.on('pageerror', e => err.push(e.message));
    if (prima) await p.addInitScript(prima); await p.goto(url); await p.waitForTimeout(2500); return p; };
  const pc = await apri({ viewport: { width: 1440, height: 900 } }, U + '/index.html#x', () => { for (const k of ['gs-mai', 'ant:gs-mai', 'gx-open']) localStorage.setItem(k, '1'); });
  await pc.evaluate(() => { const g = document.getElementById('gs'); g && g.remove(); document.documentElement.classList.remove('gs-lock'); });
  await pc.evaluate(() => { localStorage.setItem('wm_segnati', JSON.stringify(['pl-visso'])); });
  await pc.evaluate(() => window.__pUse(0, 'go')); await pc.waitForTimeout(800);
  const sel = await pc.evaluate(() => window.__CMP.sel()), att = base.proposte.classico.giornate;
  di('1. base dati → compositore: le quattro giornate sono le stesse?', { base_dati: att, compositore: sel, uguali: JSON.stringify(att) === JSON.stringify(sel) });
  await pc.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); const g = document.querySelector('[data-g="page"]'); g && g.click(); }); await pc.waitForTimeout(1500);
  const link = await pc.evaluate(() => location.hash); di('2. compositore → link', link);
  const leggi = p => p.evaluate(() => { const v = document.querySelector('#gt-v'); if (!v || !v.getClientRects().length) return null; return { testo: v.innerText, giorni: [...v.querySelectorAll('h2,h3,h4')].map(h => h.innerText.trim()) }; });
  const tel = await apri({ ...devices['Pixel 7'] }, `${U}/index.html${link}-${DATA}`), T = await leggi(tel);
  const titoli = att.map(k => base.giornate[k].titolo.it), visti = titoli.map(t => !!T && T.testo.includes(t));
  di('3. link → telefono di un altro, memoria vuota: i quattro titoli si vedono?', { titoli, visti });
  di('4. la data: giovedì 24/06 il Castoro è chiuso, la pagina lo dice?', (T.testo.match(/[^\n]*(?:Castoro[^\n]*chius|chius[^\n]*Castoro)[^\n]*/gi) || ['non trovato']).slice(0, 4));
  di('5. cosa resta della memoria di chi manda', await tel.evaluate(() => ({ segnate: localStorage.getItem('wm_segnati'), viaggio: localStorage.getItem('wm_viaggio') })));
  if (cresciuta) { const x = await apri({ ...devices['Pixel 7'] }, `${U}/cresciuta.html${link}`), X = await leggi(x);
    const nomi = Object.entries(base.giornate).filter(([k, g]) => X && X.testo.includes(g.titolo.it)).map(([k]) => k);
    di('6. lo stesso link dopo che si aggiunge una giornata all\'elenco: quali giornate apre?', { attese: att, presenti_nel_testo: nomi, titoli_attesi_visti: titoli.map(t => !!X && X.testo.includes(t)), prime_righe: X && X.giorni.slice(0, 14) }); }
  else di('6. prova non eseguita', `inizio di OPT trovato ${n} volte`);
  di('errori JavaScript', err); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
