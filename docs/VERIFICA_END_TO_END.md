# Verifica del modello logico, da capo a fondo (24/12/2026 sera)

Richiesta di Claudio, 24/12 18:40 (D-20261224-18): impostare il lavoro con un occhio al traguardo, così le fasi dopo chiedono aggiustamenti e non stravolgimenti. **Stato: approvata da Claudio il 24/12 alle 20:02 (D-54).** Il sito del regalo non è stato toccato.

## 1. Esito

**La struttura regge, i contatti fra i pezzi no: vanno fissati prima di costruire la giornata.** Il modello è scritto in due documenti nati in giorni diversi, quello del 19/12 (31 entità, su Claude Docs) e [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md) del 21-24/12. Ognuno sta in piedi da solo; in cinque punti dicono cose diverse sulla stessa cosa (§3). Costruendo la giornata com'è scritta in §8.1 l'avremmo dovuta rifare al primo viaggio con due alloggi, un gruppo che si divide o una serata oltre mezzanotte.

Come è stato verificato:
- un viaggio vero seguito sul sito com'è, dai dati al link aperto su un telefono emulato: `node modello/verifica/segui_viaggio.js`;
- la giornata del Monte Vettore e un viaggio inventato molto diverso, fatti passare per tutta la catena: `node modello/verifica/prove.js`, 18 prove su 18.

## 2. Un viaggio vero: «Il classico», arrivo martedì 22/06/2027

| Passaggio | Cosa succede oggi | Tiene? |
|---|---|---|
| Base dati → sito | I 30 blocchi di dati della pagina sono uguali a `trip.yaml` | Sì |
| Base dati → compositore | Le quattro giornate sono le stesse | Sì |
| Compositore → link → telefono di un altro | `#viaggio-wm147g`: le quattro giornate si vedono | Sì |
| Date → chiusure | Giovedì 24/06 il Castoro è chiuso: la pagina dice «andate da Guaita» | Sì |
| Il catalogo cresce → link già mandato | Aggiunta una giornata in cima all'elenco, in una copia di prova: lo stesso link apre **quattro giornate diverse** | **No**: il codice conta le posizioni |
| Giornata → orari | 0 momenti su 99 hanno una durata o una fine. Su 77 passaggi da un momento al successivo, 13 si possono controllare con la strada (e ci stanno tutti), 8 sono nello stesso posto, 56 non si possono controllare: manca il posto (28), la tratta (15) o l'ora precisa (13) | **No** |
| Scheda → giornata | Le 7 schede dei sentieri contengono gli orari di *una* giornata («verso le 13:20 siete alla moto»). Se si parte a un'altra ora, sono sbagliate | **No** |
| Dati → «Collegati» | 130 dei 139 legami misurati sul sito si ricavano dalla base dati; 9 vivono solo nel codice | Quasi |
| Dati → orari dei ristoranti | Solo il giorno di chiusura è un dato (5 ristoranti). A che ora aprono è testo: nessuna regola lo legge | **No** |
| Dati → PDF e volantino | Il PDF si corregge sostituendo testi (RECAP), il volantino ha il suo file: non nascono dalla stessa fonte | **No** |

I cinque «No» del sito non sono guasti da correggere: il sito è fermo, il suo elenco di giornate non cresce e i link funzionano. Contano per il modello.

## 3. Dove i due documenti si contraddicono, e cosa propongo

| # | Contraddizione | Proposta |
|---|---|---|
| 1 | Il 19/12: l'orario si scrive solo con un vincolo esterno, gli altri si calcolano. §8.1: ogni momento ha inizio e fine | Valgono tutti e due, in due posti. **Nel catalogo durate e vincoli; nella giornata calcolata inizio e fine.** Nessuno scrive un orario che si può calcolare |
| 2 | Il 19/12: gruppi e più alloggi. §8.1: una base sola, tutti insieme, si torna sempre lì | G1 e G2 si applicano **persona per persona**; la base è quella della notte e può essere «in viaggio». L'ora può passare le 24 |
| 3 | «Fotografia» vuol dire tre cose: schede con la versione (19/12), JSON compilato (§9), pezzo del link (D-19) | **Fotografia** = il file fermo da cui escono le uscite. Nel link vanno le **scelte**: codice del viaggio, numero della fotografia, codici delle giornate. Mai posizioni in un elenco, mai nomi di persone |
| 4 | §8.1 ha «avviso» fra i momenti; il 19/12 gli avvisi si calcolano | L'avviso non è un momento. Nella base dati è uno solo su 99 |
| 5 | Le 14 regole del 19/12 (doppioni, fatica, «Per domani», stagione…) non compaiono fra i livelli di MODELLO_NAVIGAZIONE | Aggiungere il livello **V · Viaggio**, le regole fra un giorno e l'altro. La 13 (tempi) coincide con G1 e G3; la 8 con G5 e G8; la 14 con D5 |

**Campi che mancavano in tutti e due:**
- le **soste** (il Vettore è 4 h 20 di cammino più un'ora ferma: senza, tutto il pomeriggio slitta);
- **«stesso paese»** per i posti a due passi, altrimenti serve una tratta anche fra Castelluccio e Mamma Ida (oggi mancano 19 coppie, molte così);
- l'**orario di apertura dentro la regola dei pasti**: le regole di §8.1 non lo guardano, e una cena alle 15:05 è passata (§5). Se l'orario manca, l'esito è «non verificabile», mai «va bene».

## 4. I contatti da fissare

Un contatto è quello che un pezzo consegna al successivo. Se resta fermo, ogni pezzo si rifà senza toccare gli altri. Tutto ha un numero di versione dello schema: **si aggiungono campi, non si cambia il senso di quelli che ci sono**.

| # | Da → a | Cosa passa | Cosa non può passare |
|---|---|---|---|
| 1 | Dati → Giornata | Schede con codice stabile, posizione, fatti (chiusure, orari), legami; tratte fra posizioni con il mezzo | Orari di una giornata dentro una scheda |
| 2 | Giornata → Giornata calcolata | Momenti con durata, soste, vincolo («alle», oppure «tra» le partenze) e chi c'è; escono inizio, fine e strada, aggiunta da sola | Orari scritti senza un vincolo |
| 3 | Giorni → Viaggio | Giornate scelte, opzioni scelte, data, notte, gruppi | Copie dei dati del catalogo |
| 4 | Viaggio → Fotografia | Giorni calcolati e schede con la versione | Segreti, nomi di persone |
| 5 | Fotografia → Navigazione | Cose, generi, legami: l'ingresso di `genera.js`, senza modifiche | — |
| 6 | Fotografia → Sito, PDF, volantino, GPX | La fotografia, sola lettura. PC e telefono sono due viste, con l'elenco delle funzioni per dispositivo | Dati scritti a mano nell'uscita |
| 7 | Viaggio → Link → altro dispositivo | Le scelte, con codici | Posizioni in un elenco |
| 8 | Regole → Copilota, collaudo | Regola, giorno, momento, cosa non va; tre esiti: rispettata, violata, non verificabile | Solo frasi: oggi `controlla.js` dà frasi, vanno aggiunti i codici |

## 5. Un viaggio molto diverso

Inventato apposta (`modello/verifica/viaggio_diverso.json`): niente regalo, due gruppi, due alloggi, traghetto con i suoi orari, concerto fino alle 24:40, notte in treno, niente moto.

- Con le regole di §8.1 alla lettera: **7 errori falsi**.
- Con i contatti di §4: nessun errore, e la navigazione generata rispetta R1–R11.
- Rotto apposta, si trovano: traghetto perso, museo chiuso quel giorno, cena fuori orario, notte in un posto e partenza da un altro.
- Il primo viaggio che avevo scritto aveva un buco di un'ora e mezza prima del concerto e una cena alle 15:05. Il buco l'ha trovato il controllo; la cena no, l'ho vista leggendo gli orari. Da lì viene la regola sugli orari di apertura.

Il giorno del Vettore, calcolato: partenza 7:01 (sito 7:00), moto alle 13:20 (uguale), pranzo 13:29 (sito 13:45), cena alle 20:00 (vincolo). La strada fino a casa finisce alle 15:36; il sito dice «verso le 16». Tolto il pomeriggio di riposo, il buco si trova da solo: è l'errore segnalato da Claudio il 21/12.

## 6. Le fasi, e cosa ognuna lascia fermo

| Fase | Cosa aggiunge | Cosa non tocca |
|---|---|---|
| 1. Contatti | Questa pagina e le prove | — |
| 2. Giornata | Il calcolo degli orari e G1–G8, sulle 22 giornate dei Sibillini | Navigazione, link |
| 3. Viaggio | Le regole fra i giorni (V), «Per domani», compiti | La forma della giornata |
| 4. Fotografia e uscite | Sito, PDF e volantino dalla stessa fonte, prima su una copia dei Sibillini | Dati e regole |
| 5. Dispositivi e spazio | Il grafo del telefono e «niente coperto» | Tutto quello che sta prima |
| 6. Più zone, più persone | Catalogo condiviso, salvataggio centrale | La fotografia e il link |

**Dove tenere i dati (A, B o C di §9): non serve deciderlo per la giornata.** (25/12: deciso, un database SQLite, D-57.) I contatti ricevono oggetti e non sanno da dove arrivano. Resta il consiglio B, con una correzione: le tratte fra due zone non stanno nella cartella di nessuna zona, serve un posto comune.

## 7. Limiti

- Al momento della verifica dei Sibillini era passato un giorno su 22. La giornata vera è venuta dopo ([MODELLO_GIORNATA.md](MODELLO_GIORNATA.md)) e `catena.js` ora usa quella; per questo rilanciando le prove gli orari del Vettore hanno il pranzo prenotato alle 13:45, e gli errori falsi di §8.1 sono 8 invece di 7 (i momenti escono in un altro ordine).
- Non coperti: fusi orari, prezzi, meteo, il viaggio modificato da due persone insieme.
- Il telefono come grafo non è mai stato misurato. Il giro del link è stato provato in locale su `index.html`, con un telefono emulato.
- Il documento del 19/12 è stato letto dalla copia nei file del progetto, non da Claude Docs.

## 8. Scelte, alternative e ritorno (D-50)

| Scelta | Scartata | Perché | Come si torna indietro |
|---|---|---|---|
| Fissare i contatti prima della giornata | Costruire subito la giornata di §8.1 | 7 errori falsi sul viaggio diverso | Cancellare questa pagina e `modello/verifica/`: niente ne dipende |
| Orari calcolati, durate nel catalogo | Inizio e fine scritti a mano | Se cambia l'ora di partenza si sposta tutto da solo | Scrivere l'orario come vincolo su ogni momento: il formato lo ammette |
| Regole persona per persona | Un elenco solo per tutti | Un gruppo che si divide non è un accavallamento | Un gruppo solo: il risultato è quello di prima |
| La strada si aggiunge da sola | Uno spostamento scritto a mano ogni volta | Una tratta che manca diventa un errore, non una dimenticanza | Gli spostamenti scritti restano ammessi (traghetti, treni) |
| Codici nel link | Posizioni nell'elenco, come oggi | Provato: il link di oggi cambia viaggio se l'elenco cresce | Il sito dei Sibillini resta com'è (D-17) |
