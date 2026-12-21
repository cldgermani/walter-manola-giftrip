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

## 3d. Le decisioni del 20/12/2026 (giorno)

Tutto deciso con Claudio; la regola è anche in REGOLE.md quando vale per sempre.

- **Filtri del compositore**: ogni filtro mostra solo il suo tipo, come «⭐ Solo le segnate»; più filtri insieme si sommano; restano salvati (chiave `f2`). Ok di Claudio.
- **«Quando andare»** resta com'è. **«Meglio di no»** solo dove serve davvero: Castelluccio e Forca di Presta (neve sulle strade in quota da novembre ad aprile); i paesi aperti tutto l'anno non lo hanno.
- **Senza rete il sito non funziona** e il testo lo dice («Senza segnale»: si salva il PDF sul telefono). Il service worker per l'uso offline è rinviato: scelta di Claudio («va bene così per ora»).
- **Iconcine delle giornate (versione B)**: accanto al titolo di ogni giornata, tra parentesi, 🏍️ giro in moto, 🥾 a piedi, 🛶 rafting, 🌿 sosta nella natura, 🏛️ borgo da visitare. Niente 🍝: sarebbe stata in tutte le 22 giornate. Si calcolano in `genera.py` dai rimandi dei momenti e dal `genere` (natura o borgo) di luoghi e giri, scritto nella base dati (V13); il blocco nella pagina è `window.GICO`. Leggenda di una riga sopra il compositore e in ogni proposta. 🏛️ vuol dire borgo: Forca di Presta e il Lago di Fiastra hanno 🌿 anche nelle schede e in «Quando andare». La targhetta «🛶 rafting» delle schede del compositore è tolta (ripeteva l'icona). Il PDF resta senza icone.
- **Bussola 🧭**: sui bottoni del copilota sì, nei filtri del compositore no (anche «⭐ Solo le segnate»). Il collaudo salta `.cft`.
- **Giro in moto n. 3, sosta pranzo** (V14): divisa per ora di partenza. «Se partite la mattina», come la giornata in più: a Castelluccio, Mamma Ida oppure la Taverna. «Se partite dopo pranzo», come la Proposta 3 · In sella, giorno 2: a Norcia, Sienti'n può. La nota del mercoledì dice cosa fare nei due casi. Controllati tutti i giri e i sentieri: era l'unico caso con ristoranti diversi tra scheda e giornata. Le opzioni di una sosta pranzo ora possono avere gruppi `quando` (patch `pranzo.py`).
- **Bottoni del copilota che cambiano il viaggio** («Componete voi per noi», «Mettila nel giorno N», anche dalla barra in basso del telefono): prima una finestra dice cosa cambia, giorno per giorno («al posto di…» se il giorno era già scelto); con «Sì» si fa, la pagina va a «Il vostro viaggio» e compare «↩ Annulla», che sparisce appena cambiate altro. Patch `auto.py`.
- **Cosa viene dalla base dati e cosa no**: dalla base dati i 30 blocchi di dati (ristoranti, luoghi, giri, sentieri, giornate, proposte, «Per domani», periodi, iconcine…) e la tabella di «Dove siete». Non dalla base dati: lo scheletro della pagina, le frasi del copilota, i contatti, i testi dei rischi (RISK), il PDF (si corregge per sostituzione con `riepilogo_dati.py`) e le immagini delle mappe.

### Punti aperti, detti chiari

- **Norcia (12 km · 19 min) e il Castoro (10 min)**: i numeri sono quelli letti su Google Maps il 19/12 (giro V1), con la regola di tolleranza applicata il 20/12. Dopo quella scelta non li ho rimisurati.
- **Foto dei piatti**: nella base dati sono 18, tutte con autore e licenza scritti. Il 19/12 ho riletto su Wikimedia Commons le 33 foto del registro (V11) e ho trovato la fonte delle 4 foto dei piatti senza link. Però la base dati non dice, foto per foto, quali piatti sono stati riletti. Finché non c'è questo campo, non posso dire che tutte e 18 sono verificate.
- **Etichette delle versioni**: da questo ambiente GitHub rifiuta l'invio delle etichette (`pub-AAAAMMGG-…`). Per tornare indietro si usano i commit sul ramo main: base dati e 350 test `b94647e`, iconcine `a2cc825`, sosta pranzo del giro 3 e conferma del copilota `b368ce1`.
- **Voucher in chiaro sul sito pubblico**: il repository su GitHub è pubblico. Il codice del rafting e i due PDF dei voucher sono sul sito e nella cronologia git, e lì restano anche se li togliamo dal sito. Claudio ha chiesto un pannello unico «I vostri due voucher» con password, con i file cifrati (AES-GCM, chiave PBKDF2 dalla password) e aperti nel browser: la prova è pronta su una copia, da pubblicare solo con il suo ok. La protezione vera resta chiedere a Gaia di cambiare o intestare il codice.

## 3e. Il rilascio unico del 20/12/2026 (sera, in anteprima)

Scelto da Claudio sulle copie di prova (screenshot in `/mnt/project-files/proposte_20dic/`). Nel build è un solo passo dopo `voucher2.py`: `rilascio20/rilascio20.py`, con `regalo.py`, `sostituzioni.json` e `coda.html` nella stessa cartella (copia in `coerenza/script/`).

- **Il regalo, tre bottoni**: «💌 Il regalo» (lettera, poi il pacco che apre la locandina), «🧭 Come si usa» (i tre passi e, dentro le schede di FonteAntica e del rafting, i dettagli della casa, della sauna, del ritrovo, cosa portare e le recensioni, a scomparsa), «🔒 Voucher» (password e download). Bottoni avanti e indietro tra le parti. Spunta «Non mostrare più la lettera»: le volte dopo resta solo la fascia dei tre bottoni (chiave `rg-min`). Le due schede grandi del regalo restano nella pagina, nascoste: le usano la finestra della proposta, la pagina del viaggio e la finestra che si apre dai link `#gift-…`.
- **Compositore**: fasce alternate bianco e viola chiaro; schede di altezza uguale; avvisi su una riga che si apre al tocco; dentro ogni giorno righe per tipo con l'icona grande a sinistra (🛶 Rafting, 🏍️ In moto, 🥾 A piedi, 🏛️ Borghi e visite, 🔀 Giornate miste = almeno due tra rafting, moto e piedi); le righe con una sola giornata la mostrano distesa su PC; nessuna giornata nascosta, ognuna in una riga sola.
- **Riga ⭐ sempre in cima a ogni giorno**: le giornate con le cose segnate; nella loro riga di tipo restano, in grigio chiaro, con «⭐ già nelle vostre segnate» (Vedi e Scegli funzionano). Vuota: un invito (lungo nel giorno 1, corto negli altri); se le segnate non sono in quel giorno, lo dice. Con «⭐ Solo le segnate» niente grigie né copie.
- **«Come funziona»** sopra il compositore: due modi (giornate già pronte, oppure partire da quello che vi piace), un sentiero o un giro in un giorno solo, «sono solo consigli».
- **Finestra della proposta**: la giornata a tutta larghezza; le prenotazioni in una barra a destra che si apre con la linguetta viola verticale «🧭 Prenotazioni» (col numero) e si chiude con la linguetta, Esc o un clic fuori; uguale sul telefono.
- **Copilota**: «👉 Per il giorno N vi suggerisco …» con il perché in una riga, preso solo dai fattori veri del punteggio (avvisi che la scelta aggiunge, diversa dai giorni vicini, proposta o giornata in più), più «Vedi la giornata» e «Mettila nel giorno N». Ogni sua azione che cambia il viaggio porta la vista al giorno cambiato e lo evidenzia (sul telefono al riepilogo «Il vostro viaggio»). Con cose segnate il bottone è «Componete con le vostre ⭐» e dopo dice in quali giorni sono finite le ⭐.
- **Giro doppio**: un sentiero o un giro in moto già in un giorno rende non sceglibili le altre giornate che lo contengono («Giro in moto n. 3 è già nel giorno 2»), come il secondo rafting; vale anche per il suggerimento e per «Componete». Oggi l'unico caso nei dati è il giro 3 (Rafting e Forca Canapine / Giro in moto n. 3).
- **Controlli**: `funzioni.js` passa a 66 (al posto di «barra voucher»: «tre bottoni» e «righe per tipo e riga ⭐ in cima»).
- Fuori dal rilascio, per scelta di Claudio: righe più larghe sugli schermi grandi, ☆ sulla giornata intera, il «perché» più ricco e le combinazioni rimaste (vedi IDEE_SVILUPPO.md).

### Il giro di feedback del 20/12 sera (in anteprima, ok di Claudio sui confronti)

Ogni pezzo è un file a sé in `rilascio20/`, applicato da `rilascio20.py` (backup `.bak*` accanto). Confronti prima/dopo in `/mnt/project-files/proposte_20dic/confronto/` (01–08, portatile, desktop e telefono).

- **Pergamena** (`regalo.py`): la lettera sta dentro la locandina, sotto «Ecco il vostro regalo», come pergamena con due fiocchi rossi e due campanelle dorate (SVG); sotto la parte pratica. Tolta la seconda firma in fondo alla locandina (resta quella della lettera).
- **Passo 3 di «Come si usa» del regalo**: «Fatto. Ora il viaggio» con tre riquadri (🧩 giornate pronte, ⭐ preferite, 🧭 copilota) e «Scegliete il vostro viaggio ›».
- **«Come si usa» del programma** (`come_si_usa.py`): due strade da mescolare, il copilota sempre a portata, e un esempio in 4 passi per strada, scelto con «Partite da: ⭐ quello che vi piace / 🧩 una giornata pronta» (radio + `:has`, niente JavaScript). Le frasi del copilota negli esempi sono quelle vere (provate da `casi_uso.js`): se cambia il copilota, cambia l'esempio.
- **Riquadro del compositore** accorciato a tre righe brevi.
- **Zona del copilota** (`copilota_zona.py`, 20/12 tardi, al posto di `come_si_usa.py`, che resta solo per il CSS degli esempi): «Come si usa» e il passo 3 del regalo diventano lo stesso componente `zona()`: riquadro viola, bordo 3 px, bussola grande in cima che parla in prima persona, due bande parallele di 3 passi («Partite da quello che vi piace» / «da una giornata pronta») e il passo 4 comune. Versione piena con gli esempi veri, versione breve nel regalo. Niente più scelta a schede. Corretto anche il quadrato scuro attorno alla bussola ridotta sul telefono (`#cpd.cpd-min{border:0!important}`). Provato da `casi_uso.js`.
- **Come si usa racconta tutto il viaggio** (20/12 tardi): striscia G1–G4 in ogni passo delle due bande (giorno scelto ✓, appena scelto pieno, gli altri «?»), passo 4 con la pagina del viaggio protagonista (link, email, PDF, «fatene due o tre»); il viaggio d'esempio finale (classico:0, classico:2, classico:1, classico:3) è verificato: il copilota dice «il viaggio torna». Sul telefono gli esempi delle bande non si mostrano (telefono = consultazione).
- **Condividi** (`viaggi_cond.py`): «📤 Condividi» su ogni viaggio salvato (finestra con il link della sua pagina, email in bozza, Apritela, Salvate il PDF = apre la pagina e lancia la stampa, Copia il link); in «Condividete il viaggio» anche email e PDF. La bozza di email dice come avere il PDF.
- **Proporzioni PC** (`proporzioni.py`): da 1280 px colonna sinistra clamp(380px, 27vw, 560px) e caratteri del copilota ×1,12–1,28; se l'altezza è fino a 900 px il menu va su due colonne; da 2200 px tutto ×1,3 (da 3000 ×1,48) e contenuto fino a 2300/2700 px; la bussola del copilota cresce con i caratteri. Sotto i 1280 px non cambia niente.
- **Bussola ridotta sul telefono**: mentre si scorre diventa quasi trasparente e non si tocca; si ferma → torna.
- **Programma e giornata al PC (21/12, `programma_pc.py`)**: «🧭 Prenotazioni» anche nella testata viola del programma, accanto a «Indietro»; la linguetta e il cassetto stanno dentro il riquadro (prima la linguetta era sul bordo dello schermo); il programma usa tutta la larghezza; da 1280 px la giornata è larga fino a 1080 px (prima 720).
- **Il mezzo di ogni momento (21/12, V18 + `mezzo.py`)**: nella base dati `mezzo: moto | sentiero | paese | rafting` (pasti, riposo e avvisi non ce l'hanno); `genera.py` lo scrive come quinto elemento del momento; il sito lo mostra sotto l'orario (🏍️ in moto, 🥾 trekking, 🚶 a piedi, 🛶 rafting) con attributo + CSS, così il testo dell'orario che legge il copilota non cambia; c'è anche nella pagina stampata e nell'elenco breve del compositore.
- **Pomeriggio (V16)**: Monte Vettore e Cima del Lago hanno le 15:00 «Di nuovo in moto: a casa, sauna e vasca calda». **Forca di Presta nel giro n. 1 (V17)**: «sosta», da Castelluccio, 7 km e 9 minuti. **Schede dei luoghi (V19)**: rimandano a tutti i giri che ci passano; in «Collegati» prima i giri («🏍️ I giri in moto che ci passano»), poi «🥾 A piedi, qui intorno».
- **Passata del 21/12 sulle giornate (V20-V23)**: giro n. 2 in giornata, alle 14:30 «Di nuovo in moto: il resto del giro n. 2»; Proposte 2 e 3 giorno 1 con la sauna delle 18 dopo il giro n. 1; Lago di Pilato e Monte Bove con «Pranzo al sacco, sul sentiero»; un'icona su ogni momento (anche 🍽️ a tavola, 🥪 al sacco, 🏡 a casa, ⚠️ attenzione). `passata21.py`: colonna dell'orario che cresce con i caratteri, «GPX per il navigatore» diventa «⬇️ Scarica il GPX», «Dove siete» tra 1101 e 1199 px non esce dallo schermo, «Anteprima · versione del …» in fondo al menu (solo nell'anteprima). `link_viaggio.py`: «🔒 I vostri due voucher» dalla pagina del viaggio porta ai voucher (prima non faceva nulla); Indietro torna alla pagina del viaggio.
- **Collaudo come lo vede una persona (`tools/collaudo_visivo.js`, nel collaudo)**: clic su ogni link interno di pagina del viaggio e programma (PC e telefono), colonna dell'orario contro il testo in tutte le giornate a 3 larghezze, ogni bottone GPX cliccato con download vero, un'icona per ogni momento. In `casi_uso.js`: link di un viaggio aperto in un browser pulito (composizione e pagina del viaggio), anche un link della versione del 20/12.
- **Una spunta sola per pacco e lettera (21/12, `lettera.py`)**: «Non mostrare più questa apertura» sul pacco vale anche per la lettera. La prima volta si vedono pacco e lettera; dal refresh la sezione «Il regalo» è chiusa a fisarmonica, con i tre bottoni che la aprono e richiudono. Togliendo la spunta sotto la lettera tornano tutti e due. Prova: `tools/collaudo_lettera.js` (nel collaudo).
- **Link unico e proposta B (21/12, `link_unico.py`, `salva_b.py`, scelta di Claudio)**: si mostra e si manda un link solo, quello della pagina del viaggio (`#viaggio-wm…`): in vacanza è la pagina tascabile, «✏️ Modificate il viaggio» riapre giornate, data e ⭐. La lettura dei link non è cambiata: i `#wm…` già mandati si aprono come prima. Dopo «Salva» il copilota propone Email, WhatsApp e Copia il link e di salvarlo tra i preferiti; se c'erano altri viaggi salvati dice «Mandatevelo di nuovo: vale sempre l’ultimo link». Su un browser senza viaggi ricorda di aprire il link della posta o dei preferiti. In «Come si usa» il riquadro «Come non perdere il viaggio». Il sito non sa chi lo usa: niente nomi nei suggerimenti. Prove: `tools/collaudo_salva.js`, `tools/casi_uso.js` (link unico e link vecchi).
- **Voucher in immagine (21/12, `voucher_img.py` + `cifra_voucher.py`)**: nel pannello «I vostri voucher» due immagini piccole, ognuna col suo bottone sopra (affiancate sul PC, una sotto l'altra sotto i 620 px); toccando l'immagine si scarica il PDF. L'immagine di FonteAntica (pagina 1 del PDF, 827×1170) è nel file cifrato, campo `fonteimg`. voucher.bin rifatto con la password vera letta da stdin, verificato decifrando: 4 file identici agli originali, password sbagliata rifiutata. Prove con password di prova: 22 su 22 (immagini, 4 download veri, «Dimentica la password»).
- **Guida col copilota (21/12, `guida_cpz.py`)**: il riquadro sopra le quattro proposte («Toccate un giorno», «Facciamo questo viaggio», «Partiamo da questo») sta nel componente `.cpz` del copilota, con bussola e fumetto. Ricerca automatica degli altri riquadri di guida fuori dal componente nella pagina: nessuno; da decidere con Claudio «Come si usa» del regalo (passi 1 e 2 fuori dal componente).
- **Durata del collaudo (21/12)**: con le prove nuove supera i 30 minuti. Va lanciato staccato (`setsid nohup bash tools/collaudo.sh anteprima > file 2>&1 &`), altrimenti l'ambiente lo ferma a metà; il 21/12 è successo e ho completato solo le prove mancanti, tutte superate.
- **Pubblicazione del 21/12 (commit 45f5997)**: voucher in immagine sotto password, link unico, salvare e mandarsi il viaggio, una spunta per pacco e lettera, guida delle quattro proposte nel copilota. Collaudo completo su anteprima e radice, poi online: schede, casi d'uso 191/191 con i link vecchi, lettera, salvare, torna. Tolti dalla radice i voucher in chiaro (404 online), **ma restano nella storia di git**. Il tag `pub-20261221-voucher-linkunico` esiste solo in locale: da qui GitHub rifiuta push e creazione dei tag. Copia della versione pubblicata in `/mnt/project-files/pubblicazione_19dic/versione_pubblicata_45f5997/`.
- **Guide richiudibili e «Quando andare» richiudibile (21/12, `guida_chiudi.py`, solo anteprima)**: i riquadri `.cpz` («Come si usa», passo 3 del regalo, quattro proposte) si chiudono toccando la bussola o «Riduci ▴»; «Quando andare» si chiude con lo stesso bottone (chiusa restano titolo, introduzione e consiglio). Stato in `localStorage` `wm_cpz`, classi `cz-…` su `<html>`, così regge i ridisegni. Il menu (PC e telefono), il bottone della prima schermata, i link `#quando` nel testo e l'indirizzo `…#quando` la riaprono da soli; la finestra che si apre dai link nel testo mostra sempre l'anno intero. La bussola oscilla con l'animazione `cpb` del copilota solo nelle prime 3 visite e mai con «riduci animazioni». Prove: `tools/collaudo_guide.js`, `tools/collaudo_quando.js`, entrambe nel collaudo. Errore mio trovato dal collaudo delle schede: i bottoni «Riduci» erano viola senza bussola (regola: il viola è del copilota). Ora sono grigi nelle guide e verdi in «Quando andare».
- **Quattro proposte senza guida doppia (21/12 pomeriggio, ok di Claudio)**: la guida viola «Come si usano le quattro proposte» ripeteva il testo d'introduzione ed è stata tolta (`guida_cpz.py`). Sotto il testo resta una riga `.pp6line` con «Toccate un giorno», la legenda delle icone e la nota sui voti, presa dalle schede come prima. Giro di prova su menu e tendine (`/tmp` sweep): PC 31 tendine su 31 visibili, telefono 20 su 20 visibili (14 sono in schede chiuse del regalo), 3 + 15 bottoni apri/chiudi, 8 voci di menu su 8 per lato, nessun errore.
- **Codice del rafting nei file di lavoro (21/12)**: era ancora in chiaro in `tools/dati/correzioni.py`, `tools/dati/migra.py` e `trips/sibillini/trip_v1_dal_sito.yaml` (repository pubblico). Sostituito con `[codice]`. Resta nella storia di git finché non si fa la pulizia (script in `/mnt/project-files/pulizia_storia/`).
- **«Modificate il viaggio» dalla pagina del viaggio (21/12, `vm_back.py`)**: passa dalla stessa funzione del link `#wm…`: se sul dispositivo c'è già un viaggio diverso chiede («Vi hanno mandato un viaggio»), altrimenti carica giornate, data e ⭐ del link. Prima teneva il viaggio del dispositivo senza dire niente. Prova: `tools/collaudo_torna.js`. Errore mio da non ripetere: avevo segnalato una perdita di dati vista con un viaggio di prova con un codice di giornata inesistente (`cime:0`); le prove si fanno solo con codici presi da `__CMP.OPT`.
- **Volantino da stampare**: `/mnt/project-files/da_stampare/Volantino_Walter_Manola_DA_STAMPARE.pdf` (versione approvata il 19/12). Il QR, letto dal PDF il 21/12, apre https://cldgermani.github.io/walter-manola-giftrip/. Non contiene dati del viaggio.
- **Condividete il viaggio** (`condividi.py`): un solo bottone nel copilota; una finestra con «Per sceglierlo insieme» (link `#wm…`, QR sul PC, «Mandatelo…» col menu del telefono dove c'è) e «Per la vacanza» (pagina `#viaggio-wm…`: «Apritela» o copia il link). I link sono gli stessi di prima. «Apritela» chiude la finestra e aspetta il ritorno della storia prima di cambiare l'indirizzo, se no l'Indietro della finestra annullava la pagina.
- **Copilota** (`giorni_cop.py`): «vedi» accanto a «cambia» su ogni giorno scelto (apre la giornata); a viaggio completo «📞 Prenotazioni e programma, ora per ora», che apre il programma del vostro viaggio con il copilota delle prenotazioni. Prima, sul PC, quel programma non aveva un bottone visibile (`#cmpgo`/`#cmpbg` stanno nel riquadro nascosto sul PC); sul telefono c'era «Sviluppa». Nel pannello: «I ristoranti del vostro viaggio» (prima diceva «di questa proposta» anche per il viaggio composto).
- **⭐ nel copilota** (`stella_orari.py`): nella scheda aperta in finestra il bottone «☆ Segna per il viaggio» sta nella riga del copilota in fondo (che non si chiude mai) e non più nel corpo; nelle liste della pagina resta dov'è. Nella giornata e nel programma ora per ora il copilota propone solo le attività principali di quella giornata (sentieri e giri in moto), prese dai dati (`__CMP.oacts`), non da cosa c'è sullo schermo; i ristoranti e i luoghi si segnano dalla loro scheda. Il bottone della riga usa sempre il bottone unico della pagina, quindi stato e salvataggio sono uno solo.
- **Orari**: sotto ogni ora precisa (7:00, 13:45…) 🌅 mattina (prima delle 12), ☀️ pomeriggio (12–17:59), 🌙 sera (dalle 18). «Entro le 14» e simili restano senza.
- **Bordo nero delle finestre** (era il bordo predefinito di `<dialog>`): tolto (`dialog.pdlg{border:0}`).
- **Indietro** (`indietro.py`), la causa vera: l'osservatore che segue apertura e chiusura delle finestre arriva dopo che `popping` è già tornato falso. Una chiusura fatta dal tasto indietro sembrava fatta a mano e faceva un `history.back()` in più. Così giornata → scheda → Indietro chiudeva anche la giornata, e col tasto indietro del telefono, dopo due finestre, si usciva dal sito. Ora la finestra chiusa dal tasto indietro porta un segno (`data-gxpop`) e i ritorni provocati da noi si ignorano (`selfBack`). Esc in una scheda aperta da un'altra scheda torna a quella di prima. Il programma ora per ora (`#pov`, che non è una `<dialog>`) ora ha la sua voce nella storia: il tasto indietro lo chiude invece di uscire dal sito.
- **Test nuovi**: `tools/casi_uso.js`, dentro il collaudo. Su PC e telefono, con bottone, Esc e tasto indietro: giornata → scheda → scheda dentro la scheda e ritorno, Luoghi → scheda, programma → scheda, «vedi», Condividete. Poi il copilota che segue la giornata mentre si scorre (Claudio: «queste cose le adoro»), mattina/pomeriggio/sera, la ⭐ nella giornata e nella scheda, i due esempi di «Come si usa» rifatti davvero, prenotazioni, link «insieme» aperto su un altro telefono, «Apritela». Infine le strade incrociate: proposta caricata, cambiata con una ⭐, «Partiamo da questo» sopra un viaggio già fatto (salva il vecchio, tiene le ⭐).

### Le chiavi salvate sul dispositivo (localStorage)

Non si rinominano. Se cambia un formato, serve una migrazione. Nell'anteprima ogni chiave ha davanti `ant:`.

| Chiave | Cosa tiene | Formato |
|---|---|---|
| `wm_viaggio` | viaggio composto, data, filtri | JSON `{s:[4 chiavi di giornata o null], d:"AAAA-MM-GG" o "", f2:[4 elenchi di tipi]}` |
| `wm_segnati` | cose segnate | JSON, elenco di id (`tk-…`, `giro-…`, `r-…`, `pl-…`) |
| `wm_storia` | viaggi salvati | JSON, elenco |
| `wm_cpd` | copilota aperto o ridotto | `on` / `min` |
| `wm-vk` | chiave del voucher (mai la password) | JSON `{s: sale base64, k: chiave base64}` |
| `gx-open` | pacco già scartato | `1` |
| `gs-mai` | non mostrare più il regalo a schermo intero | `1` |
| `rg-min` | non mostrare più la lettera: solo i tre bottoni | `1` |
| `gx-vc` | (vecchia) voucher chiusi | `1`, si cancella con «Ricomincia» |

## 4. Errori da non ripetere (dettaglio tecnico; l'elenco breve è in REGOLE.md §6)

- **Pila delle schede**: aprire una scheda nuova spingeva nella pila quella vecchia anche quando non c'entrava; l'osservatore che gestisce la pila è asincrono, quindi un flag «quiet» non serviva (si usa un contatore `skipN`); l'evento `close` arriva in ritardo dopo una riapertura (si ignora se la finestra è aperta).
- **Variabili non globali**: il copilota leggeva `R` e `DMN` che erano locali → esposte come `window.__R` e `window.__DMN`. Prima di usare un dato da un altro script, verificare che sia raggiungibile.
- **`!important` contro `[hidden]`**: una regola grafica con `display:flex!important` faceva ricomparire il copilota dove era nascosto apposta.
- **Collaudo che non prova quello che dice**: provava solo la proposta 1 perché chiudeva la conferma invece di confermare. Un collaudo che passa va anche letto: cosa ha provato davvero?
- **Il DOM non è quello del file**: il JavaScript sposta gli elementi (il copilota nel menu del PC finisce dopo il riepilogo), quindi un selettore come `#cpd ~ #cpx` può non valere mai. Le regole si provano nella pagina viva, non leggendo l'HTML.
- **Supporre la struttura**: «Componete il vostro viaggio» è un `h3`, non un `h2`. Prima di agganciarsi a un elemento, si guarda com'è davvero.
- **Toccare uno script mentre il collaudo gira**: il collaudo legge i file mentre gira; si modifica solo a collaudo finito.
- **Un'ondata di miglioramenti ne toglie un altro**: il pacchetto grafico ha tolto la striscia «apritelo dal PC» e il viola del copilota. Ogni pubblicazione si confronta con l'elenco delle funzioni da conservare.

- **Un elemento nascosto «è in alto»**: il test di «Mettila nel giorno N» guardava il riepilogo del viaggio, che sul PC è nascosto; un elemento nascosto ha posizione 0 e il test passava anche se la pagina restava ferma. Prima di misurare una posizione, controllare che l'elemento si veda.
- **Un test che prova solo il caso segnalato**: il collaudo «Indietro tra due schede, 75 volte» passava, ma nessuno provava giornata → scheda, né il tasto indietro del telefono con due finestre aperte, né il programma ora per ora. Per ogni cosa toccata si provano tutte le strade (parto dall'attività, dalla giornata, dalla proposta) e i loro incroci, con tutti i modi di tornare indietro (bottone, Esc, tasto indietro).
- **Osservatori asincroni e flag sincroni**: un `MutationObserver` gira dopo; un flag messo e tolto intorno a `close()` lì è già sparito. Il segno va messo sull'elemento e tolto dall'osservatore.
- **Screenshot di pannelli fissi**: il copilota a sinistra è fisso e scorre dentro la sua colonna. Fotografato da solo o a pagina intera esce tagliato. Le immagini da mandare si fanno come vista reale dello schermo e si guardano una per una prima di mandarle.

## 5. Cosa resta aperto

- Claudio rilegge il sito con calma (20/12).
- Rilascio unico del 20/12 (3e) con il giro di feedback della sera: in anteprima; si pubblica solo con l'ok di Claudio, copiando anche `voucher.bin` e il nuovo PDF nella radice e togliendo dalla radice i tre file dei voucher in chiaro.
- Il RECAP generale nel repository GIFTRIP va allineato con questo file: da qui quel repository non è raggiungibile.
