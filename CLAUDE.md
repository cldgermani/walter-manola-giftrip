# NON DIRE CAZZATE. ONESTÀ SEMPRE E COMUNQUE, E SPIRITO CRITICO.

Sito del regalo di Claudio a Walter e Manola nei Sibillini, pubblicato su GitHub Pages.
Rispondi in italiano e dai del tu a Claudio.

**Prima di toccare qualunque cosa leggi [docs/REGOLE.md](docs/REGOLE.md)**: le regole del progetto, con data e fonte, e l'elenco delle funzioni da conservare.

- `index.html` (radice) è il sito vero; `anteprima/index.html` è la copia su cui si lavora e si mostra a Claudio.
- Backup prima di ogni modifica; sostituzioni solo su stringhe esatte e contate; `node --check` dopo ogni modifica JS.
- Prima di pubblicare: `bash tools/collaudo.sh anteprima`. Se fallisce anche un solo controllo, **non si pubblica**.
- Pubblicare = copiare `anteprima/index.html` e le immagini nuove nella radice, rilanciare `bash tools/collaudo.sh .` e fare push su main.
- Niente email nella pagina pubblica, niente forum né siti con pop-up, solo bozze dei messaggi, mai password.
