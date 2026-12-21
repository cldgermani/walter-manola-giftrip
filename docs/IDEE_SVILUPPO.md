# Idee di sviluppo nate sul sito dei Sibillini

Sono idee da valutare con Claudio, non lavoro deciso. Nessuna va implementata senza il suo sì.
Vengono dal lavoro sul sito di Walter e Manola. Servono soprattutto per il motore e il portale Giftrip.
Il file generale delle idee sta nel repository Giftrip, che da qui non si raggiunge: quando lo si apre, vanno riportate là.

## Dal rilascio del 20/12/2026

- **Schermi larghi.** Oggi il compositore è pensato per il portatile, perché Walter e Manola usano un portatile, a 1366×768 e 1536×864. Su un monitor 16:9 grande, da 1920 in su, le righe potrebbero mostrare 4 o 5 schede invece di 3. Rinviato da Claudio: «mettilo come funzionalità futura».
- **Il «perché» del suggerimento, più ricco.** Oggi la riga del perché usa solo tre fattori del punteggio: gli avvisi che la scelta aggiunge, se la giornata è diversa dai giorni vicini e se viene da una proposta o è una giornata in più. Si potrebbero spiegare anche le cose segnate che contiene e il confronto con le altre giornate possibili («tra 3, è quella con meno avvisi»). Va fatto solo se ogni frase esce dalla logica vera, mai scritta a mano.
- **Comporre partendo dalle preferite, fino in fondo.** Dopo «Componete con le vostre ⭐», mostrare solo le combinazioni rimaste che hanno senso per i giorni ancora vuoti. Serve un motore che ragioni sull'intero viaggio, non giorno per giorno.
- **☆ sulla giornata intera.** Oggi si segnano le singole cose: sentieri, giri, ristoranti e luoghi. Segnare una giornata intera vorrebbe un nuovo tipo di segnata, che il copilota dovrebbe conoscere. Claudio l'ha scartata per questo sito. Per il portale va ripensata insieme al modello delle preferite.
- **Ripetizioni tra giorni, regola generale.** Oggi un sentiero, un giro in moto o il rafting stanno in un giorno solo, mentre i ristoranti possono tornare, con le alternative proposte dal copilota. Nel motore questa regola va scritta una volta sola, nei dati («ripetibile sì o no» per ogni tipo di attività). Non va lasciata nel codice di ogni regalo.
- **Spiegare come funziona.** Ci sono due modi di usare il sito: partire dalle giornate già pronte, oppure dalle proprie preferite. È il valore aggiunto, perché le giornate legano attività, ristoranti, orari e prenotazioni. Nel portale va detto al primo accesso, magari con una guida breve la prima volta.

## Dal giro di feedback del 20/12/2026 sera (Claudio: «salva tutto per il progetto finale, sono tutte idee che mi piacciono»)

Qui sono già fatte sul sito dei Sibillini; per il portale vanno scritte una volta come componenti riusabili.

- **La lettera a pergamena dentro la locandina.** Il messaggio personale di chi regala, con fiocchi e campanelle (o il tema dell'occasione: compleanno, anniversario), sopra la parte pratica. Un componente con il testo e il tema come dati.
- **«Come si usa» con due strade ed esempi veri.** «Partite da: quello che vi piace / una giornata pronta», 4 passi per strada, con le frasi vere del copilota. Nel motore gli esempi vanno generati dai dati del viaggio (un'attività che sta in più giornate, una giornata pronta), mai scritti a mano, e provati dal collaudo.
- **Il copilota che segue quello che state guardando.** Scorrendo la giornata dice il momento in vista e il consiglio di quel momento (Claudio: «è esattamente il senso di questo progetto»). Nella stessa riga propone la ⭐ delle attività principali della giornata e, nella scheda singola, la ⭐ di quella scheda. Regola da tenere: proporre solo quello che il copilota sa con certezza, dai dati, non da cosa c'è sullo schermo. Prossimo passo possibile: un piccolo albero «attività → pranzo → cena» della giornata in vista, ciascuno con la sua ⭐.
- **Mattina, pomeriggio, sera.** Un'icona e una parola sotto ogni orario. Si può allargare: una tinta leggerissima della fascia, alba e tramonto veri del giorno scelto (con la data di arrivo).
- **Un solo «Condividete».** Una finestra con due usi chiari: continuare a scegliere insieme (lo stesso viaggio su due telefoni) e la pagina per la vacanza. Nel portale potrebbe diventare un link unico che si apre nel modo giusto a seconda della fase del viaggio.
- **Prenotazioni sempre a un tocco.** A viaggio completo il copilota apre il programma con il copilota delle prenotazioni (date dei voucher, poi i ristoranti del vostro viaggio).
- **Test di navigazione tra finestre, per costruzione.** Ogni nuova finestra o pannello entra in un elenco e il collaudo prova da solo tutti i percorsi (apri → apri dentro → torna) con bottone, Esc e tasto indietro, su PC e telefono, controllando dove si torna e che non si esca mai dal sito. Il modello è `tools/casi_uso.js`.
- **La zona del copilota: la grafica come informazione.** Il copilota è il motore della personalizzazione, quindi dove interviene si deve vedere: riquadro viola con bordo marcato, bussola grande in cima che parla in prima persona («Le giornate le ho preparate io…»), le due strade come due bande parallele con gli stessi passi e un passo finale comune. Un componente solo (`zona()`), con una versione piena (con esempi) e una breve. Regola: «dove vedete la bussola viola, c'è il copilota». Claudio, 20/12: «l'essere umano ha bisogno di input grafici, colori… per capire dov'è che interviene».
- **Da chiarire per il futuro: «Condividi» che manda davvero una mail con link e PDF.** Oggi (sito statico) ogni viaggio salvato e «Condividete il viaggio» danno il link della pagina, una bozza di email con il link (la mandate voi) e il PDF dalla pagina («Salva come PDF», da allegare a mano). Nel portale, con un server: mail inviata dal sistema con il link e il PDF già allegato, generato lato server. Claudio, 20/12: «mettilo come punto da chiarire per il futuro, per ora va bene così».
- **Più versioni del viaggio, da riprendere con calma.** «I vostri viaggi» tiene 2-3 combinazioni: si riaprono, si confrontano, si condividono una per una. Nel portale: confronto affiancato delle versioni e una «preferita».
- **Proporzioni per schermo.** Prima il portatile (chi riceve il regalo usa quello), poi 16:9 e ultra-wide: colonna del copilota proporzionale (circa 27%, con minimo e massimo), caratteri del copilota un po' più grandi del resto, menu compatto se lo schermo è basso.
- **Telefono = consultazione, PC = composizione.** Sul telefono non si insegue il layout del PC: le cose si impilano e, se una parte della composizione non regge, si semplifica e si rimanda al PC («per comporre un nuovo viaggio andate sul PC»). Sul telefono contano il viaggio salvato (o la lista dei viaggi salvati), la pagina della vacanza e il copilota sul momento. Vale anche per il portale. Claudio, 20/12: «non si può correre appresso ai mulini a vento… il mobile diventa utile per quello dove vediamo che è utile».
- **Casi d'uso su tutte le strade.** Per ogni funzione si provano le due strade (attività / giornata o proposta) e i loro incroci, non solo il caso trovato da chi prova (Claudio: «se troviamo sempre il caso d'uso per il problema che sollevo io… i bug saranno sempre infiniti»).

## Dal 21/12/2026: perché ogni correzione ne faceva uscire altre tre, e come si chiude nel modello logico

Claudio, 21/12: «Manca un livello astratto tra i dati e la pagina? Come si risolve definitivamente, a livello di modello logico?». Il sito dei Sibillini resta statico e si sistema con toppe; questo è il modello da valutare per la piattaforma, ed eventualmente per migrare più avanti anche questo viaggio.

Le tre cause viste il 21/12:
1. **Dati che dicono poco.** Il momento della giornata era orario + titolo + testo libero. Mancavano mezzo, partenza e arrivo, tappe che restano del giro, tipo di pasto. Da qui «7 km da dove?», il pomeriggio vuoto, il giro che dopo pranzo spariva, il pranzo al sacco scritto solo in «Per domani».
2. **Pagina cresciuta a strati.** Una trentina di modifiche applicate in fila sulla pagina fatta a mano: ogni strato non sa degli altri. Da qui il link dei voucher che non funzionava nella pagina del viaggio e «GPX per il navigatore» che sembrava un bottone e non lo era.
3. **Controlli che vedono solo quello che si è previsto.** Nessun controllo guardava scritte sovrapposte, bottoni introvabili, link che non fanno nulla.

Proposta per il modello:
- **Momento tipizzato.** Campi: inizio e fine, tipo (spostamento, attività, pasto, riposo, avviso), mezzo, da → a (tratta verificata), riferimento alla scheda (giro, sentiero, ristorante, luogo), tappe coperte del giro. Il testo si genera dai campi più una frase libera di colore; le distanze non si scrivono mai a mano.
- **Regole sulla giornata, controllate in automatico.** Copre mattina-sera senza buchi; ogni spostamento ha la sua tratta; un giro diviso dal pranzo riprende con le tappe che mancano; ogni giro e sentiero ha GPX o mappa; i pasti dicono dove o «al sacco».
- **Componenti unici.** Momento, scheda compatta e scheda completa scritti una volta, con le azioni decise dal tipo (giro → mappa e GPX, ristorante → telefono e recensioni); tutte le viste (giornata, programma, pagina del viaggio, stampa) li usano. Il sito si genera tutto dai dati, non a strati.
- **Collaudo come lo vede una persona.** Già cominciato con `tools/collaudo_visivo.js`: clic su ogni link interno da ogni punto d'ingresso, niente scritte sovrapposte a più larghezze, ogni GPX scaricato davvero, un'icona per ogni momento. Nel portale va esteso a ogni vista e generato dall'elenco dei componenti.
- **Versione visibile.** L'anteprima mostra la data della versione (Claudio il 21/12 guardava una versione vecchia senza saperlo).
