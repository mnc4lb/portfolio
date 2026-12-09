# Récupérer le site

Le générateur Python (src/build.py + modules CSS) est perdu. Le rendu en ligne est la référence.

1. Lance `bash fetch-live.sh` : aspire tout le site en ligne (16 pages, CSS, JS, images, og) dans `site/`.
2. `site/` contient alors un site statique complet et fonctionnel (ouvrir avec `python3 -m http.server`).
3. Première décision à prendre avec Maxime : continuer à éditer le HTML/CSS généré directement (rapide) ou le restructurer en vrai projet (Astro/Vite + composants) avant d'ajouter du motion lourd. Recommandation : restructurer, car le motion WebGL et la maintenance seront plus propres.

Le zip de livraison `Portfolio-prod.zip` = contenu de `site/` zippé sans dossier parent : `bash build-zip.sh`.
