# Décisions validées par Maxime (nov.–déc. 2026)

## Contenu et structure
- Home en 7 blocs. Hero : « Maxime Chassard. Book. » + accroche « Je conçois des interfaces claires pour les startups et les marques, et j'enseigne l'UX/UI », « Product Designer & Enseignant ». Pas de bouton « Voir mes projets », accroche calée à droite en bas.
- Bloc Enseignement : « Je transmets ce que je pratique » — 35+ masterclasses, 1000+ apprenants chez Liora, 2 h par session. Pas de 3e carte citation.
- Bloc « Moi » : pas de portrait (illustration isométrique 3D à la place), titre « Du marketing digital au product design », expérience = 4 ans. Retirés : « 98 % de clients », citation inventée, note 4,9.
- SNCF Connect = hackathon de 3 semaines, top 3 / coup de cœur du jury.
- Casar Studio : section sur la page Services (retirée de la home). Pas dans le menu.
- Menu : uniquement les pages distinctes de la home.
- Carrousel Projets de la home : « pellicule » dans une carte arrondie, miniatures alignées en haut, active qui dépasse, points-sélecteurs, titre à gauche, tags + CTA à droite, année en dernier tag, bouton « Tous les projets » à droite.
- Page Projets : onglets Interface/UX-UI et Design produit ; chaque projet de design industriel sur sa page.
- Pages projet : DA de la marque concernée (couleurs réellement présentes dans les maquettes), fonds peu contrastés derrière les images (jamais blanc), cover pleine largeur à hauteur réduite, en-tête Client/Domaine/Rôle/Année identique partout, bloc « Projet suivant », images horizontales en carrousel avec flèches. DataScientest Studio : fond noir + vert menthe #B6E3BE. HirePower : beige-jaune #FCECB9.
- Avis : slider horizontal de petites cartes de taille fixe (~3,5 visibles), nom + rôle au-dessus, étiquette de catégorie à droite, sans guillemets, première lettre en majuscule.
- Contact : uniquement le formulaire par étapes (une question par étape, réponse présélectionnée), coordonnées dessous, lien Malt https://www.malt.fr/profile/maximechassard, « Paris, disponible pour de nouveaux projets ».
- Verre à insert : section « Pour passer du concept au produit. » validée ; le reste de la page jugé trop chargé, à revoir section par section ; plus de jargon rainure/cercle/croix.

## Navigation (10 déc. 2026)
Piste « Index » retenue, SANS numéros : liens texte à droite, lettres qui roulent au survol, filet bleu glace sous la page en cours. Mobile : bouton « Menu » + panneau plein écran (grands liens, réseaux, « Paris, disponible… »). Écartées : capsule « Îlot », rideau plein écran sur desktop. Code : `assets/nav.css` / `nav.js`.

## Footer (10 déc. 2026, remplace la version ci-dessous)
Piste « Révélation » (réf. Casa Momo) : la page se soulève et découvre le footer sombre en fin de page. Colonnes Menu / Réseaux (LinkedIn, Dribbble, Malt, Casar Studio ↗) / Contact, « Haut de page », étoile + © 2026 — Paris, puis « Maxime Chassard » géant tout en bas en défilement continu (~55 px/s, sans icône). EXCEPTION VOULUE à la règle « pas de boucles d'animation ». Hachures retirées. Écartée : piste « Carte » (réf. Sidejob). Code : `assets/footer.css` / `footer.js`.

## Footer (ancienne version)
« On commence quand ? » (tout blanc), un seul CTA discret, étoile Logo.svg blanche en bas à gauche, menu + icônes de réseaux sur une ligne (menu séparé des réseaux), Casar Studio présent, flèche retour en haut à droite. Languette « Jouer dans mon bureau » sous le footer, discrète (34 px dépassent), plan de travail isométrique : pomme, livres, plante, lampe, mug / verre, cube, ordinateur, crayons, cactus. Pas de ballon.

## Motion et jeu
- Mots qui s'allument (2A), défilement lent des parcours d'appli, vidéos muettes en autoplay (il fournira ses clips de 8–10 s).
- Visuels isométriques 3D animés (Anatomy) avec parcimonie : sur « On commence quand ? », « Rendre le complexe évident », Design produit, services ; pas sur Casar ni les chiffres.
- Transitions entre sections : sobres, fines, rapides ; filet qui se dessine, un seul empilement, un panneau bleu clair sur Design produit qui reste ouvert.
- Motif au survol : hachures, léger. Hachures du footer l'ont fatigué : à reconsidérer.
- Écarté : carte qui joue au survol, mots qui tombent, mini-éditeur.

## Divers
- Compresser les images (Imagify).
- Son : musique générative 40 %, effets 20 %, panneau de volume + mute.
- Plus de gros textes à opacité réduite pour l'emphase sont les bienvenus (ex. « il se ressent »).
- Pour valider un test : une version en ligne navigable (scroll, survol), pas des captures ni un zip seul.
- Il veut voir plusieurs pistes avant de choisir, et pas de personnalisation des couleurs par le visiteur.
