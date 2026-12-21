# Backlog e idee di sviluppo

Versione: 2026-12-21a. Si legge quando serve al compito, non a ogni avvio.
È il backlog del progetto: ogni idea o cosa da fare è una riga numerata **I-xx**, così si cita senza ambiguità. I numeri non si riusano. Le idee nuove entrano qui il giorno stesso, non restano in chat. Quando un'idea diventa decisione, la riga dice «→ D-xx» (vedi [DECISIONI.md](DECISIONI.md)); quando è fatta, «fatta il …».
Nessuna idea si implementa senza il sì di Claudio, e una sua scelta tra varianti non è ancora un sì: si chiede «Lo implemento?».
Le righe I-11 e seguenti esistevano già prima del 21/12 e hanno solo preso un numero. Il file generale delle idee nella cartella GIFTRIP sul PC di Claudio è un archivio: vale questo.

## Dal 21/12/2026: cose dette e non ancora segnate

Regalo di Walter e Manola (il sito è chiuso, D-16: qui solo verifiche e cose fuori dal sito)

- **I-01** · **Codice nuovo del rafting.** Chiedere a Gaia di rigenerare il codice (o di intestarlo), così la copia rimasta nella storia pubblica non vale più. Il nuovo codice va solo nel file cifrato. Decide Claudio; nessuna data. · chat 21/12 13:19–14:22, D-14
- **I-02** · **Refuso sul voucher di FonteAntica.** Il voucher arrivato il 19/12 diceva «valido dal 31/12/2027» e «cene incluse»; Claudio ha scritto alla struttura per conferma. L'esito non è scritto da nessuna parte: se cambia qualcosa, si aggiornano sito, volantino e PDF. · chat 19/12 07:41
- **I-03** · **Controllo mensile del link del regalo.** Un controllo automatico una volta al mese che apre il sito e un link di viaggio e avvisa Claudio solo se qualcosa non va, fino al 31/12/2027. Offerto, mai deciso. · chat 21/12 09:25
- **I-04** · **Segreti nei file del progetto.** La password dei voucher è in `password_voucher.txt` nei file del progetto e in chiaro nella chat del 20/12; il codice del rafting è in chiaro in `CONTROLLO_FINALE.md` e in `pulizia_storia/pulizia.sh`. Sono file privati, non pubblici, ma la regola dice «la password non si scrive in nessun file». Decide Claudio (gestore di password, togliere i file). · controllo del 21/12

Piattaforma

- **I-05** · **«Vicino a te» con il GPS.** Sul posto, l'app propone le cose del pacchetto vicine a dove si è. Dentro claude.ai era bloccato, su un sito nostro si può. · chat 18/12 14:38
- **I-06** · **Compagno di viaggio anche fuori rotta.** «Guarda nelle vicinanze secondo i tuoi gusti» (per esempio «voglio fare trekking»), anche fuori dal programma. Nodo: da dove prendere i suggerimenti fuori dalle cose verificate, senza inventare. · chat 18/12 14:39
- **I-07** · **Parlare con l'assistente durante il viaggio.** Un tasto che apre una chiamata o una chat con l'assistente, anche come servizio clienti. Costi e fattibilità da valutare. · chat 20/12 21:10–21:13
- **I-08** · **Profilo del cliente.** Chi usa Giftrip più volte (anche per i propri weekend) ritrova gusti e storia; il profilo di viaggio è di chi parte, non di chi regala. · chat 20/12 21:02–21:03

Pulizia dei registri

- **I-09** · **Allineare la cartella GIFTRIP sul PC.** CLAUDE.md, docs/DECISIONI.md, docs/ROADMAP.md e STATO.md sono fermi al 18/12 (hosting su Cloudflare, sito «congelato», letture d'avvio diverse) e IDEE_SVILUPPO esiste in tre copie. Proposta: segnarli come archivio con un rimando a questo repository. · controllo del 21/12
- **I-10** · **Allineare CLAUDE.md e RECAP.** CLAUDE.md dice che il collaudo dura circa 20 minuti, RECAP più di 30; RECAP §5 dà ancora il rilascio del 20/12 come «in anteprima». · controllo del 21/12

Le righe che seguono erano già in questo file.

## Dal rilascio del 20/12/2026

- **I-11** · **Schermi larghi.** Oggi il compositore è pensato per il portatile, perché Walter e Manola usano un portatile, a 1366×768 e 1536×864. Su un monitor 16:9 grande, da 1920 in su, le righe potrebbero mostrare 4 o 5 schede invece di 3. Rinviato da Claudio: «mettilo come funzionalità futura».
- **I-12** · **Il «perché» del suggerimento, più ricco.** Oggi la riga del perché usa solo tre fattori del punteggio: gli avvisi che la scelta aggiunge, se la giornata è diversa dai giorni vicini e se viene da una proposta o è una giornata in più. Si potrebbero spiegare anche le cose segnate che contiene e il confronto con le altre giornate possibili («tra 3, è quella con meno avvisi»). Va fatto solo se ogni frase esce dalla logica vera, mai scritta a mano.
- **I-13** · **Comporre partendo dalle preferite, fino in fondo.** Dopo «Componete con le vostre ⭐», mostrare solo le combinazioni rimaste che hanno senso per i giorni ancora vuoti. Serve un motore che ragioni sull'intero viaggio, non giorno per giorno.
- **I-14** · **☆ sulla giornata intera.** Oggi si segnano le singole cose: sentieri, giri, ristoranti e luoghi. Segnare una giornata intera vorrebbe un nuovo tipo di segnata, che il copilota dovrebbe conoscere. Claudio l'ha scartata per questo sito. Per il portale va ripensata insieme al modello delle preferite.
- **I-15** · **Ripetizioni tra giorni, regola generale.** Oggi un sentiero, un giro in moto o il rafting stanno in un giorno solo, mentre i ristoranti possono tornare, con le alternative proposte dal copilota. Nel motore questa regola va scritta una volta sola, nei dati («ripetibile sì o no» per ogni tipo di attività). Non va lasciata nel codice di ogni regalo.
- **I-16** · **Spiegare come funziona.** Ci sono due modi di usare il sito: partire dalle giornate già pronte, oppure dalle proprie preferite. È il valore aggiunto, perché le giornate legano attività, ristoranti, orari e prenotazioni. Nel portale va detto al primo accesso, magari con una guida breve la prima volta.

## Dal giro di feedback del 20/12/2026 sera (Claudio: «salva tutto per il progetto finale, sono tutte idee che mi piacciono»)

Qui sono già fatte sul sito dei Sibillini; per il portale vanno scritte una volta come componenti riusabili.

- **I-17** · **La lettera a pergamena dentro la locandina.** Il messaggio personale di chi regala, con fiocchi e campanelle (o il tema dell'occasione: compleanno, anniversario), sopra la parte pratica. Un componente con il testo e il tema come dati.
- **I-18** · **«Come si usa» con due strade ed esempi veri.** «Partite da: quello che vi piace / una giornata pronta», 4 passi per strada, con le frasi vere del copilota. Nel motore gli esempi vanno generati dai dati del viaggio (un'attività che sta in più giornate, una giornata pronta), mai scritti a mano, e provati dal collaudo.
- **I-19** · **Il copilota che segue quello che state guardando.** Scorrendo la giornata dice il momento in vista e il consiglio di quel momento (Claudio: «è esattamente il senso di questo progetto»). Nella stessa riga propone la ⭐ delle attività principali della giornata e, nella scheda singola, la ⭐ di quella scheda. Regola da tenere: proporre solo quello che il copilota sa con certezza, dai dati, non da cosa c'è sullo schermo. Prossimo passo possibile: un piccolo albero «attività → pranzo → cena» della giornata in vista, ciascuno con la sua ⭐.
- **I-20** · **Mattina, pomeriggio, sera.** Un'icona e una parola sotto ogni orario. Si può allargare: una tinta leggerissima della fascia, alba e tramonto veri del giorno scelto (con la data di arrivo).
- **I-21** · **Un solo «Condividete».** Una finestra con due usi chiari: continuare a scegliere insieme (lo stesso viaggio su due telefoni) e la pagina per la vacanza. Nel portale potrebbe diventare un link unico che si apre nel modo giusto a seconda della fase del viaggio.
- **I-22** · **Prenotazioni sempre a un tocco.** A viaggio completo il copilota apre il programma con il copilota delle prenotazioni (date dei voucher, poi i ristoranti del vostro viaggio).
- **I-23** · **Test di navigazione tra finestre, per costruzione.** Ogni nuova finestra o pannello entra in un elenco e il collaudo prova da solo tutti i percorsi (apri → apri dentro → torna) con bottone, Esc e tasto indietro, su PC e telefono, controllando dove si torna e che non si esca mai dal sito. Il modello è `tools/casi_uso.js`.
- **I-24** · **La zona del copilota: la grafica come informazione.** Il copilota è il motore della personalizzazione, quindi dove interviene si deve vedere: riquadro viola con bordo marcato, bussola grande in cima che parla in prima persona («Le giornate le ho preparate io…»), le due strade come due bande parallele con gli stessi passi e un passo finale comune. Un componente solo (`zona()`), con una versione piena (con esempi) e una breve. Regola: «dove vedete la bussola viola, c'è il copilota». Claudio, 20/12: «l'essere umano ha bisogno di input grafici, colori… per capire dov'è che interviene».
- **I-25** · **Da chiarire per il futuro: «Condividi» che manda davvero una mail con link e PDF.** Oggi (sito statico) ogni viaggio salvato e «Condividete il viaggio» danno il link della pagina, una bozza di email con il link (la mandate voi) e il PDF dalla pagina («Salva come PDF», da allegare a mano). Nel portale, con un server: mail inviata dal sistema con il link e il PDF già allegato, generato lato server. Claudio, 20/12: «mettilo come punto da chiarire per il futuro, per ora va bene così».
- **I-26** · **Più versioni del viaggio, da riprendere con calma.** «I vostri viaggi» tiene 2-3 combinazioni: si riaprono, si confrontano, si condividono una per una. Nel portale: confronto affiancato delle versioni e una «preferita».
- **I-27** · **Proporzioni per schermo.** Prima il portatile (chi riceve il regalo usa quello), poi 16:9 e ultra-wide: colonna del copilota proporzionale (circa 27%, con minimo e massimo), caratteri del copilota un po' più grandi del resto, menu compatto se lo schermo è basso.
- **I-28** · **Telefono = consultazione, PC = composizione.** Sul telefono non si insegue il layout del PC: le cose si impilano e, se una parte della composizione non regge, si semplifica e si rimanda al PC («per comporre un nuovo viaggio andate sul PC»). Sul telefono contano il viaggio salvato (o la lista dei viaggi salvati), la pagina della vacanza e il copilota sul momento. Vale anche per il portale. Claudio, 20/12: «non si può correre appresso ai mulini a vento… il mobile diventa utile per quello dove vediamo che è utile».
- **I-29** · **Casi d'uso su tutte le strade.** Per ogni funzione si provano le due strade (attività / giornata o proposta) e i loro incroci, non solo il caso trovato da chi prova (Claudio: «se troviamo sempre il caso d'uso per il problema che sollevo io… i bug saranno sempre infiniti»).

## Dal 21/12/2026: perché ogni correzione ne faceva uscire altre tre, e come si chiude nel modello logico

Claudio, 21/12: «Manca un livello astratto tra i dati e la pagina? Come si risolve definitivamente, a livello di modello logico?». Il sito dei Sibillini resta statico e si sistema con toppe; questo è il modello da valutare per la piattaforma, ed eventualmente per migrare più avanti anche questo viaggio.

Le tre cause viste il 21/12:
1. **Dati che dicono poco.** Il momento della giornata era orario + titolo + testo libero. Mancavano mezzo, partenza e arrivo, tappe che restano del giro, tipo di pasto. Da qui «7 km da dove?», il pomeriggio vuoto, il giro che dopo pranzo spariva, il pranzo al sacco scritto solo in «Per domani».
2. **Pagina cresciuta a strati.** Una trentina di modifiche applicate in fila sulla pagina fatta a mano: ogni strato non sa degli altri. Da qui il link dei voucher che non funzionava nella pagina del viaggio e «GPX per il navigatore» che sembrava un bottone e non lo era.
3. **Controlli che vedono solo quello che si è previsto.** Nessun controllo guardava scritte sovrapposte, bottoni introvabili, link che non fanno nulla.

Proposta per il modello:
- **I-30** · **Momento tipizzato.** Campi: inizio e fine, tipo (spostamento, attività, pasto, riposo, avviso), mezzo, da → a (tratta verificata), riferimento alla scheda (giro, sentiero, ristorante, luogo), tappe coperte del giro. Il testo si genera dai campi più una frase libera di colore; le distanze non si scrivono mai a mano.
- **I-31** · **Regole sulla giornata, controllate in automatico.** Copre mattina-sera senza buchi; ogni spostamento ha la sua tratta; un giro diviso dal pranzo riprende con le tappe che mancano; ogni giro e sentiero ha GPX o mappa; i pasti dicono dove o «al sacco».
- **I-32** · **Componenti unici.** Momento, scheda compatta e scheda completa scritti una volta, con le azioni decise dal tipo (giro → mappa e GPX, ristorante → telefono e recensioni); tutte le viste (giornata, programma, pagina del viaggio, stampa) li usano. Il sito si genera tutto dai dati, non a strati.
- **I-33** · **Collaudo come lo vede una persona.** Già cominciato con `tools/collaudo_visivo.js`: clic su ogni link interno da ogni punto d'ingresso, niente scritte sovrapposte a più larghezze, ogni GPX scaricato davvero, un'icona per ogni momento. Nel portale va esteso a ogni vista e generato dall'elenco dei componenti.
- **I-34** · **Versione visibile.** L'anteprima mostra la data della versione (Claudio il 21/12 guardava una versione vecchia senza saperlo).
- **I-35** · **Telefono = versione ridotta del PC** (Claudio, 21/12 17:01: «Sì… fai una versione ridotta»; sostituisce la toppa della barra del copilota scritta alle 17:00). Sul telefono (≤760 px) lo stesso aspetto del PC, ma solo per scartare il regalo, leggere le quattro proposte giorno per giorno e aprire mappe e prenotazioni. Il copilota sul telefono non c'è (né barra in fondo, né «Come si usa» viola, né riquadri nelle giornate). Comporre e modificare («Componete», «Facciamo questo viaggio», «Partiamo da questo e lo cambiamo», ☆ Segna) stanno dietro un riquadro con il bottone «💻 Lo fate meglio dal PC», che apre «Mandatevi il link per email» e «Copia il link». Il PC non cambia. Il riquadro elenca cosa trovano sul PC, con il copilota in evidenza (Claudio, 17:16): copilota, sei giornate in più (sono 6, non 12), il vostro viaggio, le vostre attività. Stato 21/12 17:50: in anteprima (commit fa623a4, ok di Claudio delle 17:16 e 17:20); non pubblicata in radice perché il collaudo è fermo su 5 test scritti per il copilota sul telefono. Si pubblica il 24/12 pomeriggio: vedi HANDOVER. Schermate in `/mnt/project-files/telefono_ridotto_21dic/`.
