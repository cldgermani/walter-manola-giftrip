# Modello logico della navigazione (v1, 21/12/2026)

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

## 5. Scaletta (I-36)

1. Regole del grafo (questo file). **Fatto il 21/12.**
2. Cos'è un nodo, cos'è una scheda, foglie statiche e dinamiche (§1). **Fatto il 21/12.**
3. JSON del sito di oggi, dai clic veri. **Prima versione il 21/12**, a livello di famiglie (ristoranti ×12…).
4. Misure. **Prima versione il 21/12** (`misure.txt`).
5. 10 archi rivisti a mano. Il 21/12 ne sono stati cliccati davvero 55 in locale, non sul sito online: sul sito online, giovedì.
6. Problemi per il 24 (`problemi.md`). **Fatto il 21/12**; si correggono solo se Claudio lo decide, dopo le priorità del regalo.
7. Modello per la piattaforma: dopo Natale.
