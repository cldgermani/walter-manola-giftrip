# RELEASE: le versioni di Giftrip

Questa è l'**unica fonte dei numeri di versione**. Gli altri file rimandano qui e non ripetono il numero.
Due prodotti, ognuno con il suo numero, scritto sempre con il nome davanti: **Sito** (lo usa la coppia) e **Piattaforma** (la usa Claudio).
Come si sceglie il livello e come si calcola il numero: [docs/REGOLE.md](docs/REGOLE.md), «Versioning». Il livello previsto delle cose da fare sta accanto alle voci, in [docs/PIANO_DI_LAVORO.md](docs/PIANO_DI_LAVORO.md) e [docs/IDEE_SVILUPPO.md](docs/IDEE_SVILUPPO.md): il numero si assegna solo al rilascio.
Una riga si aggiunge lo stesso giorno, solo quando il rilascio è in uso e verificato. Le righe vecchie non si riscrivono. Le ore sono italiane.

## Sito

**Versione attuale: Sito 1.0.4.1 · 26/12/2026**

| Numero | Data | Livello | Che cosa cambia per chi lo usa | Da quale numero | Fonte | Provato o dedotto |
|---|---|---|---|---|---|---|
| Sito 1.0.4.1 | 26/12/2026, 17:20 | micro | Tornano le icone in cinque giornate delle proposte (Proposta 1 e 2 giorni 3 e 4, Proposta 4 giorno 3), sparite nella 1.0.4 | Sito 1.0.4 | commit 937696c (PR 17); errore segnalato da Claudio il 26/12 | Provato: pagina online identica al commit, ora dalla pubblicazione su GitHub Pages, prove sul sito online superate con telefono e PC simulati, il 26/12 |
| Sito 1.0.4 | 26/12/2026, 16:17 | minor | Tre camminate su sentieri segnati e frequentati al posto di sette, con orientamento e traccia per il Garmin; quattro proposte riadattate e 14 giornate su misura invece di 20; ogni giornata dice com'è il pranzo e la sera prima cosa preparare; link, preferiti e viaggi salvati vecchi si aprono con la giornata sostituta e lo dicono; riepilogo PDF allineato | Sito 1.0.3 | commit 720f4a7 (PR 15); D-77, D-78 | Provato: 54 file online identici a quelli del commit, ora dalla pubblicazione su GitHub Pages, prove sul sito online superate con telefono e PC simulati, il 26/12 |
| Sito 1.0.3 | 26/12/2026, 11:25 | minor | Il Monte Lieto si può scegliere anche nel giorno 2 o 3 del viaggio su misura, con pranzo a Visso e pomeriggio libero a FonteAntica; prima c'era solo nel giorno 4 | Sito 1.0.2.1 | commit 8a04b87 (PR 12); D-76 | Provato: 108 file online identici a quelli del commit, ora dalla pubblicazione su GitHub Pages, prove sul sito online superate con telefono e PC simulati, il 26/12 |
| Sito 1.0.2.1 | 26/12/2026, 10:31 | micro | Sul PC il copilota sta sotto la scheda e non nasconde più le ultime righe; cliccando «Giorno 4» le proposte non si aprono più tagliate a sinistra; tre telefonate (il Parco e due ristoranti) dicono «il giorno prima» invece di «oggi» | Sito 1.0.2 | commit 7ea0814 (PR 9); D-74 | Provato: file online identici a quelli del commit, ora dalla pubblicazione su GitHub Pages, prove sul sito online superate con telefono e PC simulati, il 26/12 |
| Sito 1.0.2 | 26/12/2026, 09:31 | minor | Monte Lieto al posto del Monte Bove, che è vietato, con orari nuovi e pranzo a Visso nella giornata 4 della Proposta 2; in 7 sentieri e 8 giornate a piedi la nota di chiedere in struttura notizie fresche; riepilogo PDF allineato | Sito 1.0.1.1 | commit 91563df (PR 7); D-71 | Provato: pagina, foto e PDF online identici a quelli del commit, prove sul sito online superate con telefono e PC simulati, il 26/12. L'ora è quella della prima lettura riuscita, non di GitHub Pages |
| Sito 1.0.1.1 | 26/12/2026, 08:18 | micro | L'avviso del Monte Bove era superato: ora dice le regole in vigore fino al 30/6/2027 e che dal piazzale Selvapiana non si può partire | Sito 1.0.1 | commit b529ff9 (PR 4); D-66 | Provato: ora dalla pubblicazione su GitHub Pages; file online identico a quello del commit il 26/12 |
| Sito 1.0.1 | 25/12/2026, 02:15 | minor | Quattro pomeriggi non restano più vuoti, il pranzo del giorno di arrivo dice dove, via una distanza sbagliata dal giro in moto n. 1 | Sito 1.0 | commit 4a0d1f6; D-56 | Provato: contenuto dal commit, ora dalla pubblicazione su GitHub Pages |
| Sito 1.0 | 24/12/2026, 13:04 | prima versione consegnata | Il regalo completo: proposte, schede, viaggio da comporre sul PC, pagina del viaggio da portare con sé | nessuno | commit e71e15d e 014df9f; D-47, D-48. Consegna dichiarata da Claudio il 24/12 | Contenuto provato; consegna **dedotta** |

Se un giorno si saprà quando la coppia ha aperto il sito la prima volta, la data si scrive qui sotto, senza cambiare numero.

### Prima di Sito 1.0

Le pubblicazioni dal 19 al 21/12/2026 sono di prima della consegna: contano come 0.x e non hanno un numero.
I nomi da v47 a v60 (18 e 19/12/2026) sono contatori delle copie, non versioni: non cambiano il numero. **Corretto il 26/12:** erano stati chiamati tutti «copie di lavoro», ma la maggior parte è stata pubblicata.

| Copie | Pubblicate? | Come si sa |
|---|---|---|
| v49 | sì, provato | messaggio di pubblicazione del 19/12 |
| v50, v51, v55, v56, v57, v58, v59, v60 | sì, provato | il file è uguale alla pagina pubblicata nei commit 720b2c2, d5323bb, 274dbb4, 164ab2d, 7c73a08, 166997c, 1b91863 e 1edf442, a parte l'indirizzo del sito, il modo di scaricare i GPX e poche parole tolte il 24/12 |
| v48 | sì, dedotto | dal nome del file |
| v47, v52, v53, v54 | non provato | nessuna traccia di pubblicazione |

## Piattaforma

**Versione attuale: Piattaforma 0.x · 26/12/2026** (nessun numero preciso: non è ancora in uso)

Diventa Piattaforma 1.0 quando Claudio ci crea il primo viaggio reale.

| Numero | Data | Livello | Che cosa cambia per chi lo usa | Da quale numero | Fonte | Provato o dedotto |
|---|---|---|---|---|---|---|
| nessun rilascio | | | Database, controlli tra i giorni, criteri delle giornate, prova di Rieti e nuova presentazione sono in prova o in progetto | | [docs/HANDOVER.md](docs/HANDOVER.md) | |
