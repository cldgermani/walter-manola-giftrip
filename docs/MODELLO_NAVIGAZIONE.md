# Modello logico di Giftrip: navigazione, dati e regole (v1, 21/12/2026; §8 e §9 aggiunti il 24/12/2026, da approvare; revisione e controllo automatico la sera del 24/12, §2, §3, §4, §6, §10)

**Obiettivo (Claudio, 21/12 19:31, D-40).** Un modello matematico, logico e funzionale, riapplicabile, che mescola strutture dati e teoria dei grafi. Prende come casi di riferimento **tutti i problemi avuti sul sito dei Sibillini**, li impedisce per costruzione e fa da base per Giftrip. Il sito dei Sibillini è il primo caso a cui si applica. La sezione 6 dice, problema per problema, quale regola lo impedisce e quale problema nessuna regola copre ancora.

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

**Revisione del 24/12.** Mancavano due archi e una definizione, e senza di loro il controllo automatico non può giudicare:

| Arco | Da → a | Cosa si deve scrivere |
|---|---|---|
| **va** | V/S → V | un link nel testo che porta a una vista fuori dal menu (per esempio dal compositore alla pagina del viaggio) |
| **comando** | V/S → V | un bottone che cambia il viaggio o chiude la scheda («Facciamo questo viaggio», «Apri il copilota»): dove porta la vista e se si vede un effetto |

«A parte» vuol dire **il sito resta com'era**, non per forza «scheda nuova»: telefono, email e file scaricati non aprono una scheda e vanno bene lo stesso.
Una **conferma** (Svuota, Annulla) è una finestra di passaggio, non una scheda: non parla di una cosa e non ha un indirizzo.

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
  *Precedenza (24/12):* R3 vuole che Indietro torni a chi ha aperto la scheda, R8 che una scheda già aperta non si riapra. Se Pila = (…, s, …, u) e da u si va a s, vince R8: la pila si accorcia fino a s, e dopo Indietro(s) resta quello di prima.
- **R9 Copie in linea.** Se una cosa è anche scritta per intero dentro una vista (per esempio i giri a fisarmonica in «In moto»), quella copia è generata dalla stessa fonte della scheda: un testo, due presentazioni.

- **R10 Effetto** (approvata da Claudio il 24/12, D-53). Ogni arco, percorso, cambia qualcosa che si vede. Un clic senza effetto è un errore anche se il link è giusto.
- **R11 Legami nei due sensi** (approvata da Claudio il 24/12, D-53). Se la scheda di una cosa a rimanda a una cosa b di genere diverso, anche b rimanda ad a. Il legame si scrive una volta nei dati e le due schede lo leggono. Tra cose dello stesso genere (un ristorante e la sua alternativa) il senso unico è ammesso.

**«Foglia» (precisazione).** §1 chiama la scheda «foglia di contenuto», ma una scheda ha uscite. Nel grafo le foglie vere, con grado di uscita 0, sono solo i nodi E.

## 4. Misure da calcolare (script sul JSON)

**Dal 24/12 le calcola `modello/navigazione/controlla.js`**, su qualunque grafo scritto nel formato di `modello/navigazione/LEGGIMI.md`. Dà tre esiti: rispettata, violata, non verificabile (manca il dato). L'ultimo non vale mai come «rispettata».

Visita in ampiezza da r (R1, R2), visita all'indietro verso r (R3), componenti fortemente connesse (R3), nodi V/S con uscita 0 (R4), archi verso E con apertura «sostituisce» (R4), cose con più di una scheda (R5), entrate non dichiarate (R6), nodi senza indirizzo (R7), nodi raggiungibili da un solo punto (fragili: se si toglie quel link, spariscono).

## 5. Gli altri livelli del modello (oltre la navigazione)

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

## 6. Casi di riferimento: i problemi avuti e la regola che li impedisce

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
| Giornate con buchi tra pranzo e cena, distanze senza punto di partenza (§6) | G1 + G2 + G3 (§8.1, proposta del 24/12) |
| «Partiamo da questo» che accende tutto (n. 48); comandi che non dicono dove portano | T (comando = σ → σ′ con vista dichiarata) |
| QR che dà 404 (n. 33); telefono con la versione vecchia (n. 10, 42) | R7 sul QR come indirizzo; per la versione serve I-34 (versione visibile): **solo in parte coperto** |
| «Anche senza rete» promesso e non vero (§6) | D7 (§8.2, proposta del 24/12): ogni promessa è un'asserzione legata a una prova |
| **Dal 21 al 24/12** | |
| «Collegati» che mancano: Forca di Presta non rimandava al giro n. 1 (V19); oggi Mamma Ida non rimanda a giri, sentieri e feste che la citano | R11 (nuova). Prima nessuna regola lo copriva |
| «Dove prenotare ↓» che sul PC non fa niente | R10 (nuova) |
| Mamma Ida → Taverna → Mamma Ida: servono tre Indietro (misurato il 24/12) | R8, con la precedenza su R3 |
| Guida viola che ripeteva l'introduzione delle quattro proposte | R5, letta anche dentro una vista: il controllo non lo vede, serve l'occhio |
| Pranzo al sacco scritto solo in «Per domani»; giro che spariva dopo pranzo | G5 e G4 (§8.1) |
| Percorso Kneipp senza fonte; frase di «Carolina» non trovata; «nessuna scadenza» del rafting non scritta sul coupon | D4 |
| Cantiere del Bove, nome di Mamma Ida su Google Maps: veri a suo tempo, poi cambiati | D5, estesa ai nomi scritti da altri |
| Sauna «piccolo extra», strada sterrata taciuta | **Non coperto:** D4 controlla quello che c'è scritto, non quello che manca. Serve un elenco di domande per tipo di scheda (alloggio: prezzo degli extra, strada d'arrivo) |
| Foto di FonteAntica senza permesso | **Coperto a metà:** serve che «permesso» sia un campo del fatto-foto, obbligatorio come la fonte |
| Tempi in auto presentati «in moto» | D3 non basta: la tratta deve dire anche il mezzo con cui è stata misurata |
| Voucher e codice del rafting leggibili nella storia del repository | D8, estesa: vale per tutta la storia, non solo per l'ultima versione |
| `correzioni.py` che non riparte più | **Non coperto:** serve una regola «la base dati si ricostruisce da zero, e il collaudo lo prova» |
| Cinque test fermi perché cercavano il copilota sul telefono | F1: i test si leggono dallo stesso elenco delle funzioni, per dispositivo. Oggi l'elenco non dice il dispositivo |
| Tabella del 21/12: «`#apri-…` non apre nulla». Il 24/12 online apre le quattro proposte, anche alla prima visita | **Errore di misura, o cambiato nel frattempo: non lo so.** Ogni misura porta data, dispositivo e modo, e si rifà prima di usarla |
| Schede «asettiche», pagina ibrida, rosa invece di rosso, PDF brutto (n. 18, 21, 32, 35, 46) | **Non coperto:** sono giudizi di gusto. Il modello può solo imporre un controllo con gli occhi (REGOLE §0) |
| Refusi e frasi (lettera, «ve lo siate goduto», n. 40) | **Non coperto:** rilettura |
| Errori di metodo: sostituzioni troppo larghe, due thread sullo stesso file, collaudi sulla proposta 1 (§6) | **Non coperto dal modello:** sono regole di lavoro, già in REGOLE §2 e §6 |

### Esito della revisione (24/12 sera)

- **Reggono:** R1, R2, R4, R5, R6, R7, R9 e i livelli T, P, Σ. Nessun bug dal 21 al 24/12 le smentisce.
- **Si contraddicevano:** R3 e R8 (ora c'è la precedenza); «foglia» in §1 e in R4; «a parte» intesa come scheda nuova, che avrebbe condannato telefono e file.
- **Mancavano:** R10 e R11, aggiunte; per i dati, le quattro voci segnate sopra (omissioni, permesso delle foto, mezzo della misura, ricostruibilità), **non ancora scritte come regole**.
- **Limite:** il grafo vede collegamenti, non testi né gusto. E il telefono è un secondo grafo (Dev2), mai misurato.

## 7. Scaletta (I-36)

1. Regole del grafo (questo file). **Fatto il 21/12.**
2. Cos'è un nodo, cos'è una scheda, foglie statiche e dinamiche (§1). **Fatto il 21/12.**
3. JSON del sito di oggi, dai clic veri. **Prima versione il 21/12**, a livello di famiglie (ristoranti ×12…).
4. Misure. **Prima versione il 21/12** (`misure.txt`).
5. 10 archi rivisti a mano. Il 21/12 ne sono stati cliccati davvero 55 in locale, non sul sito online: sul sito online, giovedì. **Fatto il 24/12 sera, solo guardando:** tutte le 38 schede aperte, 55 indirizzi, 241 link esterni contati, Indietro provato su 8 percorsi (`modello/navigazione/misura/`).
6. Problemi per il 24 (`problemi.md`). **Fatto il 21/12**; si correggono solo se Claudio lo decide, dopo le priorità del regalo.
7. Modello per la piattaforma: **proposta scritta il 24/12** (§8 livelli mancanti, §9 struttura dati); aspetta la scelta di Claudio. **Navigazione: fatta il 24/12 sera** in `modello/navigazione/` (formato, controllo, generatore, prove).

## 8. I tre livelli che mancavano (24/12/2026) · PROPOSTA, aspetta l'ok di Claudio

Sono il dettaglio dei livelli D e P di §5 e il livello nuovo G. Le misure vengono dalla base dati di oggi (`trips/sibillini/trip.yaml`, 22 giornate, 99 momenti), contate il 24/12 con `/mnt/project-files/documenti_24dic/misura_giornate.py` (esito accanto, `.txt`). Il sito non è stato toccato.

### 8.1 G · La giornata (I-30, I-31)

> **24/12 sera:** questa sezione è corretta dalla verifica da capo a fondo (orari calcolati, regole persona per persona, più basi, orari di apertura): [VERIFICA_END_TO_END.md](VERIFICA_END_TO_END.md) §3 e §4, approvata da Claudio (D-54). Dove le due pagine non coincidono vale quella. **Costruita la sera stessa:** [MODELLO_GIORNATA.md](MODELLO_GIORNATA.md).

Una giornata è una sequenza ordinata di momenti g = (m₁ … mₙ). Un momento è

**m = (inizio, fine, tipo, mezzo, da, a, rif, tappe)**

dove tipo ∈ {spostamento, attività, pasto, riposo, avviso}, «da» e «a» sono posizioni, «rif» è la scheda (nodo S del grafo di navigazione) e «tappe» è la parte di giro coperta. Gli avvisi non occupano tempo e non contano nelle regole G1 e G2.

- **G1 Tempo.** I momenti sono in ordine e non si accavallano: fine(mᵢ) ≤ inizio(mᵢ₊₁). Un intervallo libero più lungo di β è un buco, a meno che non sia un momento «riposo» scritto. β è un parametro: propongo 60 minuti, lo sceglie Claudio.
- **G2 Spazio.** a(mᵢ) = da(mᵢ₊₁): si riparte da dove si è arrivati. La giornata piena comincia e finisce alla base; quella di arrivo finisce alla base; quella di partenza comincia alla base.
- **G3 Tratta.** Se da(m) ≠ a(m), esiste una tratta verificata (o la traccia del giro o del sentiero) e fine − inizio ≥ i suoi minuti.
- **G4 Giro diviso.** Se un giro è spezzato dal pranzo, le tappe dei pezzi, messe in fila, danno tutte le tappe del giro, una volta sola.
- **G5 Pasti.** Ogni giornata piena ha pranzo e cena; ogni pasto ha una scheda o è «al sacco». Per ogni giorno della settimana almeno un'opzione è aperta, e l'opzione è un rimando, non una frase.
- **G6 Traccia.** Ogni giro ha il suo GPX, ogni sentiero la mappa o il GPX.
- **G7 Testo.** Orari, km, minuti e nomi si scrivono da soli dai campi; a mano resta solo la frase di colore, senza misure.
- **G8 Vincoli esterni.** Un orario imposto da altri (partenze del rafting, chiusure) sta nella scheda; il momento lo sceglie tra quelli permessi.

**Dove siamo oggi:**

| Regola | Misura sulla base dati | Cosa vuol dire |
|---|---|---|
| G1 | 82 momenti su 99 hanno un'ora precisa, **0 hanno una fine o una durata**; le ore precise sono tutte in ordine | I buchi oggi non si possono calcolare: li trova solo chi rilegge |
| G2, G3 | **0 momenti con «da» e «a»**; 22 tratte, 19 delle quali partono da casa. 19 coppie diverse di posti consecutivi non hanno una tratta | Molte sono nello stesso paese (Castelluccio → Mamma Ida), dove basta la regola «stesso paese = a piedi»; altre no (Casette → Granaro, Sienti'n può → Castoro) |
| G5 | 3 pranzi hanno una sola scheda, chiusa un giorno a settimana (`cime:1` e `moto:1` il mercoledì, `moto:3` il mercoledì) | L'alternativa c'è, ma scritta nel testo: chi legge è avvisato, un programma no |
| G7 | 20 misure scritte a mano nei testi, in 17 momenti (per esempio «121 km» in `moto:1`, «92 km» in `extra:2`) | Non dico che siano sbagliate: dico che, se cambia il giro, restano ferme |

### 8.2 D · Un fatto, una fonte

D1–D3 di §5 restano. Un **fatto** è f = (entità, campo, valore, unità, fonte, letto_il, scade_il, stato), con stato ∈ {verificato, da riverificare, conteso}. La coppia (entità, campo) è la chiave: due fatti con la stessa chiave sono un errore (D1).

Tutto il resto è una funzione dei fatti: **testo = φ(fatti)**. Le dipendenze formano un grafo **senza cicli** (fatto → valore calcolato → testo → pagina, PDF, volantino): se cambia un fatto si sa esattamente cosa va rigenerato e riprovato.

- **D4 Provenienza.** Niente si pubblica senza fonte e data di lettura; un dato «conteso» non si pubblica come certo.
- **D5 Scadenza.** Ogni fatto che invecchia (orari, chiusure, prezzi, cantieri) ha «scade_il». Un viaggio non si consegna con fatti scaduti; dopo, la scadenza genera l'elenco da ricontrollare (I-42).
- **D6 Lo stato si calcola.** Lo stato di una scheda è quello del suo fatto messo peggio, mai scritto a mano.
- **D7 Promesse.** Ogni promessa del sito («funziona senza rete», «orari verificati») è un'asserzione legata a una prova o a un insieme di fatti: se la prova manca o fallisce, la frase non si pubblica. Chiude il caso «Anche senza rete» di §6.
- **D8 Segreti.** Codici, voucher e password non sono fatti pubblicabili: hanno un tipo a parte, che il generatore rifiuta di scrivere in chiaro.

**Dove siamo oggi:** le 22 tratte hanno tutte la fonte e la data. «scade_il» è nel modello logico del 19/12 ma nella base dati non compare **mai**. **30 schede su 34 hanno ancora lo stato «da_riverificare»** scritto dalla prima estrazione, anche se il 19/12 molti loro dati sono stati riletti: è il caso che D6 evita, e finché non si sistema l'etichetta non dice se una scheda è a posto.

### 8.3 P · Spazio: niente coperto

P1–P3 di §5 dicono cosa; qui come si misura. Una configurazione è c = (dispositivo, larghezza, vista o scheda aperta, stato dei pannelli). Per ogni comando k e ogni configurazione c:

- **P1 Niente coperto.** Portato k in vista, il punto al centro di k deve appartenere a k, e non a qualcosa che gli sta sopra. È una prova sola, uguale per tutti i comandi, ed è fatta per trovare casi come il copilota sopra i bottoni del 21/12.
- **P2 Si tocca.** La zona da toccare è almeno 44 × 44 px sul telefono e 24 × 24 sul PC (proposta mia, da confermare).
- **P4 Non esce.** La pagina non è mai più larga dello schermo, e nessun testo ne copre un altro.
- **P5 Quota fissa.** La somma degli elementi fissi non supera una quota q dell'altezza. Propongo il 15% sul telefono: il 21/12 il copilota ne occupava il 42%.

Le configurazioni non sono tutte le combinazioni: si prendono le larghezze dove la pagina cambia (360, 411, 760, 761, 1100, 1280, 1366, 1536) e, per ognuna, ogni vista e ogni tipo di scheda una volta. Il gusto resta fuori: si guarda con gli occhi (§6).

**Dove siamo oggi:** non misurato. `tools/collaudo_visivo.js` copre una parte di P4 (scritte sovrapposte nelle giornate, a tre larghezze); P1 come scritta qui non è in nessuno script di `tools/` (cercato il 24/12).

## 9. La struttura dati: tre varianti · SCELTA IL 25/12 (D-57)

> **25/12:** Claudio ha scelto un database SQLite con un programma Python, in un repository privato, con i siti che leggono una copia fissa ([DECISIONI.md](DECISIONI.md) D-57). Il consiglio B qui sotto è superato; il testo resta come storia. Le tabelle si progettano solo dopo la logica (D-58).

Punto di partenza già deciso: il catalogo per zona, con il viaggio consegnato come fotografia (D-20), e Supabase per i viaggi della piattaforma (D-19). Resta da scegliere **dove vivono catalogo e regole**. La taglia di oggi è piccola: 34 schede, 40 posizioni, 22 tratte, 22 giornate.

| | A · Un file per viaggio | B · Catalogo in file, fotografia compilata | C · Tutto in un database |
|---|---|---|---|
| Com'è | `trip.yaml` come oggi, con i campi di G e D aggiunti | Una cartella per zona, un file per scheda e per giornata; schema e regole G, D, R controllati a ogni modifica; un compilatore produce la fotografia (un JSON fermo) da cui escono sito, PDF, volantino e grafo | Le 31 entità come tabelle in Supabase; regole come vincoli e funzioni |
| Seconda zona, secondo cliente | Si copia il file: gli stessi ristoranti in due posti, contro D1 | Stesso catalogo, fotografie diverse | Stesso catalogo, righe diverse |
| Storia e ritorno indietro | Git, ma tutto in un file da oltre 5.000 righe | Git, scheda per scheda | Da costruire |
| Chi scrive | Una persona alla volta | Poche persone, con revisione | Molte persone insieme, con login |
| Regalo dei Sibillini | Nessuna migrazione | Si divide il file e si confronta il sito generato con quello di oggi: deve uscire identico | Il regalo dipenderebbe da un servizio, contro D-04, oppure servirebbe comunque una fotografia |
| Limite vero | Non è riapplicabile | Le relazioni si controllano nel compilatore, non da sole; non regge molti autori insieme | Costo e lavoro prima di avere un cliente; il piano gratuito va in pausa (da verificare, D-19) |

**Consiglio la B.** È l'unica che rispetta D1 con più viaggi senza far dipendere il regalo da un servizio, e i controlli girano prima di pubblicare, che è quello che è mancato finora. Supabase resta per lo stato dei viaggi (giornate scelte, date, segnate), come dice D-19. Si passa alla C quando più persone scrivono il catalogo nello stesso momento: lo schema è lo stesso, quindi i file si importano.

Un database a grafo l'ho scartato: con poche centinaia di nodi il grafo si costruisce in memoria dalla fotografia, senza un servizio in più.

**Come sarebbe un momento nella B** (Monte Vettore, l'andata; i valori sono quelli di oggi, tranne la fine, che oggi non è scritta):

```yaml
- tipo: spostamento
  inizio: "07:00"
  fine: "08:00"        # oggi manca: è l'inizio del momento dopo
  mezzo: moto
  da: pos-casa
  a: pos-presta        # km e minuti dalla tratta pos-casa → pos-presta
  colore: "Colazione presto: chiedetela la sera prima."
```

**Se Claudio sceglie la B, il primo passo** è una prova su una copia, senza toccare il sito: dividere `trip.yaml`, aggiungere i campi dei momenti alle 22 giornate, scrivere i controlli G1–G8 e verificare che il sito generato resti identico. Prima si stima il costo.

### Cosa deve decidere Claudio

1. ~~La struttura dati: A, B o C (consiglio B).~~ Decisa il 25/12 (D-57).
2. ~~Le soglie: buco massimo 60 minuti, zona da toccare 44 px, elementi fissi al 15% dello schermo.~~ Approvate il 25/12 (D-62).

## 10. Scelte del modello di navigazione (24/12/2026 sera, thread «Costruire il modello di navigazione a grafo»)

Scelte tecniche di Claude. Claudio ha approvato le due regole nuove, R10 e R11 (D-53); sulle altre righe non si è espresso. Si torna indietro senza toccare il sito, perché niente di questo è collegato al sito.

| Scelta | Alternative scartate | Perché | Come si torna indietro |
|---|---|---|---|
| Un grafo solo per dispositivo, con ogni scheda come nodo | Famiglie («ristoranti ×12») come il 21/12; ogni stato del sito come nodo | Con le famiglie i legami mancanti di Mamma Ida non si vedevano; con gli stati il grafo è illeggibile | Il grafo a famiglie è ancora in `/mnt/project-files/mappa_sito_21dic/` |
| «Cosa» separata dalla scheda | Riconoscere i doppioni dal nome o dal testo | Due finestre con nomi diversi parlano della stessa cosa: va scritto, non indovinato | Togliere il campo `cosa`; R5, R9 e R11 smettono di funzionare |
| Il menu è un elenco; le frecce si calcolano | 110 frecce scritte a mano, come il 21/12 | Un fatto, una fonte (D1) | Scriverle come archi «va» |
| Tre esiti, con «non verificabile» | Sì o no | Un dato che manca non è una regola rispettata | Una riga in `controlla.js` |
| R8 vince su R3 | Riaprire sopra, come fa il sito oggi | Con la pila che cresce, chi gira tra due schede non esce più | `scheda_gia_aperta: "si riapre sopra"` e togliere R8 |
| R10 e R11 nuove | Lasciarle al collaudo a occhio | Due bug veri che nessuna regola copriva | Toglierle da `controlla.js` e da §3 |
| R11 solo tra generi diversi | Sempre; mai | L'alternativa di un ristorante può essere a senso unico (sono i legami `alternativa_di` di `trip.yaml`) | Togliere il confronto sul genere |
| Il controllo riceve un oggetto, non un file | Leggere `trip.yaml`; interrogare un database | Vale con A, B e C di §9, che Claudio non ha ancora scelto | Non serve |
| JavaScript senza librerie | Python; una libreria per grafi | È la lingua dei test del sito; bastano visite in ampiezza su poche centinaia di frecce | Riscrivere un file di 110 righe |
| Un generatore, oltre al controllo | Solo il controllo | «Per costruzione» (D-40): il grafo nasce giusto. Non genera ancora pagine | Cancellare `genera.js` |

