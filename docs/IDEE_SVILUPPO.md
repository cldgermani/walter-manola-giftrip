# Backlog e idee di sviluppo

Versione: 2026-12-25b (25/12 notte: I-45 e I-46, Giftrip fa da tramite, D-63; prima, 25/12: le dieci tappe del percorso del cliente, I-48…I-52 e rimandi; prima, 24/12: riportata la PR 1, I-37…I-47; aggiornate I-04, I-10 e I-35). Si legge quando serve al compito, non a ogni avvio.
È il backlog del progetto: ogni idea o cosa da fare è una riga numerata **I-xx**, così si cita senza ambiguità. I numeri non si riusano. Le idee nuove entrano qui il giorno stesso, non restano in chat. Quando un'idea diventa decisione, la riga dice «→ D-xx» (vedi [DECISIONI.md](DECISIONI.md)); quando è fatta, «fatta il …».
Nessuna idea si implementa senza il sì di Claudio, e una sua scelta tra varianti non è ancora un sì: si chiede «Lo implemento?».
Il **livello previsto** accanto alle voci aperte è una stima: il numero si assegna solo al rilascio, in [RELEASE.md](../RELEASE.md) (REGOLE §0, «Versioning»). I-34 e I-35 sono già fatte; I-37…I-42 e I-44 sono ragionamenti, non voci da rilasciare.
Le righe I-11 e seguenti esistevano già prima del 21/12 e hanno solo preso un numero. Il file generale delle idee nella cartella GIFTRIP sul PC di Claudio è un archivio: vale questo.

## Dal 21/12/2026: cose dette e non ancora segnate

Regalo di Walter e Manola (il sito è chiuso, D-16: qui solo verifiche e cose fuori dal sito)

- **I-01** · **Codice nuovo del rafting.** Chiedere a Gaia di rigenerare il codice (o di intestarlo), così un'eventuale copia presa prima del 24/12 non vale più (la storia pubblica è pulita dal 24/12, D-15). Il nuovo codice va solo nel file cifrato. Decide Claudio; nessuna data. · chat 21/12 13:19–14:22, D-14 · *livello previsto: Sito, micro*
- **I-02** · **Refuso sul voucher di FonteAntica.** Il voucher arrivato il 19/12 diceva «valido dal 31/12/2027» e «cene incluse»; Claudio ha scritto alla struttura per conferma. L'esito non è scritto da nessuna parte: se cambia qualcosa, si aggiornano sito, volantino e PDF. · chat 19/12 07:41 · *livello previsto: Sito, micro*
- **I-03** · **Controllo mensile del link del regalo.** Un controllo automatico una volta al mese che apre il sito e un link di viaggio e avvisa Claudio solo se qualcosa non va, fino al 31/12/2027. Offerto, mai deciso. · chat 21/12 09:25 · *livello previsto: nessuno*
- **I-04** · **Segreti nei file del progetto.** La password dei voucher è in `password_voucher.txt` nei file del progetto e in chiaro nella chat del 20/12; il codice del rafting è in chiaro in `CONTROLLO_FINALE.md`, in `pulizia_storia/pulizia.sh` e, trovato il 24/12, anche nelle quattro copie del modello logico in `piattaforma/modello_logico_backup/` (quindi quasi certamente nel documento originale su Claude Docs, non aperto). Sono file privati, non pubblici, ma la regola dice «la password non si scrive in nessun file». Decide Claudio (gestore di password, togliere i file). · controllo del 21/12 · *livello previsto: nessuno*

Piattaforma

- **I-05** · **«Vicino a te» con il GPS.** Sul posto, l'app propone le cose del pacchetto vicine a dove si è. Dentro claude.ai era bloccato, su un sito nostro si può. · chat 18/12 14:38 · *livello previsto: Piattaforma, major*
- **I-06** · **Compagno di viaggio anche fuori rotta.** «Guarda nelle vicinanze secondo i tuoi gusti» (per esempio «voglio fare trekking»), anche fuori dal programma. Nodo: da dove prendere i suggerimenti fuori dalle cose verificate, senza inventare. · chat 18/12 14:39 · *livello previsto: Piattaforma, major*
- **I-07** · **Parlare con l'assistente durante il viaggio.** Un tasto che apre una chiamata o una chat con l'assistente, anche come servizio clienti. Costi e fattibilità da valutare. · chat 20/12 21:10–21:13 · *livello previsto: Piattaforma, major*
- **I-08** · **Profilo del cliente.** Chi usa Giftrip più volte (anche per i propri weekend) ritrova gusti e storia; il profilo di viaggio è di chi parte, non di chi regala. · chat 20/12 21:02–21:03 · *livello previsto: Piattaforma, major*

Pulizia dei registri

- **I-09** · **Allineare la cartella GIFTRIP sul PC.** CLAUDE.md, docs/DECISIONI.md, docs/ROADMAP.md e STATO.md sono fermi al 18/12 (hosting su Cloudflare, sito «congelato», letture d'avvio diverse) e IDEE_SVILUPPO esiste in tre copie. Proposta: segnarli come archivio con un rimando a questo repository. · controllo del 21/12 · *livello previsto: nessuno*
- **I-10** · **Allineare CLAUDE.md e RECAP.** CLAUDE.md dice che il collaudo dura circa 20 minuti, RECAP più di 30; RECAP §5 dà ancora il rilascio del 20/12 come «in anteprima». · controllo del 21/12 · **24/12: RECAP allineato; resta la riga dei 20 minuti in CLAUDE.md** (fuori da `docs/`). · *livello previsto: nessuno*

Le righe che seguono erano già in questo file.

## Dal rilascio del 20/12/2026

- **I-11** · **Schermi larghi.** Oggi il compositore è pensato per il portatile, perché Walter e Manola usano un portatile, a 1366×768 e 1536×864. Su un monitor 16:9 grande, da 1920 in su, le righe potrebbero mostrare 4 o 5 schede invece di 3. Rinviato da Claudio: «mettilo come funzionalità futura». · *livello previsto: Sito, minor*
- **I-12** · **Il «perché» del suggerimento, più ricco.** Oggi la riga del perché usa solo tre fattori del punteggio: gli avvisi che la scelta aggiunge, se la giornata è diversa dai giorni vicini e se viene da una proposta o è una giornata in più. Si potrebbero spiegare anche le cose segnate che contiene e il confronto con le altre giornate possibili («tra 3, è quella con meno avvisi»). Va fatto solo se ogni frase esce dalla logica vera, mai scritta a mano. · *livello previsto: Sito, minor*
- **I-13** · **Comporre partendo dalle preferite, fino in fondo.** Dopo «Componete con le vostre ⭐», mostrare solo le combinazioni rimaste che hanno senso per i giorni ancora vuoti. Serve un motore che ragioni sull'intero viaggio, non giorno per giorno. · *livello previsto: Sito, minor*
- **I-14** · **☆ sulla giornata intera.** Oggi si segnano le singole cose: sentieri, giri, ristoranti e luoghi. Segnare una giornata intera vorrebbe un nuovo tipo di segnata, che il copilota dovrebbe conoscere. Claudio l'ha scartata per questo sito. Per il portale va ripensata insieme al modello delle preferite. · *livello previsto: Piattaforma, major*
- **I-15** · **Ripetizioni tra giorni, regola generale.** Oggi un sentiero, un giro in moto o il rafting stanno in un giorno solo, mentre i ristoranti possono tornare, con le alternative proposte dal copilota. Nel motore questa regola va scritta una volta sola, nei dati («ripetibile sì o no» per ogni tipo di attività). Non va lasciata nel codice di ogni regalo. · *livello previsto: nessuno*
- **I-16** · **Spiegare come funziona.** Ci sono due modi di usare il sito: partire dalle giornate già pronte, oppure dalle proprie preferite. È il valore aggiunto, perché le giornate legano attività, ristoranti, orari e prenotazioni. Nel portale va detto al primo accesso, magari con una guida breve la prima volta. · *livello previsto: Piattaforma, minor*

## Dal giro di feedback del 20/12/2026 sera (Claudio: «salva tutto per il progetto finale, sono tutte idee che mi piacciono»)

Qui sono già fatte sul sito dei Sibillini; per il portale vanno scritte una volta come componenti riusabili.

- **I-17** · **La lettera a pergamena dentro la locandina.** Il messaggio personale di chi regala, con fiocchi e campanelle (o il tema dell'occasione: compleanno, anniversario), sopra la parte pratica. Un componente con il testo e il tema come dati. · *livello previsto: Piattaforma, major*
- **I-18** · **«Come si usa» con due strade ed esempi veri.** «Partite da: quello che vi piace / una giornata pronta», 4 passi per strada, con le frasi vere del copilota. Nel motore gli esempi vanno generati dai dati del viaggio (un'attività che sta in più giornate, una giornata pronta), mai scritti a mano, e provati dal collaudo. · *livello previsto: Piattaforma, minor*
- **I-19** · **Il copilota che segue quello che state guardando.** Scorrendo la giornata dice il momento in vista e il consiglio di quel momento (Claudio: «è esattamente il senso di questo progetto»). Nella stessa riga propone la ⭐ delle attività principali della giornata e, nella scheda singola, la ⭐ di quella scheda. Regola da tenere: proporre solo quello che il copilota sa con certezza, dai dati, non da cosa c'è sullo schermo. Prossimo passo possibile: un piccolo albero «attività → pranzo → cena» della giornata in vista, ciascuno con la sua ⭐. · *livello previsto: Piattaforma, major*
- **I-20** · **Mattina, pomeriggio, sera.** Un'icona e una parola sotto ogni orario. Si può allargare: una tinta leggerissima della fascia, alba e tramonto veri del giorno scelto (con la data di arrivo). · *livello previsto: Piattaforma, minor*
- **I-21** · **Un solo «Condividete».** Una finestra con due usi chiari: continuare a scegliere insieme (lo stesso viaggio su due telefoni) e la pagina per la vacanza. Nel portale potrebbe diventare un link unico che si apre nel modo giusto a seconda della fase del viaggio. · *livello previsto: Piattaforma, major*
- **I-22** · **Prenotazioni sempre a un tocco.** A viaggio completo il copilota apre il programma con il copilota delle prenotazioni (date dei voucher, poi i ristoranti del vostro viaggio). · *livello previsto: Piattaforma, minor*
- **I-23** · **Test di navigazione tra finestre, per costruzione.** Ogni nuova finestra o pannello entra in un elenco e il collaudo prova da solo tutti i percorsi (apri → apri dentro → torna) con bottone, Esc e tasto indietro, su PC e telefono, controllando dove si torna e che non si esca mai dal sito. Il modello è `tools/casi_uso.js`. · *livello previsto: nessuno*
- **I-24** · **La zona del copilota: la grafica come informazione.** Il copilota è il motore della personalizzazione, quindi dove interviene si deve vedere: riquadro viola con bordo marcato, bussola grande in cima che parla in prima persona («Le giornate le ho preparate io…»), le due strade come due bande parallele con gli stessi passi e un passo finale comune. Un componente solo (`zona()`), con una versione piena (con esempi) e una breve. Regola: «dove vedete la bussola viola, c'è il copilota». Claudio, 20/12: «l'essere umano ha bisogno di input grafici, colori… per capire dov'è che interviene». · *livello previsto: Piattaforma, minor*
- **I-25** · **Da chiarire per il futuro: «Condividi» che manda davvero una mail con link e PDF.** Oggi (sito statico) ogni viaggio salvato e «Condividete il viaggio» danno il link della pagina, una bozza di email con il link (la mandate voi) e il PDF dalla pagina («Salva come PDF», da allegare a mano). Nel portale, con un server: mail inviata dal sistema con il link e il PDF già allegato, generato lato server. Claudio, 20/12: «mettilo come punto da chiarire per il futuro, per ora va bene così». · *livello previsto: Piattaforma, major*
- **I-26** · **Più versioni del viaggio, da riprendere con calma.** «I vostri viaggi» tiene 2-3 combinazioni: si riaprono, si confrontano, si condividono una per una. Nel portale: confronto affiancato delle versioni e una «preferita». · *livello previsto: Piattaforma, major*
- **I-27** · **Proporzioni per schermo.** Prima il portatile (chi riceve il regalo usa quello), poi 16:9 e ultra-wide: colonna del copilota proporzionale (circa 27%, con minimo e massimo), caratteri del copilota un po' più grandi del resto, menu compatto se lo schermo è basso. · *livello previsto: Piattaforma, minor*
- **I-28** · **Telefono = consultazione, PC = composizione.** Sul telefono non si insegue il layout del PC: le cose si impilano e, se una parte della composizione non regge, si semplifica e si rimanda al PC («per comporre un nuovo viaggio andate sul PC»). Sul telefono contano il viaggio salvato (o la lista dei viaggi salvati), la pagina della vacanza e il copilota sul momento. Vale anche per il portale. Claudio, 20/12: «non si può correre appresso ai mulini a vento… il mobile diventa utile per quello dove vediamo che è utile». · *livello previsto: Piattaforma, minor*
- **I-29** · **Casi d'uso su tutte le strade.** Per ogni funzione si provano le due strade (attività / giornata o proposta) e i loro incroci, non solo il caso trovato da chi prova (Claudio: «se troviamo sempre il caso d'uso per il problema che sollevo io… i bug saranno sempre infiniti»). · *livello previsto: nessuno*

## Dal 21/12/2026: perché ogni correzione ne faceva uscire altre tre, e come si chiude nel modello logico

Claudio, 21/12: «Manca un livello astratto tra i dati e la pagina? Come si risolve definitivamente, a livello di modello logico?». Il sito dei Sibillini resta statico e si sistema con toppe; questo è il modello da valutare per la piattaforma, ed eventualmente per migrare più avanti anche questo viaggio.

Le tre cause viste il 21/12:
1. **Dati che dicono poco.** Il momento della giornata era orario + titolo + testo libero. Mancavano mezzo, partenza e arrivo, tappe che restano del giro, tipo di pasto. Da qui «7 km da dove?», il pomeriggio vuoto, il giro che dopo pranzo spariva, il pranzo al sacco scritto solo in «Per domani».
2. **Pagina cresciuta a strati.** Una trentina di modifiche applicate in fila sulla pagina fatta a mano: ogni strato non sa degli altri. Da qui il link dei voucher che non funzionava nella pagina del viaggio e «GPX per il navigatore» che sembrava un bottone e non lo era.
3. **Controlli che vedono solo quello che si è previsto.** Nessun controllo guardava scritte sovrapposte, bottoni introvabili, link che non fanno nulla.

Proposta per il modello:
- **I-30** · **Momento tipizzato.** (24/12: fatto nel modello, non sul sito: [MODELLO_GIORNATA.md](MODELLO_GIORNATA.md)) Campi: inizio e fine, tipo (spostamento, attività, pasto, riposo, avviso), mezzo, da → a (tratta verificata), riferimento alla scheda (giro, sentiero, ristorante, luogo), tappe coperte del giro. Il testo si genera dai campi più una frase libera di colore; le distanze non si scrivono mai a mano. · *livello previsto: nessuno*
- **I-31** · **Regole sulla giornata, controllate in automatico.** (24/12: fatte nel modello, G1–G6 e G8) Copre mattina-sera senza buchi; ogni spostamento ha la sua tratta; un giro diviso dal pranzo riprende con le tappe che mancano; ogni giro e sentiero ha GPX o mappa; i pasti dicono dove o «al sacco». · *livello previsto: nessuno*
- **I-32** · **Componenti unici.** Momento, scheda compatta e scheda completa scritti una volta, con le azioni decise dal tipo (giro → mappa e GPX, ristorante → telefono e recensioni); tutte le viste (giornata, programma, pagina del viaggio, stampa) li usano. Il sito si genera tutto dai dati, non a strati. · *livello previsto: nessuno*
- **I-33** · **Collaudo come lo vede una persona.** Già cominciato con `tools/collaudo_visivo.js`: clic su ogni link interno da ogni punto d'ingresso, niente scritte sovrapposte a più larghezze, ogni GPX scaricato davvero, un'icona per ogni momento. Nel portale va esteso a ogni vista e generato dall'elenco dei componenti. · *livello previsto: nessuno*
- **I-34** · **Versione visibile.** L'anteprima mostra la data della versione (Claudio il 21/12 guardava una versione vecchia senza saperlo).
- **I-35** · **Telefono = versione ridotta del PC** (Claudio, 21/12 17:01: «Sì… fai una versione ridotta»; sostituisce la toppa della barra del copilota scritta alle 17:00). Sul telefono (≤760 px) lo stesso aspetto del PC, ma solo per scartare il regalo, leggere le quattro proposte giorno per giorno e aprire mappe e prenotazioni. Il copilota sul telefono non c'è (né barra in fondo, né «Come si usa» viola, né riquadri nelle giornate). Comporre e modificare («Componete», «Facciamo questo viaggio», «Partiamo da questo e lo cambiamo», ☆ Segna) stanno dietro un riquadro con il bottone «💻 Lo fate meglio dal PC», che apre «Mandatevi il link per email» e «Copia il link». Il PC non cambia. Il riquadro elenca cosa trovano sul PC, con il copilota in evidenza (Claudio, 17:16): copilota, sei giornate in più (sono 6, non 12), il vostro viaggio, le vostre attività. → D-36. **Pubblicata il 21/12 alle 18:00** (commit 1f39602, ok di Claudio delle 17:53) senza rifare il collaudo completo; «Copia il link» non c'è ancora e i 5 test sono da adattare: vedi HANDOVER. Schermate in `/mnt/project-files/telefono_ridotto_21dic/`.
- **I-36** · **Mappa di navigazione come grafo (scaletta, D-38).** 1) regole del grafo; 2) cos'è un nodo, una scheda (statica o dinamica) e una foglia esterna; 3) JSON del sito ricavato dai clic veri; 4) misure (raggiungibilità, ritorno, componenti fortemente connesse, vicoli ciechi, profondità, doppioni, indirizzi); 5) 10 archi rivisti a mano sul sito online; 6) problemi per il 24; 7) modello per la piattaforma, dopo Natale. Stato 21/12 sera: fatti i passi 1, 2 e 6 ([MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md)); 3 e 4 in prima versione a livello di famiglie, 55 clic veri in locale; il 5 sul sito online e il 7 restano da fare. **24/12 sera: fatti anche il 5 e il 7** per la navigazione, in `modello/navigazione/`; mancano il telefono e le pagine generate. File del 21/12 in `/mnt/project-files/mappa_sito_21dic/`. · *livello previsto: nessuno*

## Il percorso del cliente: dieci tappe da ragionare (25/12/2026)

Elenco del coordinatore del 25/12, che ha seguito un cliente dall'idea al dopo viaggio. Claudio, 22:23: «Sì, aggiungili nella lista del lavoro da fare, poi vediamo un attimo» (D-59). Nessuna è decisa. **Ordine di Claudio:** prima si verifica che il progetto regga (logica, implementazione, usabilità, consistenza), poi la parte legale e il piano business. La colonna «Quando» è una proposta di Claude su quella base.

| Tappa | Dove sta | Quando |
|---|---|---|
| 1. Qualcuno lo comprerebbe? | I-48 | piano business |
| 2. Prezzo e guadagno | I-49 | piano business |
| 3. Imprevisti in viaggio | I-50 | con la logica |
| 4. Cambi e annullamenti | I-51 | con la logica; il rimborso con il piano business |
| 5. Tenere vivi i dati | I-52 | con la logica; il costo con il piano business |
| 6. Ottenere il voucher senza inseguire le strutture | già in I-45 | con la logica, per i dati che aggiunge |
| 7. Cosa si vende per legge | già in D-26 | parte legale |
| 8. Quando si paga, e il rimborso | già in I-46, «La carta subito» e «Il falso positivo» | piano business |
| 9. Privacy e consenso di chi viaggia | già nel punto 10 qui sotto (sviluppa I-08), «Consenso esplicito» | con la logica, per i dati che aggiunge; il resto con la parte legale |
| 10. Il dopo viaggio: opinioni e gusti | già nel punto 10 qui sotto (sviluppa I-08) | da collocare |

- **I-48** · **Qualcuno lo comprerebbe?** Chiedere a persone vere se lo pagherebbero, e quanto. Si comincia da Walter e Manola, i primi utenti veri: cosa hanno capito, cosa usano e cosa no. Questa parte misura anche l'usabilità, quindi può servire prima del piano business. · *livello previsto: nessuno*
- **I-49** · **Prezzo e guadagno.** Quanto si chiede, contro le ore di lavoro per ogni regalo. Le ore le misura la prova di Rieti (I-43); la base del modello di business è D-25. · *livello previsto: nessuno*
- **I-50** · **Imprevisti in viaggio.** Un ristorante chiude, piove, qualcuno si fa male: chi risponde, ed entro quando? Ci sono già il piano B delle tappe, la segnalazione «era chiuso» (modello del 19/12) e il riquadro fisso di sicurezza con il 112 (requisiti §15b); mancano chi risponde, i tempi e cosa fare se piove. Vicina a I-07. · *livello previsto: Piattaforma, major*
- **I-51** · **Cambi e annullamenti.** Date spostate, regalo mai usato, voucher scaduto. Il modello del 19/12 ha già le date che cambiano dopo la conferma e lo stato «Scaduto»; manca cosa succede dopo: chi avvisa, cosa si può recuperare, chi paga. · *livello previsto: Piattaforma, major*
- **I-52** · **Tenere vivi i dati.** Chi ricontrolla, ogni quanto e a che costo. La scadenza dei dati e il riuso con aggiornamento parziale ci sono già (I-42); manca l'organizzazione del lavoro. · *livello previsto: nessuno*

## La piattaforma: il ragionamento del 20/12/2026 sera (Claudio: «salva tutto come patrimonio intellettivo»)

Riportato il 24/12/2026 dalla PR 1 (ramo `claude/project-thread-tc618u`), parola per parola: cambiano solo i numeri I-xx accanto ai titoli. I «punto N» del testo sono i titoli numerati qui sotto; «lista finale» è quella del modello logico.
Da leggere sapendo che dopo il 20/12 sera è cambiato questo: il sito senza rete non funziona (D-11, contro il «anche senza rete» del punto 1); sul telefono dei Sibillini il copilota non c'è (D-36); il punto 9 è in parte deciso come base in D-25.

Non è lavoro fatto né deciso: è il ragionamento a cui siamo arrivati insieme, da valutare e da provare. Di pratico, per la piattaforma, non c'è ancora niente. Si appoggia al modello logico del 19/12 (documento «Giftrip: il modello logico», copie in `/mnt/project-files/piattaforma/modello_logico_backup/`): dove un'idea c'è già lì, lo dico; dove è nuova, anche.

### La tesi centrale: togliere la fatica di organizzare (I-37)

Claudio, 20/12: «ogni volta una vacanza non deve essere uno stress pure organizzarla e pensarla… offriremo un tool che non è perfetto, ma è proprio quello che l'idea. Ti fa una cosa personale, pensata su di te, calata su di te, con i difetti che avrà, ma facile, comoda e riusabile, che già ti conosce e ti verrà incontro».

- **Il valore è togliere la fatica.** Non un catalogo in più, ma qualcuno che ha già pensato a tutto per te.
- **La prova concreta è nostra:** per il regalo di Walter e Manola Claudio ha perso circa 3 ore solo per capire quale struttura chiamare per il voucher, già lavorando con l'AI. È esattamente la fatica da togliere (punto 8).
- **La fedeltà nasce dalla comodità e dalla memoria.** Claudio: le persone sono abitudinarie, e se si sono trovate bene tornano invece di «reinventare la ruota» con altri strumenti. Il profilo dei gusti (punto 10) è ciò che rende il ritorno più comodo della concorrenza.
- **Onestà prima di tutto, anche verso il cliente.** Claudio, 20/12: «la nostra sarà sempre la massima onestà… se ci rendiamo conto che non la possiamo coprire in modo consono, ci comporteremo di conseguenza». Se una richiesta non si può coprire con la qualità dovuta, la brochure lo dice e si rinuncia, o si propone quello che invece si copre bene (punto 9). Esempio di Claudio: chi vuole il viaggio nei Sibillini come Walter e Manola è coperto quasi al 100%; chi vuole «esperienze mistiche con uno sciamano in Lucania» no, e glielo diciamo. «Il cliente torna se non è truffato.»
- **Cosa vuol dire «non perfetto».** Non perfetto nella copertura (non tutte le zone, non tutte le attività), mai nell'affidabilità di quello che si dà: lì vale la regola del progetto, niente di non verificato. L'abitudine fa tornare il cliente solo se il primo viaggio è andato bene davvero.

### 1. Dove sta il valore (I-38)

- **Il copilota è la faccia del valore, non il valore in sé.** Quello che dice («si parte alle 7, sul sentiero non ci sono fontane, il pranzo è a Castelluccio») vale perché dietro ci sono dati verificati uno per uno: distanze, orari, chiusure, ristoranti. Senza quei dati sarebbe un chatbot che dice banalità. È lui che trasforma il mucchio di informazioni in «vi accompagno io», per questo va valorizzato e il tempo speso ha senso.
- **Il costo vero non è il copilota, è preparare dati così curati** per ogni nuovo viaggio. Il software si fa; il nodo è avere dati affidabili. Va affrontato per primo, prima di costruire il resto.
- **Per la grafica:** viola e bussola dove il copilota agisce davvero, non ovunque. Se urla dappertutto, l'occhio smette di vederlo. Va riletto insieme alla regola «viola = copilota = bussola» di `docs/REGOLE.md` §4, che oggi lo mette su molti comandi: non è una contraddizione, ma un criterio di misura per il portale.
- **PC per comporre, telefono per consultare.** Il viaggio si costruisce con calma su uno schermo largo; in vacanza si consulta dal telefono, anche senza rete. Il sito dei Sibillini lo fa già in parte (compositore pensato per il portatile, pagina del viaggio per il telefono).

### 2. Il metodo: reverse engineering dal sito dei Sibillini (I-39)

Claudio: «partiremo dal risultato finale che abbiamo lavorato a mano, martello e scalpello, torneremo a ritroso e capiremo cosa ci serve a livello di raw data, e da lì costruiremo il modello».

- Si parte da ogni frase e ogni numero del sito e ci si chiede: da quale dato grezzo nasce? Chi lo fornisce? Si può calcolare o va scritto a mano?
- È la stessa strada già scelta nel progetto: estrarre i Sibillini in `trips/sibillini/trip.yaml` e rigenerare un sito identico. Il modello logico (punto 10 della lista finale) dice in che forma; questo ragionamento aggiunge la domanda «e da dove arriverebbe questo dato per una zona nuova?».
- Risultato atteso: per ogni tipo di dato, la sua fonte possibile, il suo costo (automatico, semi-automatico, a mano) e quanto dura.

### 3. Il nodo: dati affidabili, non dati che esistono (I-40)

I dati in buona parte esistono. I problemi sono altri tre:

- **Si possono usare?** Google Maps dà orari, voti e tempi, ma le sue condizioni limitano cosa si può salvare e riusare. Per TripAdvisor e Komoot l'accesso per terzi, per quel che sappiamo oggi, è limitato o su accordo. Va verificato fonte per fonte, non dato per scontato. (Il modello lo prevede già: ogni fonte ha licenza, obblighi e limiti di conservazione; decisioni 2 e 3 della lista finale.)
- **Sono giusti?** Nei paesini gli orari su Google sono spesso vecchi e le chiusure stagionali mancano. Nei Sibillini ne abbiamo corretti diversi a mano.
- **Le cose fini non stanno da nessuna parte.** «Niente fontane sul sentiero», «la colazione si chiede la sera prima». Le fontane in parte sono su OpenStreetMap; il resto viene da recensioni lette e da esperienza.

Quindi: fattibile, ma con un pezzo di verifica che resta. **Automatica dove si può, umana dove serve.** Si riparte dal thread «Valutare la verifica automatica delle fonti» e dai livelli di verifica 0-3 del modello logico.

### 4. L'imbuto: dall'alto alle foglie (I-41)

Claudio: «si parte da una granularità alta e poi si va sul fino… si parte da sopra e piano piano si va sulle foglie». È quello che abbiamo fatto nei Sibillini, ma in ordine sparso: un'idea «con sputi e calci» e alla fine la foglia che dice quando prenotare il ristorante e a che ora apre.

1. **Zona e periodo.** Dove e quando: stagioni, clima, sagre ed eventi, quando conviene andare e perché. Sono dati che si recuperano bene e cambiano poco.
2. **Gusti di chi parte.** Moto, trekking, spa, non fare niente, mangiare e basta. Decidono dove si concentra il lavoro: chi vuole solo mangiare → ristoranti; chi vuole camminare → sentieri.
3. **Selezione.** Per ogni zona e ogni tipo, i migliori N (per esempio i 10 migliori trekking), con criteri scritti, non a sensazione.
4. **Le foglie.** Solo sui selezionati si scende al dettaglio fatto per Walter e Manola: orari, chiusure, acqua sul sentiero, tempi veri, cosa ordinare, quando prenotare.
5. **Il viaggio.** Si mette tutto insieme in giornate, con le regole e il copilota.

Nel modello logico i passi 1, 4 e 5 hanno già posto (periodi della zona, schede con i fatti nel tempo, giornate e regole). **Nuovo** rispetto al modello: i passi 2 e 3 come passaggi espliciti, con le etichette di gusto che decidono dove scendere e una regola di selezione scritta per ogni tipo.

### 5. Il lavoro fine si fa per zona, non per cliente (I-42)

- **Le foglie costano:** nei Sibillini ci sono voluti giorni per una zona. Ma una volta fatta, il regalo successivo nella stessa zona costa poco. Claudio: «lo facciamo per uno ed è gratis per gli altri, è tutto guadagno».
- La piattaforma cresce **zona per zona**; partire dall'Italia, a pezzi, va benissimo. Non serve una fonte universale.
- **Le foglie invecchiano:** un ristorante cambia orari, chiude, cambia gestione; un museo cambia orari o chiude per lavori. Ogni dato ha la sua data di verifica e la sua scadenza (già nel modello: «verificata il», «scade il» per scheda e per dato).
- **Riuso con aggiornamento parziale.** Arriva un cliente in una zona già fatta: si usa la base, si ricontrollano solo i dati scaduti e i punti critici (ristoranti ancora aperti, musei, stato dei sentieri), si integra quello che manca per i suoi gusti. Zona fatta un anno fa: si rifà in parte. Zona mai fatta: si fa da capo. Il modello copre la scadenza; **nuova** è la regola «cosa si ricontrolla per forza prima di ogni regalo» (in parte è la decisione 7 della lista finale, la verifica prima della partenza).
- Il valore cresce con il numero di regali per zona: è anche un criterio per scegliere da quali zone partire.

### 6. La prova onesta: «Franco e Paperina a Rieti» (I-43)

*Livello previsto: nessuno, è una prova.*

Un regalo inventato, rifatto da zero con questo metodo, per misurare invece di immaginare:

- quanto tempo serve per ogni passo dell'imbuto;
- dove ci si blocca (dati che non si trovano, fonti che non si possono usare, verifiche che solo una persona può fare);
- cosa si può automatizzare subito e cosa no.

Si fa solo con il sì di Claudio e senza toccare il sito dei Sibillini. Coincide con la decisione 9 della lista finale («contare le ore per zona»).

### 7. Il metodo, in una riga (I-44)

Un mix tra dati, algoritmi e creatività (Claudio: «tua e mia, soprattutto tua»): i dati verificati sono la base, gli algoritmi fanno l'imbuto, la scelta e i controlli, la creatività fa il racconto e il tono. L'AI scrive e propone, ma non inventa dati: ogni cosa che dice il copilota deve uscire da un dato verificato.

### 8. Problema aperto n. 1: il voucher (I-45)

*Livello previsto: Piattaforma, major.*

Claudio: «siamo partiti dai voucher… ho perso qualche ora a trovare la struttura che mi facesse il voucher». Dal sito spesso non si capisce se una struttura lo fa; bisogna scrivere su WhatsApp e vedere chi risponde. Se alla fine chi regala deve inseguire le strutture da sé, e magari ricominciare da capo dopo un no, **il valore crolla proprio nel punto più faticoso**. È un campanello d'allarme vero, e viene prima di tutto il resto.

Vie possibili, senza diventare un'agenzia:

- **Il voucher come dato verificato.** Per ogni struttura della zona si segna se fa voucher, come, in quanto tempo risponde e chi contattare, con data e fonte come ogni altro dato. È il lavoro fatto a mano per Walter e Manola, fatto una volta per tutti i clienti. Nei Sibillini è già assodato: le due strutture dei voucher del regalo (FonteAntica e Gaia) li fanno.
- **Strutture partner per zona.** Poche strutture già d'accordo: fanno il voucher su richiesta, a un prezzo noto, e magari riconoscono una commissione. Il cliente clicca una volta, la vendita resta loro.
- **Piattaforme che vendono già esperienze regalo**, dove esistono e lo permettono: il voucher si compra lì e Giftrip aggiunge sopra il viaggio e il copilota.

La proposta di partenza è una combinazione delle prime due, cominciando dalle zone che si ripetono. Nel modello logico manca: va aggiunta alla scheda della struttura (o dell'attività) una parte «voucher» con i suoi fatti nel tempo.

**Deciso il 25/12 (D-63):** Giftrip fa da tramite: cerca, chiede alle strutture e le avvisa; il cliente paga la struttura e riceve il voucher da lei. Strutture partner e piattaforme restano idee. Dove la struttura non risponde, telefona Claudio: è lavoro suo, va contato in ore.

### 9. Il flusso «su misura» proposto da Claudio (concierge) (I-46, base D-25)

*Livello previsto: Piattaforma, major.*

Aggiornato da D-63: al punto 5 si aggiunge che il cliente sceglie da 2 a 4 strutture vicine fra loro, e che la mail finale per accordarsi sul pagamento la manda il cliente, preparata da Giftrip.

Soprattutto all'inizio, lavoro umano guidato:

1. **Richiesta.** Il cliente scrive solo l'idea: cosa vorrebbe regalare, la zona, le attività (rafting, all'aperto, spa…).
2. **Brochure gratuita, con il controllo di fattibilità.** Una brochure accattivante, nello stile del volantino e dell'invito già fatti per Walter e Manola, che fa venire voglia (Claudio, 20/12: «la versione gratuita deve essere proprio una sorta di brochure… che accattiva il cliente, punto»). Nessuno sviluppo: niente giornate dettagliate, niente strutture con nome e contatti. Ma contiene già un controllo ad alto livello: l'attività c'è in quella zona e in quella stagione? Ci sono strutture note (già verificate) o probabili? Se l'idea non regge, la brochure lo dice e propone alternative: «vorreste valutare X o Y?» (Claudio, 20/12: «se un'idea non regge, la brochure già deve essere in grado di dirlo»). È il primo livello dell'imbuto del punto 4, fatto prima del pagamento.
3. **Il «go».** Il cliente si registra, mette la carta di credito e dà il via. Solo da qui parte il lavoro.
4. **Pre-scheda.** Claude la prepara dai dati della zona, se ci sono, o dall'imbuto del punto 4.
5. **Verifica umana con le strutture.** Claudio chiama o scrive; Claude prepara le bozze delle email e dei messaggi, che manda Claudio (regola del progetto: solo bozze, mai messaggi a nome suo).
6. **Consolidamento.** Le strutture che dicono sì entrano nella zona come dato verificato e valgono per i regali successivi (punto 5).
7. **Consegna in 1-2 giorni**: sito, versione telefono, volantino, voucher, come per Walter e Manola.

Rischi da tenere d'occhio:

- **La brochure non deve regalare il lavoro**, e con questa forma il rischio è basso: mostra l'idea e il tono, non i dati che costano. Il componente esiste già in parte (`piattaforma/componenti/volantino_invito/` nei file del progetto).
- **Il falso positivo.** Il controllo della brochure è ad alto livello: una struttura «probabile» può poi non fare il voucher, essere piena o chiusa, e lo si scopre solo dopo il «go». Il rischio scende molto nelle zone già fatte (strutture note) e resta alto in quelle nuove. Serve una regola scritta: la brochure promette il tipo di esperienza (zona, attività, stile), mai una struttura precisa; se non si trova un'alternativa all'altezza, rimborso o proposta diversa a scelta del cliente. Da decidere con Claudio.
- **La carta subito**: addebito al «go» o solo alla consegna? Cambia quanto rischia il cliente e quanto rischia Giftrip; c'entra anche la parte legale (punto 8 della lista finale del modello).
- **1-2 giorni sono una promessa**: reggono solo se la zona è già in buona parte fatta. Per una zona nuova, la prova di Rieti (punto 6) dirà quanto serve davvero.
- **Il lavoro di Claudio è il collo di bottiglia**: va contato in ore per richiesta, per sapere quante richieste si reggono e a che prezzo.
- **Email automatiche alle strutture**: possibili più avanti, ma solo con il sì di Claudio, e restano bozze finché lui non decide altrimenti.

### 10. Evoluzione: il profilo dei gusti di chi torna (sviluppa I-08)

Claudio, 20/12: «se uno si registra su di noi e ci usa più volte, che magari si fa i weekend, si è trovato bene, si crea i weekend da solo, noi già sappiamo quello che gli piace e non gli piace».

- **Da dove nasce il profilo:** le ⭐ segnate, le giornate scelte e quelle scartate, le attività fatte, le segnalazioni dopo il viaggio («bellissimo», «troppo faticoso»). Sono dati che il sito dei Sibillini già raccoglie sul dispositivo (`wm_segnati`, `wm_viaggio`); sulla piattaforma diventerebbero un profilo salvato.
- **A cosa serve:** il passo 2 dell'imbuto (i gusti) parte già compilato; il copilota propone subito le cose giuste; chi torna si compone il weekend da solo, in pochi tocchi.
- **Chi regala non è chi viaggia.** Il profilo utile è di chi viaggia: Claudio ha regalato, Walter e Manola hanno viaggiato. Servono due cose distinte: il profilo di chi regala (a chi ha regalato, cosa, quanto spende) e quello di chi viaggia (cosa gli piace). Chi riceve un regalo può diventare cliente a sua volta: è anche un canale per farsi conoscere.
- **Coppie e gruppi:** i gusti sono di ciascuno, il viaggio è di tutti. Il modello logico ha già i viaggi da 1 a N persone; il profilo va per persona, non per viaggio.
- **Consenso esplicito (GDPR).** Gusti, date e luoghi visitati sono dati personali: serve il consenso di chi viaggia, non di chi regala, la possibilità di vedere, correggere e cancellare il profilo, e niente uso diverso da quello dichiarato. Rientra nel punto 8 della lista finale del modello (parere legale prima di vendere).
- **Spirito critico:** un profilo che sbaglia (una ⭐ messa per curiosità, un gusto cambiato) peggiora le proposte. Il profilo propone, non decide, e chi viaggia lo vede e lo corregge.

### 11. Non solo regali: un viaggio per sé (I-47, vedi D-25)

*Livello previsto: Piattaforma, major.*

Claudio, 20/12: «non deve essere solo una cosa per regalare, deve essere pure una cosa per se stessi… voglio andare a Siena e voglio fare spa 3 giorni, che mi proponi? E mi fai tutto il pacchetto».

- **Il modello lo regge già:** il modello logico prevede le ancore del viaggio «anche senza regalo» (punto 14 della lista finale). Per sé, cambia solo che chi chiede e chi viaggia sono la stessa persona: niente lettera, niente sorpresa, il resto (imbuto, foglie, copilota, telefono) è identico.
- **Claudio, 25/12:** punto aperto, da riprendere. «Voglio organizzarmi un weekend a Gallipoli […] scuba diving e rimane salvato. Se poi ti dico, dopo 3 mesi voglio andare a fare scuba diving in Sicilia, sappiamo già tante informazioni del cliente.» Gusti e account: D-60 e D-61.
- **Si lega al punto 10:** chi ha ricevuto un regalo e si è trovato bene torna per sé, con il suo profilo già pronto.
- **Spirito critico: il mercato «per sé» è molto più grande, ma è affollato.** Pianificatori di viaggio con l'AI, agenzie, portali di esperienze: lì Giftrip è uno dei tanti. Il regalo (la lettera, lo scartare, la sorpresa, il volantino da dare a mano) è la nicchia che lo distingue. Proposta: **il regalo è la porta d'ingresso, il viaggio per sé è il motivo per tornare.** Si parte dal regalo, e il «per sé» arriva come seconda cosa per chi è già cliente, senza rincorrere da subito il mercato generale.
- Quello che resta distintivo anche per sé sono i dati verificati e il copilota (punto 1): è su quelli che va misurato il confronto con gli altri.

### 12. Da chiarire per il futuro: «Condividi» ogni viaggio, con link e PDF per email (sviluppa I-25)

Claudio, 20/12, provando i viaggi salvati: ogni viaggio della lista, oltre a «elimina» e «riparti», potrebbe avere «Condividi»: un link suo alla scheda del viaggio e il PDF, da mandare a chiunque (Walter crea il suo viaggio e lo manda a Manola o a un amico). Premendo «Condividi» arriva un'email con il link e il PDF del viaggio creato. Vale anche per «Condividete il viaggio» in alto. Claudio: «mettilo come punto da chiarire per il futuro, per ora va bene così».

- **Cosa si può fare già oggi, sul sito statico:** il link per ogni viaggio salvato (gli stessi link `#wm…` e `#viaggio-wm…` di «Condividete») e un'email come bozza con il link dentro, che parte dal programma di posta di chi la manda (regola del progetto: niente indirizzi nella pagina, il destinatario lo scrive chi manda).
- **Cosa no:** un'email che parte da sola con il PDF allegato ha bisogno di un server che generi il PDF e mandi la posta. Oggi il sito è statico su GitHub Pages: il PDF si può solo stampare o salvare dal browser (già in 5 pagine), non allegare in automatico.
- Sulla piattaforma, con un server, diventa naturale: il link porta il codice del viaggio (punto 11 della lista finale del modello) e il PDF esce dalla stessa fotografia del sito. Da chiarire: chi riceve l'email (solo chi la chiede o anche altri), e il consenso per mandare email a indirizzi di terzi.

### Da tenere a mente (spirito critico)

- Non sappiamo ancora quanto costa una zona: i giorni dei Sibillini comprendono anche l'invenzione del metodo e del sito. La prova di Rieti serve proprio a separare le due cose.
- La parte legale (cosa si può salvare da Google, TripAdvisor, Komoot; se soggiorno più attività è un «pacchetto») resta aperta: è il punto 8 della lista finale, da vedere con un legale prima di vendere.
- La verifica umana non sparisce: si riduce e si concentra sui punti critici. Un modello di business che la ignora promette una qualità che non può mantenere.
