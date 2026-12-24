// Prova dei contatti fra i pezzi del modello: catalogo → giornata → viaggio → fotografia → navigazione → link.
// È una prova: serve a vedere se la forma dei contatti regge su viaggi molto diversi. La giornata è quella vera, in ../giornata.
// Le regole e il perché: docs/VERIFICA_END_TO_END.md. Uso: node prove.js
'use strict';
const { calcola, ora, min } = require('../giornata/giornata');
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const dataDi = (v, n) => { if (!v.arrivo) return null; const d = new Date(v.arrivo + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d; };
// Contatto 2: il giorno del viaggio dà data, gruppi e notte; gli orari li calcola modello/giornata.
function risolvi(c, v, n) { const data = dataDi(v, n), r = calcola(c, v.giorni[n], { giorno: data && GIORNI[data.getUTCDay()], gruppi: v.gruppi }), g = x => ({ ...x, giorno: n + 1 });
  return { ...r, n: n + 1, data: data && data.toISOString().slice(0, 10), errori: r.errori.map(g), nonSo: r.nonSo.map(g) }; }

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
