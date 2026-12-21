# Handover: dove siamo

Aggiornato: 21/12/2026, 18:00 (thread «Rendere coerente tutto il sito dei Sibillini», paragrafo del sito); prima 15:30 (thread «Raccogliere le regole e le decisioni di Giftrip»).
Si legge all'avvio, insieme a [REGOLE.md](REGOLE.md). Ogni thread aggiorna il suo paragrafo **prima di chiudere**: data, dove è arrivato, cosa resta, cosa aspetta da Claudio.
Le decisioni stanno in [DECISIONI.md](DECISIONI.md) (D-xx), le idee e il backlog in [IDEE_SVILUPPO.md](IDEE_SVILUPPO.md) (I-xx), il racconto tecnico in [RECAP.md](RECAP.md).

## Sito di Walter e Manola

- Pubblicato su https://cldgermani.github.io/walter-manola-giftrip/ il 21/12 alle 17:40 circa (commit 621a117): guide del copilota e «Quando andare» richiudibili, quattro proposte senza guida doppia. Collaudo completo su anteprima e radice, poi online: schede, casi d'uso 191/191 con i link vecchi, lettera, salvare, torna, guide, «Quando andare». Anteprima e radice sono identiche (cambia solo l'indirizzo). Tag locale `pub-20261221-guide-richiudibili` (GitHub da qui rifiuta i tag); copia in `/mnt/project-files/pubblicazione_19dic/versione_pubblicata_621a117/`.
- **Telefono, 21/12 sera: Claudio dal suo telefono lo trova «un disastro»** (foto nel thread «Rendere coerente tutto il sito dei Sibillini»). Rifatto su un telefono emulato a 411 px, sul sito vero: il copilota aperto occupa il 42% dello schermo, resta aperto mentre si scorre e copre i bottoni; nella finestra della giornata ci sono il riquadro del copilota (fino a un quarto della finestra) e dietro il bordo della barra; «Come si usa» chiuso è un riquadro mezzo vuoto; il saluto «Ciao! Sono il vostro copilota…» ripete «Come si usa». Il collaudo non lo vede: controlla che le cose funzionino, non come stanno sullo schermo. Le correzioni puntuali sono state fermate (copia in `/tmp`, non entrate da nessuna parte): il lavoro sul telefono passa a un thread nuovo, con una linea guida unica. Proposta del coordinatore come base: sul telefono il copilota è solo una barra sottile in fondo, non si apre mai da solo, toccata apre un foglio a tutto schermo con «Chiudi»; niente riquadri del copilota dentro pagine e finestre; guide su una riga.
- Bussola: si muove sempre solo quella della barra del copilota (animazione `cpb`); quelle delle guide oscillano 3 volte e solo nelle prime 3 visite (scelta mia, non di Claudio). Claudio il 21/12 alle 16:59: «lascia perdere la bussola», quindi resta così per ora.
- Dopo questo rilascio il sito è chiuso: si tocca solo se qualcosa si rompe (D-16).
- Regalo da consegnare a Natale (24/12). Volantino da stampare: `/mnt/project-files/da_stampare/Volantino_Walter_Manola_DA_STAMPARE.pdf`, QR verso il sito vero.
- Aperti: refuso sul voucher di FonteAntica («valido dal 31/12/2027», «cene incluse»), Claudio ha chiesto conferma il 19/12, esito non scritto (I-02); codice del rafting da far rigenerare a Gaia, se Claudio lo decide (I-01).

## Domande aperte e lavoro fuori da main (aggiunto il 21/12 sera)

- I quattro punti del collaudo del 20/12 (filtri, «Quando andare?», «Meglio di no», Cascia/Abuzzago) sono decisi il 21/12: D-20261221-12…16 in DECISIONI_IN_ATTESA.md.
- La PR 1 (ramo `claude/project-thread-tc618u`) è aperta: contiene le idee sulla piattaforma del 20/12 sera, che non sono su main. In main ne sono entrate solo una parte (D-25, I-07, I-08). Va unita o riportata in IDEE_SVILUPPO.md.
- I materiali della piattaforma (requisiti, modello logico) stanno nei file del progetto (`/mnt/project-files/piattaforma/`) e su Claude Docs, non nel repository: una sessione che vede solo il repository non li trova.

## Pulizia della storia git

- Il repository è pubblico. I due voucher in chiaro e il codice del rafting non sono più nel sito né nei file attuali, ma restano nella storia di git.
- Script pronto e provato due volte su copie: `/mnt/project-files/pulizia_storia/pulizia.sh` (backup mirror, filter-repo, controlli, push forzato). Riscrive gli identificativi di tutte le versioni, anche dei rami aperti e della PR n. 1.
- **Aspetta il «vai» esplicito di Claudio** (21/12, 15:11). Va fatta quando nessun altro lavoro è in corso sul repository. Se GitHub rifiuta il push forzato da qui, lo lancia Claudio dal suo PC.
- Il codice del rafting è in chiaro anche in due file del progetto (non nel repository): `CONTROLLO_FINALE.md` e `pulizia_storia/pulizia.sh`. La pulizia non li tocca.

## Piattaforma Giftrip

- Fase di idee e modello, nessuna riga di codice. Riferimenti: `/mnt/project-files/piattaforma/requisiti_motore.md` (requisiti, sezioni 0–18), documento «Giftrip: il modello logico» su Claude Docs (copie in `piattaforma/modello_logico_backup/`), PR n. 1 aperta con le idee del 20/12 sera.
- Decisioni già prese: D-19…D-26. Idee: I-03 e seguenti.
- Prossimo passo (quando Claudio riparte, dopo Natale): reverse engineering dal sito dei Sibillini verso il modello dati, con la piattaforma che non rallenta mai il regalo.
- Da allineare: la cartella GIFTRIP sul PC di Claudio ha un CLAUDE.md e dei docs/ fermi al 18/12 (hosting su Cloudflare, sito «congelato»): sono superati da questi file. Vale quello che c'è qui.

## Registri del progetto (questo lavoro)

- 21/12: creati HANDOVER.md e DECISIONI.md, REGOLE.md portato alla versione 2026-12-21b, IDEE_SVILUPPO.md diventato backlog numerato. Backup dei file di prima in `/mnt/project-files/registri_21dic/backup_prima_20261221_1520/`.
- Fatto: le istruzioni del progetto puntano a `docs/HANDOVER.md` e `docs/REGOLE.md` (verificato il 21/12 alle 15:45).
- 21/12 sera: registro delle decisioni in attesa in [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md), su main, letto all'avvio (REGOLE §0, CLAUDE.md). Le copie nei file del progetto e in GIFTRIP\docs sul PC sono solo rimandi.
- 21/12 sera, PC di Claudio: le copie di backup di DECISIONI.md e IDEE_SVILUPPO.md e il doppione `GIFTRIP\IDEE_SVILUPPO.md` sono in `GIFTRIP\archivio\20261221_copie_vecchie_decisioni_idee\` (con LEGGIMI.md). `GIFTRIP\docs\DECISIONI.md`, `GIFTRIP\docs\IDEE_SVILUPPO.md` e `GIFTRIP\CLAUDE.md` sono rimasti al loro posto e sono fermi al 18–20/12 (I-09).
