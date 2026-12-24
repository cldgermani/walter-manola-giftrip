// Controllo della navigazione di un viaggio qualsiasi, regole R1-R11 di docs/MODELLO_NAVIGAZIONE.md.
// Riceve un oggetto (formato in LEGGIMI.md) e non sa da dove arriva: file, catalogo o database per lui sono uguali.
// Uso: node controlla.js grafo.json [--tutto]     Esce con 1 se una regola è violata, con 2 se il grafo è scritto male.
'use strict';
const NODI = ['vista', 'scheda', 'esterna'], ARCHI = ['apre', 'laterale', 'va', 'comando', 'fuori'];
const INDIRIZZI = ['si apre', 'copia in pagina', 'niente'];

function difetti(g) {                                   // prima di giudicare: il grafo è scritto bene?
  const e = [], ids = new Set();
  if (g.formato !== 'giftrip-navigazione/1') e.push(`formato sconosciuto: ${g.formato}`);
  for (const n of g.nodi) {
    if (ids.has(n.id)) e.push(`nodo doppio: ${n.id}`); ids.add(n.id);
    if (!NODI.includes(n.tipo)) e.push(`tipo di nodo sconosciuto: ${n.id} (${n.tipo})`);
    if (n.cosa && !g.cose[n.cosa]) e.push(`${n.id} parla di una cosa che non c'è: ${n.cosa}`);
    if (n.indirizzo != null && !INDIRIZZI.includes(n.indirizzo)) e.push(`indirizzo sconosciuto: ${n.id} (${n.indirizzo})`);
  }
  if (!ids.has(g.radice)) e.push(`la radice non c'è: ${g.radice}`);
  for (const a of g.archi) {
    if (!ids.has(a.da) || !ids.has(a.a)) e.push(`collegamento verso il nulla: ${a.da} → ${a.a}`);
    if (!ARCHI.includes(a.tipo)) e.push(`tipo di collegamento sconosciuto: ${a.da} → ${a.a} (${a.tipo})`);
  }
  for (const m of g.menu) if (!ids.has(m)) e.push(`il menu porta a una vista che non c'è: ${m}`);
  return e;
}

function controlla(g) {
  const N = new Map(g.nodi.map(n => [n.id, n])), nome = id => N.get(id).nome;
  const interni = g.nodi.filter(n => n.tipo !== 'esterna'), viste = g.nodi.filter(n => n.tipo === 'vista');
  const esce = new Map(g.nodi.map(n => [n.id, new Set()]));
  for (const v of viste) for (const m of g.menu) if (m !== v.id) esce.get(v.id).add(m);
  for (const a of g.archi) esce.get(a.da).add(a.a);
  const torna = new Map([...esce].map(([k, s]) => [k, new Set(s)]));      // gli stessi, più «← Indietro»
  for (const a of g.archi) if (['apre', 'laterale'].includes(a.tipo) && a.indietro === 'origine') torna.get(a.a).add(a.da);
  const visita = (da, vicini) => { const d = new Map([[da, 0]]), q = [da]; while (q.length) { const x = q.shift(); for (const y of vicini.get(x)) if (!d.has(y)) { d.set(y, d.get(x) + 1); q.push(y); } } return d; };
  const contrario = new Map(g.nodi.map(n => [n.id, new Set()])); for (const [x, s] of torna) for (const y of s) contrario.get(y).add(x);
  const dist = visita(g.radice, esce), rientra = visita(g.radice, contrario);
  const R = [], regola = (id, titolo, viola, daSapere = [], daGuardare = []) => R.push({ id, titolo, esito: viola.length ? 'violata' : daSapere.length ? 'non verificabile' : 'rispettata', viola, daSapere, daGuardare });
  const finestre = g.archi.filter(a => a.tipo === 'apre' || a.tipo === 'laterale');
  const freccia = a => `${nome(a.da)} → ${nome(a.a)}`;

  regola('R1', 'Tutto si raggiunge dalla prima pagina', interni.filter(n => n.id !== g.ingresso && !dist.has(n.id)).map(n => n.nome));
  regola('R2', `Al massimo ${g.clic_massimi} clic`, interni.filter(n => dist.get(n.id) > g.clic_massimi).map(n => `${n.nome}: ${dist.get(n.id)} clic`));
  regola('R3', 'Indietro riporta da dove si veniva, e si torna sempre all\'inizio',
    [...finestre.filter(a => a.indietro && a.indietro !== 'origine').map(a => `${freccia(a)}: Indietro va a «${a.indietro}»`), ...interni.filter(n => !rientra.has(n.id)).map(n => `${n.nome}: da qui non si torna all'inizio`)],
    finestre.filter(a => !a.indietro).map(freccia));
  regola('R4', 'Uscendo dal sito, il sito resta aperto', g.archi.filter(a => a.tipo === 'fuori' && a.sito_resta_aperto === false).map(freccia),
    g.archi.filter(a => a.tipo === 'fuori' && a.sito_resta_aperto == null).map(freccia));

  const v5 = [], nomi = [];
  for (const [k, c] of Object.entries(g.cose)) {
    const posti = interni.filter(n => n.cosa === k && !n.passaggio);
    if (posti.length > 1) v5.push(`${c.nome}: ${posti.length} posti diversi (${posti.map(n => n.nome).join(' · ')})${(g.copie || []).some(x => x.cosa === k) ? ', più la copia in pagina' : ''}`);
  }
  for (const n of interni) if ((n.altri_nomi || []).length) nomi.push(`${n.nome} si chiama anche: ${n.altri_nomi.join(' · ')}`);
  regola('R5', 'Ogni cosa ha una scheda sola e un nome solo', [...v5, ...nomi]);

  const din = interni.filter(n => n.dinamica), v6 = [];
  for (const n of din) { const vere = [...new Set(finestre.filter(a => a.a === n.id).map(a => a.da))], dette = n.entrate ? Object.keys(n.entrate) : null;
    if (!dette) v6.push(`${n.nome}: cambia secondo da dove si arriva, ma non è scritto come (${vere.length} entrate)`);
    else for (const x of vere) if (!dette.includes(x)) v6.push(`${n.nome}: entrata non dichiarata da ${nome(x)}`); }
  regola('R6', 'Se una scheda cambia secondo l\'entrata, è scritto cosa cambia', v6, interni.filter(n => n.tipo === 'scheda' && n.dinamica == null).map(n => n.nome));

  const ind = interni.filter(n => !n.passaggio && !n.fissa);
  regola('R7', 'Ogni posto ha il suo indirizzo', ind.filter(n => n.indirizzo === 'niente').map(n => n.nome), ind.filter(n => n.indirizzo == null).map(n => n.nome),
    ind.filter(n => n.indirizzo === 'copia in pagina').map(n => `${n.nome}: l'indirizzo porta alla copia in pagina, non alla scheda`));

  const lat = new Map(interni.map(n => [n.id, new Set()])); for (const a of g.archi) if (a.tipo === 'laterale') lat.get(a.da).add(a.a);
  const giri = interni.filter(n => [...lat.get(n.id)].some(y => visita(y, lat).has(n.id)));
  regola('R8', 'Una scheda già aperta non si riapre sopra se stessa', giri.length && g.scheda_gia_aperta === 'si riapre sopra' ? [`${giri.length} schede stanno in un giro chiuso, e ripassandoci si accumulano`] : [],
    giri.length && !g.scheda_gia_aperta ? ['non è scritto cosa succede quando si ripassa da una scheda già aperta'] : []);
  regola('R9', 'Le copie in pagina vengono dalla stessa fonte della scheda', (g.copie || []).filter(c => c.stessa_fonte === false).map(c => `${g.cose[c.cosa].nome} in ${nome(c.vista)}`),
    (g.copie || []).filter(c => c.stessa_fonte == null).map(c => `${g.cose[c.cosa].nome} in ${nome(c.vista)}`));
  regola('R10', 'Ogni clic fa vedere qualcosa', g.archi.filter(a => a.si_vede === false).map(a => `${freccia(a)}${a.etichetta ? ` («${a.etichetta}»)` : ''}`));

  const G = n => N.get(n).cosa && g.cose[N.get(n).cosa], legato = new Set(g.archi.filter(a => a.tipo === 'laterale').map(a => a.da + '|' + a.a)), v11 = [];
  for (const a of g.archi) if (a.tipo === 'laterale' && a.legame) { const x = G(a.da), y = G(a.a); if (x && y && x.genere !== y.genere && !legato.has(a.a + '|' + a.da)) v11.push(`${nome(a.da)} porta a ${nome(a.a)}, ma non il contrario`); }
  regola('R11', 'I legami valgono nei due sensi', v11);

  const entrate = new Map(interni.map(n => [n.id, new Set()])); for (const [x, s] of esce) for (const y of s) if (entrate.has(y)) entrate.get(y).add(x);
  return { regole: R, misure: { viste: viste.length, schede: interni.length - viste.length, uscite: g.nodi.length - interni.length, collegamenti: g.archi.length, clic_massimi: Math.max(...interni.filter(n => dist.has(n.id)).map(n => dist.get(n.id))) },
    fragili: interni.filter(n => n.id !== g.radice && n.id !== g.ingresso && !n.passaggio && entrate.get(n.id).size === 1).map(n => `${n.nome} (solo da ${nome([...entrate.get(n.id)][0])})`) };
}
module.exports = { controlla, difetti };

if (require.main === module) {
  const g = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8')), tutto = process.argv.includes('--tutto');
  const d = difetti(g); if (d.length) { console.log('Il grafo è scritto male:\n  ' + d.join('\n  ')); process.exit(2); }
  const r = controlla(g), righe = (t, l) => { const n = tutto ? l.length : 4; l.slice(0, n).forEach(x => console.log(`      ${t} ${x}`)); if (l.length > n) console.log(`      … altri ${l.length - n}`); };
  console.log(`${g.viaggio} · ${g.dispositivo} · ${g.misurato_il}\n${JSON.stringify(r.misure)}\n`);
  for (const x of r.regole) { console.log(`${x.id.padEnd(4)}${x.esito.toUpperCase().padEnd(18)}${x.titolo}${x.viola.length ? ` (${x.viola.length})` : ''}`); righe('-', x.viola); righe('? manca il dato:', x.daSapere); righe('· da guardare:', x.daGuardare); }
  console.log(`\nFragili, si raggiungono da un posto solo: ${r.fragili.length}`); righe('·', r.fragili);
  process.exit(r.regole.some(x => x.viola.length) ? 1 : 0);
}
