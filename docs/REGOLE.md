# Registro delle regole di Giftrip

## REGOLA ZERO, prima di tutto il resto

> Far rispettare le regole. Una regola che nessuno controlla è solo una speranza. (1) Le regole che contano diventano passaggi obbligati, non buona volontà. (2) Ogni "fatto" dice: cosa, dove (percorso e riga, o schermata del risultato vero alle misure vere) e come è stato verificato. Senza i tre elementi è "dichiarato", non "fatto". Mai "fatto" per una cosa che succederà dopo. Nel registro "consolidata" solo con percorso e sezione verificati; altrimenti "dichiarata dal thread". (3) Verifiche a campione da fuori: Claudio o Deus Ex aprono 3 voci a caso e controllano; ogni regola saltata si registra.

21/12/2026 · Parole di Claudio, chat 21/12 19:51 (D-45).

Versione: 2026-12-26-versioning (26/12: versioning e RELEASE.md fra le letture d'avvio, D-72, e controlli fra progetti, D-73, §0; prima, 2026-12-24d, 24/12 sera: ogni scelta con alternative, motivo e ritorno, D-50, e via la stima in dollari, D-51, §0; prima, 2026-12-24c, 24/12: mai push da copie vecchie del repository, §2; prima, 2026-12-24b, 24/12: link esterni applicati al sito, §4; prima, 24/12: «per dubbi chiedi, non prendere decisioni tue» in §0, D-46; 21/12 sera: regola zero in testa, D-45; 21/12 19:50: i sei punti del metodo MANENT in §0, link esterni in §4; 21/12 19:36: le proposte strutturali le fa Claude; 21/12 sera, thread «Mappare la navigazione del sito desktop»: prima la struttura, poi si costruisce; consolidamento del registro, 21/12 sera; 21/12/2026, thread «Sistemare il copilota sul telefono»: regola numero due, coerenza con Claudio; prove dal punto di vista di chi usa il sito). Se questa riga è cambiata dall'ultima volta che l'hai letta, rileggi tutto il file.

Una regola per riga, con la data e la fonte. Le regole non si derogano: se una non si può rispettare, si dice a Claudio.
Le fonti: «Claudio» sono parole sue nel progetto; i file citati sono in GIFTRIP (CLAUDE.md, docs/RECAP.md, docs/DECISIONI.md, docs/CONTROLLO_FINALE.md).
Per aggiungere una regola: una riga nuova, in fondo alla sua sezione, con data e fonte. Non si cancella niente: una regola superata si barra e si scrive quella che la sostituisce. Quando una regola cambia, si aggiorna la riga di versione in cima.
Dal 21/12/2026 le decisioni stanno in [DECISIONI.md](DECISIONI.md) di questo repository (D-xx); il `docs/DECISIONI.md` della cartella GIFTRIP sul PC di Claudio è l'archivio del 18/12.

## 0. Avvio e registri

- 21/12/2026 · **Regola numero due: coerenza con Claudio.** Se non sono in grado di garantire quello che Claudio si aspetta, mi fermo e glielo dico subito. Non lo porto a spasso, mai: niente giri a vuoto, niente tentativi che costano crediti senza dirgli prima cosa rischiano di non dare. · Claudio, 21/12 17:31
- 21/12/2026 · **Le prove si fanno come le farebbe chi usa il sito, non a centinaia.** Il problema non sono le prove, è come si fanno. Si guardano davvero le schermate del telefono e del PC: si vede, si tocca, si capisce, non c'è niente coperto. Ogni bug trovato da Claudio diventa una prova fissa. Non si ripetono a ogni tentativo centinaia di controlli che non hanno mai trovato i bug che vede lui. Prima di lanciare un collaudo lungo si dice quanto dura e cosa costa. · Claudio, 21/12 17:46–17:47 (un collaudo da 20 minuti fermato da 5 test scritti per il copilota sul telefono, che non c'è più)
- 21/12/2026 · **Prima la struttura, poi si costruisce.** Prima di costruire qualsiasi pezzo nuovo del sito o della piattaforma, Claude propone la struttura (nodi, collegamenti, regole del modello logico di [MODELLO_NAVIGAZIONE.md](MODELLO_NAVIGAZIONE.md)); si costruisce solo dopo l'ok di Claudio. Tocca a Claude proporlo, non a Claudio ricordarlo. · Proposta del coordinatore, valida salvo un no di Claudio; Claudio, 21/12 19:25 («io mi aspetto che sia tu a dirmi queste cose»)
- 21/12/2026 · **Le proposte strutturali e il troubleshooting li fa Claude, non Claudio.** Sulla base di quello che è scritto nel progetto (PIANO_DI_LAVORO, MODELLO_NAVIGAZIONE, DECISIONI), Claude propone, con alternative e una raccomandazione; Claudio decide. Se Claude non è convinto della direzione lo dice subito e non si va avanti a vuoto. · Claudio, 21/12 19:36 («Mi aspetto di non doverlo fare più io… Se non sei convinto… me lo dici»)

**Dove va ogni cosa**

| Cosa | File | Si legge all'avvio? |
|---|---|---|
| Stato attuale, un paragrafo per filone | [HANDOVER.md](HANDOVER.md) | sì |
| Regole di lavoro | REGOLE.md (questo file) | sì |
| Numeri di versione di Sito e Piattaforma, con lo storico | [RELEASE.md](../RELEASE.md) | sì |
| Decisioni (D-xx, con stato) | [DECISIONI.md](DECISIONI.md) | solo le parti che servono |
| Idee e lavoro da fare (I-xx), anche «da ragionare» | [IDEE_SVILUPPO.md](IDEE_SVILUPPO.md) | solo le parti che servono |
| Racconto tecnico, metodo, errori | [RECAP.md](RECAP.md) | solo le parti che servono |
| Decisioni prese in chat e non ancora consolidate | `/mnt/project-files/DECISIONI_IN_ATTESA.md` (file condivisi del progetto, non nel repository) | sì, e si consolidano le voci del proprio filone |
| Storia delle decisioni consolidate | [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md) | solo le parti che servono |

Il test: **una sessione nuova, su qualunque account, capisce tutto senza leggere la chat.** Se non è così, manca qualcosa nei file.

- 21/12/2026 · **All'avvio si leggono [HANDOVER.md](HANDOVER.md) e questo file.** [DECISIONI.md](DECISIONI.md), [IDEE_SVILUPPO.md](IDEE_SVILUPPO.md) e [RECAP.md](RECAP.md) solo nelle parti che servono al compito. · Claudio, 21/12 (metodo MANENT; «Come lavoriamo»)
- 21/12/2026 · **Se non riesci a leggere HANDOVER.md o REGOLE.md, fermati e avvisa Claudio.** Non si lavora a memoria. · Claudio, 21/12 (metodo MANENT)
- 21/12/2026 · **Le decisioni si scrivono lo stesso giorno**, anche le piccole: in DECISIONI.md con numero D-xx, data, contesto, scelta, alternative scartate e fonte. Le idee nuove vanno in IDEE_SVILUPPO.md come righe I-xx, non restano in chat. · Claudio, 21/12 (Supabase, link vecchi e voucher nominativo erano rimasti solo in chat)
- 21/12/2026 · **Una scelta non è un ok.** Quando Claudio sceglie una variante, si chiede «Lo implemento?» prima di farlo. · Claudio, 21/12 (metodo MANENT)
- 21/12/2026 · **Si consolida lo stesso giorno.** È una decisione ogni volta che Claudio sceglie tra opzioni, dice sì o no, o dà un vincolo: va lo stesso giorno nei file letti all'avvio, anche se piccola. Le idee buttate lì («magari…») vanno nel backlog come riga «da ragionare», anche se non sono decise. · Claudio, 21/12 (metodo MANENT)
- 21/12/2026 · **Il coordinatore chiude la giornata.** A fine giornata confronta la chat del progetto con HANDOVER, DECISIONI e IDEE e segnala quello che manca, perché nessun thread vede le decisioni rimaste solo in chat (il punto debole che ammette anche MANENT). · Claudio, 21/12
- 21/12/2026 · **Revisione settimanale, il venerdì** (giorno confermato da Claudio il 21/12): si cercano doppioni e contraddizioni tra i file, regole e decisioni superate ma ancora citate, documenti con il contesto non aggiornato. · Claudio, 21/12 (metodo MANENT)
- 21/12/2026 · **Prima di chiudere, ogni thread aggiorna il suo paragrafo in HANDOVER.md**: dove è arrivato, cosa resta, cosa aspetta da Claudio. Così chi riparte non ha bisogno della chat. · Claudio, 21/12 (metodo MANENT)
- ~~21/12/2026 · **Registro delle decisioni in attesa.** Il coordinatore scrive ogni decisione presa in chat in [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md), su main, prima di fare altro. Ogni thread all'avvio lo legge, consolida le voci del suo filone nel file giusto (DECISIONI, REGOLE, IDEE_SVILUPPO, HANDOVER) e le sposta in «Consolidate» con il percorso completo di dove sono finite. La copia di riferimento è quella in docs/ su main; le copie nei file del progetto e sul PC sono solo rimandi. Una voce in attesa da più di un giorno si segnala a Claudio. · Claudio, 21/12 15:28 e 15:41~~ Superata dal punto 1 del metodo MANENT, qui sotto (D-43).
- 21/12/2026 · **Quando Claudio non ricorda una decisione, non gliela si chiede a vuoto.** Si propone la risposta più sensata, con il perché in una riga (per esempio: tra due decisioni in contrasto vale quella venuta dopo), e la si applica se Claudio non dice di no. A Claudio si fanno domande solo su cose che solo lui può sapere, al massimo 2 per volta, ognuna con la risposta consigliata. · Claudio, 21/12 15:49
- 24/12/2026 · **Nel dubbio si chiede, non si decide da soli.** «Vai, procedi pure, fai le cose fatte bene, per dubbi o domande chiedi, nn prendere decisioni tue». Claude propone e consiglia, sceglie Claudio. · Claudio, 24/12 11:12 (D-46)
- 24/12/2026 · **Ogni scelta di progetto si scrive con le alternative scartate, il motivo e come si torna indietro.** Vale per le scelte di Claudio (in DECISIONI.md) e per quelle tecniche di Claude (nel documento del pezzo che si sta costruendo). · Claudio, 24/12 18:04 (D-50)

**Il metodo MANENT in sei punti** (21/12/2026 · Claudio, 21/12 19:39: «vai»; D-43)

1. **Le decisioni si scrivono subito.** Prima di fare altro, il coordinatore scrive ogni decisione presa in chat in `/mnt/project-files/DECISIONI_IN_ATTESA.md` (file condivisi del progetto), sezione «In attesa»: le parole di Claudio tra virgolette e, separata, l'interpretazione. Ogni thread all'avvio legge quel file, porta le voci del suo filone nei file definitivi su main, le registra come consolidate, con il percorso completo, in [DECISIONI_IN_ATTESA.md](DECISIONI_IN_ATTESA.md) su main e le toglie dal file condiviso. Una voce in attesa da più di un giorno si segnala a Claudio.
2. **Conferma in una riga.** Per ogni decisione che cambia il prodotto, il coordinatore la ripete a Claudio in una riga e aspetta il suo sì prima di segnarla «confermata».
3. **«Fatto» solo con una prova ricontrollabile**: file e riga, esito di una prova nominata, schermata alle misure vere per ogni voce che Claudio vede. L'elenco di cosa copre il «fatto» si scrive prima.
4. **Collaudo corto: 10-15 prove d'uso**, fatte come una persona vera, su telefono e PC. Ogni bug trovato da Claudio diventa una prova fissa.
5. **Un thread = un solo risultato consegnabile**, poi si chiude; il lavoro dopo riparte in un thread nuovo con un brief di 10 righe. ~~Prima di partire si stimano i costi in dollari; se si superano, ci si ferma e si chiede.~~ Tolta il 24/12 da Claudio (D-51).
6. **Le proposte di struttura le fa Claude**, con 2-3 varianti e quella consigliata. Claudio decide.

**Versioning** (26/12/2026 · Claudio, 26/12 09:06 ora italiana; D-72)

- **[RELEASE.md](../RELEASE.md) è l'unica fonte delle versioni.** Si legge all'avvio di ogni thread; mai dire una versione a memoria. Gli altri file rimandano lì e non ripetono il numero.
- **Due prodotti, due numeri**, sempre con il nome davanti: **Sito** (lo usa la coppia) e **Piattaforma** (la usa Claudio, 0.x finché non ci crea il primo viaggio reale).
- **Il livello si sceglie con una domanda sola, che viene prima di ogni altra regola: che cosa cambia per chi lo usa?** Se chi lo usa non può accorgersene, il numero non cambia. Non contano le ore né i file toccati. In un rilascio vale il livello più alto. Documenti interni, prove e attrezzi di sviluppo da soli non cambiano il numero.
- **I quattro livelli** (non è il semver classico: «major» è la seconda cifra):
  - **versione** (2.0 → 3.0): cambia molto il modo di lavorare di chi lo usa. La struttura dei dati conta solo se lo obbliga a lavorare in modo diverso o a convertire i dati che ci ha messo;
  - **major** (2.0 → 2.1): chi lo usa può fare una cosa nuova, oppure sapere un tipo di informazione che prima non c'era in nessuna forma. Più voci dello stesso tema, da sole, non bastano;
  - **minor** (2.2 → 2.2.1): una cosa che c'era già funziona meglio, oppure c'è una voce in più di un tipo che esiste già, per esempio un'altra nota o un altro avviso;
  - **micro** (2.2.2 → 2.2.2.1): una correzione, niente di nuovo.
- **Casi dubbi:** se una cosa era falsa, rotta, vietata o ripetuta per sbaglio, correggerla è una micro; se era giusta e adesso è meglio, è una minor. Per una cosa consegnata ad altri, 1.0 è quando è nelle loro mani e funziona; se la data di consegna non è provata, si scrive «dedotta».
- **Il numero dopo:** si aumenta di 1 la parte di quel livello e si tolgono le parti alla sua destra; una parte che manca vale 0 (da 2.1, una micro è 2.1.0.1). Le parti si confrontano come numeri: 2.9 viene prima di 2.10.
- **Ogni proposta di rilascio dice:** numero attuale, livello e perché, numero dopo, che cosa cambia per chi lo usa. Claudio conferma il livello prima del rilascio; questo non è l'ok a costruire. Il numero cambia solo quando il rilascio è davvero in uso e verificato, mai quando è progettato o solo finito. Lo stesso giorno si aggiunge la riga in RELEASE.md, con data e fonte.
- **Un numero non si riusa e non si riscrive.** Se si torna indietro, la versione attuale è di nuovo quella di prima, lo storico tiene tutte e due le righe, e la correzione esce con un numero nuovo, più alto di quello ritirato.
- **Righe e registri si uniscono senza chiedere** (D-75), solo se tutte e tre le cose sono vere: il rilascio l'ha approvato Claudio; è online e verificato; la PR contiene solo la riga di RELEASE.md e i registri, e nessun file del sito cambia. Dopo l'unione si controlla che il sito online sia identico a prima. Tutto il resto, comprese le modifiche alle regole decise senza Claudio, aspetta il suo ok.

**Controlli fra progetti** (26/12/2026 · Claudio, 26/12 09:04 e 09:06 ora italiana; D-73): quando Claudio chiede di criticare o controllare il lavoro di un altro progetto, il risultato è sempre un testo da copiare e incollare lì: un blocco solo, paragrafi semplici, niente tabelle, che si capisce da solo, e che dice se quel progetto può cambiare i file o deve solo leggere e proporre.


## 1. La costituzione

- 18/12/2026 · **Non dire cazzate: onestà sempre e comunque, e spirito critico.** Se qualcosa non funziona, non è verificato o non è fatto, si dice chiaro; se un'idea di Claudio non regge, si dice. · Claudio, istruzioni del progetto
- 18/12/2026 · Il regalo non è il voucher, è l'esperienza: ogni pagina deve far venire voglia di partire. · CLAUDE.md, regola 1
- 18/12/2026 · Priorità assoluta: la vacanza di Walter e Manola. Domanda guida: «Andranno nei Sibillini e staranno bene, abbiamo pensato a tutto?». La piattaforma futura non deve mai rallentarla. · Claudio, istruzioni del progetto
- 18/12/2026 · Non inventare nulla: se un dato non si trova o non si verifica, si dice. Meglio «chiamate prima» che un orario inventato. · CLAUDE.md, regola 2
- 18/12/2026 · Ogni dato è verificato: distanze e tempi da Google Maps, voti e recensioni dalle schede vere con il numero di recensioni, ogni foto con autore e licenza. · CLAUDE.md, regola 3
- 18/12/2026 · Ogni numero ha una sola fonte, scritta una volta e letta da tutti i punti che lo usano. · CLAUDE.md, regola 9; RECAP §7
- 18/12/2026 · Niente che non funzioni alla perfezione: prima i test, poi la consegna. · CLAUDE.md, regola 4
- 18/12/2026 · Solo risultati: si mostra che si migliora e non si peggiora, con test e schermate prima e dopo, su telefono e PC. · CLAUDE.md, regola 5
- 18/12/2026 · Backup prima di ogni modifica, per tornare indietro su un singolo punto. · CLAUDE.md, regola 6
- 18/12/2026 · Niente link a forum né a siti con pop-up: solo fonti ufficiali e pulite. · CLAUDE.md, regola 7
- 18/12/2026 · Tono caldo e con un po' di ironia, mai sensi di colpa né rinfacciare; mai battute sui consigli di sicurezza. · CLAUDE.md, regola 8; DECISIONI 18/12
- 18/12/2026 · Sito e volantino dicono la stessa cosa: se cambia un dato, si avvisa Claudio e si aggiorna anche il volantino (e il riepilogo in PDF). · CLAUDE.md, regola 9
- 18/12/2026 · Sicurezza: mai digitare password o credenziali; mai mandare messaggi a nome di Claudio, solo bozze. · CLAUDE.md, regola 10
- 18/12/2026 · Leggibile e chiaro prima che completo: chi legge capisce cosa fare, dove e quando, senza studiare. · RECAP §2, regola 8
- 18/12/2026 · Si risponde in italiano e si dà del tu a Claudio. · CLAUDE.md
- 19/12/2026 · **L'utente non deve mai essere abbandonato a se stesso**: ogni schermata e ogni bottone dicono cosa succede e qual è il passo dopo; niente vicoli ciechi. Tutto è circolare: da ogni stato si torna indietro o si riparte. · Claudio, 19/12 12:19–12:20 («regola commerciale fondamentale per un buon prodotto»)

## 2. Come si lavora

- 18/12/2026 · Iniziativa piena: non si aspetta la direttiva voce per voce; si trova da soli cosa manca, si prepara su una copia completa del sito, si mostra prima e dopo e si aspetta l'ok per pubblicare. · Claudio; DECISIONI 18/12
- 18/12/2026 · Le prove si fanno sul sito completo, mai su pagine spoglie o ibride. · Claudio, istruzioni del progetto
- 18/12/2026 · Quando si corregge un problema, lo si cerca da soli in tutto il sito e nel volantino e lo si corregge ovunque. · Claudio, istruzioni del progetto
- 18/12/2026 · Ogni clic e ogni combinazione si provano prima di mostrare: i bug non li deve trovare Claudio. · Claudio, istruzioni del progetto
- 18/12/2026 · Scrivere a Claudio solo quando c'è qualcosa da vedere o da decidere, con tutti gli ok raggruppati in uno. · Claudio, istruzioni del progetto
- 18/12/2026 · Lavoro nel cloud, non sul PC di Claudio, per non generare richieste di permesso. · Claudio, istruzioni del progetto
- 18/12/2026 · Per ogni proposta si dichiara prima il rischio (basso, medio, alto) e perché. · DECISIONI 18/12
- 18/12/2026 · Le idee nuove: «subito o in lista?»; quelle in lista vanno in docs/IDEE_SVILUPPO.md e non si implementano senza il sì di Claudio. · DECISIONI 18/12
- 18/12/2026 · Sostituzioni nel codice solo su stringhe esatte e contate (assert count == 1); dopo ogni modifica JS, node --check. · CLAUDE.md; RECAP §7
- 18/12/2026 · Prefissi di classe CSS unici per componente (collisioni già successe: .cmp, .rln; il 19/12 .dsh e .gt-sh). · RECAP §7; questo thread, 19/12
- 18/12/2026 · Di ogni link si verifica la destinazione, non solo che si apra: Maps con coordinate, place_id o nome + comune + provincia. · DECISIONI 18/12 («Forca di Presta» apriva Zurigo)
- 18/12/2026 · Nessun indirizzo email nella pagina pubblica: le email partono con il destinatario vuoto. · DECISIONI 18/12
- 19/12/2026 · Eccezione: le email pubbliche di prenotazione delle strutture (FonteAntica e Gaia, nella sezione regalo) restano, perché sono contatti pubblici delle strutture. La regola vale per gli indirizzi privati. · Claudio, 19/12 («sono mail pubbliche, sono una struttura pubblica, lascia»)
- 18/12/2026 · I file .claude e .env non si committano mai con dentro segreti. · CLAUDE.md
- 19/12/2026 · Una sola mano sul file da pubblicare: quando un thread pubblica, gli altri gli passano i pacchetti e non toccano anteprima/index.html. · questo thread e il thread «Pubblicare il sito», 19/12
- 19/12/2026 · Il pacchetto grafico si applica per ultimo, sopra tutto il resto, e si ricollauda sul file che ne esce. · thread della grafica, LEGGIMI del pacchetto
- 19/12/2026 · I dati del sito si cambiano solo in trips/sibillini/trip.yaml, con una correzione registrata (codice, cosa, perché, fonte) in tools/dati/correzioni.py; il sito si rigenera e il collaudo controlla che sia uguale alla base dati. · Claudio, 19/12 («fai un cazzo di database»)
- 19/12/2026 · Km e tempi dei giri si misurano su Google Maps con gli stessi punti del file GPX, e il link «Mappa del giro» usa quei punti: quello che si legge, quello che si naviga e quello che si apre in Maps devono coincidere. · questo thread, 19/12
- 19/12/2026 · Ogni versione pubblicata ha un tag `pub-AAAAMMGG-nome` su GitHub, per tornare indietro su un punto preciso; dopo la pubblicazione si rilancia il collaudo delle schede sul sito online. · Claudio, 19/12 («consolida e pubblica»)
- 21/12/2026 · Nota sui tag: da questo ambiente GitHub rifiuta push e creazione dei tag, e su GitHub oggi non ce n'è nessuno (controllato il 21/12). Finché non si risolve, per tornare indietro si usano i commit di main citati in RECAP. · controllo del 21/12
- 19/12/2026 · **Ogni esempio vale come regola**: quando Claudio segnala un caso, si applica lo stesso ragionamento a tutte le schede e a tutte le combinazioni, non solo a quel punto. · Claudio, 19/12 08:44; requisiti_motore §0
- 20/12/2026 · Test a due livelli: a ogni modifica si prova a fondo solo quello che è cambiato (il delta); il collaudo completo si fa prima di pubblicare. · Claudio, 20/12 16:56 («quello che non abbiamo toccato è inutile ritestarlo ogni volta»)
- 21/12/2026 · **Come lavoriamo (per non sprecare).** Domande, spiegazioni e decisioni: risposta in chat, senza aprire o riaprire thread; thread solo per lavoro su file o codice. Un thread = un obiettivo: finito l'obiettivo aggiorna HANDOVER.md e si chiude; il lavoro nuovo parte in un thread nuovo con un brief corto. Letture d'avvio leggere (§0). Prove a due livelli (riga sopra). Le note sparse di Claudio si raccolgono e si lavorano in un solo giro. · Claudio, 21/12 15:03 («Sì, sì, procedi»)
- 24/12/2026 · **Mai fare push da una copia del repository scaricata prima del 24/12/2026 alle 12:42 UTC.** Ha dentro la storia vecchia con i voucher in chiaro: un solo ramo spinto da lì li riporta in pubblico. Si riclona da zero. L'archivio privato `walter-manola-giftrip-archivio` non si cancella e non si rende pubblico. · Conseguenza di D-15; coordinatore, 24/12 12:33

## 3. Le schede

- 18/12/2026 · Una sola scheda consolidata per ogni cosa (ristorante, luogo, sentiero, giro), aperta uguale ovunque; cambiano solo i pulsanti di contesto. · DECISIONI 18/12 («una montagna per spostare una cucchiaiata di sabbia»)
- 19/12/2026 · Ogni nome di ristorante, luogo, sentiero e giro, in qualunque punto del sito (A tavola, finestre, giornate, programma, compositore, promemoria, pagina del viaggio), apre la sua scheda unica. · Claudio, 19/12 («voglio che sia tutto consistente»)
- 19/12/2026 · Le schede si aprono e si chiudono come un circolo: da una scheda se ne apre un'altra, «← Indietro» (e il tasto indietro del telefono) riporta alla scheda di prima, poi alla pagina, nello stesso punto. · Claudio, 19/12
- 19/12/2026 · La scheda completa del ristorante ha: foto con autore e licenza, distanza, voti, cucina, orari e chiusure, «Da ordinare» con le foto dei piatti, «Perché piace», «La critica», le recensioni, telefono, prenotazione, recensioni TripAdvisor e Google, «Portami lì», l'alternativa. Dove un pezzo non esiste nei dati verificati, non si inventa: si dice. · Claudio, 19/12; regola 1.4
- 18/12/2026 · Nessun link interno fa scorrere la pagina: si apre in una finestra sopra («peek»). · CLAUDE.md, funzioni da conservare
- 18/12/2026 · La giornata si mostra sempre con lo stesso componente (vday), nella pagina del viaggio, in «Vedi la giornata» e nei programmi pronti. · DECISIONI 18/12
- 18/12/2026 · Nella pagina del viaggio (chi è in vacanza): niente «Segna» né «Partite da qui» nelle finestre, niente rimandi che fanno uscire dal viaggio. · DECISIONI 18/12
- 19/12/2026 · Schede senza riquadri dentro riquadri, niente ripetizioni. · Claudio, proposte grafiche approvate (5 e 6)
- 19/12/2026 · Un componente consolidato si scrive una volta e si riusa ovunque abbia senso; ciò che non è all'altezza si nasconde finché non lo è. · Claudio, istruzioni del progetto

- 18/12/2026 · Consigli sui sentieri solo da fonti certificate (CAI) e solo dove servono: i 4 sentieri lunghi ed esposti. · GIFTRIP\docs\DECISIONI.md sul PC, 18/12
- 26/12/2026 · Ogni pagina con un cammino (scheda del sentiero e giornata) dice di chiedere sempre in struttura se hanno notizie fresche sullo stato dei sentieri. · Claudio, 26/12 («mettiamo nota sulle pagine dove ci sono trekking di chiedere sempre in struttura»); prova `tools/collaudo_sentieri.js`
- ~~26/12/2026 · Un percorso tolto si sostituisce tenendo lo stesso codice (`tk-…`, `giornata:n`), e il testo dice che è cambiato: link mandati, viaggi salvati e preferiti devono aprirsi. · D-71~~ Superata dalla riga sotto.
- 26/12/2026 · Un percorso o una giornata che si toglie **non lascia il codice al sostituto**: il codice va in `ritirati` (nome, perché, sostitute) e quello nuovo in fondo a `codici_link`. Link mandati, viaggi salvati e preferiti si aprono con la sostituta e lo dicono. · D-77; prova `tools/collaudo_sentieri.js`
- 26/12/2026 · **Sentieri:** solo segnati, battuti e frequentati di recente, senza pareti, creste, ghiaioni o punti dove ci si perde, con una fonte per ogni cosa; un dato non trovato vale «non so». Verde resta, giallo resta con un avviso, arancione lo valuta Claudio, rosso si toglie. · Claudio, 26/12 («sentieri segnalati, battuti da persone e non all'Indiana Jones»); D-77
- 26/12/2026 · Ogni scheda di sentiero dice i segnavia, dove ci si può sbagliare e cosa fare con la nebbia. La traccia per il Garmin si mette solo se segue il nostro percorso e la licenza lo permette; se no, il link. Mai il voto di un giro più lungo come se fosse del nostro. · Claudio, 26/12; D-77
- 26/12/2026 · **Una giornata è a piedi o in moto.** A piedi: moto fino alla partenza, cammino, pranzo, rientro. Ogni giornata dice se il pranzo è al sacco o al ristorante; i preparativi della sera seguono la giornata scelta per il giorno dopo, in ogni combinazione. · Claudio, 26/12; D-78; prova `tools/collaudo_sentieri.js`

## 4. Telefono e PC

- 18/12/2026 · Sul telefono un menu in alto a scorrimento orizzontale, non una barra fissa in basso. · DECISIONI 18/12
- 19/12/2026 · Il passaggio dal telefono al PC (e dal PC al telefono) non si perde mai: voce «💻 Al PC» nel menu del telefono, riquadro «Mandatevi il link» in cima, QR e «Dal telefono al PC» nella pagina del viaggio. Togliere la striscia fissa non vuol dire togliere l'invito. · Claudio, 19/12 («Non vedo più il link per inviarlo al PC»)
- ~~19/12/2026 · Sempre chiaro anche con il telefono in modalità scura; un solo verde, niente viola; testo più grande sul PC; copilota compatto sul telefono; sentieri 2×2 sul PC.~~ Superata dalla riga sotto per il viola. · Claudio, proposte grafiche approvate
- 19/12/2026 · Sempre chiaro anche in modalità scura, testo più grande sul PC, copilota compatto sul telefono, sentieri 2×2 sul PC. Il verde resta per tutto il resto. · Claudio, proposte grafiche approvate
- 19/12/2026 sera · **Il viola è il colore del copilota** e di tutto ciò che parla con lui: il pannello, «Facciamo questo viaggio», «Partiamo da questo e lo cambiamo», «☆ Segna per il viaggio», ★, «cambia», «Componete», «Mandate il viaggio», la riga del copilota. Chi vede viola sa che sta parlando con il copilota. · Claudio, 19/12 («violaceo andava bene… importante che ha un senso logico»)
- 19/12/2026 sera · Il copilota è ben in vista e presente in ogni pagina e in ogni cosa che si apre (schede, finestre delle proposte, giornate del compositore, giornate della pagina del viaggio), con consigli concreti sul punto: partenza presto, pranzo al sacco, chiusure, cantieri, neve, «è nel vostro viaggio il giorno N». Quando non ha niente da dire, si fa vedere lo stesso con una riga sua («mi annoio un po' 😄»). Dice solo cose già scritte nel sito. · Claudio, 19/12
- 19/12/2026 sera · **La bussola è la firma del copilota.** Nel copilota è grande e chiara (almeno 60 px sul PC, 48 sul telefono, con anello bianco). Ogni pannello che parla con il copilota ha la stessa bussola viola nell'angolo in alto a sinistra: «Il vostro viaggio è pronto», «Componete il vostro viaggio», il riepilogo «Il vostro viaggio», «Con il copilota» sopra «Facciamo questo viaggio», il riquadro «Fatto: la proposta è il vostro viaggio», la riga del copilota in schede, finestre e giornate. Vale su PC e telefono. Sul PC la voce «Come completare il viaggio» dell'indice è viola come «Componete» nel menu del telefono. · Claudio, 19/12 («così una persona capisce che è tutto parte del copilot»)
- 19/12/2026 sera · **Viola = copilota = bussola.** Ogni comando viola (bottone, link, filtro, voce di menu) porta la bussola 🧭 davanti; quello che non parla con il copilota non è viola (i nomi dei ristoranti e i link del regalo sono tornati verdi). I bordi del copilota sono viola e spessi 3 px, uguali ovunque: pannelli, bottoni, giornate scelte e giornate con cose segnate. Le cose segnate sono del copilota: viola, non giallo. · Claudio, 19/12 («Dove sta il simbolo del copilot sul bottone?»; «bordo più spesso… violetto»)
- 20/12/2026 · **Eccezione: i filtri del compositore** («Mostra: In moto, A piedi…», anche «⭐ Solo le segnate») restano viola ma senza bussola: lì non ha senso. · Claudio, 20/12 («il cerchietto della bussola mi piace sui bottoni… ma sì, nei filtri non ha molto senso»)
- 20/12/2026 · **Iconcine delle giornate.** Accanto al titolo di ogni giornata, tra parentesi, le icone di cosa contiene: 🏍️ giro in moto, 🥾 a piedi, 🛶 rafting, 🌿 sosta nella natura, 🏛️ borgo da visitare. Si calcolano dalla base dati (rimandi dei momenti, genere dei luoghi e dei giri), mai a mano. Niente 🍝: ci sarebbe in tutte le giornate. 🏛️ vuol dire borgo: Forca di Presta e il Lago di Fiastra hanno 🌿. Leggenda breve sopra il compositore e nelle proposte. · Claudio, 20/12 (versione B)
- 20/12/2026 · **I bottoni del copilota che cambiano il viaggio** («Componete voi per noi», «Mettila nel giorno N») prima dicono cosa cambia e chiedono conferma (se il giorno è vuoto e il bottone dice già quale giornata mette, basta il tocco); poi portano a «Il vostro viaggio» e lasciano «↩ Annulla». Prima la regola era «pagina ferma»: ora vale solo per i bottoni che non cambiano il viaggio (Apri, Riduci). · Claudio, 20/12 («ho cliccato, mi ha riempito le giornate… sono rimasto dove ero»)
- 20/12/2026 · **La zona del copilota.** Ovunque il copilota spiega o guida («Come si usa», regalo passo 3) si usa lo stesso componente: riquadro viola con bordo 3 px, bussola grande in cima che parla in prima persona, due bande parallele («Partite da quello che vi piace» / «Partite da una giornata pronta») con gli stessi passi e il passo 4 comune. Il testo dice «mi riconoscete dalla bussola viola», non dove sta il copilota (sul PC sta a sinistra oltre 1100 px, in basso a destra sotto). · Claudio, 20/12 («la grafica come mezzo di informazione»)
- 20/12/2026 · **Telefono = consultazione, PC = composizione.** Sul telefono le bande si impilano; se qualcosa della composizione non regge, si semplifica e si rimanda al PC invece di forzarlo. Non si tolgono funzioni che già funzionano. · Claudio, 20/12
- 20/12/2026 · **Voucher sotto password.** Il codice del rafting e i PDF dei voucher non stanno in chiaro né nel sito né nella base dati: un solo pannello «🔒 I vostri due voucher» li apre con la password di Claudio (file `voucher.bin`, AES-GCM con chiave PBKDF2-SHA256 da 600.000 giri, decifrato nel browser). La password non si scrive in nessun file, commit o registro. Il repository è pubblico: quello che è già nella cronologia git resta lì. · Claudio, 20/12
- 19/12/2026 sera · Una proposta si chiama sempre «Proposta N · nome» (Proposta 1 · Il classico, 2 · Alta quota, 3 · In sella, 4 · Con calma), come nelle schede delle proposte e nel volantino; il titolo («Un po' di tutto») sta sotto. Mai il nome breve da solo. · Claudio, 19/12 (schermata dei giri)
- 19/12/2026 sera · Una cosa ha un solo nome, quello della sua scheda, ovunque sia citata (anche in «Quando andare»). Un gruppo («Sentieri alti») porta alla sezione, non a una scheda presa a caso. · giro completo, 19/12
- 19/12/2026 sera · Schede dello stesso tipo hanno la stessa struttura: «Il periodo giusto» e «Meglio di no» ci sono per tutti i giri e per tutti i sentieri, e dicono quello che dice il resto del sito (giri: neve da novembre ad aprile, come l'introduzione «In moto»; sentieri: da giugno a settembre, come «I nostri consigli»). · Claudio, 19/12 («le due schede affiancate hanno strutture diverse»)
- 19/12/2026 sera · Collegamenti tra pagine e copilota nei due sensi: dal copilota si aprono le schede (i nomi nei suoi consigli sono link), dalle schede si torna al copilota («🧭 Apri il copilota»), dalla finestra di una proposta si passa al viaggio («✓ Facciamo questo viaggio»). · Claudio, 19/12
- 19/12/2026 · La pagina del viaggio si porta con sé: QR, link, email e WhatsApp come bozze, date nel calendario, salvarla sul telefono anche senza rete. · Claudio, 19/12 («pensa ai casi d'uso»)
- 19/12/2026 · La stampa (e il PDF) della pagina del viaggio sta in 5 pagine, da PC e da telefono, per tutte e quattro le proposte. · Claudio, 19/12 («mi dà ancora 15 pagine»)

- 21/12/2026 · **Sul telefono il copilota non c'è** (D-36): il telefono è la versione ridotta del PC, per scartare il regalo, leggere le proposte, mappe e prenotazioni; per comporre si rimanda al PC con «Lo fate meglio dal PC» (email e indirizzo). Le righe sopra sul copilota e le funzioni del copilota in §5 valgono solo sul PC. · Claudio, 21/12 17:00–17:53
- 26/12/2026 · **Il copilota non sta mai sopra il testo di una scheda** (PC): ha uno spazio suo, sotto; il testo scorre nella parte sopra e si legge fino all'ultima riga. Prova: `tools/collaudo_copilota_spazio.js`. · Claudio, 26/12 («copilota continua a coprire schede»); D-74
- 21/12/2026 · **I link esterni si aprono in una scheda nuova del browser; il sito resta aperto dov'era**, con la scheda che si stava leggendo. Vale per ogni link esterno, in ogni scheda. Applicata al sito il 24/12 (D-42): la fa rispettare lo script `link-esterni-js` in fondo a index.html, anche per i link scritti dopo, e la controlla `tools/prove_natale.js`. · Claudio, 21/12 19:11 e 19:43 («Il sito rimane in focus, cioè rimane aperto»)

## 5. Funzioni da conservare (si verificano una per una prima di ogni pubblicazione)

Ogni riga dice come si controlla. Il comando unico è `bash tools/collaudo.sh`: se un solo controllo fallisce, non si pubblica. Per pubblicare: `bash tools/pubblica.sh` (backup, collaudo dell'anteprima, copia, collaudo del sito vero, e se fallisce rimette il backup).

- Regalo: «rincarta», tre bottoni «💌 Il regalo · 🧭 Come si usa · 🔒 Voucher», voucher con password, PDF del riepilogo · tools/funzioni.js
- Compositore a righe: righe per tipo (con 🔀 Giornate miste) e riga ⭐ in cima a ogni giorno · tools/funzioni.js
- Proposte: 4 schede, avvisi 🚧 una volta sola per giornata · tools/funzioni.js
- Giornate: «Per domani», componente unico vday · tools/funzioni.js
- Giri in moto: 4 GPX · tools/funzioni.js
- Feste e «Quando andare»: righe con foto · tools/funzioni.js
- Dove prenotare: miniature, nomi che aprono la scheda · tools/funzioni.js, tools/collaudo_schede.js
- Ristoranti: 12 schede complete, uniche, con foto e piatti · tools/collaudo_schede.js
- «☆ Segna per il viaggio» su ogni attività, e funziona · tools/funzioni.js
- Compositore: giornate, filtri (🏍️ 🥾 🛶 🏛️ ⭐), scambio dei giorni 2 e 3, data di arrivo, WhatsApp, «Svuota il viaggio» con la scelta sulle segnate · tools/funzioni.js
- Copilota: pannello, sempre presente, «Apri ▴ / Riduci ▾», storia dei viaggi · tools/funzioni.js, tools/thist.js, tools/tuser.js
- Copilota che guida la pagina: ogni sua azione che cambia il viaggio porta la vista al giorno cambiato · tools/tuser.js
- Finestre: si aprono sopra, «← Indietro» visibile, circolo tra schede · tools/funzioni.js, tools/coerenza.js, tools/collaudo_schede.js
- Ogni nome e ogni collegamento interno apre la scheda giusta, uguale a quella unica · tools/collaudo_schede.js, tools/coerenza.js
- «Tutti i contatti» · tools/funzioni.js
- Pagina del viaggio: si apre per ogni proposta, «Portatela con voi», «Dal telefono al PC» · tools/funzioni.js, tools/collaudo_schede.js
- Telefono → PC: «💻 Al PC» nel menu porta al riquadro «Mandatevi il link», con email e copia · tools/collaudo_schede.js
- Stampa della pagina del viaggio: al massimo 5 pagine, PC e telefono, 4 proposte · tools/stampa_viaggio.js
- Bussola del copilota: grande nel copilota (≥60 px PC, ≥48 telefono) e viola in alto a sinistra in «Il vostro viaggio è pronto», «Componete», riepilogo, «Con il copilota» di ogni proposta, «Fatto», riga del copilota · tools/collaudo_schede.js (sezione 7), su PC e telefono
- Giro completo: ogni comando viola ha la bussola (pagina, finestre, conferme, giornate, schede), bordi viola ≥ 2,5 px, segnate viola, «Proposta N · nome» ovunque, stagioni uguali tra giri e tra sentieri, nomi di «Quando andare» uguali alle schede, niente «Altri 1 collegati» · tools/collaudo_schede.js (sezione 8), su PC e telefono
- Copilota viola (pannello, «Facciamo questo viaggio», «Segna per il viaggio») e riga del copilota in ogni scheda aperta, in ogni finestra di proposta, in cima e in ogni giornata della pagina del viaggio; «Apri il copilota» chiude la scheda e mostra il copilota · tools/collaudo_schede.js
- Nessun errore JavaScript · tutti i collaudi

## 6. Errori da non ripetere

- 18/12/2026 · Sostituzioni troppo larghe hanno cancellato codice → stringhe esatte e contate. · RECAP §7
- 18/12/2026 · Lo stesso dato scritto a mano in più posti diverge → una sola fonte. · RECAP §7
- 18/12/2026 · Link che si aprono ma portano nel posto sbagliato → si verifica la destinazione. · RECAP §7
- 19/12/2026 · Due thread hanno fatto in parallelo la stessa scheda unica sullo stesso file → una sola mano sul file, gli altri passano pacchetti. · questo thread
- 19/12/2026 · Una miglioria grafica ha tolto una funzione (la striscia «apritelo dal PC» era anche l'unico invito visibile scorrendo) → ogni pubblicazione si confronta con l'elenco delle funzioni da conservare. · Claudio, 19/12
- 19/12/2026 · Una proposta grafica approvata (un solo verde) ha tolto il segnale che teneva insieme il copilota (il viola) → prima di togliere un colore o un elemento, chiedersi che cosa comunica. · Claudio, 19/12
- 19/12/2026 · Il copilota compatto del telefono ricompariva anche dove era nascosto apposta (pagina del viaggio), perché una regola con !important vinceva su [hidden] → controllato dal collaudo. · questo thread
- 19/12/2026 · «Indietro» tra due schede ogni tanto chiudeva tutto: l'evento di chiusura della finestra arriva in ritardo, dopo che la finestra si è già riaperta, e svuotava la pila → si ignora una chiusura arrivata a finestra aperta; il collaudo ripete il giro 75 volte. · questo thread
- 19/12/2026 · I miei collaudi provavano la pagina del viaggio sempre sulla proposta 1: cliccare «Facciamo questo viaggio» con un viaggio già fatto apre una conferma, e il collaudo la chiudeva senza confermare → si svuota il viaggio prima di ogni proposta e si controlla che ogni proposta dia un codice diverso. Un collaudo che passa va anche guardato: cosa ha provato davvero? · questo thread
- 19/12/2026 · La stampa in 5 pagine esisteva solo nell'anteprima mentre il sito vero ne stampava 16 → il collaudo misura la stampa sul file che si pubblica. · Claudio, 19/12
- 19/12/2026 · Una regola CSS scritta leggendo l'HTML non valeva mai (`#cpd ~ #cpx`), perché il JavaScript sposta gli elementi; e «Componete» era un h3, non un h2 → si prova ogni regola nella pagina viva e si guarda la struttura vera prima di agganciarsi. · questo thread
- 19/12/2026 · Si correggeva solo quello che Claudio segnalava, un pezzo alla volta, e lui continuava a trovare incoerenze → prima di ogni pubblicazione un giro completo con gli occhi, sezione per sezione, su PC e telefono, con l'elenco di cosa si è guardato e di cosa non si è potuto verificare. · Claudio, 19/12 («Vai per prati a raccogliere margherite»)
- 19/12/2026 · I km dei giri erano misurati su un percorso diverso da quello del GPX e della mappa disegnata (giro 1: 101 km scritti, 108 seguendo il GPX) → si misura sui punti del GPX. · verifica su Google, 19/12
- 19/12/2026 · Il link «Foto e recensioni» di Forca di Presta apriva un'altra scheda Google (231 recensioni) di quella citata (451): il place_id era di un altro posto → si apre ogni link e si confronta il voto letto con quello scritto. · verifica su Google, 19/12
- 19/12/2026 · Il cartello 🚧 del Bove diceva «piano B: il Vettore» mentre la giornata diceva Abuzzago: il testo del cartello era scritto nel codice, fuori dalla base dati → ogni frase con un dato va nella base dati o si cerca in tutto il file quando il dato cambia. · ripasso delle 16 giornate, 19/12
- 19/12/2026 · La pagina del viaggio aperta da un link guardava il compositore (vuoto per chi riceve il link) e non il viaggio del link: con il Castoro chiuso quel giovedì diceva «tutto tranquillo» → il copilota della pagina del viaggio legge il viaggio e la data del link. · ripasso, 19/12
- 19/12/2026 · Il collaudo controllava che i nomi si aprissero, non come erano scritti; e «Il periodo giusto» veniva da un elenco di esempi in «Quando andare», quindi c'era su alcune schede e non su altre → i controlli guardano anche il testo e confrontano le schede dello stesso tipo. · giro completo, 19/12
- 20/12/2026 · Ogni giornata aveva due nomi (uno nelle proposte e nel PDF, uno nel compositore e nella pagina del viaggio): «Per domani» annunciava un titolo e il giorno dopo se ne apriva un altro → un nome solo per giornata, nella base dati; le giornate si riconoscono dalla chiave, mai dal titolo. · test d'uso del controllore, 20/12
- 20/12/2026 · Nel giro V1 ho cambiato anche i minuti di Norcia e di Gaia (19→21, 25→24) dentro la tolleranza di 2 minuti, e la mappa disegnata e la tabella di «Dove siete» (scritta a mano) sono rimaste con i valori vecchi → la regola della tolleranza vale per tutti i campi, e ogni tabella con distanze si scrive dalle tratte. · test d'uso, 20/12
- 20/12/2026 · Il promemoria della pagina del viaggio cercava i sentieri solo con il numero (tk-1…4): l'Abuzzago e il Pian Grande (tk-C, tk-B) sparivano; e le voci erano raggruppate per tipo, non per orario → si cerca con lo stesso schema in tutti i punti (tk-\w+) e il promemoria va in ordine di orario. · test d'uso, 20/12
- 20/12/2026 · Il collaudo «Indietro tra due schede» passava, ma giornata → scheda → Indietro chiudeva anche la giornata e col tasto indietro del telefono, dopo due finestre o dal programma ora per ora, si usciva dal sito → per ogni cosa toccata si provano tutte le strade (attività, giornata, proposta) e i loro incroci, con bottone, Esc e tasto indietro, su PC e telefono (`tools/casi_uso.js`, nel collaudo). · Claudio, 20/12 («se troviamo sempre il caso d'uso per il problema che sollevo io… i bug saranno sempre infiniti»)
- 20/12/2026 · Nel «Come si usa» del 20/12 avevo scritto «il copilota a destra sul computer», ma sul PC largo sta nella colonna a sinistra → le frasi su dove stanno le cose si verificano con le misure sulla pagina a più larghezze, non a memoria. · Claude, 20/12 sera
- 20/12/2026 · Il bordo viola di 3 px del copilota (19/12) valeva anche per la bussola ridotta, e sul telefono si vedeva un quadrato scuro attorno al tondo → ogni regola di stile larga va guardata anche negli stati ridotti/chiusi. · Claude, 20/12 sera
- 21/12/2026 · Nel giro n. 1 il momento delle 14:30 dava «7 km, 9 minuti» senza dire da dove né se si era in moto, e la scheda accanto diceva «Da FonteAntica: 45 km» → ogni distanza in un momento dice da dove parte, e ogni momento dice il mezzo. · Claudio, 21/12
- 21/12/2026 · Monte Vettore e Cima del Lago passavano dal pranzo alla cena senza pomeriggio → ogni giornata si rilegge ora per ora: niente buchi tra un momento e l'altro. · Claudio, 21/12
- 20/12/2026 · Il bottone diceva «anche senza rete» ma il sito senza rete non si apre (niente service worker), e il PDF consigliava la schermata Home → non si promette niente che non si è provato; per l'offline c'è il PDF. · test d'uso, 20/12
- 26/12/2026 · Nel Sito 1.0.4 le schede delle proposte avevano perso l'icona in 5 giornate (Proposta 1 e 2 giorni 3 e 4, Proposta 4 giorno 3): la scheda cerca l'icona per posizione, le giornate nuove l'avevano solo sotto il loro codice; il collaudo non guardava le icone e nelle schermate del prima e dopo il buco c'era e non è stato visto → `genera.py` si ferma se una giornata di una proposta è senza icona, prova fissa in `tools/collaudo_sentieri.js` (5b), e quando si sostituiscono pezzi si confrontano le due versioni elemento per elemento prima di chiedere l'ok. · Claudio, 26/12
- 26/12/2026 · Nel riepilogo PDF, pagina 5, due foto erano riquadri bianchi nel lettore di Claudio: messe come sfondo CSS, nel PDF diventano «motivi» (/Pattern) che certi lettori non disegnano; nei nostri si vedevano → nei PDF le foto entrano ritagliate alla misura giusta come immagini normali, mai come sfondo; prova fissa `tools/collaudo_riepilogo.py` sul PDF e 5c in `tools/collaudo_sentieri.js` sul sito; le pagine di un PDF si guardano tutte, una per una. · Claudio, 26/12

- **20/12/2026, Claudio — Voucher, blocco unico.** «Aprite i vostri due regali» apre insieme schede e pannello 🔒; «Richiudete» chiude tutto: da chiuso si vede solo la fascia, da aperto schede e pannello stanno in un unico riquadro. All'arrivo è chiuso. La password si mette una volta: il dispositivo ricorda la chiave derivata (mai la password) e il form permette al browser di salvarla; «Dimentica la password su questo dispositivo» la toglie.
- **20/12/2026, Claudio — Il regalo, tre bottoni (sostituisce «Voucher, blocco unico»).** «💌 Il regalo» (lettera e locandina), «🧭 Come si usa» (passi e dettagli delle strutture), «🔒 Voucher» (password e download), con avanti e indietro. «Non mostrare più la lettera»: le volte dopo solo la fascia dei tre bottoni. La password si mette una volta, come prima.
- **20/12/2026 sera, Claudio — Il copilota fa da guida.** Non si chiude mai (al massimo si riduce a icona). Nella riga in fondo a schede e giornate dice cosa sapere sul momento in vista e propone la ⭐: nella scheda singola quella della scheda, nella giornata solo le attività principali (sentieri e giri), prese dai dati. Nel pannello: «vedi» su ogni giorno scelto, «Prenotazioni e programma, ora per ora» a viaggio completo, un solo «Condividete il viaggio» (insieme / per la vacanza).
- **20/12/2026 sera, Claudio — «Come si usa» con due strade.** «Partite da: quello che vi piace / una giornata pronta», un esempio vero in 4 passi per strada; le frasi del copilota negli esempi sono quelle che dice davvero e il collaudo lo controlla.
- **20/12/2026, Claudio — Compositore a righe.** Ogni giorno ha righe per tipo (🛶 🏍️ 🥾 🏛️ e 🔀 miste, cioè almeno due tra rafting, moto e piedi); nessuna giornata nascosta, ognuna in una riga sola; in cima la riga ⭐ con le giornate che contengono le cose segnate, che nella loro riga restano in grigio con «⭐ già nelle vostre segnate»; se è vuota, un invito a segnare.
- **20/12/2026, Claudio — Un sentiero o un giro in un giorno solo.** Come il rafting: se ce l'avete già in un giorno, le altre giornate che lo contengono non si possono scegliere («… è già nel giorno N»), anche per il copilota. I ristoranti possono tornare.
- **20/12/2026, Claudio — Il copilota guida la pagina.** Ogni azione del copilota che cambia il viaggio porta la vista al punto cambiato e lo evidenzia. Il suggerimento dice il giorno e il perché, preso solo dai fattori veri del punteggio.
- **20/12/2026, Claudio — Prenotazioni a scomparsa.** Nella finestra della proposta la giornata occupa tutto; le prenotazioni stanno in una barra a destra, aperta dalla linguetta viola «🧭 Prenotazioni».
