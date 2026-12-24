// I Sibillini nella forma che giornata.js si aspetta: trip.yaml (sola lettura) più sibillini_giornate.yaml.
'use strict';
const { execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const RAD = path.join(__dirname, '../..'), leggi = f => JSON.parse(execFileSync('python3', ['-c', 'import yaml,json,sys;print(json.dumps(yaml.safe_load(open(sys.argv[1])),default=str))', f], { maxBuffer: 1 << 26 }));
const d = leggi(path.join(RAD, 'trips/sibillini/trip.yaml')), g = leggi(path.join(__dirname, 'sibillini_giornate.yaml'));
const ore = t => { const [, h, m] = t.match(/(\d+) h(?: (\d+))?/); return +h * 60 + +(m || 0); };
const vera = p => d.posizioni[p].uguale_a ? vera(d.posizioni[p].uguale_a) : p;
const paese = {}; for (const [n, l] of Object.entries(g.paesi)) for (const p of l) paese[p] = n;
const schede = {};
for (const [k, s] of Object.entries(d.schede)) { const c = s.per_chi || {}, p = s.parte_del_tipo || {}, f = d.fatti_nel_tempo.find(x => x.di === k && x.forma === 'ricorrenza_settimanale'), giro = s.tipo === 'giro_in_moto';
  schede[k] = { nome: s.nome.it, tipo: s.tipo, posizione: giro ? 'pos-casa' : s.posizioni && vera(s.posizioni[0]), chiuso: f && f.valore.chiuso, orari: g.orari[k], serve: g.serve[k], durata: giro ? c.minuti_di_guida : c.ore && ore(c.ore) };
  if (giro) Object.assign(schede[k], { percorso: p.percorso.split(' → '), traccia: p.gpx && fs.existsSync(path.join(RAD, p.gpx)) && p.gpx });
  if (s.tipo === 'sentiero') Object.assign(schede[k], { percorso: [s.nome.it], traccia: ((s.giudizio || {}).fonti_lette || []).map(x => x.link).find(Boolean) }); }
const giornate = {}; for (const [k, x] of Object.entries(g.giornate)) giornate[k] = x.come ? { ...g.giornate[x.come], come: x.come } : x;
module.exports = { d, catalogo: { schema: 2, schede, giornate, posizioni: Object.fromEntries(Object.keys(d.posizioni).map(p => [p, { paese: paese[p] }])), tratte: d.tratte.map(t => ({ da: vera(t.da), a: vera(t.a), mezzo: t.mezzo, minuti: t.minuti, km: t.km })) },
  piano: k => ({ giornata: k, da: 'pos-casa', notte: giornate[k].notte }) };
