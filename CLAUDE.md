# Portfolio de Maxime Chassard — maximechassard.fr

UX/UI designer, fondateur de Casar Studio. Site statique, en ligne sur Cloudflare.
Le site est généré par un script Python qui a été PERDU : seul le rendu (HTML/CSS/JS) est récupérable depuis le site en ligne. Voir `RECUPERATION.md`.

## Règles de travail (non négociables)
- Réponses en français, courtes, la réponse d'abord.
- N'invente rien (chiffres, citations, clients, claims). Ce qui n'est pas confirmé est retiré.
- JAMAIS de déploiement sans un « oui » explicite de Maxime.
- Hébergement : Cloudflare **Worker** `maximechassard` (assets statiques, dossier `site/`, config `wrangler.jsonc`), relié au dépôt GitHub mnc4lb/portfolio via Workers Builds.
  - Push sur `main` = mise en PROD. Ne pousser sur `main` qu'après le « oui ».
  - Chaque piste / test = une branche → version de test avec son propre lien (non production). C'est ce lien qu'on envoie à Maxime pour valider.
- Zip de secours : `bash build-zip.sh` → `Portfolio-prod.zip` (contenu de `site/`).
- Ne jamais demander de token ou mot de passe dans le chat.
- Ne jamais créer de dossiers ni de favoris dans la barre de favoris de son Chrome.
- Avant de produire du design : chercher de l'inspiration récente (Awwwards, details.so, Mobbin, 21st.dev, componentry.dev, manus.im). Proposer TOUJOURS plusieurs axes, en VISUEL (maquettes ou prototypes navigables), jamais seulement décrits en mots : il ne se représente pas « mot géant » sans le voir.
- Commits git seulement après validation. Terminer le message par :
  `Co-Authored-By: Claude <noreply@anthropic.com>`

## Direction artistique en vigueur (mise à jour 11 déc. 2026 — détails dans DECISIONS.md)
- Site minimaliste, élégant, peu de texte, beaucoup de visuels, animations dynamiques mais fines et rapides.
- FOND CLAIR partout (#FAFAFA) sauf pages projet (couleurs de chaque marque) et footer sombre #0d161f. Texte encre #0d161f ; secondaire = encre plus transparente.
- PLUS de bleu glace #BCDEFC en accent. CTA principal = gélule encre (ou blanche sur image) avec rond-flèche.
- Police : Figtree + Inter. Titres : H1 max 84 px, H2 max 56 px → rester sobre. Étiquettes en casse normale, graisses 500.
- Rayons concentriques : rayon intérieur = rayon extérieur − padding (− bordure).
- Flèches avec parcimonie : seulement sur les boutons principaux ; liens texte soulignés sans flèche. Flèche ↗ pour les liens externes. Jamais deux fonds ni deux flèches qui cohabitent.
- Pas de filets/traits fins (sauf liste de projets typo de l'accueil), pas de tableaux, pas de point avant les titres.
- Pas de hover sur des éléments non cliquables. Pas de boucles d'animation (exception : nom qui défile dans le footer), pas de zoom au survol, pas de boutons magnétiques.
- Logo : version organique « A3 Doux courbé » (`outils/logo/logo-a3.svg`).
- Son discret : musique générative 40 %, aucun son sur les clics ordinaires.

## Structure
Pages : home, projects (onglets « Interface / UX-UI » et « Design produit »), 7 pages projet, services (avec section Casar Studio), about, contact (formulaire par étapes, Web3Forms), testimonials, design-verre-a-insert (projet de design industriel).
Footer unique : « On commence quand ? », menu + réseaux sur une ligne, étoile (Logo.svg) en bas à gauche, et la languette « Jouer dans mon bureau » (plan de travail isométrique à objets, sous le footer, discrète).

## État et suite
Voir `DECISIONS.md` (historique complet des choix validés) et `INSPIRATIONS.md`. Outils (serveur local, captures, générateurs) : `outils/README.md`.
Branche de test `pistes-home` → https://pistes-home-maximechassard.maxime-chassard.workers.dev/ (vérifier le build via les check-runs GitHub du commit).
Fait le 11 déc. 2026 : nav « Coin · Carte » + gélule musique, footer, section « Je transmets », héros « Collines dans la brume » (voir DECISIONS.md). Chantier en cours : rafraîchir l'interface — navigation, footer, hero, look général — avec plus d'originalité (sortir du look « site vibe codé / IA »), plus de motion (WebGL/shaders, Rive, Theatre.js, GL Transitions possibles). Maxime choisit parmi plusieurs axes présentés visuellement.
