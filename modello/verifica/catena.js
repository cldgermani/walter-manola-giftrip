// Prova dei contatti fra i pezzi del modello: catalogo → giornata → viaggio → fotografia → navigazione → link.
// È una prova, non il pezzo «giornata»: serve a vedere se la forma dei contatti regge su viaggi molto diversi.
// Le regole e il perché: docs/VERIFICA_END_TO_END.md. Uso: node prove.js
'use strict';
const min = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };              // «24:40» è ammesso: è dopo mezzanotte, stessa giornata
const ora = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const dataDi = (v, n) => { if (!v.arrivo) return null; const d = new Date(v.arrivo + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d; };

const tratta = (c, da, a) => c.tratte.find(t => t.da === da && t.a === a) || c.tratte.find(t => t.da === a && t.a === da && !t.solo_andata);
const dove = (c, k) => c.schede[k] && c.schede[k].posizione;

// Contatto 2: la giornata del catalogo ha durate e vincoli; gli orari escono da qui, e solo da qui.
function risolvi(c, v, n) {
  const g = v.giorni[n], mod = c.giornate[g.giornata], gruppi = v.gruppi || ['tutti'], data = dataDi(v, n), wd = data && GIORNI[data.getUTCDay()];
  const errori = [], nonSo = [], momenti = [], ko = (regola, m, cosa) => errori.push({ regola, giorno: n + 1, momento: m && m.id, cosa });
  const qui = Object.fromEntries(gruppi.map(x => [x, { pos: g.da, t: null }]));
  for (const m of mod.momenti) {
    const chi = m.chi || gruppi; let cosa = m.cosa || null;
    if (m.opzioni) { const scelta = (g.scelte || {})[m.id], fila = scelta ? [scelta, ...m.opzioni.filter(x => x !== scelta)] : m.opzioni;
      cosa = fila.find(k => !(c.schede[k].chiuso || []).includes(wd)); if (!cosa) { ko('G5', m, `tutto chiuso di ${wd}`); cosa = fila[0]; }
      if (!wd) { const sempre = c.schede[m.opzioni[0]].chiuso || []; const insieme = sempre.filter(x => m.opzioni.every(k => (c.schede[k].chiuso || []).includes(x))); if (insieme.length) ko('G5', m, `le opzioni chiudono tutte di ${insieme.join(', ')}`); } }
    if (m.cosa && wd && (c.schede[m.cosa].chiuso || []).includes(wd)) ko('G8', m, `${c.schede[m.cosa].nome} è chiuso di ${wd}`);
    const da = m.da || dove(c, cosa) || null, a = m.a || da;
    let pronto = 0, partiti = false;
    for (const x of chi) { const q = qui[x], meta = da || q.pos;                                   // la strada non si scrive: si aggiunge da sola fra due posti
      if (q.pos !== meta) { const t = tratta(c, q.pos, meta);
        if (!t) ko('G3', m, `manca la tratta ${q.pos} → ${meta}`);
        else { const s = q.t == null ? min(m.quando ? m.quando.alle || m.quando.tra[0] : '9:00') - t.minuti : q.t;
          const gemello = momenti.find(y => y.calcolato && y.inizio === s && y.da === q.pos && y.a === meta); if (gemello) gemello.chi.push(x); else momenti.push({ id: `${m.id}/strada`, tipo: 'spostamento', calcolato: true, mezzo: t.mezzo, da: q.pos, a: meta, inizio: s, fine: s + t.minuti, chi: [x] });
          q.t = s + t.minuti; } q.pos = meta; }
      if (q.t != null) { pronto = Math.max(pronto, q.t); partiti = true; } }
    const w = m.quando; let inizio = partiti ? pronto : min(w ? w.alle || w.tra[0] : '9:00');
    if (w && w.alle) { if (partiti && pronto > min(w.alle)) ko('G1', m, `si arriva alle ${ora(pronto)}, ma comincia alle ${w.alle} (${w.perche})`); inizio = min(w.alle); }
    if (w && w.tra) { const ok = w.tra.find(h => min(h) >= pronto); if (!ok) ko('G8', m, `si arriva alle ${ora(pronto)}, le partenze sono ${w.tra.join(', ')}`); inizio = min(ok || w.tra[w.tra.length - 1]); }
    for (const x of chi) { const q = qui[x]; if (q.t != null && inizio - q.t > c.soglie.buco) ko('G1', m, `${ora(q.t)}–${ora(inizio)} senza niente${gruppi.length > 1 ? ` per «${x}»` : ''}`); }
    if (m.durata == null) ko('G1', m, 'manca la durata');
    if (m.tipo === 'pasto' && cosa) { const o = c.schede[cosa].orari;                             // un orario che manca non è un orario che va bene
      if (!o) nonSo.push({ regola: 'G5', giorno: n + 1, momento: m.id, cosa: `non è scritto a che ore è aperto ${c.schede[cosa].nome}` });
      else if (!o.some(([x, y]) => min(x) <= inizio && inizio + (m.durata || 0) <= min(y))) ko('G5', m, `${c.schede[cosa].nome} alle ${ora(inizio)}: aperto ${o.map(x => x.join('–')).join(' e ')}`); }
    const fine = inizio + (m.durata || 0) + (m.soste || 0);
    momenti.push({ id: m.id, tipo: m.tipo, cosa, da: da || qui[chi[0]].pos, a: a || qui[chi[0]].pos, inizio, fine, mezzo: m.mezzo, chi: [...chi] });
    for (const x of chi) qui[x] = { pos: a || qui[x].pos, t: fine };
  }
  if (g.notte !== 'in viaggio') for (const x of gruppi) if (qui[x].pos !== g.notte) { const t = tratta(c, qui[x].pos, g.notte);
    if (!t) ko('G3', null, `manca la tratta ${qui[x].pos} → ${g.notte}`); else { momenti.push({ id: 'rientro/' + x, tipo: 'spostamento', calcolato: true, mezzo: t.mezzo, da: qui[x].pos, a: g.notte, inizio: qui[x].t, fine: qui[x].t + t.minuti, chi: [x] }); qui[x] = { pos: g.notte, t: qui[x].t + t.minuti }; } }
  if (g.pasti !== 'non serve') for (const x of gruppi) { const p = momenti.filter(m => m.tipo === 'pasto' && m.chi.includes(x)).length, attesi = mod.pasti == null ? 2 : mod.pasti; if (p < attesi) ko('G5', null, `${p} pasti su ${attesi} per «${x}»`); }
  momenti.sort((x, y) => x.inizio - y.inizio);
  return { n: n + 1, giornata: g.giornata, data: data && data.toISOString().slice(0, 10), da: g.da, notte: g.notte, momenti, errori, nonSo, dove_finisce: Object.fromEntries(Object.entries(qui).map(([k, q]) => [k, q.pos])), fine: Math.max(...momenti.map(m => m.fine)) };
}

// Contatto 4: tutto quello che serve alle uscite, fermo. Niente segreti, niente nomi di persone.
function fotografia(c, v) {
  const giorni = v.giorni.map((_, n) => risolvi(c, v, n)), errori = giorni.flatMap(g => g.errori);
  giorni.forEach((g, i) => { if (!i) return; const p = giorni[i - 1], arrivo = p.notte === 'in viaggio' ? [...new Set(Object.values(p.dove_finisce))] : [p.notte];
    if (arrivo.length !== 1 || arrivo[0] !== g.da) errori.push({ regola: 'G2', giorno: g.n, cosa: `ieri si finisce a ${arrivo.join(' e ')}, oggi si parte da ${g.da}` });
    if (p.fine - 1440 > g.momenti[0].inizio) errori.push({ regola: 'G1', giorno: g.n, cosa: `ieri finisce alle ${ora(p.fine)}, oggi si parte alle ${ora(g.momenti[0].inizio)}` }); });
  const usate = [...new Set([...giorni.flatMap(g => g.momenti.map(m => m.cosa)), ...v.giorni.flatMap(g => c.giornate[g.giornata].momenti.flatMap(m => m.opzioni || []))].filter(Boolean))];
  const f = { formato: 'giftrip-fotografia/1', schema: c.schema, viaggio: v.codice, nome: v.nome, giorni, schede: Object.fromEntries(usate.map(k => [k, { ...c.schede[k], versione: c.schede[k].versione || 1 }])) };
  if (/"(segreto|codice_voucher|password)"/.test(JSON.stringify(f))) errori.push({ regola: 'D8', cosa: 'un segreto sta per finire nella fotografia' });
  return { foto: f, errori, nonSo: giorni.flatMap(g => g.nonSo) };
}
const toccate = (foto, c) => Object.keys(foto.schede).filter(k => (c.schede[k].versione || 1) !== foto.schede[k].versione);

// Contatto 5: dalla fotografia alle cose del modello di navigazione (l'ingresso di ../navigazione/genera.js).
function perNavigazione(f) {
  const cose = {}, uscite = { mappe: 'Mappe', telefono: 'Telefono' };
  for (const [k, s] of Object.entries(f.schede)) cose[k] = { nome: s.nome, genere: s.tipo, legami: (s.legami || []).filter(x => f.schede[x]), fuori: ['mappe', ...(s.telefono ? ['telefono'] : [])] };
  for (const g of f.giorni) cose['giorno-' + g.n] = { nome: 'Giorno ' + g.n, genere: 'giornata', legami: [...new Set(g.momenti.map(m => m.cosa).filter(Boolean))], fuori: ['mappe'] };
  const tipi = [...new Set(Object.values(f.schede).map(s => s.tipo))];
  return { viaggio: f.nome, cose, uscite, viste: [{ id: 'inizio', nome: 'Inizio', elenca: [] }, { id: 'giorni', nome: 'I giorni', elenca: ['giornata'] }, ...tipi.map(t => ({ id: 'elenco-' + t, nome: t, elenca: [t] }))] };
}

// Contatto 6: il link porta codici, mai posizioni in un elenco.
const inLink = (v, numero) => [v.codice, numero, v.arrivo || '', v.giorni.map(g => g.giornata + Object.entries(g.scelte || {}).map(([m, k]) => `~${m}~${k}`).join('')).join('.')].join('_');
const daLink = s => { const [codice, numero, arrivo, gg] = s.split('_'); return { codice, numero: +numero, arrivo: arrivo || null, giornate: gg.split('.').map(x => x.split('~')[0]) }; };

// Le stesse giornate giudicate con G1, G2 e G5 come sono scritte in MODELLO_NAVIGAZIONE §8.1: una sola base, tutti insieme, ore entro la giornata.
function comeScritte(foto, base) {
  const e = [];
  for (const g of foto.giorni) { const M = g.momenti.map(m => ({ ...m, inizio: m.inizio % 1440, fine: m.fine % 1440 }));
    M.forEach((m, i) => { if (m.fine < m.inizio) e.push(`G1 giorno ${g.n}: «${m.id}» finisce prima di cominciare`); if (i && M[i - 1].fine > m.inizio) e.push(`G1 giorno ${g.n}: «${M[i - 1].id}» e «${m.id}» si accavallano`); if (i && M[i - 1].a !== m.da) e.push(`G2 giorno ${g.n}: da «${M[i - 1].id}» a «${m.id}» si salta di posto`); });
    if (g.n > 1 && M[0].da !== base) e.push(`G2 giorno ${g.n}: non parte dalla base`); if (g.n < foto.giorni.length && M[M.length - 1].a !== base) e.push(`G2 giorno ${g.n}: non torna alla base`); }
  return e;
}
module.exports = { risolvi, fotografia, toccate, perNavigazione, inLink, daLink, comeScritte, ora, min };
