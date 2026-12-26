# La giornata

Il perché, i risultati e le scelte: [docs/MODELLO_GIORNATA.md](../../docs/MODELLO_GIORNATA.md). Niente di questa cartella è collegato al sito.

| File | A cosa serve |
|---|---|
| `giornata.js` | Il calcolo: `calcola(catalogo, piano, { giorno, gruppi })` |
| `sibillini_giornate.yaml` | Le 23 giornate con durate, soste e vincoli |
| `sibillini.js` | Unisce `trip.yaml` (sola lettura) e il file qui sopra |
| `confronta.js` | Orari calcolati accanto a quelli del sito: `node confronta.js --tutto` |
| `prove.js` | `node prove.js` |

## Cosa entra

- `catalogo.schede[k]`: `nome`, `tipo`, `posizione`, `durata` (minuti), `chiuso` (giorni), `orari` (`[["12:00","15:00"]]`), `serve` (`pranzo`, `cena`), `percorso` e `traccia` per giri e sentieri.
- `catalogo.tratte`: `da`, `a`, `mezzo`, `minuti`, `solo_andata`. `catalogo.posizioni[p].paese`: stesso paese, zero minuti. `catalogo.soglie`: facoltative.
- `catalogo.giornate[k]`: `pasti` attesi (2 se manca) e `momenti`, in ordine:
  - `id`, `tipo` (`attività`, `pasto`, `riposo`, `spostamento`), `cosa` oppure `opzioni` (la prima aperta), `da`, `a`, `mezzo`, `chi`;
  - `durata`, `soste`, `fino_al_prossimo`;
  - `quando`: `alle`, `entro` oppure `tra` (partenze), con il `perche`; `ipotesi: true` se l'ora è supposta; `anticipo` per il ritrovo;
  - `quale` (`pranzo`, `cena`), `comprende_pasto`, `al_sacco`; `tratto` e `ridotto` per i giri divisi.
- `piano`: `giornata`, `da`, `notte` (una posizione, `in viaggio`, oppure `null` se si torna a casa propria), `scelte`.

## Cosa esce

`momenti` con `inizio` e `fine` in minuti dalla mezzanotte (oltre 1440 è dopo mezzanotte; quelli con `calcolato` sono la strada), `errori` (regola violata) e `nonSo` (manca il dato), con regola, giornata, momento e cosa.
