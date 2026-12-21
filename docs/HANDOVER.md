# Handover: dove siamo

Aggiornato: 21/12/2026, 15:30 (thread «Raccogliere le regole e le decisioni di Giftrip»).
Si legge all'avvio, insieme a [REGOLE.md](REGOLE.md). Ogni thread aggiorna il suo paragrafo **prima di chiudere**: data, dove è arrivato, cosa resta, cosa aspetta da Claudio.
Le decisioni stanno in [DECISIONI.md](DECISIONI.md) (D-xx), le idee e il backlog in [IDEE_SVILUPPO.md](IDEE_SVILUPPO.md) (I-xx), il racconto tecnico in [RECAP.md](RECAP.md).

## Sito di Walter e Manola

- Pubblicato su https://cldgermani.github.io/walter-manola-giftrip/ (commit 45f5997 del 21/12, collaudo completo e verifica online passati). L'anteprima è in `/anteprima/`.
- In anteprima, non ancora in radice al momento di questo aggiornamento: guide del copilota e «Quando andare» richiudibili, quattro proposte senza guida doppia (commit 8cb53c7, 547140b). Claudio ha dato l'ok a pubblicarle il 21/12 alle 15:11; la pubblicazione la fa il thread «Rendere coerente tutto il sito dei Sibillini». Chi riprende controlli in RECAP §3e e nel log di main se è fatta.
- Dopo questo rilascio il sito è chiuso: si tocca solo se qualcosa si rompe (D-16).
- Regalo da consegnare a Natale (24/12). Volantino da stampare: `/mnt/project-files/da_stampare/Volantino_Walter_Manola_DA_STAMPARE.pdf`, QR verso il sito vero.
- Aperti: refuso sul voucher di FonteAntica («valido dal 31/12/2027», «cene incluse»), Claudio ha chiesto conferma il 19/12, esito non scritto (I-02); codice del rafting da far rigenerare a Gaia, se Claudio lo decide (I-01).

## Domande aperte e lavoro fuori da main (aggiunto il 21/12 sera)

- Il thread «Collaudare il sito come Walter e Manola» aspetta Claudio dal 20/12 su quattro punti: i filtri del compositore, il link «Quando andare?», il «Meglio di no» per i paesi, e Cascia o Abuzzago come piano B quando Vettore e Bove sono in due giorni di fila. I filtri forse sono già risolti dalla regola del 20/12 in REGOLE §4 («filtri viola senza bussola»): da verificare nel thread prima di chiedere. Per le domande vale REGOLE §0: si propone la risposta consigliata, al massimo 2 per volta.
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
