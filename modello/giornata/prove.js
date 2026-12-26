// Prove della giornata: una giornata sana passa; rotta apposta, una regola alla volta, si trova. E i bug veri dei Sibillini. Uso: node prove.js
'use strict';
const { calcola, ora } = require('./giornata'), { catalogo, piano, d } = require('./sibillini'), { confronta } = require('./confronta');
const copia = x => JSON.parse(JSON.stringify(x)); let n = 0, ko = 0;
const prova = (nome, ok, x) => { n++; if (!ok) { ko++; console.log('NO  ' + nome, x === undefined ? '' : JSON.stringify(x)); } else console.log('OK  ' + nome); };
const con = (k, cambia, opz) => { const c = copia(catalogo); if (cambia) cambia(c, c.giornate[k]); return calcola(c, piano(k), opz); };
const ha = (r, regola, parola) => r.errori.some(x => x.regola === regola && x.cosa.includes(parola)), m = (r, id) => r.momenti.find(x => x.id === id);

let r = con('classico:2'); prova('Monte Vettore: nessuna regola violata', !r.errori.length, r.errori);
prova('G1 bug del 21/12, il pomeriggio che mancava', ha(con('classico:2', (c, g) => g.momenti.splice(2, 1)), 'G1', 'senza niente'));
prova('G1 si parte un\'ora dopo: tutto si sposta e il pranzo prenotato non torna', ha(con('classico:2', (c, g) => { g.momenti[0].quando.alle = '9:00'; }), 'G1', 'si arriva alle 14:29'));
prova('G2 si torna sempre dove si dorme', calcola(catalogo, piano('classico:2')).dove_finisce.tutti === 'pos-casa');
prova('G3 una tratta tolta', ha(con('classico:2', c => { c.tratte = c.tratte.filter(t => !(t.da === 'pos-presta' && t.a === 'pos-cast')); }), 'G3', 'manca la tratta'));
prova('G4 un giro che dopo pranzo sparisce (bug vero)', ha(con('extra:2', (c, g) => g.momenti.splice(2, 1)), 'G4', 'mancano delle tappe'));
prova('G4 un giro che riprende dal posto sbagliato', ha(con('extra:2', (c, g) => { g.momenti[2].tratto[0] = 'Norcia'; }), 'G4', 'riprende da'));
prova('G5 una cena in meno', ha(con('classico:2', (c, g) => g.momenti.pop()), 'G5', '1 pasti su 2'));
prova('G5 una cena alle 17', ha(con('classico:2', (c, g) => { g.momenti[3].quando.alle = '17:00'; }), 'G5', 'cena alle 17:00'));
prova('G5 cena dove si fa solo pranzo', ha(con('classico:2', (c, g) => { g.momenti[3].opzioni = ['r-ida']; }), 'G5', 'non fa cena'));
prova('G5 pranzo al sacco: conta come pasto', !ha(con('cime:2'), 'G5', 'pasti'));
prova('G5 fuori orario al banco', ha(con('classico:1', (c, g) => { g.momenti[3].opzioni = ['r-branca']; }), 'G5', 'aperto 8:00–19:30'));
prova('G6 un giro senza GPX', ha(con('classico:0', c => { delete c.schede['giro-1'].traccia; }), 'G6', 'traccia'));
prova('G6 tutti i giri e i sentieri di oggi ce l\'hanno', Object.values(catalogo.schede).filter(s => s.percorso).every(s => s.traccia));
prova('G8 rafting: si arriva dopo l\'ultima partenza', ha(con('classico:1', (c, g) => { g.momenti.unshift({ id: 'lungo', tipo: 'attività', da: 'pos-gaia', quando: { alle: '9:00' }, durata: 420 }); }), 'G8', 'le partenze sono'));
r = con('classico:1', (c, g) => { g.momenti[0].quando.tra = ['10:00']; }); prova('rafting alle 10: ritrovo 9:30, da casa alle 9:05', ora(m(r, 'rafting').inizio) === '9:30' && ora(m(r, 'rafting/strada').inizio) === '9:05');
prova('giovedì il Castoro è chiuso: esce Guaita', m(con('classico:2', null, { giorno: 'giovedì' }), 'cena').cosa === 'r-guaita');
prova('se scelgono Guaita resta Guaita', m(calcola(catalogo, { ...piano('classico:2'), scelte: { cena: 'r-guaita' } }), 'cena').cosa === 'r-guaita');
r = calcola(catalogo, piano('classico:2'), { gruppi: ['Vettore', 'riposo'] }); prova('due gruppi che fanno le stesse cose: stessi orari di uno solo', !r.errori.length && ora(m(r, 'cena').inizio) === '20:00');
prova('un dato che manca non passa in silenzio', con('classico:2', c => { delete c.schede['r-guaita'].serve; }, { giorno: 'giovedì' }).nonSo.some(x => x.cosa.includes('Guaita')));

const R = confronta(); prova('le 23 giornate ci sono tutte', R.righe.length === 23 && Object.keys(d.giornate).every(k => R.righe.some(x => x.k === k)));
prova('nessun orario calcolato si allontana dal sito più di 15 minuti', R.righe.flatMap(x => x.coppie).every(c => Math.abs(c.scarto) <= 15));
prova('nessun pomeriggio vuoto fino a cena (corretti il 24/12, V27)', !R.errori.some(x => x.includes('senza niente')), R.errori);
for (const k of ['moto:1', 'moto:2', 'lento:2', 'extra:0']) prova(`${k}: se la vasca non riempie il pomeriggio, il vuoto si trova`, ha(con(k, (c, g) => { g.momenti.find(x => x.id === 'vasca').durata = 0; }), 'G1', 'senza niente'));
console.log(`\n${n - ko} su ${n}`); process.exit(ko ? 1 : 0);
