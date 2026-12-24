// Prova dei contatti su due viaggi: uno vero (Monte Vettore) e uno inventato e molto diverso. Uso: node prove.js
'use strict';
const C = require('./catena'), { genera } = require('../navigazione/genera'), { controlla, difetti } = require('../navigazione/controlla');
const copia = x => JSON.parse(JSON.stringify(x)); let n = 0, ko = 0;
const prova = (nome, ok, x) => { n++; if (!ok) ko++; console.log(`${ok ? 'OK' : 'NO'}  ${nome}${x !== undefined ? '\n      ' + (typeof x === 'string' ? x : JSON.stringify(x)) : ''}`); };
let c0; const orario = g => g.momenti.map(m => `${C.ora(m.inizio)}–${C.ora(m.fine)} ${m.id}`).join(' · '), ha = (e, r) => e.some(x => x.regola === r);

console.log('Viaggio vero: Monte Vettore'); const S0 = require('../giornata/sibillini'), sib = { ...S0, viaggio: { codice: 'wm-sibillini', nome: 'Sibillini, giorno del Vettore', arrivo: '2027-06-24', giorni: [S0.piano('classico:2')] } };
let r = C.fotografia(sib.catalogo, sib.viaggio), g = r.foto.giorni[0]; prova('la giornata si calcola senza errori', !r.errori.length, r.errori); console.log('      ' + orario(g)); console.log('      non verificabile: ' + r.nonSo.map(x => x.cosa).join(' · '));
const sito = Object.fromEntries(sib.d.giornate['classico:2'].momenti.map(m => [m.titolo.it, m.orario])), M = id => C.ora(g.momenti.find(m => m.id === id).inizio);
console.log('      sul sito: ' + Object.entries(sito).map(([t, o]) => `${o} ${t}`).join(' · '));
prova('di giovedì il Castoro è chiuso: esce Guaita da sola', g.momenti.find(m => m.id === 'cena').cosa === 'r-guaita');
let c = copia(sib.catalogo); c.giornate['classico:2'].momenti.splice(2, 1); prova('bug vero: senza il pomeriggio il buco si trova', ha(C.fotografia(c, sib.viaggio).errori, 'G1'), C.fotografia(c, sib.viaggio).errori);
c = copia(sib.catalogo); c.schede['r-taverna'].chiuso = ['mercoledì']; prova('le due opzioni chiuse lo stesso giorno: si trova anche senza data', ha(C.fotografia(c, { ...sib.viaggio, arrivo: null }).errori, 'G5'));
c = copia(sib.catalogo); c.tratte = c.tratte.filter(t => !(t.da === 'pos-presta' && t.a === 'pos-cast')); prova('una tratta che manca si trova', ha(C.fotografia(c, sib.viaggio).errori, 'G3'));

console.log('\nViaggio inventato: città, isola, treno di notte'); const D = require('./viaggio_diverso.json');
r = C.fotografia(D.catalogo, D.viaggio); prova('tre giorni, due basi, due gruppi, dopo mezzanotte: si calcola senza errori', !r.errori.length, r.errori); r.foto.giorni.forEach(x => console.log(`      ${x.data} ${orario(x)}`));
prova('nessun orario di apertura manca', !r.nonSo.length, r.nonSo);
c0 = copia(D.catalogo); c0.giornate['traghetto-isola'].momenti.find(m => m.id === 'riposo').durata = 10; prova('una cena alle cinque del pomeriggio si trova', ha(C.fotografia(c0, D.viaggio).errori, 'G5'), C.fotografia(c0, D.viaggio).errori);
const vecchie = C.comeScritte(r.foto, 'porto'); prova('le regole G come scritte in §8.1 lo bocciano a torto', vecchie.length > 0, vecchie);
prova('con una moto, una base e due persone le stesse regole andavano bene', !C.comeScritte(C.fotografia(sib.catalogo, sib.viaggio).foto, 'pos-casa').length);
let v = copia(D.viaggio); v.giorni[1].da = 'isola'; prova('ieri si dorme al porto e oggi si parte dall\'isola: si trova', ha(C.fotografia(D.catalogo, v).errori, 'G2'));
c = copia(D.catalogo); c.giornate['ritorno-notte'].momenti[2].quando.tra = ['9:30']; prova('traghetto perso: si trova', ha(C.fotografia(c, D.viaggio).errori, 'G8'), C.fotografia(c, D.viaggio).errori.find(x => x.regola === 'G8'));
c = copia(D.catalogo); c.schede.museo.chiuso = ['venerdì']; prova('museo chiuso proprio quel giorno: si trova', ha(C.fotografia(c, D.viaggio).errori, 'G8'));
c = copia(D.catalogo); c.schede.museo.codice_voucher = 'finto'; prova('un segreto non entra nella fotografia', ha(C.fotografia(c, D.viaggio).errori, 'D8'));

console.log('\nDalla fotografia in poi');
for (const [nome, f] of [['vero', C.fotografia(sib.catalogo, sib.viaggio).foto], ['inventato', r.foto]]) { const G = genera(C.perNavigazione(f)), e = controlla(G); prova(`${nome}: dalla fotografia esce una navigazione che rispetta le regole`, !difetti(G).length && e.regole.every(x => x.esito === 'rispettata'), e.regole.filter(x => x.esito !== 'rispettata').map(x => `${x.id} ${x.esito}: ${x.viola.slice(0, 3).join('; ')}`).concat(JSON.stringify(e.misure))); }
const link = C.inLink(D.viaggio, 1); c = copia(D.catalogo); c.giornate = { 'nuova-in-cima': { momenti: [] }, ...c.giornate }; prova('il link apre le stesse giornate dopo che il catalogo cresce', C.daLink(link).giornate.every((k, i) => k === D.viaggio.giorni[i].giornata && c.giornate[k]), link);
c = copia(D.catalogo); c.schede.trattoria.versione = 2; c.schede.trattoria.chiuso = ['sabato']; prova('una scheda cambia dopo la consegna: la fotografia non si muove e si sa cosa ricontrollare', C.toccate(r.foto, c).join() === 'trattoria' && !r.foto.schede.trattoria.chiuso, C.toccate(r.foto, c));
console.log(`\n${n - ko} su ${n}`); process.exit(ko ? 1 : 0);
