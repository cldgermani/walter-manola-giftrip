# Modello di navigazione, riapplicabile a qualunque viaggio

Le regole e il perché stanno in [docs/MODELLO_NAVIGAZIONE.md](../../docs/MODELLO_NAVIGAZIONE.md) (§1-4; scelte in §10). Qui ci sono i dati e gli strumenti. Niente di questa cartella è collegato al sito.

| File | A cosa serve |
|---|---|
| `controlla.js` | Giudica un grafo con R1-R11: `node controlla.js grafo.json --tutto` |
| `genera.js` | Dalle cose di un viaggio fa un grafo che rispetta le regole: `node genera.js viaggio_di_prova.json` |
| `prove.js` | Rompe un grafo sano, una regola alla volta, e ritrova i problemi noti dei Sibillini: `node prove.js` |
| `viaggio_di_prova.json` | Un viaggio inventato, per provare che il modello non dipende dai Sibillini |
| `misura/` | Cosa c'è davvero sul sito online il 24/12, e gli script che l'hanno guardato |
| `sibillini.js` → `sibillini_pc.json` | La misura tradotta nel formato generico |
| `disegno.html` | La spiegazione da toccare |

## Il formato (`giftrip-navigazione/1`)

- `radice`, `clic_massimi`, `menu` (elenco di viste: le frecce del menu si calcolano), `scheda_gia_aperta` (`si torna` o `si riapre sopra`), `ingresso` facoltativo (la vista prima della radice, come il pacco da scartare).
- `cose`: `{ id: { nome, genere } }`. Una cosa è un ristorante, un sentiero, una proposta. Una scheda parla di una cosa.
- `nodi`: `id`, `tipo` (`vista`, `scheda`, `esterna`), `nome`, `cosa`, `indirizzo` (`si apre`, `copia in pagina`, `niente`), `altri_nomi`, `dinamica` con `entrate` (`{ da dove: cosa cambia }`), `passaggio` per le conferme, `fissa` per un pannello sempre visibile, `condizione` (solo descrittiva: il controllo la ignora).
- `archi`: `da`, `a`, `tipo` (`apre`, `laterale`, `va`, `comando`, `fuori`), `indietro` (`origine` se riporta da dove si veniva), `sito_resta_aperto`, `si_vede`, `legame` (è un «Collegati»), `prova` (quando e come è stato visto).
- `copie`: la stessa cosa scritta anche dentro una vista, con `stessa_fonte`.

Un campo che manca non fa passare la regola: l'esito è «non verificabile».

## Limiti

- Un grafo per dispositivo. Dei Sibillini c'è solo il PC (1440×900); il telefono non è misurato.
- `misurato` non vuol dire tutto cliccato: i collegamenti tra schede sono stati letti aprendo ogni scheda; Indietro è stato provato su 8 percorsi il 24/12, il resto viene dai 55 clic del 21/12. I comandi e il clic senza effetto vengono dal 21/12 (campo `prova`).
- «Il vostro viaggio» in due posti (finestra e pagina) è una lettura mia: può essere voluto.
