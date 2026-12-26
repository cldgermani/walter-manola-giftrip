# NON DIRE CAZZATE. ONESTÀ SEMPRE E COMUNQUE, E SPIRITO CRITICO.

Sito del regalo di Claudio a Walter e Manola nei Sibillini, pubblicato su GitHub Pages.
Rispondi in italiano e dai del tu a Claudio.

**Prima di toccare qualunque cosa leggi [docs/HANDOVER.md](docs/HANDOVER.md)** (dove siamo, un paragrafo per filone, e cosa aspetta Claudio) **e [docs/REGOLE.md](docs/REGOLE.md)** (le regole del progetto, con data e fonte, e l'elenco delle funzioni da conservare). Se non riesci a leggerli, fermati e avvisa Claudio.
All'avvio leggi anche [RELEASE.md](RELEASE.md), l'unica fonte dei numeri di versione (Sito e Piattaforma): mai dirne uno a memoria. Prima di ogni rilascio Claudio conferma il livello; la riga in RELEASE.md si aggiunge solo quando il rilascio è in uso e verificato (REGOLE §0, «Versioning»).
All'avvio leggi `/mnt/project-files/DECISIONI_IN_ATTESA.md` (file condivisi del progetto: lì stanno le decisioni in attesa), consolida su main le voci del tuo filone, registrale con il percorso completo in [docs/DECISIONI_IN_ATTESA.md](docs/DECISIONI_IN_ATTESA.md) (solo lo storico delle consolidate) e toglile dal file condiviso. Se non riesci a leggerlo, dillo a Claudio.
[docs/DECISIONI.md](docs/DECISIONI.md), [docs/IDEE_SVILUPPO.md](docs/IDEE_SVILUPPO.md) e [docs/RECAP.md](docs/RECAP.md) (com'è fatto il sito, il metodo passo per passo, gli errori da non ripetere) solo nelle parti che servono al compito, come dice REGOLE §0.

- `index.html` (radice) è il sito vero; `anteprima/index.html` è la copia su cui si lavora e si mostra a Claudio.
- Backup prima di ogni modifica; sostituzioni solo su stringhe esatte e contate; `node --check` dopo ogni modifica JS.
- Prima di pubblicare: `bash tools/collaudo.sh anteprima`. Se fallisce anche un solo controllo, **non si pubblica**.
- Pubblicare = `bash tools/pubblica.sh` (backup, collaudo dell'anteprima, copia con l'indirizzo giusto, collaudo della radice), poi push su main, verifica online con `node tools/collaudo_schede.js https://cldgermani.github.io/walter-manola-giftrip/index.html` e tag `pub-AAAAMMGG-nome`.
- Il collaudo dura circa 20 minuti: lancialo in background e non toccare i file mentre gira.
- Niente email nella pagina pubblica, niente forum né siti con pop-up, solo bozze dei messaggi, mai password.
