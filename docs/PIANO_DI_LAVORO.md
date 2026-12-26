# Piano di lavoro (approvato da Claudio il 21/12/2026 alle 19:36)

Fonte: Claudio, chat 21/12 19:36 («fai un bel piano di lavoro… il 24 portiamo a casa il risultato minimo… dal 26 si lavora al modello vero»). Decisione D-41. Si legge insieme a [HANDOVER.md](HANDOVER.md).

## Fase 1 · 24/12: il risultato minimo, per salvare la faccia

Solo questo, niente di più (è festa: Walter e Manola la sera non verificano bug):
1. I link esterni si aprono a parte e non chiudono la scheda (R4; 219 link su 255, vedi `/mnt/project-files/mappa_sito_21dic/problemi.md`). Costa poco e cambia molto.
2. «Copia il link» nel riquadro «Lo fate meglio dal PC» del telefono (HANDOVER punto 2b).
3. I 3-4 bug di Claudio, da raccogliere da lui. Non si conoscono ancora: è il rischio principale.
4. La verifica dei dati ancora aperti, poi la nota scherzosa (HANDOVER punto 5).
5. I 5 test da adattare al telefono senza copilota.

Il metodo è quello di sempre: backup, prove da utente, prima e dopo, ok di Claudio, pubblicazione.

### Il «go» del 24/12: tre thread in parallelo (D-44)

Tutto è in pausa fino al «go» di Claudio, il 24/12 dalle 12:05. I tre thread sono divisi per file, per non pestarsi i piedi. Ognuno legge HANDOVER, REGOLE e `/mnt/project-files/DECISIONI_IN_ATTESA.md`, consegna un solo risultato e chiude. Il primo che parte consolida le voci in attesa.

- **Thread A, il regalo (l'unico che tocca il sito).** I cinque punti qui sopra, in quest'ordine: link esterni (D-42), «Copia il link», i 3-4 bug (da chiedere a Claudio subito al «go», in un messaggio solo), i 5 test; la nota scherzosa per ultima, solo dopo il risultato del thread C. Backup, 10-15 prove d'uso su telefono e PC con schermate, prima e dopo, pubblicazione solo con l'ok di Claudio.
- **Thread B, il modello (solo `docs/`).** Parte da [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md) e da `/mnt/project-files/mappa_sito_21dic/`. Aggiunge i livelli mancanti (giornata I-31, dati con una sola fonte, spazio e niente coperto) e propone la struttura dati con 2-3 varianti e quella consigliata. L'applicazione al sito resta in fase 2.
- **Thread C, i dati aperti (sola lettura).** Elenco onesto dei dati non rimisurati o in dubbio (per esempio i 10 minuti del Castoro, il voucher di FonteAntica «valido dal 31/12/2027», «cene incluse») e verifica con le fonti. Consegna al thread A la lista «verificato / non verificato».

## Fase 2 · dal 26/12 (o dal primo collegamento): il modello vero

- **Anticipato al 24/12 sera (D-52):** il modello di navigazione riapplicabile, in `modello/navigazione/`. Il prossimo pezzo è la giornata tipizzata (I-30, I-31), in corso dal 24/12 sera.
- **Le fasi fino al traguardo**, con cosa ognuna lascia fermo: [VERIFICA_END_TO_END.md](VERIFICA_END_TO_END.md) §6 (D-54).
- Il modello è concettuale e riapplicabile: [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md), con D-38, D-39 e D-40.
- **Ogni regola del modello si riporta anche sul sito di Walter e Manola**, con backup, test, prima e dopo e pubblicazione solo con l'ok di Claudio.
- I primi casi sono le voci rimandate dal 24:
  - le schede doppie (Norcia in due finestre, la proposta in tre forme, «Quando andare» anche come finestra) · *livello previsto: Sito, micro; minor solo se unendole il contenuto migliora*;
  - gli indirizzi delle schede (R7) · *livello previsto: Sito, nessuno per la sola riparazione dei link; major per un bottone «Manda questa scheda», che esce con i link già riparati*;
  - la pulizia della storia del repository (D-15, con il «vai»);
  - ~~la PR 1~~ (riportata in IDEE_SVILUPPO.md il 24/12);
  - ~~RECAP.md~~ (allineato il 24/12);
  - il modello per la piattaforma · *livello previsto: nessuno, è progetto*.

### Livello previsto delle altre voci in corso (26/12/2026)

Il **livello previsto** accanto alle voci aperte è una stima: il numero si assegna solo al rilascio, in [RELEASE.md](../RELEASE.md) (REGOLE §0, «Versioning»).

- Monte Lieto al posto del Monte Bove, con la nota su tutti i sentieri · *livello previsto: Sito, minor*. Se la nota ritarda, si propone a Claudio il sentiero da solo · *Sito, micro*.
- Correzioni dal controllo degli altri sentieri, se servono · *livello previsto: Sito, micro*.
- Evo al posto del sito di oggi · *livello previsto: Sito, minor con gli avvisi nuovi; nessuno se la coppia vede lo stesso sito*.
- Primo viaggio reale creato da Claudio con la piattaforma · *livello previsto: Piattaforma, versione*.

## Fase 3 · man mano: persistenza, consistenza, struttura dati

- Le scelte su persistenza e consistenza dei dati, e sull'eventuale struttura dati del modello finale, le propone Claude: alternative, una raccomandazione e il perché. Claudio decide.
- Per Walter e Manola si cerca ogni volta un compromesso che non rompa il regalo.
- ~~La struttura dati del modello finale per ora resta da parte (Claudio, 21/12).~~ Superata il 25/12: sarà un database SQLite (D-57), ma prima viene la logica (D-58).
- **Ordine (Claudio, 25/12, D-59):** prima si verifica che il progetto regga (logica, implementazione, usabilità, consistenza), poi la parte legale e il piano business.

## Chi fa cosa

- Le proposte strutturali e il troubleshooting li fa Claude, non Claudio (REGOLE §0).
- Se Claude non è convinto della direzione, lo dice subito.
- Ogni giorno si salva quello che serve (HANDOVER, DECISIONI, IDEE_SVILUPPO, registro) e si porta avanti il piano fino in fondo.
