# La giornata (I-30, I-31): cosa fa, cosa ha trovato (24/12/2026 sera)

Pezzo 2 delle fasi di [VERIFICA_END_TO_END.md](VERIFICA_END_TO_END.md) §6, costruito dopo il sì di Claudio delle 20:02 (D-54). Codice e formato in `modello/giornata/` (LEGGIMI.md). **Il sito e `trip.yaml` non sono stati toccati.**

## 1. Come funziona

Nella giornata si scrivono **durate, soste e vincoli** («alle 20:00», «tra le partenze delle 10, 13 e 16»). Il calcolo aggiunge la strada, dà gli orari e controlla:

| Regola | Cosa trova |
|---|---|
| G1 Tempo | Un vuoto oltre 60 minuti, un ritardo, una cosa di cui non si sa la durata |
| G2 Spazio | Si riparte da dove si è arrivati e si finisce dove si dorme |
| G3 Tratta | Una strada senza misura |
| G4 Giro diviso | Un giro che dopo pranzo sparisce o riprende dal posto sbagliato; minuti dei pezzi che non fanno il giro intero (oltre il 10%) |
| G5 Pasti | Un pasto che manca, che non dice dove, fuori orario, o senza alternativa nel giorno di chiusura |
| G6 Traccia | Un giro senza GPX, un sentiero senza mappa |
| G8 Vincoli | Partenza persa, posto chiuso quel giorno |

**G7 (i testi che si scrivono da soli) non è fatta:** tocca le pagine, sta nella fase 4.
Un dato che manca esce come «manca il dato», mai come «va bene».

## 2. Le 22 giornate dei Sibillini

`node modello/giornata/confronta.js --tutto`. Sono 19 diverse più 3 che si ripetono; `lento:1` ha un orario suo e si calcola a parte, quindi le calcolate sono 20.

**Orari** (dopo le correzioni V26–V28). 77 confrontati con il sito: 46 sono vincoli scritti, 13 vengono da durate ricavate dal sito stesso e non provano niente. **I 18 calcolati davvero tornano:** 16 entro 5 minuti, gli altri due a 10 e 15.

**Trovato sul sito, com'era la sera del 24/12.** I quattro pomeriggi, il giro n. 1 e il pranzo d'arrivo sono corretti (V26–V28, D-56); resta il mercoledì del Tipico. Le correzioni proposte: [PROPOSTA_CORREZIONI_SITO.md](PROPOSTA_CORREZIONI_SITO.md).

| Cosa | Dove |
|---|---|
| Pomeriggio senza niente di scritto fino a cena | Fiastra (17:30–19:41), Castelluccio e Forca di Presta (16:38–19:50), Giro n. 4 (17:00–19:52), Rafting e Forca Canapine (18:30–19:50) |
| Giro n. 1: «fino a Castelluccio sono 39 km, circa un'ora» non torna con il giro intero di 108 km e 2 h 31. Tolto il ritorno (7 + 45,4 km, 9 + 59 minuti) resterebbero circa 56 km e 1 h 23 | Giornata «Giro in moto n. 1». **Quale dei due numeri è sbagliato non lo so:** va rimisurato su Google Maps |
| Mercoledì a pranzo una sola scheda, ed è chiusa. **Corretto dopo una prova sul sito:** per Sienti'n può, con la data messa, il promemoria del viaggio manda già da Brancaleone, con telefono e «Portami lì». Resta il Tipico: il promemoria dice «è chiuso» e basta | Ristorante Tipico, in «Cascia, Roccaporena e casa» |
| «Poi un pranzo veloce»: non dice dove | Arrivo e Monte Abuzzago |

**Dati che mancano nella base dati** (non errori del sito):
- 6 tratte, che servono 9 volte in 8 giornate: Norcia → Castelluccio (dal pranzo d'arrivo), Gaia → Norcia, Norcia → Preci, Castelluccio → Norcia, Roccaporena → Cascia, Visso → La Filanda. Finché mancano valgono 0 minuti, quindi gli orari subito dopo sono ottimisti;
- quanto durano le visite: Norcia, lo Scoglio, la basilica, Sant'Eutizio, Visso, la foto a Forca di Presta;
- a che ora aprono 7 ristoranti: Granaro, Castoro, Sienti'n può, Casette, Tipico, Filanda, Tavernetta. La Taverna e il Laghetto hanno orari che cambiano con la stagione.

## 3. Prove

- `node modello/giornata/prove.js`: 27 su 27. Una giornata sana passa; rotta apposta, si trova. Dentro ci sono due bug veri: il pomeriggio che mancava e il giro che spariva dopo pranzo.
- `node modello/verifica/prove.js`: 18 su 18. Il viaggio inventato (traghetto, due gruppi, notte in treno) ora passa per questo stesso codice.

## 4. Scelte tecniche di Claude (D-50)

| Scelta | Scartata | Perché | Come si torna indietro |
|---|---|---|---|
| Dati nuovi in `sibillini_giornate.yaml`, accanto a `trip.yaml` | Scriverli dentro `trip.yaml` | Il sito si genera da lì, e dove tenere i dati (A, B, C) è una scelta di Claudio ancora aperta | Spostarli: il calcolo riceve oggetti, non file |
| Un riposo senza durata arriva fino al momento dopo | Scrivere i minuti | Nessuno sa quanto dura un riposo; se si sposta il cammino si adegua | Scrivere `durata` |
| Una visita senza durata è «manca il dato» | Trattarla come un riposo | Nasconderebbe cinque ore a Norcia | `fino_al_prossimo: true` |
| La tratta di un posto vale per tutto il paese | Una tratta per ogni ristorante | Castelluccio → Mamma Ida sono due passi | Togliere il paese in `paesi` |
| Soglie: vuoto 60 minuti, pranzo 12:00–14:30, cena 19:00–21:30, pasto 90 minuti, giro 10% | — | **Sono mie**, tranne i 60 minuti già proposti in §8.1. Le cambia Claudio | `soglie` nel catalogo |

## 5. Limiti

- L'andata del giro n. 1 (83 minuti) è ricavata per differenza, non misurata.
- Due orari non si confrontano perché manca un dato: la vasca delle 17:00 di `lento:2` e la partenza delle 14:00 di `extra:5`.
- Le regole fra un giorno e l'altro (fatica, doppioni, «Per domani», neve) sono la fase 3.
- La stagione non si guarda: la Taverna a dicembre apre solo nel fine settimana, e il calcolo non lo sa.
- Non calcola fusi orari, traffico e meteo.
