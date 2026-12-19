#!/usr/bin/env bash
# Pubblicazione (19/12/2026): anteprima → sito vero, solo se il collaudo passa, prima sull'anteprima e poi sul sito vero.
# Uso: bash tools/pubblica.sh   (poi git add, commit e push su main: GitHub Pages pubblica da lì)
set -euo pipefail
cd "$(dirname "$0")/.."
B="backup/$(date +%Y%m%d_%H%M%S)"; mkdir -p "$B"; cp index.html "$B/index.html"; echo "backup del sito vero: $B/index.html"
bash tools/collaudo.sh anteprima || { echo "❌ l'anteprima non passa il collaudo: non pubblico"; exit 1; }
python3 - <<'P'
s=open('anteprima/index.html',encoding='utf-8').read()
a="const SITE='https://cldgermani.github.io/walter-manola-giftrip/anteprima/';"
assert s.count(a)==1, 'indirizzo del sito: atteso una volta'
open('index.html','w',encoding='utf-8').write(s.replace(a,"const SITE='https://cldgermani.github.io/walter-manola-giftrip/';"))
P
# immagini e file nuovi o cambiati dell'anteprima
for f in anteprima/*; do b=$(basename "$f"); [ "$b" = index.html ] && continue; [ -f "$f" ] || continue; cmp -s "$f" "$b" || { cp "$f" "$b"; echo "copiato $b"; }; done
PORT=8792 bash tools/collaudo.sh . || { echo "❌ il sito vero non passa il collaudo: rimetto il backup"; cp "$B/index.html" index.html; exit 1; }
echo "✅ pronto: ora commit e push su main"
