# RECAP del sito di Walter e Manola (repository walter-manola-giftrip)

Questo file racconta il lavoro fatto **su questo repository**, cioè il sito pubblicato.
Il RECAP generale del progetto Giftrip (con il piano alla sezione 9) è `docs/RECAP.md` nel repository GIFTRIP: questo lo completa, non lo sostituisce.
Le regole stanno in [REGOLE.md](REGOLE.md), una per riga, con data e fonte. Le funzioni da conservare, con il controllo che le prova, sono alla sezione 5 di REGOLE.md.

## 1. Com'è fatto

- `index.html` (radice) è il sito vero, pubblicato da GitHub Pages su https://cldgermani.github.io/walter-manola-giftrip/.
- `anteprima/index.html` è la copia su cui si lavora e che si mostra a Claudio: https://cldgermani.github.io/walter-manola-giftrip/anteprima/.
- Le due copie differiscono solo per `const SITE=…` (l'indirizzo da cui partono link, QR ed email). La copia la fa `tools/pubblica.sh`.
- Il sito è un solo file HTML (circa 530 KB), con le immagini accanto. Niente build: ogni modifica è una sostituzione esatta e contata.

## 2. Il metodo: registro, collaudo, pubblicazione

1. **Leggere** CLAUDE.md, poi docs/REGOLE.md.
2. **Backup** del file prima di ogni modifica (`backup/` è escluso da git; i backup di lavoro stanno anche in `/mnt/project-files/pubblicazione_19dic/`).
3. **Modificare l'anteprima** con sostituzioni su stringhe esatte (`assert s.count(a)==1`), poi `node --check` su ogni script.
4. **Collaudo**: `bash tools/collaudo.sh anteprima`. Prova, su telefono (Pixel 7) e PC:
   - `collaudo_schede.js`: schede uniche, ogni nome si apre, ogni link interno porta dove deve, circolo «Indietro», pagina del viaggio di tutte e 4 le proposte, copilota viola e presente, «Al PC», bussola del copilota;
   - `funzioni.js`: le 64 funzioni da conservare (`funzioni_base.json`);
   - `coerenza.js`: 425 aperture di schede, la scheda è identica ovunque si apra;
   - `thist.js`, `tuser.js`: copilota e storia dei viaggi, uso reale;
   - `collaudo_indietro.js`: «Indietro» tra due schede, 75 volte;
   - `stampa_viaggio.js`: la pagina del viaggio stampa in al massimo 5 pagine, 4 proposte × PC e telefono.
   Se fallisce un solo controllo, **non si pubblica**. Il collaudo dura circa 20 minuti: si lancia in background e si aspetta l'esito.
5. **Prima e dopo**: schermate PC e telefono del sito vero (prima) e dell'anteprima (dopo), mostrate a Claudio.
6. **Pubblicazione**: `bash tools/pubblica.sh` (backup della radice, collaudo dell'anteprima, copia con l'indirizzo giusto, collaudo della radice, e se fallisce rimette il backup), poi commit e push su `main`.
7. **Verifica online**: si aspetta che GitHub Pages aggiorni e si rilancia `node tools/collaudo_schede.js https://cldgermani.github.io/walter-manola-giftrip/index.html`.
8. **Tag** della versione pubblicata: `pub-AAAAMMGG-nome`, spinto su GitHub. Per tornare indietro: `git checkout <tag> -- index.html`.

## 3. Il lavoro del 19/12/2026

In ordine, tutto pubblicato e collaudato:

- **Scheda unica dei ristoranti** (12), aperta uguale da ogni punto: A tavola, finestre delle proposte, giornate, programma, compositore, promemoria, pagina del viaggio. Foto dei piatti con autore e licenza, «Da ordinare», «Perché piace», «La critica», l'alternativa cliccabile.
- **Circolo delle schede**: da una scheda se ne apre un'altra, «← Indietro» torna alla precedente, poi alla pagina nello stesso punto.
- **«📤 Portatela con voi»** nella pagina del viaggio: QR, link, email e WhatsApp come bozze, salvarla sul telefono. Sul telefono anche «💻 Dal telefono al PC».
- **«💻 Al PC»** nel menu del telefono, che porta al riquadro «Mandatevi il link» (email e copia). La striscia fissa in basso del sito vecchio è stata tolta dal pacchetto grafico: questo è il suo sostituto.
- **Stampa della pagina del viaggio in 5 pagine** (il sito vecchio ne stampava 16).
- **Pacchetto grafico** (proposte approvate da Claudio), applicato per ultimo.
- **Copilota viola**: il viola è il colore del copilota e di tutto ciò che parla con lui. La riga del copilota sta in ogni scheda, finestra di proposta, giornata del compositore e della pagina del viaggio, con consigli concreti presi solo dai dati del sito; se non ha niente da dire, «mi annoio un po' 😄». Collegamenti nei due sensi.
- **Bussola del copilota**: più grande nel copilota (62 px sul PC, 68 ridotto a icona) e la stessa bussola viola in alto a sinistra di ogni pannello del copilota, su PC e telefono.
- **Registro delle regole** (docs/REGOLE.md) e **collaudo unico** (tools/collaudo.sh) che blocca la pubblicazione.
- **Giro completo (sera del 19/12)**: tutte le sezioni e schede guardate su PC 1440 e 1920 e sul telefono (Pixel 7), corretto tutto in una sola pubblicazione:
  - nomi delle proposte uguali ovunque, «Proposta N · nome» (chip «Lo trovate in», conferme, schede);
  - liste di «Quando andare» con lo stesso nome delle schede; «Sentieri alti» e «Giri in moto in quota» portano alla sezione, non a una scheda sola;
  - «Il periodo giusto / Meglio di no» uguali per schede dello stesso tipo (tabella unica delle stagioni, presa dai testi del sito: giri e luoghi in quota no da novembre ad aprile; sentieri da giugno a settembre); prima il giro 3 non aveva periodo e Pilato diceva «agosto»;
  - niente «Altri 1 collegati»;
  - bussola 🧭 su ogni bottone e link viola che parla con il copilota; ciò che non parla con lui non è più viola (verde);
  - bordi del copilota viola a 3 px; le cose segnate da gialle a viola.
  - Collaudo: sezione 8 di tools/collaudo_schede.js controlla bottone per bottone la bussola, i nomi, le stagioni, i collegati e i bordi.
  - Due miglioramenti «di mio», approvati da Claudio e pubblicati: sul PC le schede di A tavola e dei Luoghi senza buchi bianchi (i bottoni seguono il testo), e in «Dove mangerete» il voto non va a capo da solo. Stile `<style id="di-mio">`. Nella sezione «Dove prenotare» i bottoni restano allineati in fondo: lì i buchi sono piccoli (al massimo 150 px) e l'allineamento in griglia è voluto.

Commit su main: 2b9dcc9 (pubblicazione), a79c74c (collaudo su tutte e 4 le proposte), f7753e2 (bussola). Backup della versione pubblicata: commit f7753e2 su main e copia completa in `/mnt/project-files/pubblicazione_19dic/versione_pubblicata_f7753e2/`. Il tag `pub-20261219-bussola` esiste solo in locale: la creazione del tag su GitHub è stata bloccata e va approvata.

## 3b. La base dati (19/12/2026 notte)

- **Una sola fonte**: `trips/sibillini/trip.yaml`, nel modello logico Giftrip a 31 entità. I dati del sito (29 blocchi: ristoranti, luoghi, giri, sentieri, giornate, proposte, «Per domani»…) **non si scrivono più nell'HTML**: si scrivono lì e si rigenerano.
- **Come si genera**: `python3 tools/dati/correzioni.py /tmp/trip0.yaml trips/sibillini/trip.yaml` (applica le correzioni registrate alla versione 1 estratta dal sito: codici K, V, T, ognuno con cosa, perché e fonte, in `registro_modifiche` in fondo alla base dati) → `python3 tools/dati/genera.py trips/sibillini/trip.yaml --json gen.json` → `node tools/dati/scrivi.js anteprima/index.html gen.json --scrivi` (riscrive solo i blocchi che cambiano) e `--controlla` (fallisce se un blocco è diverso).
- **Segnaposti** nei testi: `{{km0:…}}`, `{{minuti:…}}`, `{{guida:giro-n}}`, `{{kmgiro:giro-n}}`, `{{chiuso:…}}`, `{{giro:…}}`: un numero cambiato nella base dati cambia ovunque.
- **Verifiche** (19/12/2026, Google Maps e Komoot dal browser del PC di Claudio, Wikimedia Commons): 22 percorsi da FonteAntica, i 4 giri sui punti del loro GPX, voti e chiusure dei 14 ristoranti, voti di 7 luoghi e 5 tappe, i 7 sentieri, autore e licenza delle 33 foto. Ogni lettura ha `fonte`, `letto_il`, `stato`. Regola di tolleranza: km al decimo; i minuti restano se la differenza è al massimo 2 (cambiano col traffico).
- **Controlli nuovi nel collaudo**: «dati del sito = base dati» e `tools/controlli_dati.js` (link a nome intero, copilota sul momento giusto, chiusure contro la data, frasi doppie, nomi dei giri, «Dove mangerete»), su 4 proposte × 4 giorni e sul compositore con date, telefono e PC.
- **Il riepilogo PDF** si aggiorna con `riepilogo_dati.py` (sostituzioni contate nel PDF, stesso carattere Outfit); il generatore originale stava su un'altra macchina. Le mappe dei giri con `mappe_etichette.py`. Gli script di costruzione sono in `/home/user/work/patch/` e copiati in `/mnt/project-files/pubblicazione_19dic/coerenza/`.

## 3c. I 350 test d'uso (20/12/2026 notte)

- Il controllore ha provato l'anteprima a5785c9 come Walter e Manola (telefono Pixel 7 e PC): 261 passano, 43 in parte, 40 no. Esito in `/mnt/project-files/controllo_giro1/ESITO_350_TEST_a5785c9.md`.
- Correzioni (patch `t350.py` nel build, `copilota.js`, `riepilogo_dati.py`, base dati V12): un nome solo per giornata; giornate riconosciute dalla chiave (`data-k`); Norcia 12 km · 19 min ovunque e Gaia 25 min (tolleranza dei minuti applicata davvero); tabella di «Dove siete» scritta dalle tratte; cantieri e restauri nel riquadro del compositore; «Torna alla pagina completa» carica il viaggio del link se il compositore è vuoto; giorno e data nelle finestre delle giornate; promemoria del viaggio in ordine di orario con partenze e sentieri a lettera; pallini di «Dove prenotare» solo sul posto scelto («alternativa» sugli altri); «Lo trovate in» con i luoghi da cui passano i giri (dal percorso della scheda); «Proposta N · nome» ovunque; copilota con minuscola dopo i due punti, punteggiatura del 🚧, parcheggio di Forca di Presta nei weekend d'estate; calendario con orari nella descrizione e virgole giuste; WhatsApp di FonteAntica con la bozza; stampa di una scheda aperta in 2 pagine invece di 46; PDF senza «Sviluppa il programma» e senza la promessa della schermata Home.

## 4. Errori da non ripetere (dettaglio tecnico; l'elenco breve è in REGOLE.md §6)

- **Pila delle schede**: aprire una scheda nuova spingeva nella pila quella vecchia anche quando non c'entrava; l'osservatore che gestisce la pila è asincrono, quindi un flag «quiet» non serviva (si usa un contatore `skipN`); l'evento `close` arriva in ritardo dopo una riapertura (si ignora se la finestra è aperta).
- **Variabili non globali**: il copilota leggeva `R` e `DMN` che erano locali → esposte come `window.__R` e `window.__DMN`. Prima di usare un dato da un altro script, verificare che sia raggiungibile.
- **`!important` contro `[hidden]`**: una regola grafica con `display:flex!important` faceva ricomparire il copilota dove era nascosto apposta.
- **Collaudo che non prova quello che dice**: provava solo la proposta 1 perché chiudeva la conferma invece di confermare. Un collaudo che passa va anche letto: cosa ha provato davvero?
- **Il DOM non è quello del file**: il JavaScript sposta gli elementi (il copilota nel menu del PC finisce dopo il riepilogo), quindi un selettore come `#cpd ~ #cpx` può non valere mai. Le regole si provano nella pagina viva, non leggendo l'HTML.
- **Supporre la struttura**: «Componete il vostro viaggio» è un `h3`, non un `h2`. Prima di agganciarsi a un elemento, si guarda com'è davvero.
- **Toccare uno script mentre il collaudo gira**: il collaudo legge i file mentre gira; si modifica solo a collaudo finito.
- **Un'ondata di miglioramenti ne toglie un altro**: il pacchetto grafico ha tolto la striscia «apritelo dal PC» e il viola del copilota. Ogni pubblicazione si confronta con l'elenco delle funzioni da conservare.

## 5. Cosa resta aperto

- Claudio rilegge il sito con calma (20/12).
- Il RECAP generale nel repository GIFTRIP va allineato con questo file: da qui quel repository non è raggiungibile.
