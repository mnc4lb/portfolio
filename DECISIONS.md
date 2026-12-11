# Décisions validées par Maxime (nov.–déc. 2026)

## DA claire sur tout le site (10–11 déc. 2026) — REMPLACE la DA sombre et le bleu glace
- Fond clair partout (#FAFAFA, ni crème ni blanc pur) sur accueil, services, témoignages, à propos, contact, projets, design produit, 404. `<html data-da="clair">` + `assets/clair.css` (chargé sur toutes les pages).
- Pages projet : on garde les couleurs propres à chaque marque/projet (inchangées).
- Bleu glace #BCDEFC SUPPRIMÉ comme accent (« pas beau ») : CTA encre #0d161f texte blanc, ou blancs sur image. Soulignement de la page en cours = currentColor.
- Gris : texte secondaire plus transparent (encre à faible opacité), pas un gris opaque.
- Pas de petits traits fins (filets) partout, SAUF la liste de projets typo de l'accueil.
- Footer : reste sombre, « Maxime Chassard » défile plus vite (18 s). Bloc « On commence quand ? » clair et centré, sans illustration.
- Lettres qui roulent au survol du menu et des liens du footer.

## Accueil « Galerie » (11 déc. 2026, en prod)
- Code : `site/index.html` + `assets/accueil.css` / `accueil.js` (classes `k-`). Maquettes : `site/pistes-home/` (non en prod).
- Héros : « rétrécie au scroll » + « ouverture » au chargement, sur le paysage `/assets/hero-bg.jpg`. H1 « Maxime Chassard, product designer et enseignant ». Un SEUL CTA, blanc : « Parlez-moi de votre projet » → /contact. CTA secondaire « Voir les projets » retiré (inutile).
- Puis : 4 projets en version typo (SNCF Connect, Ça joue, Liora, Naturalia), logos centrés (espaces égaux dessus/dessous), parcours, « Je transmets ce que je pratique » avec chiffres animés, design produit, citation en carte d'avis, CTA de fin centré. Écarté : mur d'images au hasard après les projets.
- Flèches : seulement sur les boutons principaux (gélule + rond flèche). Liens texte = soulignés, sans flèche fine.
- Espacement vertical généreux entre sections.

## Navigation (11 déc. 2026, en prod)
- Transparente, sans fond, posée sur le héros (position fixe sur l'accueil, ne décale plus le héros), apparaît avec l'intro. Logo ferré à gauche, aligné sur le H1 ; marge en haut ~33 px desktop.
- Bouton « Me contacter » RETIRÉ du header (toutes pages).
- Se cache en descendant, revient en remontant (léger flou clair hors héros).
- À VENIR (demande du 11 déc.) : nav « évolutive » qui s'ouvre en plus grand (pas plein écran) pour dévoiler les pages + une GÉLULE MUSIQUE moderne, accessible uniquement menu ouvert : titre du morceau, précédent/suivant, lecture/pause, volume. Source : une playlist Spotify publique qu'il fournira. Inspiration : son dossier « Brand book / Inspiration navigation » (sur son Mac). Contrainte : lecteur Spotify embarqué = extraits de 30 s si le visiteur n'est pas connecté à Spotify ; héberger les fichiers audio = interdit (droits). Alternative : musiques libres de droits / musique générative actuelle présentée en playlist.

## Logo (11 déc. 2026, en prod)
- Version organique « A3 Doux courbé » : 9 traits épais, bords qui ondulent, légère courbure = une roue, un cycle. Remplace l'ancien partout (nav, footer, étoile d'intro, favicon blanc sur encre, icône iOS). Source : `outils/logo/`. Le logo Casar Studio (page Services) n'est PAS concerné.

## Plus tard
- Refonte de la page Services inspirée de 10 sections services (Graphic Hunters, Grail, Vooban, OH Architecture, DHK Architects, United Carriers, Kaleida, Paris by Emily, Estrela Studio, Griflan).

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

## Navigation (10 déc. 2026) — partiellement remplacée (voir « Navigation (11 déc. 2026) »)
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

## Mise à jour du 11 déc. 2026 (validée, mise en ligne)
- Navigation : piste « Coin · Carte » — gélule en haut à droite qui s'agrandit en carte (ouverture .72 s / fermeture .5 s, courbes douces, liens en cascade, libellé Menu/Fermer qui roule). Pas de « Paris disponible… ». LinkedIn, Dribbble, Malt sans flèche.
- Gélule musique : titre + « n/4 » à gauche, puis précédent · lecture/pause · suivant · volume. 4 morceaux génératifs (titres provisoires : Matin, Atelier, Pluie fine, Nuit). Lien Spotify à fournir.
- Footer : « Haut de page » réparé ; retirés « © 2026 — Paris » et l'étoile ; sous Contact : « Paris et Île-de-France, à l'écoute de vos projets ».
- « Je transmets ce que je pratique » : mix Liora + bento sur fond pêche clair #FFF2EE (pas de violet, hors charte), étiquette orange « Enseignement », titre qui s'allume, cartes 35+ (écran Liora), 1000+ (orange), 2 h.
- Héros : image « Collines dans la brume » (Unsplash, licence Unsplash), 3200 px + 1600 px mobile en WebP (`assets/hero/paysage-l-*.webp`), sans flou. Voile doux : sombre seulement derrière le texte, haut de l'image lumineux. Écartés : image d'origine recadrée (trop basse définition), paysages trop sombres (« morbide »).
- « Je transmets » (révisé) : mise en page « Liora » sur fond mauve #2A2A53 (choix de Maxime malgré la charte), étiquette « Enseignement » et carte 1000+ orange avec texte blanc, cases à largeur variable selon le contenu, photo d'élèves « Groupe » (Unsplash, Vitaly Gariev) inclinée en bas à droite.
- Hiérarchie des CTA : un seul CTA principal (« Parlez-moi de votre projet », gélule pleine + rond-flèche) ; le bouton Menu est le CTA secondaire, style « verre » (blanc translucide flouté sur l'image du héros, gris très léger sur fond clair), icône grille de 4 points qui devient une croix. Icône son retirée du bouton. Pas de « Voir les projets ».

## 11 déc. 2026 (suite) — transitions, section design, menu
- Transition entre sections « Voile » : la carte « Je transmets » arrive bombée et s'aplatit sur un écran de défilement jusqu'à ses coins de 40 px (`assets/tx.js`, `tx.css`).
- Mots qui s'éclairent au défilement : seulement « Du marketing digital au product design » et « Du design produit au design industriel ».
- Section design industriel en « Diptyque » (`assets/dp.css`) : texte + verre + affichage en station décalés. Description : « J'imagine aussi des produits physiques, pensés d'abord pour leur expérience d'utilisation : le geste, la prise en main, le quotidien. »
- Liens texte de l'accueil bien soulignés.
- Bouton Menu : marges égales 18/18, verre plus sombre sur le héros, texte et icône blancs.
- Menu ouvert : pages + image + gélule son uniquement (réseaux et bouton muet retirés). Volume en stries (21 traits, valeur à droite, étirement aux bords).
- Images du menu (`assets/menu/`) : Services = carnet de croquis, Témoignages = mains autour de tasses, À propos = photo de Maxime, Contact = tasse de café (Unsplash, licence libre). Projets inchangé.
