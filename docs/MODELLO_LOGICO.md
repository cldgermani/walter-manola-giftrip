# La logica di Giftrip, in un documento solo · versione 2

25/12/2026, notte · thread «Progettare il database di Giftrip» · **APPROVATA da Claudio il 25/12/2026 alle 23:01 UTC (D-62)**, con le soglie e i tre casi sulla scadenza. Aggiunto dopo l'ok, su decisione di Claudio: §7bis (D-63) e «solo Italia» (D-64). Il sito del regalo non è stato toccato. La versione 1 è in `/mnt/project-files/piattaforma/modello_logico/versioni/`.

## 1. Esito

**La logica regge, e sta in piedi meglio di com'era alla prima versione. Il mio primo giudizio era troppo buono.**

| Giro | Chi ha giudicato | Casi | Reggono | A metà | No |
|---|---|---|---|---|---|
| Versione 1 | Claude che l'ha scritta | 40 | 31 | 8 | 1 |
| Versione 1 | un altro Claude, senza vedere quegli esiti | 40 | 11 | 27 | 2 |
| Versione 2, prima delle ultime correzioni | un terzo Claude, senza vedere i giudizi di prima | 57 | 42 | 14 | 1 |

Il secondo giro contava come «a metà» anche regole poco precise; il terzo aveva un criterio scritto. I numeri non si confrontano alla lettera.

Dei 14 a metà, **11 li ho corretti in questa pagina ma nessuno li ha rigiudicati**; 3 aspettano una decisione: chi risponde durante il viaggio (n. 6, I-50), cosa si recupera di un regalo scaduto o di un gestore che chiude (n. 8 e 47, I-51). Servono prima di vendere, non prima delle tabelle. Il «no» è il gusto, fuori per scelta.

**Quanto fidarsi:** solo 6 casi su 57 sono provati con dati o script, gli altri sono ragionati sul testo. Account, cancellazioni, sorpresa e unione delle modifiche non esistono ancora da nessuna parte. Chi ha giudicato è sempre un Claude: le persone vere restano la prova che conta.

Il terzo giudice ha detto: pronto per le tabelle a quattro condizioni, cioè la formula della scadenza, la cancellazione che arriva a tutte le copie, di chi è un viaggio con uno, due o nessun account, e l'Accesso. **Sono scritte qui sotto, in §2 e §7.**

## 2. Le cose

39, in sei gruppi. Il gruppo dice **quanto vive e se si cancella davvero**.

| Gruppo | Cose | Quanto vive |
|---|---|---|
| **Catalogo**, di tutti | Zona, Località, Periodo, Scheda, Posizione, Fatto, Foto, Legame, Strada, Fonte, Segnalazione | Per sempre, con la storia. Si archivia; un contenuto si può **ritirare** |
| **Proposte**, di tutti | Proposta, Giornata, Momento, Opzione, Regola, Frase | Come il catalogo |
| **Viaggio**, di un cliente | Viaggio, Voucher, Base, Giorno, Gruppo, Compito, Fotografia, Uscita, **Accesso**, più le giornate su misura e i posti privati | Fino alla scadenza del viaggio (§7), poi si cancella; se un account lo tiene, finché quell'account è attivo |
| **Cassetto**, le persone di quel viaggio | Persona, Regalo (lettera, dediche), Gusto, Segnato, Aggiunta | Come il viaggio |
| **Account**, di chi si iscrive | Account, con i suoi viaggi e i suoi gusti | Finché l'account è attivo |
| **Di servizio** | Elenco, Campo, Soglia, Modifica, Promessa, Presentazione, Cancellazione | Per sempre; le modifiche di un viaggio se ne vanno con lui. Cancellazione sta fuori dalle copie di sicurezza |

**Viaggio, cassetto e account non vanno mai in git**, perché git non dimentica. «Persona 1» con date e alloggio è ancora riconoscibile: tutto il gruppo Viaggio si tratta come dato personale.

Le parole che contano:
- **Scheda**: una cosa reale, una volta sola. Il codice non cambia mai e non viene dal nome. Se una scheda si archivia (chiuso per sempre), il sistema elenca giornate, legami e viaggi che la usano e li manda in revisione.
- **Fatto**: un dato che può cambiare o essere sbagliato. Porta valore con tipo e unità, da quando vale, quando è entrato, fonte, quando è stato letto, quando scade, quanto è certo. Ne **vale uno solo** per volta; gli altri stanno in attesa.
- **Strada**: da un posto a un altro, con km, minuti, mezzo e **mezzo con cui è stata misurata**. Se sono diversi, l'uscita scrive «tempo in auto». Non appartiene a una zona. Ha la quota massima, che serve per la neve.
- **Località**: il paese. Dà «stesso paese» (zero minuti), il fuso orario, il tramonto e i giorni festivi.
- **Giornata**: può essere d'arrivo, piena, di partenza, unica (gita di un giorno) o libera per scelta. Non nomina mai l'alloggio di un cliente: dice **«alloggio»**, che diventa quello della notte. Un momento può chiedere un **servizio** («sauna»); se l'alloggio non ce l'ha, esce l'alternativa scritta o un riposo.
- **Giornata su misura**: appartiene a un viaggio solo e si cancella con lui, a meno che non diventi una proposta (qui sotto).
- **Momento**: durata, soste, vincolo, all'aperto o al coperto, e una scheda oppure opzioni in ordine. Uno solo per giornata è l'attività principale; se è all'aperto, ha un'opzione «se piove».
- **Accesso**: chi può aprire quel viaggio, con quale ruolo (regala, viaggia, cura), con un link o con un account. Si può revocare: il link vecchio smette di funzionare. Decide cosa si vede (la sorpresa) e chi può chiedere una cancellazione. Un link è di chi lo possiede: se lo inoltrano, lo apre chi lo riceve, e va detto.
- **Posto privato**: la casa di un cliente o un alloggio non pubblico. Sta nel Viaggio con le sue strade, mai nel catalogo.
- **Fotografia**: il viaggio com'era alla consegna. **Copia i valori usati** e cita la versione di tutto quello che ha letto: schede, strade, giornate, regole, soglie. Delle persone tiene solo il codice: nomi e lettera si aggiungono quando si genera l'uscita. Non si modifica: se serve ne nasce un'altra.
- **Presentazione**: ordine, miniature, colori. Separata dai dati. Le foto di copertina e di zona sono Foto come le altre, con il permesso.
- **Promessa**: una frase del sito («funziona senza rete») con la sua prova e la data.
- **Segreti** (password, codici dei voucher): nessun campo. Il voucher dice solo «c'è un codice, ve lo consegna chi regala». Un controllo cerca i codici nei testi e negli allegati prima di salvare.

**Da un viaggio alle proposte.** Una giornata nata per un cliente si può riusare per altri. Un curatore la **promuove**: nasce una giornata nuova, con un codice nuovo, che copia solo ordine, durate, soste, opzioni, **schede e strade già pubbliche**. «Alloggio» resta un segnaposto. Dediche, lettera, gusti e testi liberi **non passano mai da soli**: si riscrivono. Non resta un rimando al viaggio di partenza e il motivo scritto è sempre lo stesso («da una giornata su misura»). Trenta giorni prima della cancellazione il curatore vede le giornate da salvare. Così alla scadenza resta quello che serve a viaggi simili, e spariscono le persone.

**Cancellare e ritirare passano sopra a tutto.** Una persona che vuole sparire, una foto da togliere, un dato che la licenza fa tenere poco: il contenuto si toglie dalla cosa, dal registro delle modifiche, da **tutte** le fotografie e dalle uscite sul nostro spazio. Non serve che chi viaggia accetti, e «annulla» non lo rimette. Restano solo codice, data e motivo.

## 3. I legami

Undici: parte da, passa da, pranzo dopo il cammino, sosta pranzo, spesa, si trova a, si vede da, alternativa di, piano B di, stessa meta, **fa parte di** (il ristorante dentro l'agriturismo; telefono e posizione li tiene chi li ha suoi, altrimenti valgono quelli dell'agriturismo).
Ogni legame ha tipo, perché, prova e i tipi di scheda che può unire. «Collegato a» non esiste. Un tipo nuovo è una riga.

**Chi comanda.** In una giornata comandano le **opzioni**, e le leggono scheda, copilota e promemoria. I legami servono a proporle e per la riga «Collegati». Il piano B è un'opzione, mai una frase.

## 4. Quanto generico: tre varianti

| | A · Tutto uguale | B · Parte comune più forme proprie | C · Ogni cosa la sua forma |
|---|---|---|---|
| Com'è | Ogni cosa è una voce, i dati particolari in un campo libero con un contratto. È MANENT | Le schede sono voci; fatti, strade, posizioni, momenti e opzioni hanno una forma propria | Una forma per ogni tipo di scheda |
| Tipo o campo nuovo | Una riga | Una riga | Cambia la struttura |
| Rischio | Un pranzo può puntare a un posto che non esiste | Decidere bene cosa ha una forma propria | Ogni novità è un lavoro |

**Scelta di lavoro: B.** Tre difetti della A sono provati sullo schema di MANENT ricopiato, in memoria: rifiuta due misure fra gli stessi due posti, accetta un pranzo in un posto inesistente, rifiuta di cancellare una persona. Per MANENT non sono errori: fa un altro mestiere.

**Tre livelli, e basta.** 1) Forma propria: fatti, strade, posizioni, momenti, opzioni. 2) Campo dichiarato, con tipo e unità: le regole lo possono leggere (dislivello 910, in metri). 3) Campo solo da mostrare. Un campo non dichiarato si rifiuta. I controlli che non devono mai saltare stanno anche nel database, non solo nel programma.

## 5. Come entra un dato, chi lo verifica, quando scade

**Due porte.**
- **Catalogo e proposte:** si propone con chi, perché e fonte; si prova su una copia; girano le regole; si vedono le differenze; **un curatore conferma**; copia di sicurezza, poi tutto o niente. Claude propone e non conferma. Oggi il curatore è Claudio.
- **Viaggio:** lo cambia chi viaggia, senza chiedere a nessuno. Girano le stesse regole e avvisano.

**Annullare** è una modifica nuova che rimette il valore di prima. Se altri dati si sono appoggiati a quello sbagliato, il sistema li elenca e chiede.

**Le domande per tipo.** Ogni tipo di scheda ha il suo elenco («cosa si paga a parte?», «com'è la strada per arrivare?», «cani ammessi?», «età minima?»). Le risposte: il dato, «non lo so», «non riguarda». Una domanda senza risposta si vede.

**Aperto quel giorno.** Un posto è aperto se sono vere tre cose insieme: **nessuna chiusura, dentro l'orario, in stagione.** Se una delle tre è ignota, l'esito è «non lo so», mai «aperto». «Aperto tutti i giorni» è un dato come gli altri, con la sua fonte. In un giorno festivo senza un dato apposta: «non lo so».
Fra due dati **dello stesso tipo** vince il più preciso: data, poi stato temporaneo, poi stagione, poi sempre. Un orario che passa la mezzanotte è del giorno in cui comincia.

**Due valori diversi.** Il dato è conteso: resta valido l'ultimo confermato, il curatore vede tutti e due. Se non ce n'è uno confermato e il dato cambia il piano, blocca finché il curatore sceglie; se non lo cambia, non si mostra.

**I dati che cambiano il piano**, tipo per tipo:

| Tipo | Dati |
|---|---|
| Alloggio | aperto in quelle notti, telefono, servizi inclusi nel regalo |
| Ristorante | aperto quel giorno, quali pasti fa, telefono se si prenota |
| Attività | stagione, partenze, ritrovo, telefono, limiti di età e peso |
| Sentiero | punto di partenza, cantieri e divieti, ore, dislivello |
| Giro | strade chiuse, minuti di guida |
| Luogo, negozio | aperto quel giorno, cantieri |
| Evento | date dell'edizione |
| Ogni tipo | la strada per arrivarci |

**Quando scade** (proposti da Claude, approvati con D-62): cantieri 30 giorni; orari e chiusure 6 mesi e a ogni cambio di stagione; prezzi, telefoni e voti 12 mesi; strade 24; percorso di un sentiero 36; evento, ogni edizione. Scaduto vuol dire «da ricontrollare», non «falso».

**Tre controlli, non uno.** Un regalo si consegna quasi sempre senza date.

| Quando | Cosa si controlla | Chi | Se non passa |
|---|---|---|---|
| **Consegna, senza date** | Tutte le regole che non chiedono una data (G1-G4, G6, V1-V6, V13). Ogni giornata ha la sua **finestra dell'anno**, calcolata da stagioni e strade: lì dentro, ogni pasto ha un'opzione aperta in ogni giorno della settimana; fuori, un avviso («va da maggio a ottobre»); i dati che cambiano il piano non sono scaduti; il pezzo forte non ha divieti | Curatore | Una violazione certa blocca. Un «non lo so» con un telefono diventa un compito («chiamate prima»). Un «non lo so» senza nessuno a cui chiedere blocca |
| **Date messe o spostate** | Tutte le regole, sui giorni veri. Le prenotazioni già fatte per le date vecchie tornano aperte, come «spostate». Nasce una fotografia nuova | Il sistema; decide chi viaggia | Avviso, con la soluzione o un'azione |
| **7 giorni prima di partire, o subito se manca meno** | Si rileggono i dati che cambiano il piano, solo per quel viaggio | Curatore | Quello che non si riesce a confermare si dice a chi parte |

**Un dato cambia dopo la consegna.** Il sistema elenca i viaggi vivi che lo usano e dice se cambia il piano. Il curatore prepara la fotografia nuova, chi viaggia la accetta. Niente cambia da solo, **con due eccezioni che compaiono subito**: un divieto o un pericolo, e un ritiro. Se il telefono è senza rete non le vede, e va detto.

**Prezzi.** Valore o fascia, moneta, a persona o a gruppo, fonte, data. Il totale si mostra solo se ci sono tutti, altrimenti «almeno». Il prezzo del regalo non si mostra e non si salva.

## 6. I testi e le giornate che valgono per un solo alloggio

La scheda è neutra; la distanza la scrive il sistema dalla strada; una frase può dire «vale solo per questo alloggio». Scartate: copiare la scheda per ogni cliente (lo stesso ristorante in due posti), togliere questi testi (schede asettiche).

Lavoro vero per i Sibillini, misurato: 49 testi segnati in 28 schede, almeno 10 falsi positivi; 18 giornate su 20 hanno la casa scritta dentro e 13 su 22 parlano di sauna o vasca; per un altro alloggio 13 strade nuove per le giornate, più altre per le schede; i 4 giri in moto vanno scritti come anello con un punto di aggancio, e il GPX rifatto.

## 7. Le persone: quanto si tengono i dati, e l'account

**Regole di Claudio (25/12 sera, D-20261225-05…-08):**
1. **Senza account**, la scheda del viaggio vive quanto il voucher. Quando scade si cancella tutto: nomi, lettera, gusti, date, sito.
2. **Resta per sempre** quello che serve a viaggi simili: luoghi, orari, strade, giornate, proposte. Mai le persone.
3. **Con un account**, viaggi e gusti restano finché l'account è attivo, e solo quelli che servono a preparare i suoi viaggi.
4. **Ognuno vede il suo**: chi regala i regali fatti, chi viaggia i suoi viaggi e i suoi gusti.
5. Per chi riceve **senza account**, i gusti li dà **chi regala**, rispondendo a delle domande.

**Quando scade un viaggio.** Una formula sola: **il giorno più lontano fra l'ultima scadenza scritta dei voucher e il rientro. Se mancano tutti e due, 12 mesi dalla consegna.** Un voucher che non scade mai non conta. I tre casi, confermati da Claudio il 25/12 (D-62):

| Caso | Regola |
|---|---|
| Più voucher | Vale l'ultima scadenza |
| Viaggio prenotato oltre la scadenza | Si aspetta il rientro |
| Senza voucher, o con un voucher che non scade mai | Il rientro; se le date non arrivano mai, 12 mesi dalla consegna |

Per esempio FonteAntica scade il 31/12/2027 e Gaia non scade mai: il viaggio scade il 31/12/2027, o al rientro se è dopo. Se prima della cancellazione resta un pezzo non usato, l'avviso lo dice: il voucher resta buono, chi lo ha lo tiene da sé.

Se non ci sono date, sei mesi prima della scadenza nasce il compito «fissate le date». Trenta giorni prima arriva l'avviso «salvate il PDF, il viaggio sta per scadere». Vanno a chi viaggia, o a chi regala se di chi viaggia non c'è il contatto. Dopo, il link e il QR aprono una pagina che dice solo «questo viaggio è scaduto». Le copie di sicurezza durano 30 giorni. Dopo un ripristino si rifanno le cancellazioni già fatte: per questo esiste il registro **Cancellazione**, che tiene codice e data, mai i nomi. I PDF già sui telefoni restano: non li possiamo cancellare, e va detto.

**L'account.** È di una persona sola. Tiene il contatto, i suoi viaggi, i suoi gusti, i suoi limiti e i posti che ha già visto. Regalare e viaggiare sono **ruoli in un viaggio**, non tipi di account.

**Di chi è un viaggio con due persone.** Vive finché un account lo tiene; se nessuno lo tiene, fino alla scadenza. Alla scadenza, per chi **non** ha un account si svuota la sua riga, e si cancellano lettera e dediche.

| Situazione | Cosa succede |
|---|---|
| Regala chi ha l'account, a chi non ce l'ha | Il viaggio scade come sopra. A chi regala resta «regalo fatto, zona, data»: né gusti né lettera |
| Chi riceve apre un account prima della scadenza | Con un gesto suo ci porta il viaggio, con la sua parte soltanto |
| Chi riceve apre un account dopo la scadenza | Non c'è niente da recuperare |
| Chi riceve ha già un account | A chi regala non si dice mai. Il viaggio si aggancia **dopo che il regalo è stato aperto**, e allora la regola V13 si rifà con i suoi limiti veri |
| Chi chiude l'account | Via subito contatto, gusti e la sua riga in ogni viaggio. Il viaggio resta se un altro account lo tiene, altrimenti fino alla scadenza |
| Uno solo della coppia chiede di sparire | Stessa cosa: la riga si svuota ovunque. Via lettera e dediche che lo nominano |
| Cambia chi parte | La riga vecchia si svuota, se ne crea una nuova, l'accesso vecchio si revoca, V13 si rifà |
| Gli stessi clienti tornano | Con l'account, quello che hanno già visto non si ripropone da solo. Senza account non sappiamo niente di loro, ed è giusto |

**I gusti hanno un'origine.** «Detto da lui», «ricavato dalle cose segnate», «supposto da chi regala». Vincono in quest'ordine. Le supposizioni chi riceve le vede dopo aver aperto il regalo, le corregge, e **non entrano nel suo account se non le conferma**. Un gusto è di un viaggio **oppure** di un account: confermarlo ne crea uno nuovo nell'account. A chi regala si chiede **sempre** «allergie, limiti fisici?», che chi riceve abbia un account o no. Il gusto è un'etichetta generale («immersioni»), non un posto: così vale a Gallipoli e poi in Sicilia. Il limite è un dato a parte («brevetto di primo livello»); di una malattia si salva solo cosa evitare, mai il motivo.

**Le vendite.** Ricevute e rimborsi, quando ci saranno, staranno in un posto separato, perché forse vanno tenuti più a lungo del viaggio: da chiedere al legale, non verificato.

**Il viaggio per sé** è un viaggio senza regalo: stesse cose, stesse regole, regalo e voucher facoltativi. Se venderlo e come è un punto aperto di business; la logica non lo impedisce.

Il parere legale resta da chiedere prima di vendere (D-59).

## 7bis. Prima del viaggio: le strutture e i voucher (D-63)

**Un viaggio nasce dalla richiesta**, prima di giornate, date e alloggio. Il primo stato è «Richiesta».

1. Il cliente dice zona e tipo di struttura (agriturismo, spa, hotel di lusso) e dà il via pagando Giftrip.
2. Giftrip propone le strutture; il cliente ne sceglie da 2 a 4, **vicine fra loro**: una soglia in minuti di strada, da fissare.
3. Giftrip chiede a ogni struttura se fa il voucher e la avvisa che il cliente scriverà. Ogni **richiesta** ha stato, risposta e un termine; se il termine passa, telefona Claudio.
4. Il cliente manda la mail preparata, paga la struttura e riceve il voucher da lei. Giftrip non prenota e non incassa.
5. Il cliente conferma, e Giftrip sviluppa le giornate.

«Fa voucher» è un fatto della scheda, con fonte e data: vale per i clienti dopo. La richiesta è del viaggio e si cancella con lui. Se una struttura dice no, il cliente ne sceglie un'altra. **Aperto:** quanto si automatizza (oggi solo bozze), prezzo e rimborso.

## 8. Le regole

Tre esiti: rispettata, violata, **non verificabile**. «Non verificabile» non vale mai «va bene»: diventa «chiedete», o blocca secondo §5. Ogni avviso ha una soluzione o un'azione.
**«Blocca» vuol dire due cose:** alla consegna, che il curatore non può consegnare; per chi viaggia, solo che il viaggio non si dice «Pronto» e che gli si spiega perché. A chi viaggia non si vieta mai una scelta.

**Dentro una giornata.** G1-G6 e G8 sono programmate; G7 no. **G5 e G8 oggi trattano la chiusura ignota come aperto: il programma va corretto**, secondo «Aperto quel giorno».

| | Regola | Se è violata |
|---|---|---|
| G1 | Niente vuoti oltre la soglia, niente accavallamenti | vuoto: avvisa; accavallamento: blocca |
| G2, G3 | Si riparte da dove si è arrivati, con una strada misurata | blocca |
| G4 | Il giro diviso torna intero | blocca |
| G5 | Ogni pasto dice dove, con almeno un'opzione aperta | blocca |
| G6 | Traccia del giro, mappa del sentiero | avvisa |
| G7 | I numeri nei testi vengono dai dati | blocca |
| G8 | Orari imposti e aperture | blocca |

**Dati.** Bloccano la pubblicazione: D1 (un solo valore valido), D2 e D3 (testi e misure dalla fonte), D7 (promessa senza prova), D8 (segreti), D10 (foto senza permesso). D5 (scaduto) blocca solo i dati che cambiano il piano. D6 si calcola. D4: un dato senza fonte non si mostra, e blocca se cambia il piano. D9 (domande senza risposta) avvisa. D11: catalogo e proposte si ricostruiscono da zero, e una prova lo dimostra; non vale per segreti e persone.

**Navigazione e schermo.** R1-R11, T, P, Σ, F: `docs/MODELLO_NAVIGAZIONE.md`. **Ogni posto nominato in un momento ha una scheda**, non solo i pasti (R1).

**Fra un giorno e l'altro.** Definite, non programmate. Persona per persona.

| | Regola | Quali dati legge | Se è violata |
|---|---|---|---|
| V1 | Ogni giorno ha una giornata della forma giusta; «libera» e «unica» valgono | forma | blocca |
| V2 | Ogni pezzo del regalo sta in un giorno possibile | voucher, stagione | blocca; se chi lo offre ha chiuso, compito per chi regala |
| V3 | L'attività principale non torna due volte, né si ripropone da sola a chi l'ha già fatta | attività principale, legame stessa meta | blocca; stessa meta: avvisa |
| V4 | Niente due giornate faticose di fila | ore di cammino, dislivello | avvisa |
| V5 | Due giornate vicine non sono uguali per tipo e **località** | tipo, località | consiglio |
| V6 | Lo stesso ristorante non torna. Si conta la scelta **che vale quel giorno**, tolte le chiusure; le alternative si dicono a parte | scelte, aperture | consiglio |
| V7 | Riposo minimo fra sera e mattina. Non vale se si dorme in viaggio | orari calcolati | avvisa |
| V8 | A piedi e all'aperto si finisce prima del buio, con il margine | all'aperto, tramonto della località | avvisa; ritorno in moto col buio: consiglio |
| V9 | Ogni attività è in stagione; neve sulle strade alte | stagione, quota della strada | fuori stagione: blocca; neve: avvisa |
| V10 | Quello che serve domani nasce come compito oggi | cosa serve, spesa, aperture | avvisa se oggi nessun negozio aperto è sulla strada |
| V11 | Il pezzo forte non ha divieti; se è a rischio, l'opzione di riserva si dice prima | stato, opzioni | divieto: blocca; rischio: avvisa |
| V12 | Date dentro la validità, fuori dalle esclusioni, con il minimo di notti | voucher | blocca, a meno che il gestore abbia accettato la prenotazione oltre la scadenza; se le esclusioni non si sanno: «chiedete» |
| V13 | Ogni attività va bene per chi c'è | età, peso, cane, cibo, livello, brevetto | blocca se è vietato |
| V14 | Nessun dato che cambia il piano scade prima di partire | scadenze | entra nella lista dei 7 giorni prima |
| V15 | Si riparte da dove si è dormito, anche se è un treno; arrivo e partenza negli orari dell'alloggio | basi, orari dell'alloggio | blocca |

**Due persone sullo stesso viaggio.** Si unisce pezzo per pezzo: un giorno, la scelta di un pasto, le date, un compito. **Un pezzo che dipende da un altro porta il codice di quello:** la scelta di un pranzo dice per quale giornata è stata fatta, un compito per quali date. È conflitto se i due hanno toccato lo stesso pezzo **o uno da cui l'altro dipende**: allora il secondo vede le due versioni e sceglie, e il primo viene avvisato. Poi le regole si rifanno sull'insieme. Cose segnate e gusti sono di ciascuno e non si scontrano. Scartate: vince l'ultimo (si perde il lavoro dell'altro), chi entra blocca (senza rete non funziona).

**Fusi orari.** *Fuori dalla prima versione, che è solo Italia (D-64).* Il calcolo si fa su un orologio solo, quello universale; ogni orario si scrive e si mostra con l'ora della sua località. Per un volo: ora locale di partenza più durata; l'arrivo si calcola. Un giorno del viaggio comincia dove ci si sveglia. Il programma di oggi non lo fa ancora.

**In viaggio.** Se un locale è chiuso si passa all'opzione dopo; la segnalazione entra nel catalogo **senza dire chi né quale viaggio** e riapre quella scheda, che nel frattempo mostra «segnalato chiuso il…» (è l'unica cosa che entra senza il curatore; il testo libero non si pubblica). Se piove, l'opzione «se piove»; il meteo non lo guardiamo noi. Se qualcuno si fa male, il riquadro fisso con il 112: Giftrip non è un servizio di soccorso. **Chi risponde alle segnalazioni ed entro quando non è deciso (I-50).** Nemmeno cosa si recupera di un regalo scaduto o di un gestore che chiude (I-51).

**Le soglie** sono valori che si cambiano:

| Soglia | Valore |
|---|---|
| Vuoto massimo in una giornata | 60 minuti |
| Zona da toccare | 44 px telefono, 24 px PC |
| Elementi fissi sullo schermo | 15% dell'altezza |
| Giornata faticosa | 4 ore di cammino o 800 m |
| Riposo fra sera e mattina | 9 ore |
| Margine prima del buio | 30 minuti |
| Pranzo, cena, durata di un pasto | 12:00-14:30, 19:00-21:30, 90 minuti |

Le 4 ore vengono dal sito; le altre sono di Claude. Con 30 minuti di margine, «Arrivo e Monte Abuzzago» avvisa già da circa il 10 ottobre.

## 9. Cosa resta valido del 19/12

Questa pagina comanda. Dal 19/12 restano validi, e non sono ricopiati: i campi delle schede tipo per tipo, i livelli degli avvisi, le frasi, le uscite, gli **stati del viaggio** (Bozza, Consegnato, In composizione, Pronto, Date confermate, In viaggio, Dopo il viaggio, Scaduto) e gli **alias** dei nomi vecchi.
Cambiano: Giudizio è un fatto, Tappa è il momento, Tipo di legame è un elenco, Partecipazione sta nella Persona; entrano Località, Proposta, Elenco, Campo, Soglia, Modifica, Gusto, Account, Accesso, Promessa, Presentazione, Cancellazione. Spariscono i campi «codice» e «documento» del voucher, il piano B in testo libero, «vince l'ultima modifica», «in viaggio solo livelli 2 e 3». «Scaduto» diventa due stati: **voucher finito** e **cancellato**. Una gita di un giorno può non avere una base.

## 10. I 57 casi

Esiti del terzo giudice sulla versione 2, **prima** delle ultime correzioni. «Regge»: c'è il posto per il dato e una regola con un esito, anche se il programma o i dati mancano ancora.

| n. | Caso | Da dove viene | Esito | Perché | Cosa resta da fare | Come | Dopo |
|---|---|---|---|---|---|---|---|
| 1 | Una seconda zona (Rieti) accanto ai Sibillini | obbligatorio | regge | La zona è una voce del catalogo e le strade non appartengono a una zona: Rieti si aggiunge senza cambiare forma. | Raccogliere schede, periodi, strade e domande di Rieti. | ragionato |  |
| 2 | Un secondo cliente nei Sibillini, con un altro alloggio | obbligatorio | regge | La giornata dice «alloggio», la strada dà le distanze, il servizio che manca ha un'alternativa o un riposo (§2, §6). | Togliere la casa dalle giornate (19 su 22 la nominano, contate da me), misurare le strade nuove, rifare i giri come anello. | ragionato |  |
| 3 | Un tipo nuovo di scheda (terme, museo) | obbligatorio | regge | Tipo, domande, campi e legami ammessi sono righe, non struttura (§3, §4, §5). | Scrivere quali dati di quel tipo «cambiano il piano» e quando scadono: conviene metterli in Campo. | ragionato |  |
| 4 | Orario che cambia con la stagione, evento con date diverse ogni anno | obbligatorio | regge | Fatti con periodo di validità, ordine di precedenza scritto (data, stato temporaneo, stagione, sempre), evento che scade a ogni edizione. | Raccogliere le stagioni: oggi nei dati non ce n'è nemmeno una. | ragionato |  |
| 5 | Un dato scaduto | obbligatorio | regge | Scaduto vuol dire «da ricontrollare»; D5 e V14 dicono quando blocca e quando finisce nella lista. | Mettere «scade il» nei dati e confermare i tempi proposti. | ragionato |  |
| 6 | Un locale chiude mentre siete in viaggio | obbligatorio | a metà | Per chi viaggia l'esito c'è (opzione dopo, «segnalato chiuso il…»). Manca chi risponde alla segnalazione ed entro quando (I-50): finché nessuno risponde la scheda resta riaperta. | Decidere responsabile e tempo massimo, e cosa succede se il tempo passa. | ragionato | **aperto**, serve una decisione |
| 7 | Le date vengono spostate | obbligatorio | a metà | Due regole si contraddicono: per le date messe dal cliente §5 dice «Avviso», §8 dice «blocca» (V2, V9, V12, V15). Non è scritto cosa blocca «blocca» a chi viaggia. | Scrivere due effetti per regola: alla consegna e per chi viaggia. Dire se la fotografia nuova nasce anche con violazioni aperte. | ragionato | corretto dopo, non rigiudicato |
| 8 | Il regalo non viene mai usato | obbligatorio | a metà | Per i dati l'esito c'è (avviso, cancellazione). Manca cosa si recupera del regalo (I-51), a chi arriva l'avviso se non c'è un contatto, e 30 giorni sono tardi per usare il regalo. | Decidere I-51; un compito «fissate le date» mesi prima della fine; destinatario dell'avviso: chi regala, se di chi riceve non c'è il contatto. | ragionato | **aperto**, serve una decisione |
| 9 | Voucher con scadenza e minimo di notti «in alcuni periodi» | obbligatorio | regge | V12 controlla validità, esclusioni e notti minime; se le esclusioni non si sanno, «chiedete». | Chiedere a FonteAntica quali periodi; il caso oltre la scadenza è nel n. 56. | ragionato |  |
| 10 | Due persone cambiano cose diverse dello stesso viaggio | obbligatorio | regge | Unione pezzo per pezzo, poi le regole sull'insieme. | Programmare l'unione. | ragionato |  |
| 11 | Due persone cambiano la stessa cosa | obbligatorio | regge | Il secondo vede le due versioni e sceglie, il primo è avvisato. | Programmare; serve sapere chi è ciascuno (vedi l'accesso, §3 del giudizio). | ragionato |  |
| 12 | Un viaggiatore chiede di cancellare i suoi dati | obbligatorio | a metà | Si sa cosa togliere dalla riga della persona, non da fotografie, uscite e registro delle modifiche, che restano fino alla scadenza del viaggio. Non è scritto nemmeno chi può chiederlo e come lo si riconosce senza account. | Regola di cancellazione che elenchi tutte le copie. Oggi nomi e viaggio sono in git, contro il §2. | ragionato | corretto dopo, non rigiudicato |
| 13 | Un pranzo o un posto nominato che non apre la sua scheda | bug n. 5 e 53 | regge | R1 estesa: ogni posto nominato in un momento ha una scheda. | Applicare R1 a tutti i momenti, non solo ai pasti. | ragionato |  |
| 14 | La scheda propone un ristorante e il copilota parla di un altro | bug n. 60 | regge | Comandano le opzioni della giornata, lette da scheda, copilota e promemoria (§3). | Farle leggere davvero a tutti e tre. | ragionato |  |
| 15 | Lo stesso dato scritto in più posti (km di Preci, nomi delle giornate) | bug n. 29, REGOLE §6 | regge | D1, D2, D3 e G7: un valore solo, il resto lo legge. | G7 non è programmata; i testi hanno ancora numeri scritti a mano. | ragionato |  |
| 16 | Il cartello del Monte Bove con un piano B diverso dalla giornata | bug, REGOLE §6 | regge | Il piano B è un'opzione, mai una frase, e l'opzione comanda sul legame. | Aggiungere un controllo: se il legame «piano B di» e l'opzione della giornata dicono cose diverse, avviso al curatore. | ragionato |  |
| 17 | Un pomeriggio vuoto; un giro spezzato dal pranzo che non riprende | bug del 21/12 | regge | G1 e G4 li trovano entrambi, quando la giornata è rotta apposta. | Niente nella logica; mancano le durate di alcune visite. | provato |  |
| 18 | Il link già mandato che cambia viaggio quando il catalogo cresce | bug trovato il 24/12 | regge | I codici sono stabili e il link porta codici, non posizioni in un elenco. | Costruire il link nuovo; sul sito fermo il difetto resta, senza effetto. | ragionato |  |
| 19 | Sauna a pagamento e strada sterrata, taciute | bug del 24/12 | regge | Le domande per tipo fanno vedere cosa manca; servizi del regalo e strada d'arrivo sono dati che cambiano il piano, quindi non possono tacere. | Scrivere gli elenchi di domande e rispondere. | ragionato |  |
| 20 | Una foto senza permesso | bug del 24/12 | regge | D10 blocca la foto senza permesso. | Il permesso deve essere un campo obbligatorio per ogni foto, comprese copertine e zona. | ragionato |  |
| 21 | Tempi presi in auto e presentati «in moto» | bug del 24/12 | regge | La strada dice mezzo e mezzo misurato; se differiscono l'uscita scrive «tempo in auto». | Tutte le 22 strade dicono «moto» e almeno 16 hanno nella nota «in auto»: serve il campo a parte. | ragionato |  |
| 22 | Il mercoledì del Tipico: una scelta sola, ed è chiusa | bug del 24/12 | regge | G5 lo trova: «Cascia, Roccaporena e casa», di mercoledì, tutto chiuso. | Aggiungere un'opzione aperta di mercoledì. | provato |  |
| 23 | Il codice di un voucher finito nella storia del repository | bug del 24/12 | regge | Nessun campo per i segreti, D8 blocca, il gruppo Viaggio non va in git. | Il controllo riconosce solo forme di codice note. Il documento del 19/12 che il §9 tiene valido riporta in chiaro un codice: va tolto. | ragionato |  |
| 24 | «Anche senza rete» promesso e non vero | bug del 20/12 | regge | Ogni promessa ha una prova e una data; D7 blocca se manca. | Elencare le promesse del sito e scrivere le prove. | ragionato |  |
| 25 | «Due cene da Guaita», ma l'elenco dice giorni 1, 2 e 3 | bug n. 31 | regge | V6 conta la scelta che vale quel giorno, e dice a parte le alternative. | Programmare V6. | ragionato |  |
| 26 | Rifare il sito dei Sibillini dai dati e ottenerlo identico | bug: `correzioni.py` non riparte | regge | D11 per catalogo e proposte, la fotografia per il viaggio: copia i valori e cita le versioni. | L'elenco del §2 deve nominare anche presentazione, frasi e foto, altrimenti «identico» non è garantito. Rifare l'estrazione che non riparte. | ragionato |  |
| 27 | Pagina asettica, colore sbagliato, un refuso | bug n. 18, 32, 40 | no | Gusto e refusi sono dichiarati fuori (§11). Il modello tiene solo il colore come dato e il significato dei simboli. | Per scelta: controllo a occhio e rilettura prima della consegna. | ragionato |  |
| 28 | Due alloggi, gruppo che si divide, notte in treno, nessun regalo | scomodo | regge | Basi, gruppi e regalo facoltativo ci sono; un viaggio di prova così passa tutte le regole. | La base deve poter non essere una scheda (treno) e poter mancare (gita). | provato |  |
| 29 | Un viaggio a cavallo di due zone | scomodo | regge | Il viaggio ha più zone e le strade stanno fuori dalle zone. | La giornata del 19/12 ha una zona sola: portarla a una o più. | ragionato |  |
| 30 | Un paese con un altro fuso orario | scomodo | regge | Orologio unico, ora locale mostrata, arrivo del volo calcolato, giorno dove ci si sveglia. | Il programma non lo fa ancora. | ragionato |  |
| 31 | Viaggiano un bambino, un cane, una persona allergica | scomodo | regge | V13 legge età, cane, cibo; se non si sa, «chiedete». | V13 non è fra i controlli della consegna senza date: aggiungerla. Raccogliere le risposte dai locali. | ragionato |  |
| 32 | Piove, oppure qualcuno si fa male | scomodo | regge | L'attività all'aperto ha un'opzione «se piove»; per chi si fa male c'è il riquadro con il 112. | Scrivere le opzioni «se piove»: nei dati non ci sono. | ragionato |  |
| 33 | Due fonti dicono cose diverse (i telefoni delle Casette) | scomodo | regge | Dato conteso: vale l'ultimo confermato, o blocca se cambia il piano. | Sentire le Casette e chiudere il conflitto. | ragionato |  |
| 34 | Una modifica sbagliata da annullare | scomodo | regge | Annullare è una modifica nuova, con l'elenco di quello che si è appoggiato al dato sbagliato. | Vietare che annullare rimetta un contenuto ritirato (n. 44). | ragionato |  |
| 35 | Un locale cambia nome, o chiude per sempre | scomodo | regge | Codice che non cambia, alias per i nomi, archiviazione con elenco di giornate, legami e viaggi. | Programmare l'elenco. | ragionato |  |
| 36 | Un agriturismo che è anche ristorante | scomodo | regge | Due schede con «fa parte di»; telefono e posizione si ereditano. | Dire se si eredita anche la chiusura dell'agriturismo. | ragionato |  |
| 37 | Un campo in più per un solo tipo di scheda | scomodo | regge | Un campo dichiarato è una riga in Campo. |  | ragionato |  |
| 38 | Monte Abuzzago a fine ottobre: si finisce col buio | scomodo | regge | V8 lo trova. Ricalcolato: rientro alla moto 18:05, tramonto del 10 ottobre alle 18:34, quindi con 30 minuti di margine avvisa da quel giorno. | Programmare V8; confermare il margine. | provato |  |
| 39 | Un prezzo o un orario cambia dopo la consegna | scomodo | regge | Il sistema elenca i viaggi vivi e dice se cambia il piano; fotografia nuova che chi viaggia accetta. | Manca la strada urgente per i pericoli (§3 del giudizio). | ragionato |  |
| 40 | Consegnare un viaggio con le schede di oggi, tutte a livello 1 | contraddizione trovata | regge | Non contano più i livelli: D4 blocca quello che non ha fonte e data, D5 blocca lo scaduto che cambia il piano. Oggi quindi non si consegna, ed è un esito chiaro. | 34 schede su 34 sono a livello 1, 30 «da riverificare»: rileggere le fonti. Dire che un dato grezzo di livello 0 non entra in un viaggio. | ragionato |  |
| 41 | Un regalo consegnato senza date | secondo parere | a metà | Il controllo c'è ma è troppo largo e troppo stretto insieme: pretende ogni giornata buona in ogni stagione del voucher, e così ferma tutte e quattro le proposte; non elenca G1-G4, V1-V5 e V13, che non chiedono date. | Dare a ogni giornata la sua finestra dell'anno; controllare i pasti solo lì dentro; elencare tutte le regole che non chiedono date. | provato | corretto dopo, non rigiudicato |
| 42 | Uno solo della coppia chiede di essere cancellato | secondo parere | a metà | Lettera e dediche si tolgono, ma non si parla di fotografie, uscite, registro delle modifiche e compiti. «Via la sua riga» contraddice anche «diventa persona 1» usato per chi chiude l'account. | Una sola regola: la riga si svuota, resta il posto senza dati; copie e registro si ripuliscono; nasce una fotografia nuova e le vecchie si cancellano. | ragionato | corretto dopo, non rigiudicato |
| 43 | Una giornata su misura per un solo cliente | secondo parere | regge | La giornata su misura appartiene a un viaggio e muore con lui, salvo promozione. | Dire che entra dalla porta Viaggio e la prepara il curatore. | ragionato |  |
| 44 | Un fotografo o un gestore chiede di togliere il suo materiale | secondo parere | a metà | Il ritiro c'è, ma «i viaggi vivi ricevono una fotografia nuova» si scontra con «chi viaggia la accetta»: se non accetta, la foto resta in linea. Vecchie fotografie e registro delle modifiche tengono ancora il contenuto. | Il ritiro non chiede il permesso: si applica subito a tutte le copie, comprese le fotografie vecchie e il registro. | ragionato | corretto dopo, non rigiudicato |
| 45 | Viaggio a Natale o a Ferragosto | secondo parere | regge | Festivi nella località; senza un dato apposta l'esito è «non lo so», quindi «chiedete». | Inserire i festivi, anche i patroni. | ragionato |  |
| 46 | Uno cambia la giornata, l'altro il pranzo della stessa giornata | secondo parere | regge | La scelta del pranzo porta il codice della giornata: è conflitto, lo si vede. | Programmare. | ragionato |  |
| 47 | L'alloggio o il gestore del voucher chiude prima del viaggio | secondo parere | a metà | V2 dà un compito a chi regala, ma cosa si recupera se il gestore chiude non è deciso (I-51). | Decidere I-51: almeno chi avvisa, chi chiede il rimborso, cosa propone il sito. | ragionato | **aperto**, serve una decisione |
| 48 | Una gita di un giorno, o un giorno lasciato libero | secondo parere | regge | «Libera» e «unica» sono forme ammesse da V1. | Il programma oggi pretende due pasti anche nella giornata libera (provato): i pasti attesi vanno ricavati dalla forma. La base deve poter mancare. | ragionato |  |
| 49 | Gli stessi clienti tornano l'anno dopo | secondo parere | a metà | I dati restano se c'è l'account, altrimenti si riparte da zero: chiaro. Manca la regola che usi il passato: V3 e V6 guardano solo dentro un viaggio, e nessuna regola legge «cosa conosce già». | Una regola: quello che ha già fatto non si ripropone da solo, a meno che lo chieda. | ragionato | corretto dopo, non rigiudicato |
| 50 | Chi riceve un regalo poi apre un account | Claudio, 25/12 | a metà | Il viaggio si porta nell'account, ma con dentro il compagno senza account, la lettera e i gusti dell'altro: vivono con l'account di una persona sola, contro la regola 1. | Nell'account entra solo la parte di chi lo apre; il resto scade con il viaggio. | ragionato | corretto dopo, non rigiudicato |
| 51 | Chi chiude l'account, con un viaggio condiviso | Claudio, 25/12 | a metà | «Resta agli altri fino alla sua scadenza»: se anche l'altro ha un account, il viaggio non ha una scadenza ma vive con quell'account. Due regole diverse per lo stesso viaggio. | Il viaggio vive finché almeno un account lo tiene, altrimenti fino alla scadenza; chi se ne va viene svuotato subito. | ragionato | corretto dopo, non rigiudicato |
| 52 | Regala chi ha l'account, a chi non ce l'ha | Claudio, 25/12 | regge | A chi regala resta «regalo fatto, zona, data»; il viaggio scade come gli altri. | Programmare. | ragionato |  |
| 53 | Immersioni a Gallipoli, e tre mesi dopo in Sicilia | Claudio, 25/12 | regge | Il gusto è un'etichetta generale e il brevetto è un limite a parte: valgono in Sicilia. | Scrivere come il gusto ordina le proposte: oggi nessuna regola lo legge. | ragionato |  |
| 54 | Regalo a persone senza account: i gusti li dice chi regala, e ne sbaglia uno | Claudio, 25/12 | regge | Origine scritta, ordine di chi vince, correzione dopo l'apertura, niente nell'account senza conferma. | Dire la stessa cosa per i limiti supposti (allergie): valgono come avviso finché non sono confermati. | ragionato |  |
| 55 | Il viaggio di un cliente scade e una sua giornata serve per altri | Claudio, 25/12 | a metà | La promozione toglie i testi, ma copia le strade e lascia passare le schede: la casa del cliente può restare nel catalogo per sempre. Il motivo scritto nel registro può nominare il viaggio. E non è scritto che va fatta prima della scadenza. | Copiare solo schede e strade già pubbliche; via le strade da e per posti privati; motivo senza viaggio; promemoria al curatore prima della cancellazione. | ragionato | corretto dopo, non rigiudicato |
| 56 | Due voucher, uno senza scadenza, e il viaggio prenotato oltre l'altra | coordinatore | a metà | Tre regole danno tre esiti: con due voucher, uno senza scadenza, il viaggio può non scadere mai, scadere al rientro o a 12 mesi dalla consegna, cioè 6 giorni prima della fine dell'altro voucher. Oltre la scadenza V12 blocca, lo stato «Scaduto» cancella, il §7 aspetta il rientro. | Una formula sola (vedi §2, problema 1) e la conferma di Claudio. | provato | corretto dopo, non rigiudicato |
| 57 | Chi riceve ha già un account, e il regalo è una sorpresa | Claude | a metà | Si dice di tacere, non quando il viaggio si aggancia all'account né se le regole possono usare i limiti che l'account conosce: se V13 blocca, chi regala capisce; se tace, si regala una cosa vietata. | Aggancio solo dopo l'apertura, con un gesto di chi riceve; prima, le regole usano solo quello che dice chi regala; all'apertura V13 si rifà. | ragionato | corretto dopo, non rigiudicato |

## 11. Cosa resta fuori, per scelta

Meteo e traffico in tempo reale, posizione dei viaggiatori, pagamenti, prenotazioni automatiche, un'AI che compone il viaggio da sola (sceglie solo fra quelli già validi preparati dal codice, D-67), il gusto e i refusi, il parere legale (dopo, D-59). Password, codici dei voucher e prezzo del regalo non hanno un posto apposta.

## 12. Tornare indietro (D-50)

Approvata con D-62. Le versioni di prima sono in `/mnt/project-files/piattaforma/modello_logico/versioni/`. Alternative scartate: §4, §6, §8 e, per i dati personali, tenerli insieme al resto (git non li dimentica) o non tenerli (niente lettera né nomi). La scelta più costosa da cambiare è dove stanno i dati delle persone.

## 13. Da sapere

- Con «Aperto quel giorno» preso alla lettera, **oggi nessun ristorante dei Sibillini risulta aperto**: di 14, 5 hanno la chiusura, 1 gli orari, nessuno la stagione come dato. Tutti hanno il telefono, quindi escono come «chiamate prima». È lavoro sui dati.
- `modello/giornata/giornata.js` va corretto: tratta la chiusura ignota come aperto.
- `trips/sibillini/trip.yaml`, nel repository pubblico, contiene già i nomi: per Walter e Manola la regola «mai in git» non vale più, dai prossimi sì.
- Il tramonto è una formula, senza montagne. I termini di Google su orari e voti non sono stati riletti.

Giudizi completi: `secondo_parere/3_giudizio.md` e `terzo_giro/3_giudizio.md` in `/mnt/project-files/piattaforma/modello_logico/`.
