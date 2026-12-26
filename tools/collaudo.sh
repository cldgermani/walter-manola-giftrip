#!/usr/bin/env bash
# Collaudo completo prima di pubblicare (19/12/2026). Se un solo controllo fallisce, esce con codice 1: NON SI PUBBLICA.
# Uso: bash tools/collaudo.sh [cartella]   (predefinito: anteprima)   — vedi docs/REGOLE.md
set -u
cd "$(dirname "$0")/.."
DIR="${1:-anteprima}"; PORT=${PORT:-8791}; T=$(mktemp -d)
python3 -m http.server "$PORT" --directory "$DIR" >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT; sleep 1
U="http://127.0.0.1:$PORT/index.html"; KO=0
run(){ local nome="$1"; shift; echo "── $nome"; if "$@" >"$T/out" 2>&1; then tail -2 "$T/out"; else tail -15 "$T/out"; echo "❌ $nome"; KO=1; fi; }
nonno(){ "$@" >"$T/o2" 2>&1; local rc=$?; cat "$T/o2"; ! grep -q "^NO " "$T/o2" && [ $rc -eq 0 ] && grep -q "errori \[\]" "$T/o2"; }
run "schede uniche, nomi e collegamenti, telefono → PC" node tools/collaudo_schede.js "$DIR"
run "funzioni da conservare (66)"   node tools/funzioni.js "$U"
run "coerenza schede, telefono"     node tools/coerenza.js "$U" tel
run "coerenza schede, PC"           node tools/coerenza.js "$U" pc
run "copilota e storia (thist)"     nonno node tools/thist.js "$U"
run "copilota, uso reale (tuser)"   nonno node tools/tuser.js "$U"
run "«Indietro» tra due schede, 75 volte" node tools/collaudo_indietro.js "$U"
run "casi d'uso reali del 20/12: Indietro tra finestre (bottone, Esc, tasto indietro), copilota che segue la giornata, ⭐ nel copilota, Come si usa, Condividete, prenotazioni, strade incrociate" nonno node tools/casi_uso.js "$U"
run "come lo vede una persona (21/12): link che non fanno nulla, scritte sovrapposte nelle giornate, GPX scaricati davvero, un'icona per ogni momento" nonno node tools/collaudo_visivo.js "$U"
run "una spunta sola per pacco e lettera (21/12): con e senza spunta, refresh, i tre bottoni aprono e richiudono, link della pagina del viaggio" nonno node tools/collaudo_lettera.js "$U"
run "salvare e mandarsi il viaggio (21/12): il copilota propone il link, browser vuoto, preferiti, finestra di condivisione" nonno node tools/collaudo_salva.js "$U"
run "dalla pagina del viaggio «Torna alla pagina completa» (21/12): chiede se c'è già un altro viaggio" nonno node tools/collaudo_torna.js "$U"
run "guide del copilota richiudibili (21/12): bussola e «Riduci», refresh, ridisegno, tastiera, pulsazione solo le prime volte" nonno node tools/collaudo_guide.js "$U"
run "«Quando andare» richiudibile (21/12): menu, bottone della prima schermata, link nel testo e indirizzo la riaprono" nonno node tools/collaudo_quando.js "$U"
run "prove d'uso di Natale (24/12): regalo, voucher, link esterni a parte, «Copia il link», compositore, pagina del viaggio" nonno node tools/prove_natale.js "$U"
run "solo sentieri sicuri (26/12): link, codici, viaggi salvati e preferiti di prima si aprono con la sostituta e lo dicono; pranzo dichiarato in ogni giornata; «Per domani» in ogni combinazione" nonno node tools/collaudo_sentieri.js "$U"
run "il copilota non copre le schede (26/12): in ogni scheda, scorrendo in fondo, si legge l'ultima riga; PC a due misure, e sul telefono niente copilota" nonno node tools/collaudo_copilota_spazio.js "$U"
run "stampa della pagina del viaggio (max 5 pagine)" node tools/stampa_viaggio.js "$U"
run "riepilogo PDF (26/12): nessuna foto dentro un motivo, tutte le foto al loro posto, nessuna scritta fuori dal foglio" python3 tools/collaudo_riepilogo.py "$DIR/Walter_e_Manola_nei_Sibillini_riepilogo.pdf"
run "dati del sito = base dati (trips/sibillini/trip.yaml)" bash -c "python3 tools/dati/genera.py trips/sibillini/trip.yaml --json $T/gen.json >/dev/null && node tools/dati/scrivi.js $DIR/index.html $T/gen.json --controlla"
run "coerenza dalla base dati: link, copilota sul momento, chiusure e data, frasi doppie, nomi dei giri, Dove mangerete" node tools/controlli_dati.js "$U"
mkdir -p /tmp/dk
if [ $KO -ne 0 ]; then echo; echo "❌ COLLAUDO FALLITO: non si pubblica."; exit 1; fi
echo; echo "✅ COLLAUDO SUPERATO: si può pubblicare."
