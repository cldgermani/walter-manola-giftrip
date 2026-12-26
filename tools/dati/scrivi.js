// Scrive nel sito i blocchi di dati generati da trips/sibillini/trip.yaml (genera.py --json),
// oppure controlla che il sito li contenga già identici.
// Uso: node scrivi.js sito.html generati.json --controlla
//      node scrivi.js sito.html generati.json --scrivi   (riscrive solo i blocchi diversi)
const fs = require('fs'), vm = require('vm');
const [file, genFile, mode] = process.argv.slice(2);
let s = fs.readFileSync(file, 'utf8');
const G = JSON.parse(fs.readFileSync(genFile, 'utf8'));
// nome nel generato → come si trova il letterale nella pagina (e quale occorrenza)
const MAP = {R: ['R'], R_PLUS: ['@Object\\.entries\\('], FD: ['FD'], TV: ['TV'], TV2: ['TV2'], FOTO_R: ['FOTO_R'], I: ['I'],
  DISH: ['P', 0], SEASONS: ['P', 1], PL: ['PL'], TG: ['TG'], rides: ['rides'], PT: ['PT'], PT2PL: ['PT2PL'], SEA: ['SEA'], EVX: ['EVX'],
  CLOSE: ['CLOSE'], ALTR: ['ALTR'], NMF: ['NMF'], DINT: ['DINT'], LU: ['LU'], TL: ['TL'], DMN: ['DMN'], PRG: ['PRG'], EXTRA: ['EXTRA'],
  OPT: ['OPT'], ZIM: ['ZIM'], RPL: ['RPL'], ALIAS: ['ALIAS'], ICO: ['GICO'], LNK: ['LNK'], RITIRATI: ['RITIRATI']};
function litEnd(i) {
  let st = [], j = i, q = null;
  for (; j < s.length; j++) { const c = s[j];
    if (q) { if (c === '\\') { j++; continue } if (c === q) q = null; continue }
    if (c === '"' || c === "'" || c === '`') { q = c; continue }
    if ('[{('.includes(c)) st.push(c); else if (']})'.includes(c)) { st.pop(); if (!st.length) return j + 1 } }
  return -1 }
function find(name) {
  const re = name.startsWith('@') ? new RegExp(name.slice(1) + '\\s*([\\[{])', 'g') : new RegExp('(?:const|let|var|window\\.)\\s*' + name + '\\s*=\\s*([\\[{])', 'g');
  const r = []; let m; while ((m = re.exec(s))) { const a = m.index + m[0].length - 1, b = litEnd(a); r.push([a, b]) } return r }
// le espressioni regolari stanno nella base dati come {"@re": "sorgente"}
const J = v => JSON.stringify(v, function (k, x) { const o = this[k]; return Object.prototype.toString.call(o) === '[object RegExp]' ? {'@re': o.source} : x });
const same = (a, b) => J(a) === J(b);
const lit = v => J(v).replace(/\{"@re":("(?:[^"\\]|\\.)*")\}/g, (m, q) => '/' + JSON.parse(q) + '/');
const puro = v => v === null || v instanceof RegExp || Object.prototype.toString.call(v) === '[object RegExp]' || ['string', 'number', 'boolean'].includes(typeof v) || (Array.isArray(v) ? v.every(puro) : (Object.prototype.toString.call(v) === '[object Object]' && Object.values(v).every(puro)));
let diverse = [], scritte = [];
// dal fondo all'inizio, così le posizioni restano valide
const jobs = Object.entries(MAP).map(([k, [n, i]]) => { const f = find(n); if (n !== 'P' && f.length !== 1) throw new Error(k + ': trovato ' + f.length + ' volte'); return [k, f[i || 0]] })
  .sort((x, y) => y[1][0] - x[1][0]);
for (const [k, [a, b]] of jobs) {
  if (!(k in G)) throw new Error('manca nel generato: ' + k);
  const src = s.slice(a, b), old = vm.runInNewContext('(' + src + ')', {});
  const oldJ = old;
  if (process.env.DBG && k===process.env.DBG) { (function w(v,p){ if(!puro(v)){ if(v&&typeof v==='object'&&!Array.isArray(v)) console.log('obj',p,Object.prototype.toString.call(v)); else if(v&&typeof v==='object') console.log('arr?',p); else console.log(typeof v,p,v)} if(v&&typeof v==='object') for(const x in v) w(v[x],p+'/'+x)})(old,k) }
  if (!puro(old)) throw new Error(k + ': il letterale contiene cose non JSON, non lo tocco');
  if (same(oldJ, G[k])) continue;
  diverse.push(k);
  if (mode === '--scrivi') { s = s.slice(0, a) + lit(G[k]) + s.slice(b); scritte.push(k) }
}
if (mode === '--scrivi') { fs.writeFileSync(file, s); console.log('blocchi riscritti dalla base dati:', scritte.join(' ') || 'nessuno') }
else { if (diverse.length) { console.log('ERRORE: blocchi diversi dalla base dati:', diverse.join(' ')); process.exit(1) } console.log('ok: tutti i', jobs.length, 'blocchi di dati del sito sono uguali alla base dati') }
