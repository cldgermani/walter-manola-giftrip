// Traduce la misura del sito online (misura/sibillini_pc_20261224.json) nel formato generico. Quello che non è stato rimisurato il 24/12 viene dal grafo del 21/12 ed è segnato «prova: 21/12».
'use strict';
const fs = require('fs'), M = JSON.parse(fs.readFileSync(__dirname + '/misura/sibillini_pc_20261224.json'));
const GEN = { r: 'ristorante', tk: 'sentiero', giro: 'giro', pl: 'luogo', ev: 'evento', gift: 'regalo' }, PR = ['classico', 'cime', 'moto', 'lento'], PN = ['Proposta 1 · Il classico', 'Proposta 2 · Alta quota', 'Proposta 3 · In sella', 'Proposta 4 · Con calma'];
const cose = {}, nodi = [], archi = [], copie = []; const n = (id, tipo, nome, x = {}) => nodi.push({ id, tipo, nome, ...x }), a = (da, y, tipo, x = {}) => archi.push({ da, a: y, tipo, ...x });
const ind = h => { const r = M.indirizzi[h]; return !r ? null : r.finestra ? 'si apre' : r.in_vista ? 'copia in pagina' : 'niente'; }, indV = h => M.indirizzi[h].in_vista ? 'si apre' : 'niente';
const apre = { indietro: 'origine' }, V = { 'dove-prenotare': 'contatti' }, vid = h => V[h] || h;
// viste
cose.quando = { nome: 'Quando andare', genere: 'sezione' }; cose.viaggio = { nome: 'Il vostro viaggio', genere: 'viaggio' };
for (const [h, nome, x] of [['regalo', 'Il regalo'], ['quando', 'Quando andare', { cosa: 'quando' }], ['programma', 'Come completare il viaggio', { altri_nomi: ['Quattro proposte per i vostri quattro giorni', 'Quattro programmi già pronti'] }], ['componi', 'Componete il viaggio'], ['dove-prenotare', 'Tutti i contatti', { altri_nomi: ['Dove prenotare: tutti i contatti'] }], ['moto', 'In moto'], ['trekking', 'A piedi'], ['mangiare', 'A tavola'], ['luoghi', 'Luoghi'], ['dove', 'Dove siete']]) n(vid(h), 'vista', nome, { indirizzo: indV(h), ...x });
n('come', 'vista', 'Come si usa', { indirizzo: indV('come-usare') }); n('voucher', 'vista', 'Voucher', { indirizzo: indV('voucher-lock') });
n('pagviaggio', 'vista', 'La pagina del viaggio', { cosa: 'viaggio', indirizzo: 'si apre', condizione: 'dopo aver scelto un viaggio' }); n('colonna', 'vista', 'Colonna del copilota', { fissa: true });
// schede
const daViaggio = new Set(M.pagina_viaggio);
for (const [k, s] of Object.entries(M.schede)) { if (k === 'quando' || k === 'prg-moto') continue; cose[k] = { nome: s.titolo, genere: GEN[k.split('-')[0]] };
  n('scheda:' + k, 'scheda', s.titolo, { cosa: k, indirizzo: ind(k), dinamica: daViaggio.has(k) }); }             // il codice segna «aperta dalla pagina del viaggio» (index.html, pk.dataset.from): lì la scheda cambia
PR.forEach((p, i) => { cose['prop-' + p] = { nome: PN[i], genere: 'proposta' }; n('proposta:' + p, 'scheda', PN[i], { cosa: 'prop-' + p, indirizzo: ind('apri-' + p), dinamica: false }); copie.push({ cosa: 'prop-' + p, vista: 'programma', stessa_fonte: null }); });
n('breve:moto', 'scheda', 'In sella, finestra breve («Più curve, meno scarponi»)', { cosa: 'prop-moto', indirizzo: ind('prg-moto'), dinamica: false });
n('finestra:quando', 'scheda', 'Quando andare, in finestra', { cosa: 'quando', indirizzo: 'niente', dinamica: false });
for (const l of M.viste.dove.secondaFinestra) { n('seconda:' + l, 'scheda', cose['pl-' + l].nome + ', seconda finestra', { cosa: 'pl-' + l, indirizzo: 'niente', dinamica: false }); a('dove', 'seconda:' + l, 'apre', apre); for (const t of M.schede['pl-' + l].link) if (M.schede[t] && t !== 'prg-moto') a('seconda:' + l, 'scheda:' + t, 'laterale', { ...apre, prova: '21/12' }); }
for (const [id, nome, x] of [['composto', 'Il vostro viaggio, composto da voi', { cosa: 'viaggio' }], ['giornata', 'Giornata del compositore'], ['conferme', 'Conferme (Svuota, Annulla)', { passaggio: true }]]) { n(id, 'scheda', nome, { indirizzo: id === 'conferme' ? null : 'niente', dinamica: false, ...x }); a('componi', id, 'apre', { ...apre, prova: '21/12' }); }
for (const [id, nome] of [['mappe', 'Google Maps'], ['komoot', 'Komoot'], ['telefono', 'Telefono, WhatsApp, email'], ['altri siti', 'Altri siti'], ['file', 'File da scaricare']]) n(id, 'esterna', nome);
const S = t => t === 'prg-moto' ? 'breve:moto' : t === 'quando' ? 'finestra:quando' : M.schede[t] ? 'scheda:' + t : null, fuori = { sito_resta_aperto: true };          // 241 link esterni su 241 a parte, contati il 24/12
// collegamenti dalle viste
for (const [h, v] of Object.entries(M.viste)) { if (h[0] === '_') continue; const da = vid(h);
  for (const t of Object.keys(v.schede)) if (S(t)) a(da, S(t), 'apre', apre);
  for (const i of Object.keys(v.proposte)) a(da, 'proposta:' + PR[i], 'apre', apre);
  for (const u of Object.keys(v.fuori)) a(da, u, 'fuori', fuori); }
a('trekking', 'finestra:quando', 'apre', apre);
for (const t of M.pagina_viaggio) if (S(t)) a('pagviaggio', S(t), 'apre', { ...apre, prova: 'il link c\'è (24/12), Indietro non provato' });
a('regalo', 'come', 'va'); a('come', 'voucher', 'va'); a('voucher', 'regalo', 'va'); a('regalo', 'voucher', 'va'); a('componi', 'pagviaggio', 'va', { prova: '21/12' }); a('pagviaggio', 'componi', 'va', { prova: '21/12' }); a('composto', 'pagviaggio', 'va', { prova: '21/12' });
a('programma', 'contatti', 'va', { etichetta: 'Dove prenotare: tutti i contatti ↓', si_vede: false, prova: '21/12' }); a('programma', 'colonna', 'comando', { etichetta: 'Facciamo questo viaggio', si_vede: true, prova: '21/12' });
// collegamenti tra schede, tutti rimisurati
for (const [k, s] of Object.entries(M.schede)) { const da = S(k); for (const t of s.link) { if (S(t)) a(da, S(t), 'laterale', { ...apre, legame: k !== 'quando' && k !== 'prg-moto' && t !== 'quando' && !!cose[t] }); else if (t === 'voucher-lock') a(da, 'voucher', 'comando'); }
  for (const i of s.proposte) a(da, 'proposta:' + PR[i], 'laterale', apre); for (const u of s.fuori) a(da, u, 'fuori', fuori); if (s.gpx) a(da, 'file', 'fuori', fuori); a(da, 'colonna', 'comando', { etichetta: 'Apri il copilota', prova: '21/12' }); }
PR.forEach((p, i) => { for (const t of M.proposte[i]) if (S(t)) a('proposta:' + p, S(t), 'laterale', { ...apre, prova: 'il link c\'è (24/12), Indietro 21/12' }); });
// copie in pagina: la finestra è un clone dell'elemento della pagina (index.html, cloneNode), quindi la fonte è la stessa
for (const k of Object.keys(cose)) { const v = { ristorante: 'mangiare', sentiero: 'trekking', giro: 'moto', luogo: 'luoghi' }[cose[k].genere]; if (v) copie.push({ cosa: k, vista: v, stessa_fonte: true }); }
const g = { formato: 'giftrip-navigazione/1', viaggio: 'Walter e Manola nei Sibillini', dispositivo: 'PC 1440×900', misurato_il: '2026-12-24, sito online', radice: 'regalo', clic_massimi: 3, scheda_gia_aperta: 'si riapre sopra', menu: ['regalo', 'quando', 'programma', 'componi', 'contatti', 'moto', 'trekking', 'mangiare', 'luoghi', 'dove'], cose, nodi, archi, copie };
module.exports = g; if (require.main === module) fs.writeFileSync(__dirname + '/sibillini_pc.json', '{\n' + Object.entries(g).map(([k, v]) => `${JSON.stringify(k)}: ` + (Array.isArray(v) && typeof v[0] === 'object' ? '[\n' + v.map(x => ' ' + JSON.stringify(x)).join(',\n') + '\n]' : JSON.stringify(v))).join(',\n') + '\n}\n');
