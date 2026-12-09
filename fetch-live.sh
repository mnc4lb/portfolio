#!/usr/bin/env bash
# Récupère TOUT le site en ligne (pages, CSS, JS, images, og) dans site/
# Usage : bash fetch-live.sh [dossier-cible]   (défaut : site)
set -euo pipefail
B=https://maximechassard.fr
OUT="$(cd "$(dirname "$0")" && pwd)/${1:-site}"
TMP="$(mktemp -d)"
cd "$TMP"
wget -q -m -p -E -nH --no-parent -e robots=off --domains=maximechassard.fr "$B/" || true
# fichiers référencés en URL absolue ou chargés par JS
grep -ohE "(https://maximechassard\.fr)?/assets/[A-Za-z0-9_./-]+\.(webp|jpg|jpeg|png|svg|gif|mp4|webm|mp3|ogg|woff2?|js|css|json)" *.html assets/*.js assets/*.css* 2>/dev/null \
  | sed -E "s#^https://maximechassard\.fr##" | sort -u | while read -r u; do
    [ -e ".$u" ] || { mkdir -p ".$(dirname "$u")"; curl -fsSL "$B$u" -o ".$u" || echo "KO $u"; }
  done
# enlève les ?v=… des noms de fichiers
find . -name '*\?*' | while read -r f; do b="${f%%\?*}"; mv "$f" "$b"; done
curl -s "$B/__page-introuvable__" -o 404.html
rm -rf "$OUT"; mkdir -p "$OUT"; cp -a . "$OUT"/
rm -rf "$TMP"
echo "OK : $(find "$OUT" -type f | wc -l) fichiers dans $OUT"
