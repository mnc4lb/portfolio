# Outils de travail (non publiés : seul `site/` part en ligne)

- `serve.py` : serveur local avec URL propres. `python3 outils/serve.py site` puis http://localhost:8080
- `verif/` : scripts Playwright (Node) à lancer serveur démarré.
  - `audit.js page…` : repère surfaces sombres, restes de bleu glace, textes peu contrastés.
  - `shots.js page…` : captures 1440×900 de chaque écran de la page.
  - `home.js` : captures de l'accueil (intro, scroll, mobile).
  - `tp.js` : mesure la position du logo / de la nav (alignement sur le H1).
- `maquettes/mk.py`, `mk2.py` : génèrent les maquettes de `site/pistes-home/` (g1–g8 accueil Galerie, h1–h8 héros).
- `logo/gen2.py` : génère les variantes organiques du logo à partir de la géométrie d'origine (`v2.json` → clé « 0 Actuel »).
  Écrit `site/pistes-home/logo.html`. Logo retenu : « A3 Doux courbé » → `logo/logo-a3.svg`.
