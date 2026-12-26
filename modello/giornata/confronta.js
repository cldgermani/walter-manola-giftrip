// Le 23 giornate dei Sibillini: orari calcolati accanto a quelli del sito, e cosa trovano le regole. Uso: node confronta.js [--tutto]
'use strict';
const { calcola, min, ora } = require('./giornata'), { d, catalogo, piano } = require('./sibillini');
const GIORNI = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'], tutto = process.argv.includes('--tutto');
function confronta() {
  const righe = [], errori = new Map(), nonSo = new Map(), chiusure = [];
  for (const k of Object.keys(catalogo.giornate)) { const r = calcola(catalogo, piano(k)), mod = catalogo.giornate[k]; r.k = k;
    const chiave = x => `${x.regola} ${x.momento || ''} ${x.cosa}`, base = new Set(r.errori.map(chiave));
    for (const [M, l] of [[errori, r.errori], [nonSo, r.nonSo]]) for (const x of l) { const c = mod.come ? null : `${x.regola} · ${k} · ${x.momento || ''} · ${x.cosa}`; if (c) M.set(c, x); }
    const M = d.giornate[k].momenti, coppie = [];
    for (const [j, m] of mod.momenti.entries()) { const v = r.momenti.find(x => x.id === m.id), s = r.momenti.find(x => x.id === m.id + '/strada');
      for (const [i, y] of [[m.sito, v], [m.strada_sito, s || v]]) { if (i == null || !y) continue; const o = M[i].orario.replace(/^Entro le (\d+)$/, '$1:00'); if (!/^\d+:\d\d$/.test(o)) continue; coppie.push({ sito: o, calcolato: ora(y.inizio), scarto: y.inizio - min(o), titolo: M[i].titolo.it, vincolo: !!(y === v && m.quando), ricavato: !!(j && (mod.momenti[j - 1].ricavata || r.momenti.find(x => x.id === mod.momenti[j - 1].id).durata_stimata)) }); } }
    righe.push({ k, titolo: d.giornate[k].titolo.it, coppie, momenti: r.momenti, errori: r.errori, nonSo: r.nonSo, come: mod.come });
    if (!mod.come) for (const g of GIORNI) for (const x of calcola(catalogo, piano(k), { giorno: g }).errori) if (/chius/.test(x.cosa)) chiusure.push(`${k}, ${g}: ${x.momento}, ${x.cosa}`); }
  return { righe, errori: [...errori.keys()], nonSo: [...nonSo.keys()], chiusure };
}
module.exports = { confronta };
if (require.main === module) { const R = confronta(), tutte = R.righe.filter(x => !x.come).flatMap(x => x.coppie), libere = tutte.filter(x => !x.vincolo && !x.ricavato), ricavati = tutte.filter(x => !x.vincolo && x.ricavato).length;
  for (const g of R.righe) { if (g.come && !tutto) continue; console.log(`\n${g.k} · ${g.titolo}`); if (tutto) console.log('   ' + g.momenti.map(m => `${ora(m.inizio)}–${ora(m.fine)} ${m.id}`).join(' · '));
    for (const c of g.coppie) if (tutto || Math.abs(c.scarto) > 5) console.log(`   sito ${c.sito} · calcolato ${c.calcolato} (${c.scarto > 0 ? '+' : ''}${c.scarto})${c.vincolo ? ' · vincolo' : ''} · ${c.titolo}`); }
  const entro = n => libere.filter(c => Math.abs(c.scarto) <= n).length;
  console.log(`\nOrari confrontati ${tutte.length}: ${tutte.filter(x => x.vincolo).length} sono vincoli scritti, ${ricavati} vengono da durate ricavate dal sito e non provano niente, ${libere.length} calcolati davvero (entro 5 minuti ${entro(5)}, entro 15 ${entro(15)}, scarto massimo ${Math.max(...libere.map(c => Math.abs(c.scarto)))})`);
  console.log(`\nRegole violate (${R.errori.length})\n   ` + R.errori.join('\n   ')); console.log(`\nManca il dato (${R.nonSo.length})\n   ` + R.nonSo.join('\n   ')); console.log(`\nCon il giorno della settimana (${R.chiusure.length})\n   ` + R.chiusure.join('\n   ')); }
