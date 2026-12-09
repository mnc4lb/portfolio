#!/usr/bin/env bash
# Produit Portfolio-prod.zip (contenu de site/, sans dossier parent)
set -euo pipefail
cd "$(dirname "$0")/site"
rm -f ../Portfolio-prod.zip
zip -qr -X ../Portfolio-prod.zip . -x '.*'
echo "OK : $(cd .. && ls -lh Portfolio-prod.zip | awk '{print $5}') — Portfolio-prod.zip"
