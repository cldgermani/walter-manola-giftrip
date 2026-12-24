// Dalle cose di un viaggio al grafo di navigazione che rispetta le regole per costruzione.
// Ingresso: { viaggio, viste:[{id,nome,elenca:[generi]}], cose:{id:{nome,genere,legami:[id],fuori:[id]}}, uscite:{id:nome} }
'use strict';
function genera(v) {
  const nodi = [], archi = [], id = k => 'scheda:' + k;
  for (const x of v.viste) nodi.push({ id: x.id, tipo: 'vista', nome: x.nome, indirizzo: 'si apre' });
  for (const [k, c] of Object.entries(v.cose)) nodi.push({ id: id(k), tipo: 'scheda', nome: c.nome, cosa: k, indirizzo: 'si apre', dinamica: false });   // una cosa, una scheda (R5, R7)
  for (const [k, n] of Object.entries(v.uscite || {})) nodi.push({ id: k, tipo: 'esterna', nome: n });
  for (const x of v.viste) for (const [k, c] of Object.entries(v.cose)) if ((x.elenca || []).includes(c.genere)) archi.push({ da: x.id, a: id(k), tipo: 'apre', indietro: 'origine' });
  const coppie = new Set();                                                                                                    // un legame scritto una volta vale nei due sensi (R11)
  for (const [k, c] of Object.entries(v.cose)) for (const l of c.legami || []) { coppie.add(k + '|' + l); coppie.add(l + '|' + k); }
  for (const p of coppie) { const [a, b] = p.split('|'); archi.push({ da: id(a), a: id(b), tipo: 'laterale', legame: true, indietro: 'origine' }); }
  for (const [k, c] of Object.entries(v.cose)) for (const u of c.fuori || []) archi.push({ da: id(k), a: u, tipo: 'fuori', sito_resta_aperto: true });
  return { formato: 'giftrip-navigazione/1', viaggio: v.viaggio, dispositivo: 'qualunque', misurato_il: 'generato, non misurato', radice: v.viste[0].id, clic_massimi: 3, scheda_gia_aperta: 'si torna', menu: v.viste.map(x => x.id),
    cose: Object.fromEntries(Object.entries(v.cose).map(([k, c]) => [k, { nome: c.nome, genere: c.genere }])), nodi, archi, copie: [] };
}
module.exports = { genera };
if (require.main === module) console.log(JSON.stringify(genera(JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'))), null, 1));
