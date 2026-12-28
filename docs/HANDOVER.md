# Handover: dove siamo

Aggiornato: 25/12/2026 notte (thread «Provare Giftrip su Rieti»: paragrafo «Prova di Rieti»); prima 25/12/2026 sera (thread «Progettare il database di Giftrip»: paragrafo «Logica e database»); prima 24/12/2026 (thread «Rifinire il sito del regalo per Natale»: sito pubblicato, primo paragrafo; thread «Riordinare i documenti e avviare il modello»: il «go», punti 8 e 10, registro, «Documenti e modello»); prima 21/12/2026, 19:50 UTC (pausa e piano «go» a tre thread, D-44); prima 19:40 UTC (piano di lavoro in cima, D-41); prima 19:35 UTC (thread «Mappare la navigazione del sito desktop»: punti 11–12 del 24 e paragrafo «Mappa di navigazione»); prima 17:00 UTC (thread «Rendere coerente tutto il sito dei Sibillini», paragrafo del sito); prima 15:30 (thread «Raccogliere le regole e le decisioni di Giftrip»).
**ATTENZIONE (24/12, 12:42 UTC): il repository è nuovo. Mai fare push da una copia scaricata prima: riclonare da zero.** Vedi «Pulizia della storia git».
Si legge all'avvio, insieme a [REGOLE.md](REGOLE.md). Ogni thread aggiorna il suo paragrafo **prima di chiudere**: data, dove è arrivato, cosa resta, cosa aspetta da Claudio.
Le decisioni stanno in [DECISIONI.md](DECISIONI.md) (D-xx), le idee e il backlog in [IDEE_SVILUPPO.md](IDEE_SVILUPPO.md) (I-xx), il racconto tecnico in [RECAP.md](RECAP.md).

## PUBBLICATO IL 24/12 PER NATALE (commit c1ea22e e 0c30922, D-47…D-49)

- **Online:** link esterni in una scheda nuova (D-42), foto di FonteAntica, voucher senza voti con frasi verificate, «Copia il link» sul telefono, nota scherzosa, quattro testi corretti più la strada sterrata, riepilogo PDF senza i voti dei voucher.
- **Verificato sul sito online:** `node tools/prove_natale.js` (12 prove d'uso, telefono e PC emulati, `errori []`) e `node tools/collaudo_schede.js` superati; index.html, foto, PDF e voucher.bin identici ai file di main. Sull'anteprima, prima degli ultimi testi: thist, tuser, casi_uso, collaudo_salva, collaudo_visivo, collaudo_lettera, funzioni 66/66; dopo i testi: controlli_dati, stampa, schede, prove di Natale. **Non rilanciati:** coerenza, collaudo_indietro, collaudo_torna, collaudo_guide, collaudo_quando.
- **I 5 test del copilota sul telefono sono adattati** (sul telefono controllano che non ci sia). Il bordo viola `.tr-cop` era già a 3 px: la nota che lo dava a 2 era vecchia.
- **Backup di prima:** `/mnt/project-files/natale_24dic/backup/`. Per tornare indietro: `index.html` di 17e5cb8. Schermate prima e dopo nella stessa cartella.
- **Aspetta Claudio:** aprire i voucher con la password (non provato: Claude non digita password), guardarlo dal telefono vero, mandare a Paolo il messaggio per il permesso sulla foto. Non ha mandato i 3-4 bug: nessuno corretto.
- **Difetto trovato, non corretto:** `tools/dati/correzioni.py` non riparte più da `trip_v1_dal_sito.yaml` (si ferma al controllo sul codice del rafting, riga 289). Le correzioni V24 e V25 sono state applicate direttamente a `trip.yaml` con lo stesso codice; sito e base dati coincidono (30 blocchi su 30).

## IL «GO» È ARRIVATO (24/12, 11:12 UTC; D-46, chiude la pausa di D-44)

Tre thread, divisi per file (brief in [PIANO_DI_LAVORO.md](PIANO_DI_LAVORO.md), «Il go del 24/12», e in `/mnt/project-files/PIANO_GO_24.md`):
- **A, il sito:** l'unico che lo tocca. Link esterni, bug di Claudio, foto di FonteAntica, schede dei voucher, «Copia il link», bordo viola, 5 test, prove d'uso, poi la pubblicazione solo con l'ok di Claudio.
- **B, documenti e modello:** solo `docs/`. Vedi «Documenti e modello» qui sotto.
- **C, verifiche:** sola lettura; dati aperti, frasi delle recensioni, licenza della foto.
- **Sicurezza, dopo A:** pulizia della storia git, poi i segreti nei file del progetto.

Da Claudio: i bug che ha trovato e se il «vai» delle 11:12 vale anche per la pulizia della storia (D-15).

## PIANO DI LAVORO (approvato da Claudio il 21/12 alle 19:36, D-41): leggere [PIANO_DI_LAVORO.md](PIANO_DI_LAVORO.md)

- **Fase 1, 24/12:** solo il risultato minimo:
  - link esterni aperti a parte;
  - «Copia il link» sul telefono;
  - i 3-4 bug di Claudio;
  - verifica dei dati aperti, poi la nota scherzosa;
  - i 5 test da adattare.
  Del resto della lista qui sotto, i punti 7–12 passano alla fase 2.
- **Fase 2, dal 26/12:** il modello vero (MODELLO_NAVIGAZIONE.md), con ogni regola riportata anche sul sito di Walter e Manola: backup, test, prima e dopo, ok, pubblicazione.
- **Fase 3, man mano:** scelte su persistenza, consistenza e struttura dati, proposte da Claude, decise da Claudio.

## DA FARE IL 24/12 POMERIGGIO (scritto il 21/12 sera, su richiesta di Claudio: «se te lo scordi mi incazzo»)

Il 24 a mezzogiorno si ricaricano i crediti; ci sono un paio d'ore. In quest'ordine:
1. **Raccogliere da Claudio i 3-4 bug che ha trovato** (telefono e PC) e correggerli. Ognuno diventa una prova fissa (REGOLE §0).
2. ~~Pubblicare il telefono ridotto~~ **Pubblicato il 21/12 alle 18:00** (commit 1f39602, ok di Claudio delle 17:53), senza rifare il collaudo completo: prove da utente sul sito online (telefono: niente fisso che copre, niente copilota, giornata con 11 link alle mappe e prenotazioni, email con il link giusto; PC: compositore come prima). Backup della radice di prima: `/mnt/project-files/telefono_ridotto_21dic/backup_radice_prima_pubblicazione_20261221_1753.html`. Il tag `pub-20261221-telefono-ridotto` non è stato creato (push del tag rifiutato da qui). Il 24 restano da adattare i test qui sotto. (I-35, D-20261221-17). È già in anteprima (commit fa623a4) e il PC è identico. Il 21/12 alle 18 il riquadro «Lo fate meglio dal PC» è stato semplificato: solo «✉️ Mandatevelo per email» (mailto con il link, senza il menu Condividi che riportava su WhatsApp e sul telefono, un giro a vuoto segnalato da Claudio) e l'indirizzo da scrivere sul PC. Il collaudo del 21/12 è stato interrotto: 5 controlli falliscono perché sono scritti per il copilota sul telefono, che non c'è più: `collaudo_schede.js` (riga del copilota nelle schede, «Apri il copilota», bussola dopo «Facciamo questo viaggio»), `thist.js`, `tuser.js`, `casi_uso.js` (parte telefono) e `collaudo_salva.js`. Vanno adattati: sul telefono controllano che il copilota NON ci sia, sul PC restano come sono. C'è poi un guasto vero, piccolo: il bordo viola del riquadro «Il vostro copilota» nel box «Lo fate meglio dal PC» è di 2 px e la regola ne vuole almeno 2,5 (`.tr-pcl li.tr-cop`, da portare a 3 px). Gli altri controlli arrivati alla fine sono passati (funzioni 66/66, coerenza delle schede sul telefono, Indietro 75/75); da `collaudo_torna.js` in poi non sono stati eseguiti.
2b. **Fatto e online il 24/12.** **Telefono, riquadro PC: rimettere «Copia il link» accanto all'email, come riserva** se la mail non parte (Claudio, 21/12 18:00).
3. **Collaudo leggero**, con il metodo nuovo (REGOLE §0): le prove su quello che è cambiato, più un giro delle pagine a misura di telefono e di PC, guardato davvero. Si dice prima quanto dura.
4. **Volantino coerente con il sito.** Il volantino nuovo («Si scarta col telefono, ma dà il meglio di sé al computer» e «riapritelo dal computer: lì vi aspetta il copilota») è già in `/mnt/project-files/da_stampare/`, con il backup .bak_20261221. Sorgente in `/mnt/project-files/telefono_ridotto_21dic/volantino/` (JSON v3, PDF, JPG; QR verificato: 4 risoluzioni OK, 20/20 foto). JSON, PDF e JPG del componente `piattaforma/componenti/volantino_invito/` allineati il 21/12 (backup accanto, con data 20261221). Il sito vero dice la stessa cosa solo dopo la pubblicazione del punto 2.
5. **Fatta e online il 24/12 (D-48).** **Nota scherzosa sul sito**, con un'ammissione di colpa simpatica: «può darsi che troviate qualche intoppo nella navigazione, dal telefono o dal PC, ma orari, strade e informazioni delle giornate sono verificati». **Prima di scriverla** si fa l'elenco onesto dei dati NON rimisurati o ancora aperti (per esempio i 10 minuti del Castoro, il voucher di FonteAntica «valido dal 31/12/2027», I-02) e si promette solo quello che è verificato.
6. **Prima di spendere: 10-15 prove da utente** (telefono e PC: scartare il regalo, aprire un giorno, mappe, prenotazioni, mandarsi il link, comporre sul PC…), scritte e mostrate a Claudio prima di lanciarle (REGOLE §0). Dentro anche le prove fisse dei bug di Claudio.
7. ~~**Pulizia della storia del repository**~~ **Fatta il 24/12** (D-15). Vedi la sezione «Pulizia della storia git».
8. ~~**PR 1**~~ **Riportata il 24/12** in IDEE_SVILUPPO.md, sezione «La piattaforma: il ragionamento del 20/12/2026 sera» (I-37…I-47), testo identico. La PR su GitHub è ancora aperta e non serve più: la chiude Claudio, o Claude se Claudio dice sì.
9. **Domande del collaudo del 20/12**: decise il 21/12 (D-28…D-32); il thread «Collaudare il sito come Walter e Manola» si può chiudere.
10. ~~**RECAP.md**~~ **Allineato il 24/12** a D-36 e a REGOLE §0 (letture d'avvio, copilota sul telefono, rilascio pubblicato, chiavi salvate, durata del collaudo).
11. **Fatto e online il 24/12.** Link dentro le schede (Claudio, 21/12 19:11, con foto; prima in `/mnt/project-files/NOTE_PER_GIOVEDI_24.md`): aprire un link («Collegati, nel sito»: Forca di Presta, Brancaleone, Da Mamma Ida…, Komoot, CAI) NON deve chiudere la scheda aperta. I link esterni si aprono a parte (nuova scheda o finestra), la scheda resta dov'era. Misurato il 21/12: **219 link esterni su 255 sostituiscono il sito** (problema 1 di `/mnt/project-files/mappa_sito_21dic/problemi.md`). **Confermato da Claudio alle 19:43 (D-42): è il primo lavoro del thread A.**
12. **Mappa di navigazione (D-38, D-39, I-36)**: applicare il modello di [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md) al sito, dopo i punti 1–6. I problemi trovati sono in `/mnt/project-files/mappa_sito_21dic/problemi.md`, con quelli utili per il 24 in cima. Si corregge solo quello che Claudio sceglie.

## Sito di Walter e Manola

- Pubblicato su https://cldgermani.github.io/walter-manola-giftrip/ il 21/12 (commit 621a117): guide del copilota e «Quando andare» richiudibili, quattro proposte senza guida doppia. Collaudo completo su anteprima e radice, poi online: schede, casi d'uso 191/191 con i link vecchi, lettera, salvare, torna, guide, «Quando andare». Anteprima e radice sono identiche (cambia solo l'indirizzo). Tag locale `pub-20261221-guide-richiudibili` (GitHub da qui rifiuta i tag); copia in `/mnt/project-files/pubblicazione_19dic/versione_pubblicata_621a117/`.
- **Telefono, 21/12 sera: Claudio dal suo telefono lo trova «un disastro»** (foto nel thread «Rendere coerente tutto il sito dei Sibillini»). Rifatto su un telefono emulato a 411 px, sul sito vero: il copilota aperto occupa il 42% dello schermo, resta aperto mentre si scorre e copre i bottoni; nella finestra della giornata ci sono il riquadro del copilota (fino a un quarto della finestra) e dietro il bordo della barra; «Come si usa» chiuso è un riquadro mezzo vuoto; il saluto «Ciao! Sono il vostro copilota…» ripete «Come si usa». Il collaudo non lo vede: controlla che le cose funzionino, non come stanno sullo schermo. Le correzioni puntuali sono state fermate (copia in `/tmp`, non entrate da nessuna parte): il lavoro sul telefono passa a un thread nuovo, con una linea guida unica. Proposta del coordinatore come base: sul telefono il copilota è solo una barra sottile in fondo, non si apre mai da solo, toccata apre un foglio a tutto schermo con «Chiudi»; niente riquadri del copilota dentro pagine e finestre; guide su una riga.
- Bussola: si muove sempre solo quella della barra del copilota (animazione `cpb`); quelle delle guide oscillano 3 volte e solo nelle prime 3 visite (scelta mia, non di Claudio). Claudio il 21/12 alle 16:59: «lascia perdere la bussola», quindi resta così per ora.
- Dopo questo rilascio il sito è chiuso: si tocca solo se qualcosa si rompe (D-16).
- Regalo da consegnare a Natale (24/12). Volantino da stampare: `/mnt/project-files/da_stampare/Volantino_Walter_Manola_DA_STAMPARE.pdf`, QR verso il sito vero.
- Aperti: refuso sul voucher di FonteAntica («valido dal 31/12/2027», «cene incluse»), Claudio ha chiesto conferma il 19/12, esito non scritto (I-02); codice del rafting da far rigenerare a Gaia, se Claudio lo decide (I-01).

## Domande aperte e lavoro fuori da main (aggiunto il 21/12 sera)

- I quattro punti del collaudo del 20/12 (filtri, «Quando andare?», «Meglio di no», Cascia/Abuzzago) sono decisi il 21/12: D-20261221-12…16 in DECISIONI_IN_ATTESA.md.
- La PR 1 (idee sulla piattaforma del 20/12 sera) è riportata in IDEE_SVILUPPO.md il 24/12 (punto 8 qui sopra).
- I materiali della piattaforma (requisiti, modello logico) stanno nei file del progetto (`/mnt/project-files/piattaforma/`) e su Claude Docs, non nel repository: una sessione che vede solo il repository non li trova.

## Mappa di navigazione (thread «Mappare la navigazione del sito desktop», 21/12 sera)

- Fatto: modello logico con le regole R1–R9 in forma matematica ([MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md)), esempio disegnato, grafo del sito PC di oggi (JSON con link a ogni punto del sito, SVG/PNG, misure) e tabella dei problemi. Tutto in `/mnt/project-files/mappa_sito_21dic/`.
- Come è stato misurato: index.html di main in locale, PC 1440×900, 55 clic veri più il conteggio di tutti i link esterni. Il sito online e il telefono non sono stati toccati.
- Esito: R1, R2 (3 clic al massimo) e R3 rispettate. Non rispettate: R4 (219 link esterni sostituiscono il sito), R5 (luogo in due finestre, proposta in tre forme, «Quando andare» anche come finestra, nomi diversi per la stessa vista) e R7 (le schede non hanno un indirizzo).
- Resta: passo 5 (10 archi sul sito online) e applicazione giovedì; il passo 7 (modello per la piattaforma) dopo Natale.

## Documenti e modello (thread «Riordinare i documenti e avviare il modello», 24/12)

- **Registro:** consolidate D-20261224-03 e D-20261224-04; le 35 voci «dichiarate» ricontrollate una per una aprendo il file, tutte e 35 trovate, con riga. In tre la voce era imprecisa (D-20261221-02, -05 e -17): è scritto accanto. Restano in attesa D-20261224-01 e -02 (foto di FonteAntica, schede dei voucher): sono del thread A.
- **RECAP e PR 1:** fatti, punti 8 e 10 qui sopra.
- **Modello:** in [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md) §8 i tre livelli mancanti (giornata, dati con una sola fonte, niente coperto), misurati sulla base dati di oggi; in §9 la struttura dati in tre varianti. **È una proposta:** niente è applicato al sito.
- **Trovato misurando, utile al thread C e alla nota scherzosa:** 30 schede su 34 in `trip.yaml` hanno ancora lo stato «da_riverificare», anche se molti loro dati sono stati riletti il 19/12. Non vuol dire che siano sbagliate: l'etichetta non è mai stata aggiornata.
- **Aspetta Claudio:** le soglie di §8; se chiudere la PR 1. La struttura dati è decisa il 25/12 (D-57).
- **Resta:** la riga dei 20 minuti in CLAUDE.md (I-10), fuori da `docs/`. Il rimando `GIFTRIP\docs\DECISIONI_IN_ATTESA.md` sul PC dice ancora che il registro sta solo su main: superato da D-43.

## Modello di navigazione (thread «Costruire il modello di navigazione a grafo», 24/12 sera) · su main dal 24/12

- **Fatto:** formato generico, controllo di R1–R11, generatore e 25 prove, in `modello/navigazione/` (si parte da LEGGIMI.md). Analisi rivista in [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md) §6, scelte in §10. Le pagine del sito non sono state toccate.
- **Sul sito online, PC, 24/12:** R1–R4 rispettate; violate R5 (12), R6 (15), R7 (32), R8, R10 (1), R11 (20); R9 non verificabile per le 4 proposte. Elenco: `node modello/navigazione/controlla.js modello/navigazione/sibillini_pc.json --tutto`.
- **Non fatto:** il telefono; il generatore fa il grafo, non le pagine; nessuna correzione al sito.
- **Aspetta Claudio:** quali problemi correggere sul sito. R10, R11 e l'unione su main approvate alle 18:20 (D-53).

## Verifica del modello da capo a fondo (thread «Verificare il modello logico end to end», 24/12 sera)

- **Fatto:** [VERIFICA_END_TO_END.md](VERIFICA_END_TO_END.md): la struttura regge, i contatti fra i pezzi vanno fissati prima della giornata. Prove in `modello/verifica/` (`node modello/verifica/prove.js`, 18 su 18; `node modello/verifica/segui_viaggio.js`). Pagine del sito non toccate.
- **La giornata è costruita** ([MODELLO_GIORNATA.md](MODELLO_GIORNATA.md), `modello/giornata/`, prove 27 su 27): le 22 giornate si calcolano, G1–G6 e G8 si controllano. G7 (testi generati) no.
- **Pubblicate il 25/12 sei correzioni trovate dalla giornata** (D-56, V26–V28, [PROPOSTA_CORREZIONI_SITO.md](PROPOSTA_CORREZIONI_SITO.md)): il giro n. 1 senza i 39 km, quattro pomeriggi con «Sauna e vasca calda», il pranzo del giorno di arrivo. Collaudo completo superato su anteprima e radice. Backup: `/mnt/project-files/piattaforma/correzioni_sito/backup/`.
- **Non corretto:** mercoledì il Tipico di Cascia è chiuso e manca un'alternativa verificata; i 39 km non sono stati rimisurati.
- **Prossimo pezzo:** le regole fra un giorno e l'altro (fase 3), in un thread nuovo.
- **Approvata da Claudio alle 20:02** (D-54), su main.

## Criteri delle giornate (thread «Definire i criteri delle giornate», 26/12 notte) · PROPOSTA, ASPETTA CLAUDIO

- **Fatto:** filtri, sei punteggi con i pesi, spareggi, «non lo so», garanzie, disegno della prova con la soglia (D-67). Tutto in `/mnt/project-files/piattaforma/criteri_giornate/` (si parte da `LEGGIMI.md`). Versione breve: [Come Giftrip sceglie le giornate, in breve](https://claude.ai/artifact/GNy7bZyCrn9rv9BVt31WLq).
- **Riletto due volte, da due Claude nuovi:** 15 contestazioni (5 gravi), poi 16 (6 gravi). Corrette nella versione 4 (§14 del documento); le ultime correzioni **non sono rigiudicate**. Con le correzioni il vincitore dell'esempio è cambiato; le quattro scelte no.
- **Trovato facendo i conti:** con il catalogo di oggi i viaggi validi sono zero: mancano i minuti di 6 strade (8 giornate su 20, fra cui tutte quelle con il rafting), le stagioni sono frasi, «nessun divieto» non è scritto da nessuna parte.
- **Proposta di dati, non caricata nel catalogo:** `DATI_MANCANTI_PROPOSTA.md` e `.json` nella stessa cartella. Le 6 strade sono stime (Overture; su 13 strade note sbaglia per difetto fino al 27%), da misurare su Google prima di consegnare, Norcia-Castelluccio per prima. Stagioni: 18 voci, 15 poggiano solo su frasi del sito e le conferma Claudio.
- **Monte Bove:** secondo il sito del Parco il divieto, anche a piedi, è prorogato al 31/12/2026 (ordinanza n. 48 del 25/8/2026, non aperta direttamente). La scheda del sito dice ancora 31 gennaio 2026: **sito non toccato, decide Claudio**.
- **Punti forti e chicche (D-68):** idea approvata, metodo proposto in `PUNTI_FORTI_E_CHICCHE.md`, stessa cartella: la fama si conta su cinque pagine regionali fisse, provata su Rieti, Viterbo e Basilicata. Non riletto da altri, niente nel catalogo, orari presi dal web. Le quattro scelte non cambiano.
- **Prima della prova:** V1-V7, V9, V11, V13, la correzione di `aperto()`, strade e stagioni nel catalogo, la ricerca dei divieti per ogni attività, l'età minima del rafting, le durate delle visite.
- **Non fatto:** niente codice del prodotto; la prova è preparata (10 richieste), non eseguita.
- **Aspetta Claudio:** le quattro scelte in fondo al documento (§12).

## Logica e database (thread «Progettare il database di Giftrip», 25/12 notte) · TABELLE APPROVATE (D-65)

- **Deciso:** il catalogo andrà in un database SQLite in un repository privato (D-57); prima si definisce la logica, poi le tabelle (D-58); legale e piano business dopo la verifica che il progetto regga (D-59).
- **Fatto:** la logica in un documento solo, **versione 2, approvata il 25/12 alle 23:01 UTC (D-62)**: [MODELLO_LOGICO.md](MODELLO_LOGICO.md). Claudio ha voluto un secondo parere: un altro Claude ha dato 11 casi su 40 che reggono (chi l'aveva scritta ne dava 31). Corretta con quello e con le regole di Claudio su dati e account (D-60, D-61). Un terzo Claude: 42 reggono, 14 a metà, 1 no su 57; poi 11 dei 14 sono stati corretti e **non rigiudicati**. Solo 6 casi hanno dietro una prova. Versione breve: [La logica di Giftrip, in breve](https://claude.ai/artifact/8vAByuM27U9Uh7WkCwH7JC). Giudizi nella stessa cartella; risposta di MANENT in `/mnt/project-files/piattaforma/manent_risposta_20261225/`.
- **Tabelle: fatte e provate su una copia dei Sibillini**, in `/mnt/project-files/piattaforma/database/` (si parte da `LEGGIMI.md`; esito in `prove/esito_20261225.txt`, 94 prove su 94, scritte da chi ha scritto le tabelle). Tre file SQLite: catalogo, viaggi e persone (mai in git), cancellazioni. I dati del sito rifatti dal database sono identici byte per byte a quelli generati da `trip.yaml`, e i 30 blocchi di `index.html` sono uguali. Seconda zona, tipo nuovo, secondo cliente e campo in più: schema identico prima e dopo. Limiti in `LEGGIMI.md`, «Cosa NON è fatto». Spiegate a Claudio in [Le tabelle di Giftrip, spiegate semplici](https://claude.ai/artifact/CW24wkyAxfC46qALN5umxy).
- **Deciso dopo la logica:** Giftrip fa da tramite con le strutture (D-63) e la prima versione è solo Italia (D-64). Le richieste alle strutture non sono costruite: provato solo che si aggiungono con due tabelle, senza toccare le altre.
- **Non fatto:** nessun repository privato; le regole fra i giorni sono definite, non programmate. Sito e `trip.yaml` non toccati.
- **Difetto trovato, non corretto:** `aperto()` in `modello/giornata/giornata.js` tratta la chiusura ignota come «aperto»: G5 e G8 non sono affidabili dove manca il dato. Il sito non usa quel codice.
- **Prossimo passo, in un thread nuovo:** un secondo viaggio piccolo e vero in un'altra zona, dalla richiesta al sito, usando il database (Rieti, I-43). Poi il repository privato. Prima di vendere, non prima: chi risponde durante il viaggio (I-50) e cosa si recupera (I-51).

## Prova di Rieti (thread «Provare Giftrip su Rieti», 25/12 notte) · FATTA, ASPETTA CLAUDIO

- **Esito:** il database regge una zona nuova, il programma che fa il sito no. `esporta_trip.py` si ferma al primo «non lo so» e poi al colore della proposta; con due toppe e dati finti si ferma `tools/dati/genera.py` riga 86 (`KeyError 'r-guaita'`). Tolti i 30 blocchi generati, in `index.html` restano 413 nomi dei Sibillini scritti a mano.
- **Fatto:** 14 schede vere di Rieti (110 dati, 27 «non lo so»), due giornate, due richieste e due voucher separati, scritti da `porta.py` su una copia con stato «prova». Pagina di prova letta dal database con la grafica attuale, 22 schermate. Tutto in `/mnt/project-files/piattaforma/prova_rieti_20261225/` (si parte da `LEGGIMI.md`). Resoconto: [Prova di Rieti](https://claude.ai/artifact/WRxjqeGWYC7MvKB9mYodTP).
- **Tabelle:** 3 nuove nel file dei viaggi (`cerca`, `richiesta`, `bozza`), in `database_modifiche/002_richieste.sql`: non ancora portate in `/mnt/project-files/piattaforma/database/`.
- **Verificato:** G1-G8 senza errori, con 3 ore supposte e 3 orari di ristoranti ignoti; V1-V15 a mano, 11 su 15 a posto. Prove del database rilanciate con le modifiche: 94 su 94, dopo aver cambiato nome e numero alla migrazione finta della sezione 7, che ora si scontra con quella vera.
- **Mancano nel database:** partenze a orario fisso, orari diversi secondo il giorno, fonte delle coordinate.
- **Non fatto:** foto (Wikimedia rifiuta lo scaricamento automatico), telefonate, nessun messaggio inviato. Sito e `trip.yaml` non toccati.
- **Aspetta Claudio:** la conferma in blocco dei dati di Rieti.
- **Prossimo pezzo, in un thread nuovo:** un generatore che legga il database per qualunque zona, lasciando com'è quello dei Sibillini.

## Pulizia della storia git

- **Fatta il 24/12** (D-15, scelta di Claudio alle 12:15: «Repository nuovo, il vecchio privato»). Il repository `walter-manola-giftrip` di oggi è **nuovo**: stessi file, stesso indirizzo del sito, storia riscritta senza i voucher in chiaro e senza il codice del rafting. Il vecchio si chiama `walter-manola-giftrip-archivio` ed è **privato**: è il backup, non si cancella e non si rende pubblico.
- **Verificato il 24/12 alle 12:45 UTC:** nessun oggetto con il codice (cercato anche dentro il testo e i flussi dei PDF) e nessun file dei voucher in tutta la storia (`/mnt/project-files/pulizia_storia/preparazione_24dic/controlla_storia.py`); 47 file online identici a main; `node tools/collaudo_schede.js` superato sul sito online; il QR del volantino porta al sito; vecchi link raw a 404; l'archivio risulta privato alla ricerca di GitHub.
- **DIVIETO: mai fare push da una copia scaricata prima del 24/12 alle 12:42 UTC.** Ha dentro la storia vecchia e riporterebbe i voucher in pubblico. Si riclona da zero.
- Gli identificativi dei commit sono cambiati: [COMMIT_VECCHI_NUOVI.md](COMMIT_VECCHI_NUOVI.md).
- **PR:** quelle vecchie (1, 2, 3) sono nell'archivio. La 1 era già riportata (I-37…I-47). Le modifiche della 3 sono nel ramo `claude/project-thread-k3sf27`, non unite: decide Claudio.
- **Per tornare indietro:** si rifanno i passi al contrario (rinominare il nuovo, ridare al vecchio il suo nome, renderlo pubblico, riaccendere Pages). I voucher tornerebbero leggibili.
- **Aspetta Claudio:** provare la password dei voucher sul sito; decidere sul codice nuovo del rafting (I-01), l'unica difesa se qualcuno aveva già copiato quello vecchio.
- Il codice del rafting è ancora in chiaro in sei file del progetto (non nel repository): `CONTROLLO_FINALE.md`, `pulizia_storia/pulizia.sh` e le quattro copie in `piattaforma/modello_logico_backup/`; quasi certamente anche nel documento originale su Claude Docs (non aperto) (I-04).

## Piattaforma Giftrip

- Fase di idee e modello, nessuna riga di codice. Riferimenti: `/mnt/project-files/piattaforma/requisiti_motore.md` (requisiti, sezioni 0–18), documento «Giftrip: il modello logico» su Claude Docs (copie in `piattaforma/modello_logico_backup/`), le idee del 20/12 sera (I-37…I-47).
- Decisioni già prese: D-19…D-26. Idee: I-03 e seguenti.
- Prossimo passo (quando Claudio riparte, dopo Natale): reverse engineering dal sito dei Sibillini verso il modello dati, con la piattaforma che non rallenta mai il regalo.
- Da allineare: la cartella GIFTRIP sul PC di Claudio ha un CLAUDE.md e dei docs/ fermi al 18/12 (hosting su Cloudflare, sito «congelato»): sono superati da questi file. Vale quello che c'è qui.

## Registri del progetto (questo lavoro)

- 21/12: creati HANDOVER.md e DECISIONI.md, REGOLE.md portato alla versione 2026-12-21b, IDEE_SVILUPPO.md diventato backlog numerato. Backup dei file di prima in `/mnt/project-files/registri_21dic/backup_prima_20261221_1520/`.
- Fatto: le istruzioni del progetto puntano a `docs/HANDOVER.md` e `docs/REGOLE.md` (verificato il 21/12 alle 15:45).
- 21/12, 19:50: le decisioni in attesa stanno in `/mnt/project-files/DECISIONI_IN_ATTESA.md`; su main, in [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md), resta la storia di quelle consolidate (D-43, supera il «solo su main» delle 15:41). La copia in GIFTRIP\docs sul PC è solo un rimando. I sei punti del metodo MANENT sono in REGOLE §0.
- 21/12 sera: regola zero in testa a REGOLE (D-45). Le 35 voci «dichiarate dal thread» sono state ricontrollate il 24/12: vedi [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md).
- 21/12 sera, PC di Claudio: le copie di backup di DECISIONI.md e IDEE_SVILUPPO.md e il doppione `GIFTRIP\IDEE_SVILUPPO.md` sono in `GIFTRIP\archivio\20261221_copie_vecchie_decisioni_idee\` (con LEGGIMI.md). `GIFTRIP\docs\DECISIONI.md`, `GIFTRIP\docs\IDEE_SVILUPPO.md` e `GIFTRIP\CLAUDE.md` sono rimasti al loro posto e sono fermi al 18–20/12 (I-09).
