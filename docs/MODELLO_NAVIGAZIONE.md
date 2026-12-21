# Modello logico di Giftrip: navigazione, dati e regole (v1, 21/12/2026)

**Obiettivo (Claudio, 21/12 19:31, D-40).** Un modello matematico, logico e funzionale, riapplicabile, che mescola strutture dati e teoria dei grafi. Prende come casi di riferimento **tutti i problemi avuti sul sito dei Sibillini**, li impedisce per costruzione e fa da base per Giftrip. Il sito dei Sibillini è il primo caso a cui si applica. La sezione 7 dice, problema per problema, quale regola lo impedisce e quale problema nessuna regola copre ancora.

Vale per il sito di Walter e Manola e, dopo Natale, per la piattaforma Giftrip (D-38, D-39).
La navigazione è un **grafo orientato G = (N, A)** con radice **r = «Il regalo»**, la vista che si vede dopo l'apertura.
Esempio disegnato: `/mnt/project-files/mappa_sito_21dic/modello_esempio.png`. Applicazione al sito di oggi (allegato, da usare giovedì 24): `grafo_sito_desktop.png/.svg/.json` e `problemi.md`, nella stessa cartella.

## 1. Tipi di nodo

| Tipo | Cos'è | Esempi | Indirizzo |
|---|---|---|---|
| **V · vista** | un posto della pagina, a cui si arriva scorrendo o cambiando tab | Il regalo, Come si usa, Quando andare, In moto, A piedi, A tavola, Luoghi, Dove siete, Componete, Pagina del viaggio | `#ancora` |
| **S · scheda** (foglia di contenuto) | una finestra che si apre sopra la vista. **Una sola per ogni cosa**, identica ovunque | ristorante, sentiero, giro, luogo, evento, voucher, proposta, giornata | `#tipo-id` |
| **E · esterna** (foglia vera) | un posto fuori dal sito | Maps, Komoot, TripAdvisor, telefono, email, GPX, PDF | URL esterno |

Una scheda può essere **statica** (uguale da qualunque parte ci arrivi) o **dinamica**. In una scheda dinamica:
**S(k, e) = F(k) + P(k, e)**, dove F è la parte fissa della cosa k ed e ∈ Entrate(k) è il punto da cui si arriva.
Per ogni scheda dinamica si scrive una tabella: entrata e → parti che cambiano → dove riporta «← Indietro».

I **comandi** («Scegli», «☆ Segna», «Facciamo questo viaggio», i filtri) non sono nodi: cambiano lo stato del viaggio. Ognuno dichiara dove porta la vista (regola del copilota, REGOLE §4).

## 2. Tipi di arco

| Arco | Da → a | Ritorno obbligatorio |
|---|---|---|
| **menu** | V → V | il menu fisso: ogni vista è a 1 clic da ogni vista |
| **apre** | V → S | «← Indietro» = Indietro del browser = torna a V, nello stesso punto |
| **laterale** | S → S | «← Indietro» torna alla scheda di prima (pila) |
| **a parte** | V/S → E | nessuno: E si apre in una scheda nuova del browser, il sito resta com'era (scheda aperta compresa) |

## 3. Regole (forma matematica)

Siano d(u, v) la distanza minima in clic e Pila la sequenza delle schede aperte.

- **R1 Raggiungibilità.** Per ogni n ∈ N esiste un cammino r → n.
- **R2 Profondità.** Per ogni n ∈ V ∪ S: d(r, n) ≤ 3.
- **R3 Ritorno.** Per ogni n ∈ V ∪ S esiste un cammino n → r. In più, per ogni arco «apre» o «laterale» u → s: Indietro(s) = u. Il sotto-grafo V ∪ S, con i ritorni, è **fortemente connesso** (una sola componente).
- **R4 Foglie.** Grado di uscita 0 solo per i nodi E. Nessuna V o S è un vicolo cieco. Ogni arco verso E è «a parte»: non sostituisce mai il sito e non chiude la scheda aperta.
- **R5 Foglia unica.** Per ogni cosa k esiste una sola scheda S_k, e tutti gli archi che parlano di k puntano a S_k: niente doppioni (stessa cosa in due finestre, o con due nomi). Il nome è quello della scheda, ovunque.
- **R6 Entrate dichiarate.** Per ogni scheda dinamica Entrate(k) è un elenco chiuso, e per ogni e ∈ Entrate(k) è scritto cosa cambia in P(k, e). Se un'entrata non è nell'elenco, è un errore.
- **R7 Indirizzo.** Ogni V e ogni S ha un indirizzo che, aperto da fuori (link, QR, email), mostra quel nodo. Così ogni nodo del grafo corrisponde uno a uno a un punto del sito.
- **R8 Niente giri a vuoto.** Un arco laterale verso una scheda che è già nella Pila non la riapre sopra: si torna a quella.
- **R9 Copie in linea.** Se una cosa è anche scritta per intero dentro una vista (per esempio i giri a fisarmonica in «In moto»), quella copia è generata dalla stessa fonte della scheda: un testo, due presentazioni.

## 4. Misure da calcolare (script sul JSON)

Visita in ampiezza da r (R1, R2), visita all'indietro verso r (R3), componenti fortemente connesse (R3), nodi V/S con uscita 0 (R4), archi verso E con apertura «sostituisce» (R4), cose con più di una scheda (R5), entrate non dichiarate (R6), nodi senza indirizzo (R7), nodi raggiungibili da un solo punto (fragili: se si toglie quel link, spariscono).

## 6. Gli altri livelli del modello (oltre la navigazione)

La navigazione (§1–3) è un livello. Gli altri livelli servono perché molti problemi avuti non erano di collegamenti.

- **D · Dati.** Un grafo di entità (casa, giornata, momento, ristorante, sentiero, giro, luogo, evento) con **una sola fonte per ogni fatto**. Tutto il resto si calcola: nomi, iconcine, km, tempi, «Il periodo giusto», avvisi.
  - **D1:** un fatto scritto in due posti è un errore.
  - **D2:** ogni testo che contiene un dato lo legge dalla fonte, mai scritto a mano.
  - **D3:** ogni misura viene dalla stessa geometria che si mostra (per esempio i km dal GPX).
- **T · Stato.** Il viaggio è uno stato σ (giornate, data, segnate). Un comando è una funzione σ → σ′ che dichiara anche dove porta la vista.
  - **T1:** ogni link condiviso contiene σ, e chi lo apre vede σ, non il proprio stato.
  - **T2:** σ si salva e sopravvive alla chiusura e all'apertura da un altro posto.
- **P · Spazio.** Invarianti di impaginazione, misurate a più larghezze e negli stati ridotti o chiusi.
  - **P1:** un elemento fisso non copre mai un comando né il testo che si sta leggendo.
  - **P2:** ogni comando si vede e si tocca (misura minima).
  - **P3:** ogni pannello si apre e si richiude.
- **Σ · Simboli.** Una mappa simbolo → significato, uno a uno: viola + bussola = copilota, verde = il resto.
  - **Σ1:** niente viola senza copilota e niente copilota senza viola.
  - **Σ2:** non si toglie un simbolo senza dire cosa comunicava.
- **F · Funzioni.** L'insieme F delle funzioni da conservare (REGOLE §5).
  - **F1:** F(versione nuova) ⊇ F(versione vecchia), salvo una decisione scritta.
  - **F2:** si prova il file che si pubblica, non una copia.
- **Dev · Dispositivi.** Il telefono e il PC sono due grafi con la stessa radice. Il passaggio tra dispositivi è un arco.
  - **Dev1:** quell'arco porta σ e arriva sull'altro dispositivo, senza giri che riportano al primo.
  - **Dev2:** su ogni dispositivo valgono R1–R9.

## 7. Casi di riferimento: i problemi avuti e la regola che li impedisce

Fonti: `/mnt/project-files/controllo_giro1/ERRORI_SEGNALATI_DA_CLAUDIO.md` (60 segnalazioni, n. 1–60) e [REGOLE.md](REGOLE.md) §6.

| Problema avuto | Regola che lo impedisce |
|---|---|
| Ristorante o attività nella giornata che non apre la scheda (n. 1, 5, 22, 53); «Il vostro viaggio» non cliccabile (n. 3) | R1 + R7: ogni nome è un arco verso la sua scheda |
| Schede diverse per la stessa cosa: «non è Mamma Ida», box ridotto, piatti spariti (n. 50–52); luogo in due finestre, proposta in tre forme (21/12) | R5 scheda unica + R6 entrate dichiarate |
| Giornata del compositore diversa da quella esportata (n. 9); due nomi per giornata (§6) | R5 + D1 |
| Link interni che portano nel posto sbagliato o in fondo alla pagina (n. 15, 34); link Maps sbagliati (n. 11, Forca di Presta) | R7 (indirizzo verificato) + D2 (il link sta nella fonte) |
| Tasto Indietro del telefono che chiude il sito; «Indietro» che chiude tutto (n. 16, §6) | R3: Indietro(s) = origine, pila |
| Link esterni che sostituiscono il sito e chiudono la scheda (nota del 24; 219 link) | R4 |
| «Quando andare» che non si richiude (n. 25); frecce apri/chiudi invisibili (n. 27) | P3 + P2 |
| Copilota che copre i bottoni sul telefono, resta aperto scorrendo (21/12) | P1 |
| «Svuota» minuscolo (n. 20, 47); bordo delle segnate invisibile (n. 59) | P2 |
| Copilota chiuso con la X e perso, che sparisce dopo «Componi», ripetuto su due lati (n. 37, 38, 44) | R1/R3 sul nodo «copilota» (sempre raggiungibile, uno solo) + F1 |
| Viola tolto, bussola piccola o assente, bottoni viola senza bussola (n. 56–58) | Σ1 + Σ2 |
| Striscia «apritelo dal PC» tolta, link per mandarsi il sito al PC sparito (n. 55); filtro delle segnate sparito (n. 23) | F1 |
| Stampa in 5 pagine solo nell'anteprima, poi 15–16 (n. 54); PDF vecchio (n. 29) | F2 + D2 (il PDF si genera dalla fonte) |
| Viaggio che non si salva aprendolo da WhatsApp o dal telefono (n. 2); pagina del viaggio che legge il compositore vuoto (§6) | T1 + T2 |
| «Mandatevi il link» con logica diversa dalla pagina del viaggio (n. 4); WhatsApp dal PC che non funziona (n. 45); il giro di WhatsApp che riportava al telefono (D-36) | Dev1: un solo arco tra dispositivi, che porta σ |
| Avvisi (Sant'Eutizio, Bove) assenti, piccoli o contraddittori; copilota che parla di un ristorante non in giornata (n. 13, 37, 60, §6) | D2: l'avviso è un dato della cosa, mostrato ovunque la cosa compare |
| Km e minuti che non tornano tra mappa, tabella e GPX (§6) | D3 + D1 |
| Giornate con buchi tra pranzo e cena, distanze senza punto di partenza (§6) | Regole sulla giornata (I-31): un livello del modello ancora da scrivere |
| «Partiamo da questo» che accende tutto (n. 48); comandi che non dicono dove portano | T (comando = σ → σ′ con vista dichiarata) |
| QR che dà 404 (n. 33); telefono con la versione vecchia (n. 10, 42) | R7 sul QR come indirizzo; per la versione serve I-34 (versione visibile): **solo in parte coperto** |
| «Anche senza rete» promesso e non vero (§6) | **Non coperto.** Serve una regola nuova: ogni promessa scritta nel sito è un'asserzione da provare |
| Schede «asettiche», pagina ibrida, rosa invece di rosso, PDF brutto (n. 18, 21, 32, 35, 46) | **Non coperto:** sono giudizi di gusto. Il modello può solo imporre un controllo con gli occhi (REGOLE §0) |
| Refusi e frasi (lettera, «ve lo siate goduto», n. 40) | **Non coperto:** rilettura |
| Errori di metodo: sostituzioni troppo larghe, due thread sullo stesso file, collaudi sulla proposta 1 (§6) | **Non coperto dal modello:** sono regole di lavoro, già in REGOLE §2 e §6 |

## 5. Scaletta (I-36)

1. Regole del grafo (questo file). **Fatto il 21/12.**
2. Cos'è un nodo, cos'è una scheda, foglie statiche e dinamiche (§1). **Fatto il 21/12.**
3. JSON del sito di oggi, dai clic veri. **Prima versione il 21/12**, a livello di famiglie (ristoranti ×12…).
4. Misure. **Prima versione il 21/12** (`misure.txt`).
5. 10 archi rivisti a mano. Il 21/12 ne sono stati cliccati davvero 55 in locale, non sul sito online: sul sito online, giovedì.
6. Problemi per il 24 (`problemi.md`). **Fatto il 21/12**; si correggono solo se Claudio lo decide, dopo le priorità del regalo.
7. Modello per la piattaforma: dopo Natale.
