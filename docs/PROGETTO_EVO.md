# Evo: il sito di Walter e Manola creato dal database

26/12/2026, mattina · **Proposta: la struttura aspetta l'ok di Claudio.** Niente è online e il sito di oggi non è stato toccato. Codice e prove in `/mnt/project-files/piattaforma/evo/`.
Decisioni di partenza: Evo separata, poi scambio allo stesso indirizzo (D-20261226-12); motore dentro la pagina, API più avanti (D-20261226-13); un viaggio consegnato si congela (D-20261226-14).

## 1. I quattro pezzi, e chi può toccare cosa

| Pezzo | Cos'è | Chi lo cambia |
|---|---|---|
| **Dati** | Il viaggio, letto dal database | Solo il database, dalla sua porta |
| **Guscio** | La pagina che Walter e Manola conoscono, con 30 segnaposto al posto dei dati | Chi lavora alla grafica |
| **Motore** | Orari e controlli: riceve dati e viaggio, risponde «va bene», «non va», «non lo so» | Chi lavora alle regole |
| **Pacchetto** | I tre insieme in un giorno preciso, con versione e impronta di ogni file | Nessuno: si fa una versione nuova |

**Il motore è un modulo a sé.** Una sola funzione, `controlla(dati, viaggio)`, che non legge la pagina, la rete, l'orologio o la memoria del telefono. Oggi la chiama la pagina; domani la può chiamare un server, senza riscriverla. L'aspetto degli avvisi lo decide il guscio.

## 2. Cosa è fatto, e come è provato

| Cosa | Prova |
|---|---|
| Il sito si crea dal database: 30 blocchi di dati uguali a quelli di oggi, guscio uguale carattere per carattere, stesse foto, GPX, PDF e voucher | `evo.py genera`, confronto con `index.html` di main 4a0d1f6 |
| Prova generale dello scambio: stesso indirizzo vero, servito in locale, prima il sito di oggi e poi Evo. PC e telefono emulato | `prove/prova_scambio.js`, 18 su 18 |
| Un viaggio salvato prima c'è ancora dopo; ogni giornata in ogni posto e ogni stella dei link già mandati aprono la stessa cosa; le 4 pagine `#viaggio-wm…` e il testo di tutta la pagina sono uguali | la stessa |
| Voucher: stesso file, stessa risposta a una password sbagliata. **Con la password giusta non l'ha provato nessuno:** Claude non la digita | la stessa |
| Il QR del volantino porta all'indirizzo di oggi, che non cambia | `verifica_qr.py`: 4 risoluzioni e 20 foto simulate su 20 |
| Congelare, accorgersi di un file toccato, far entrare una correzione sola | `prove/prova_congelato.py`, 13 su 13 |
| Il collaudo del sito, lanciato su Evo | I 18 controlli di `tools/collaudo.sh`, passati tutti e 18. Lanciati in parallelo invece che in fila: `esiti/collaudo_sito_su_evo.txt` |

**Non fatto:** il motore dentro la pagina. Oggi Evo ha i dati dal database e le regole di sempre: il passo dopo è quello, e aspetta l'ok. Le prove le ha scritte chi ha scritto il codice.

## 3. Tre trappole dello scambio, trovate e chiuse

1. **I link già mandati contano le posizioni, non i nomi.** `#viaggio-wm16ej` vuol dire «la giornata 1, la 6, la 14, la 19 dell'elenco». Una giornata aggiunta in mezzo nel database aprirebbe un altro viaggio, senza nessun errore. Lo stesso per le stelle: basta un ristorante in più. Ora ogni viaggio porta un **contratto dei link**: se l'elenco cambia, il sito non si crea.
2. **La memoria del telefono è in comune fra tutte le pagine dello stesso dominio.** Un Evo di prova avrebbe letto e sovrascritto i viaggi veri. In prova usa un cassetto suo (`evo:`); allo scambio torna a quello di oggi (`ant:`).
3. **Il sito di oggi non si apre senza rete** (D-11), ed Evo per ora nemmeno. A pagina già aperta invece si ricalcola senza rete, provato. Per aprirla da zero in montagna serve un pezzo in più (service worker), che può lasciare ai telefoni una versione vecchia: lo proporrei dopo lo scambio, provato a parte.

## 4. Il motore contro le regole di oggi

Tutti i 1.728 viaggi che si possono scrivere (1.276 la pagina li lascia comporre), più 58 viaggi con 8 date ciascuno. Il motore è quello di `controlli_tra_giorni_20261226/`, con le sue proposte 1 e 3 applicate su una copia: nel database vero non sono entrate.

| Regola | Esito |
|---|---|
| Rafting che manca · due giorni faticosi di fila | Uguali su 1.276 viaggi |
| Neve | Uguale su 464 prove con la data |
| **Stessa attività due volte** | **Il motore ne perde 22.** Il giro n. 3 sta intero in «Giro in moto n. 3» e in parte in «Rafting e Forca Canapine»: V3 guarda solo l'attività principale. Oggi la pagina lo vieta. **Va corretto il motore prima di usarlo** |
| Stesso ristorante due volte | Il motore ne vede 32 in più, tutti Mamma Ida a pranzo il giorno 3 e il 4. Uno è la Proposta 1 · Il classico |
| Giornate vicine nello stesso posto | 143 in più (Vettore e Lago di Pilato partono tutti e due da Forca di Presta) |
| Riposo fra sera e mattina | 56 in più, sempre la sera prima del Lago di Pilato, che parte alle 6:31. Per esempio dopo «Rafting e Forca Canapine» si finisce alle 21:40: 8 ore e 51, la soglia è 9 |
| Finire a piedi o in moto prima del buio | 62 in più: 47 a gennaio, 15 a ottobre (il Monte Abuzzago dell'ultimo giorno finisce mezz'ora prima del tramonto, il margine è 30 minuti) |

**Cosa mostrerei a Walter e Manola:** quello che mostrano oggi, più riposo e buio, che sono utili e oggi mancano. Gli altri sono consigli, e i «non lo so» del catalogo sono lavoro nostro: restano nel resoconto di chi cura il viaggio.

## 5. Come si congela, e come entra una correzione sola

Il pacchetto contiene `sito/` (quello che si pubblica), `sorgente/` (dati, guscio, contratto dei link **e i programmi di quel giorno**) e `VERSIONE.json`. Si rifà identico senza il database e senza la piattaforma.

Quando un dato vero cambia: prima si corregge nel database, poi

```
python3 evo.py diverso PACCHETTO DB wm-sibillini         cosa è cambiato nel frattempo, senza toccare niente
python3 evo.py riporta PACCHETTO DB wm-sibillini NUOVO --versione 1.0.1 --solo schede/r-castoro/contatti/telefono --perche "..."
```

Entra solo il campo nominato. Provato: cambiati due telefoni nel database e chiesto uno solo, la pagina nuova è quella vecchia con quel numero diverso e nient'altro. La versione di prima resta. Prima di pubblicare: prima e dopo, e ok di Claudio.

**Limiti:** il riepilogo in PDF e il volantino non nascono dal database, quindi una correzione che li tocca va fatta anche lì. Nel guscio restano scritti a mano la tabella «Dove siete» (6 distanze), tre telefoni, i cartelli del Monte Bove e di Sant'Eutizio e 9 giornate nominate nel codice degli avvisi: vanno portati fra i dati insieme al motore, altrimenti il divieto sul Bove si corregge in due posti.

## 6. Dove sta il viaggio congelato: tre strade

L'indirizzo e il QR dipendono dal nome del repository, `walter-manola-giftrip`: quello non si tocca in nessuna delle tre.

| | Come | Pro | Contro |
|---|---|---|---|
| **A, consigliata** | Questo repository tiene solo il viaggio consegnato. Gli sviluppi vanno in un repository nuovo e **privato** `giftrip`, già previsto da D-57 | Chi sviluppa non ha sotto mano il sito: non lo può rompere per sbaglio. Le regole di lavoro e il catalogo smettono di essere pubblici | Un trasloco dei documenti, una volta. Le sessioni devono aprire il repository giusto |
| B | Stesso repository, il sito pubblicato da un ramo suo | Nessun trasloco | Un push sul ramo sbagliato cambia il sito; tutto resta pubblico |
| C | Tutto com'è, con una copia di sicurezza per versione | Zero lavoro | Non congela: permette solo di rimediare dopo |

Con A i prossimi regali hanno ognuno il suo repository, con lo stesso pacchetto. **Per tornare indietro da A** si riportano i documenti qui: il sito non se ne accorge.

## 7. I passi

1. ~~Evo pari al sito di oggi, scambio provato, congelamento provato~~ (26/12).
2. **Con l'ok:** motore nella pagina. Si traduce in JavaScript, si corregge V3, e la traduzione passa solo se dà le stesse risposte del programma di oggi su tutti i viaggi del §4. Poi prende il posto delle regole scritte nella pagina, stessa grafica.
3. Entrano i dati corretti nel frattempo (il divieto sul Monte Bove, D-20261226-10).
4. **Con un ok a parte:** Evo a un indirizzo di prova; Claudio lo usa da telefono e PC per qualche giorno.
5. **Con un altro ok:** scambio. Prima collaudo e copia del sito di oggi; dopo, le stesse prove online. Si torna indietro rimettendo la copia.
6. Pacchetto 1.0.0 sigillato.

## 8. Scelte tecniche di Claude (D-50)

| Scelta | Scartata | Perché | Come si torna indietro |
|---|---|---|---|
| Il guscio si ricava dalla pagina di oggi | Riscrivere la pagina | Walter e Manola ritrovano la stessa, e il confronto è esatto | Il sito di oggi resta su main |
| Un motore solo, in JavaScript; il programma in Python resta come esame finché serve | Due motori, uno per la pagina e uno per il catalogo | Due copie delle stesse regole prima o poi dicono cose diverse | Python c'è ancora |
| Le correzioni entrano per campo | Rigenerare tutto dal database | Porterebbe dentro anche il resto | `genera` fa la versione intera |
| Il codice di Evo sta nei file del progetto, non qui | Metterlo nel repository pubblico | Dipende dalla scelta del §6 | Si copia |
