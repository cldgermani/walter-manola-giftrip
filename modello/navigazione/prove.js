// Prove del controllo: si parte da un grafo sano, si rompe UNA cosa alla volta e deve accendersi solo la regola giusta.
'use strict';
const { controlla, difetti } = require('./controlla.js'), { genera } = require('./genera.js'), v = require('./viaggio_di_prova.json');
let ko = 0; const ok = (n, c, x = '') => { console.log(`${c ? 'ok' : 'NO'}  ${n}${x ? '  ' + x : ''}`); if (!c) ko++; };
const rosse = g => controlla(g).regole.filter(r => r.esito === 'violata').map(r => r.id).join(' '), grigie = g => controlla(g).regole.filter(r => r.esito === 'non verificabile').map(r => r.id).join(' ');
const sano = () => genera(JSON.parse(JSON.stringify(v))), N = (g, id) => g.nodi.find(n => n.id === id), A = (g, t) => g.archi.find(a => a.tipo === t);
ok('viaggio di prova generato: nessuna regola violata e niente in dubbio', !difetti(sano()).length && rosse(sano()) + grigie(sano()) === '');
const rompi = (nome, attese, f) => { const g = sano(); f(g); const r = rosse(g); ok(`${attese.padEnd(5)}${nome}`, r === attese, r === attese ? '' : `accese: ${r || 'nessuna'}`); };
rompi('una scheda che nessuno collega', 'R1', g => g.nodi.push({ id: 'x', tipo: 'scheda', nome: 'Orfana', indirizzo: 'si apre', dinamica: false }) && g.archi.push({ da: 'x', a: 'inizio', tipo: 'va' }));
rompi('una scheda a 4 clic', 'R2', g => { for (const [p, q] of [['scheda:cala', 'a'], ['a', 'b'], ['b', 'c']]) { g.nodi.push({ id: q, tipo: 'scheda', nome: q, indirizzo: 'si apre', dinamica: false }); g.archi.push({ da: p, a: q, tipo: 'laterale', indietro: 'origine' }); } });
rompi('Indietro che chiude tutto', 'R3', g => { A(g, 'laterale').indietro = 'chiude tutto'; });
rompi('un vicolo cieco', 'R3', g => { g.nodi.push({ id: 'x', tipo: 'scheda', nome: 'Vicolo', indirizzo: 'si apre', dinamica: false }); g.archi.push({ da: 'mare', a: 'x', tipo: 'va' }); });
rompi('un link esterno che sostituisce il sito', 'R4', g => { A(g, 'fuori').sito_resta_aperto = false; });
rompi('la stessa cosa in due finestre', 'R5', g => { g.nodi.push({ id: 'x', tipo: 'scheda', nome: 'La cala, di nuovo', cosa: 'cala', indirizzo: 'si apre', dinamica: false }); g.archi.push({ da: 'mare', a: 'x', tipo: 'apre', indietro: 'origine' }); });
rompi('due nomi per la stessa vista', 'R5', g => { N(g, 'mare').altri_nomi = ['Spiagge']; });
rompi('una scheda che cambia senza dire come', 'R6', g => { N(g, 'scheda:cala').dinamica = true; });
rompi('una scheda che dichiara solo un\'entrata su tre', 'R6', g => { Object.assign(N(g, 'scheda:cala'), { dinamica: true, entrate: { mare: 'niente' } }); });
rompi('una scheda senza indirizzo', 'R7', g => { N(g, 'scheda:cala').indirizzo = 'niente'; });
rompi('una scheda che si riapre sopra se stessa', 'R8', g => { g.scheda_gia_aperta = 'si riapre sopra'; });
rompi('una copia scritta a mano', 'R9', g => g.copie.push({ cosa: 'cala', vista: 'mare', stessa_fonte: false }));
rompi('un clic che non fa vedere niente', 'R10', g => g.archi.push({ da: 'mare', a: 'tavola', tipo: 'va', si_vede: false }));
rompi('un legame a senso unico', 'R11', g => { g.archi = g.archi.filter(a => !(a.da === 'scheda:trattoria' && a.a === 'scheda:cala')); });
{ const g = sano(); A(g, 'fuori').sito_resta_aperto = null; ok('dato mancante: «non verificabile», non «rispettata»', grigie(g) === 'R4' && rosse(g) === ''); }
{ const g = sano(); g.archi.push({ da: 'mare', a: 'non-esiste', tipo: 'va' }); ok('collegamento verso il nulla: il controllo si rifiuta di giudicare', difetti(g).length === 1); }
{ // le stesse cose e gli stessi legami dei Sibillini, con la navigazione generata
  const s = require('./sibillini.js'), k = id => { const n = s.nodi.find(x => x.id === id); return n && n.cosa; };
  const cose = {}; for (const [id, c] of Object.entries(s.cose)) if (!['sezione', 'viaggio'].includes(c.genere)) cose[id] = { ...c, legami: s.archi.filter(a => a.legame && k(a.da) === id).map(a => k(a.a)), fuori: [...new Set(s.archi.filter(a => a.tipo === 'fuori' && a.da === 'scheda:' + id).map(a => a.a))] };
  for (const a of s.archi) if (a.da.startsWith('proposta:') && k(a.a) && cose[k(a.a)]) cose[k(a.da)].legami.push(k(a.a));
  const viste = [['regalo', ['regalo']], ['quando', ['evento']], ['programma', ['proposta']], ['moto', ['giro']], ['trekking', ['sentiero']], ['mangiare', ['ristorante']], ['luoghi', ['luogo']]].map(([id, e]) => ({ id, nome: id, elenca: e }));
  const g = genera({ viaggio: 'Sibillini, generato', viste, cose, uscite: Object.fromEntries(s.nodi.filter(n => n.tipo === 'esterna').map(n => [n.id, n.nome])) }), r = controlla(g);
  ok(`le ${Object.keys(cose).length} cose dei Sibillini con la navigazione generata: nessuna regola violata`, !difetti(g).length && rosse(g) + grigie(g) === '', JSON.stringify(r.misure)); }
{ // problemi noti del 21/12, da ritrovare sul sito di oggi
  const r = Object.fromEntries(controlla(require('./sibillini.js')).regole.map(x => [x.id, x])), t = id => r[id].viola.join('\n');
  ok('Sibillini: ritrova Norcia in due finestre', /Norcia: 2 posti diversi/.test(t('R5'))); ok('Sibillini: ritrova la proposta in più forme', /In sella: 2 posti diversi.*più la copia in pagina/.test(t('R5')));
  ok('Sibillini: ritrova «Quando andare» doppia', /Quando andare: 2 posti/.test(t('R5'))); ok('Sibillini: ritrova le schede senza indirizzo', /Ristorante Guaita/.test(t('R7'))); ok('Sibillini: ritrova i nomi doppi', /Come completare il viaggio si chiama anche/.test(t('R5')));
  ok('Sibillini: ritrova il clic che non fa niente', /Dove prenotare/.test(t('R10'))); ok('Sibillini: i link esterni, corretti il 24/12, non risultano più', r.R4.esito === 'rispettata'); }
console.log(ko ? `\n${ko} prove fallite` : '\ntutte le prove passate'); process.exit(ko ? 1 : 0);
