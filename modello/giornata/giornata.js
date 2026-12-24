// La giornata: da durate e vincoli escono gli orari, la strada e quello che non va (regole G1-G8).
// Non sa da dove arrivano i dati: riceve oggetti (formato in LEGGIMI.md). Regole: docs/MODELLO_NAVIGAZIONE.md §8.1, corrette da docs/VERIFICA_END_TO_END.md.
// Tre esiti: niente da dire, «errori» (regola violata), «nonSo» (manca il dato: non vuol dire che va bene).
'use strict';
const min = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };              // «24:40» è ammesso: dopo mezzanotte, stessa giornata
const ora = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const SOGLIE = { buco: 60, pranzo: ['12:00', '14:30'], cena: ['19:00', '21:30'], pasto: 90, scarto_giro: 0.1 };

function tratta(c, da, a) {
  const p = c.posizioni || {}, paese = x => p[x] && p[x].paese;
  if (da === a || (paese(da) && paese(da) === paese(a))) return { minuti: 0, mezzo: 'a piedi' };
  const come = (x, y) => t => t.da === x && t.a === y;
  const cerca = (x, y) => c.tratte.find(come(x, y)) || c.tratte.find(t => t.da === y && t.a === x && !t.solo_andata);
  const vicini = x => [x, ...Object.keys(p).filter(y => y !== x && paese(x) && paese(y) === paese(x))];     // la tratta di un posto vale per tutto il paese
  for (const x of vicini(da)) for (const y of vicini(a)) { const t = cerca(x, y); if (t) return t; }
  return null;
}
const aperto = (s, wd) => !(s.chiuso || []).includes(wd);

// piano = { giornata, da, notte, scelte }   notte: una posizione, 'in viaggio', oppure null se si torna a casa propria
function calcola(c, piano, { giorno = null, gruppi = ['tutti'] } = {}) {
  const S = { ...SOGLIE, ...c.soglie }, mod = c.giornate[piano.giornata], errori = [], nonSo = [], momenti = [];
  const nota = (lista, regola, m, cosa) => lista.push({ regola, giornata: piano.giornata, momento: m ? m.id : null, cosa });
  const ko = (r, m, x) => nota(errori, r, m, x), boh = (r, m, x) => nota(nonSo, r, m, x);
  const qui = Object.fromEntries(gruppi.map(x => [x, { pos: piano.da, t: null, aperto: null }])), pezzi = {};
  const strada = (id, chi, da, a, t, partenza, incerta) => { const g = momenti.find(y => y.calcolato && y.inizio === partenza && y.da === da && y.a === a);
    if (g) g.chi.push(chi); else if (t.minuti || incerta) momenti.push({ id: id + '/strada', tipo: 'spostamento', calcolato: true, mezzo: t.mezzo, da, a, inizio: partenza, fine: partenza + t.minuti, chi: [chi], incerta }); };

  for (const m of mod.momenti) {
    const chi = m.chi || gruppi, w = m.quando || {}; let cosa = m.cosa || null;
    if (m.opzioni) { const scelta = (piano.scelte || {})[m.id], fila = scelta ? [scelta, ...m.opzioni.filter(x => x !== scelta)] : m.opzioni;
      cosa = fila.find(k => aperto(c.schede[k], giorno)); if (!cosa) { ko('G5', m, `tutto chiuso di ${giorno}`); cosa = fila[0]; }
      const insieme = (c.schede[m.opzioni[0]].chiuso || []).filter(x => m.opzioni.every(k => !aperto(c.schede[k], x)));
      if (!giorno && insieme.length) ko('G5', m, `di ${insieme.join(' e ')} non c'è un'alternativa: ${m.opzioni.map(k => c.schede[k].nome).join(', ')}`);
    } else if (cosa && giorno && !aperto(c.schede[cosa], giorno)) ko('G8', m, `${c.schede[cosa].nome} è chiuso di ${giorno}`);
    const s = cosa ? c.schede[cosa] : {}, da = m.da || s.posizione || null, a = m.a || da, anticipo = m.anticipo || 0;
    if (w.ipotesi) boh('G1', m, `l'ora non è scritta: qui si suppone ${w.alle || w.entro}`);
    const fissa = w.alle || w.entro, vuole = fissa ? min(fissa) - anticipo : w.tra ? min(w.tra[0]) - anticipo : null;

    let pronto = 0, mosso = false;                                                                  // la strada non si scrive: si aggiunge da sola
    for (const x of chi) { const q = qui[x], meta = da || q.pos, t0 = q.pos === meta ? { minuti: 0 } : tratta(c, q.pos, meta), t = t0 || { minuti: 0, mezzo: '?' };
      if (!t0) ko('G3', m, `manca la tratta ${q.pos} → ${meta}`);
      if (q.t == null && q.pos !== meta) { q.t = (vuole == null ? min('9:00') : vuole) - t.minuti; if (vuole == null) boh('G1', m, 'non è scritto a che ora si comincia'); }
      if (q.aperto) { const e = q.aperto;                                                            // riposo o visita senza durata: arriva fino alla partenza per il momento dopo
        if (vuole != null && vuole - t.minuti > q.t) { e.fine = Math.max(e.fine, vuole - t.minuti); q.t = vuole - t.minuti; }
        if (!e.elastico) boh('G1', { id: e.id }, 'non è scritto quanto dura' + (e.fine > e.inizio ? `: qui va dalle ${ora(e.inizio)} alle ${ora(e.fine)}` : ''));
        q.aperto = null; }
      if (q.t != null && vuole != null && vuole - t.minuti - q.t > S.buco) { ko('G1', m, `${ora(q.t)}–${ora(vuole - t.minuti)} senza niente${gruppi.length > 1 ? ` per «${x}»` : ''}`); q.t = vuole - t.minuti; }   // il buco sta prima della strada
      if (q.pos !== meta) { strada(m.id, x, q.pos, meta, t, q.t, !t0); q.t += t.minuti; q.pos = meta; }
      if (q.t != null) { pronto = Math.max(pronto, q.t); mosso = true; } }

    let inizio = mosso ? pronto : vuole == null ? min('9:00') : vuole;
    if (!mosso && vuole == null) boh('G1', m, 'non è scritto a che ora si comincia');
    if (fissa) { if (inizio > vuole) ko('G1', m, `si arriva alle ${ora(inizio)}, ma comincia alle ${ora(vuole)}`); inizio = vuole; }
    if (w.tra) { const p = w.tra.find(h => min(h) - anticipo >= inizio); if (!p) ko('G8', m, `si arriva alle ${ora(inizio)}, le partenze sono ${w.tra.join(', ')}`); inizio = min(p || w.tra[w.tra.length - 1]) - anticipo; }
    for (const x of chi) { const q = qui[x]; if (q.t != null && inizio - q.t > S.buco) ko('G1', m, `${ora(q.t)}–${ora(inizio)} senza niente${gruppi.length > 1 ? ` per «${x}»` : ''}`); }

    let durata = m.durata != null ? m.durata : m.tratto ? null : s.durata, elastico = false, stimata = false;
    if (durata == null && m.tipo === 'pasto') { durata = S.pasto; stimata = true; }
    if (durata == null) elastico = m.tipo === 'riposo' || !!m.fino_al_prossimo;
    const fine = inizio + anticipo + (durata || 0) + (m.soste || 0), v = { id: m.id, tipo: m.tipo, cosa, da: da || qui[chi[0]].pos, a: a || qui[chi[0]].pos, inizio, fine, mezzo: m.mezzo, chi: [...chi], sito: m.sito };
    if (stimata) v.durata_stimata = true; if (durata == null) v.elastico = elastico; momenti.push(v);
    if (m.tipo === 'pasto') { const [x, y] = S[m.quale] || []; if (x && (inizio < min(x) || inizio > min(y))) ko('G5', m, `${m.quale} alle ${ora(inizio)}`);
      if (!cosa && !m.al_sacco) ko('G5', m, 'non dice dove si mangia'); }
    if (s.orari) { if (!s.orari.some(([x, y]) => min(x) <= inizio && fine <= min(y))) ko(m.tipo === 'pasto' ? 'G5' : 'G8', m, `${s.nome} dalle ${ora(inizio)} alle ${ora(fine)}: aperto ${s.orari.map(x => x.join('–')).join(' e ')}`); }
    else if (m.tipo === 'pasto' && cosa) { if (s.serve && m.quale) { if (!s.serve.includes(m.quale)) ko('G5', m, `${s.nome} non fa ${m.quale}`); } else boh('G5', m, `non è scritto a che ore è aperto ${s.nome}`); }
    if (s.percorso) { if (!s.traccia) ko('G6', m, `${s.nome} non ha traccia né mappa`); (pezzi[cosa] = pezzi[cosa] || []).push({ m, tratto: m.tratto, durata }); }
    for (const x of chi) qui[x] = { pos: a || qui[x].pos, t: fine, aperto: durata == null ? v : null };
  }
  for (const [k, l] of Object.entries(pezzi)) giro(c.schede[k], l, S, ko, boh);
  for (const x of gruppi) { const q = qui[x]; if (q.aperto && !q.aperto.elastico) boh('G1', { id: q.aperto.id }, 'non è scritto quanto dura');
    if (piano.notte && piano.notte !== 'in viaggio' && q.pos !== piano.notte) { const t = tratta(c, q.pos, piano.notte); if (!t) ko('G3', null, `manca la tratta ${q.pos} → ${piano.notte}`); strada('rientro', x, q.pos, piano.notte, t || { minuti: 0, mezzo: '?' }, q.t, !t); q.t += t ? t.minuti : 0; q.pos = piano.notte; }
    const n = mod.momenti.filter(m => (!m.chi || m.chi.includes(x)) && (m.tipo === 'pasto' || m.comprende_pasto)).length, attesi = mod.pasti == null ? 2 : mod.pasti; if (n < attesi) ko('G5', null, `${n} pasti su ${attesi}${gruppi.length > 1 ? ` per «${x}»` : ''}`); }
  momenti.sort((x, y) => x.inizio - y.inizio || x.fine - y.fine);
  return { giornata: piano.giornata, da: piano.da, notte: piano.notte, momenti, errori, nonSo, dove_finisce: Object.fromEntries(Object.entries(qui).map(([k, q]) => [k, q.pos])), fine: Math.max(...momenti.map(m => m.fine)) };
}

// G4: i pezzi di un giro, in fila, sono il giro intero, una volta sola; e i minuti tornano.
function giro(s, l, S, ko, boh) {
  const P = s.percorso, u = l[l.length - 1].m; if (l.length === 1 && !l[0].tratto) return;
  const [inizio, fine] = [P.indexOf(l[0].tratto[0]), P.lastIndexOf(u.tratto[1])];
  for (const x of l) for (const n of x.tratto) if (!P.includes(n)) return ko('G4', x.m, `${n} non è una tappa di ${s.nome}`);
  l.slice(1).forEach((x, i) => { if (x.tratto[0] !== l[i].tratto[1]) ko('G4', x.m, `il giro si ferma a ${l[i].tratto[1]} e riprende da ${x.tratto[0]}`); });
  const intero = inizio === 0 && fine === P.length - 1; if (!intero && !l.some(x => x.m.ridotto)) ko('G4', u, `di ${s.nome} mancano delle tappe`);
  if (intero && l.every(x => x.durata != null)) { const somma = l.reduce((t, x) => t + x.durata, 0); if (Math.abs(somma - s.durata) > s.durata * S.scarto_giro) ko('G4', u, `i pezzi fanno ${ora(somma)} di guida, il giro intero ${ora(s.durata)}`); }
}
module.exports = { calcola, tratta, min, ora, SOGLIE };
