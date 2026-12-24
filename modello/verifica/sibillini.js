// «Il classico», giorno 3 (Monte Vettore): i dati di trips/sibillini/trip.yaml messi nella forma dei contatti.
// Quello che nella base dati non c'è come campo è scritto qui, con da dove viene: sono i campi che mancano.
'use strict';
const { execFileSync } = require('child_process'), path = require('path');
const d = JSON.parse(execFileSync('python3', ['-c', 'import yaml,json,sys;print(json.dumps(yaml.safe_load(open(sys.argv[1])),default=str))', path.join(__dirname, '../../trips/sibillini/trip.yaml')], { maxBuffer: 1 << 26 }));
const ore = t => { const [, h, m] = t.match(/(\d+) h(?: (\d+))?/); return +h * 60 + +(m || 0); };
const S = k => ({ nome: d.schede[k].nome.it, tipo: d.schede[k].tipo, chiuso: ((d.fatti_nel_tempo.find(f => f.di === k) || {}).valore || {}).chiuso });
const uguale = p => d.posizioni[p].uguale_a ? uguale(d.posizioni[p].uguale_a) : p;
const pos = k => uguale(d.schede[k].posizioni[0]);
const scheda = (k, x) => ({ ...S(k), posizione: pos(k), ...x });
const catalogo = { schema: 2, soglie: { buco: 60 },
  schede: { 'tk-2': scheda('tk-2', { legami: ['r-ida', 'r-taverna'] }), 'r-ida': scheda('r-ida', { posizione: 'pos-cast' }), 'r-taverna': scheda('r-taverna', { posizione: 'pos-cast' }), 'r-castoro': scheda('r-castoro'), 'r-guaita': scheda('r-guaita') },   // Ida e Taverna: «stesso paese», oggi non scritto
  tratte: d.tratte.map(t => ({ da: uguale(t.da), a: uguale(t.a), mezzo: t.mezzo, minuti: t.minuti })),
  giornate: { vettore: { pasti: 2, momenti: [
    { id: 'cammino', tipo: 'attività', cosa: 'tk-2', quando: { alle: '8:00', perche: 'si sale prima del caldo' }, durata: ore(d.schede['tk-2'].per_chi.ore), soste: 60 },     // soste: solo nel testo, «circa un'ora»
    { id: 'pranzo', tipo: 'pasto', opzioni: ['r-ida', 'r-taverna'], durata: 75 },                                                                                             // durata: ricavata, 13:45–15:00
    { id: 'riposo', tipo: 'riposo', da: 'pos-casa', durata: 235 },                                                                                                           // riposo: solo nel testo
    { id: 'cena', tipo: 'pasto', opzioni: ['r-castoro', 'r-guaita'], quando: { alle: '20:00', perche: 'orario di cena' }, durata: 90 } ] } } };                               // durata: non esiste da nessuna parte
const viaggio = { codice: 'wm-sibillini', nome: 'Sibillini, giorno del Vettore', arrivo: '2027-06-24', giorni: [{ giornata: 'vettore', da: 'pos-casa', notte: 'pos-casa' }] };
module.exports = { catalogo, viaggio, d };
