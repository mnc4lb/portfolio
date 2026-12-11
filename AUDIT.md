# Audit du site — 11 déc. 2026

Référentiels : skill « apple-design » (dickwu/apple-design-skill : principes et fondations HIG applicables au web — typographie, couleur, accessibilité, mise en page) et skills d'Emil Kowalski (emil-design-eng, apple-design, review-animations). Mesures faites dans le navigateur sur 12 pages, en 1440 px et 390 px.

## Constat avant correction
| Sujet | Mesure | Référence | Gravité |
|---|---|---|---|
| Titres trop grands | H1 92 px (pages), 101 px (héros), « On commence quand ? » 115 px, liste de projets 107 px, chiffres 60–81 px | Hiérarchie par taille + graisse + interlignage, pas par la taille seule ; règle maison H1 ≤ 84, H2 ≤ 56 | Haute |
| Trop de tailles | jusqu'à 14 tailles différentes par page, une trentaine sur le site | Une échelle claire et peu de tailles (`typography.md`) | Haute |
| Texte secondaire | gris à 4,15:1 sur #FAFAFA | 4,5:1 minimum pour le texte jusqu'à 17 pt (`accessibility.md › Vision`) | Critique |
| Petites cibles | liens texte « En savoir plus », « Voir les projets »… : 15 px de haut | 44 × 44 px sur mobile (`accessibility.md › Mobility`) | Haute |
| Courbes « ease-in » | fermeture du menu | Jamais d'ease-in en interface (Emil) | Moyenne |
| Retour à l'appui | aucun sur le bouton Menu ni la gélule | scale(.97) à l'appui (Emil) | Basse |
| Transparence réduite | le verre du bouton Menu n'a pas de version pleine | `prefers-reduced-transparency` (Apple) | Moyenne |

## Corrigé (fichier `site/assets/typo.css`, chargé en dernier sur les 17 pages)
- Échelle unique : héros 80 · H1 64 · H2 48 · H3 28 · sous-titre 22 · chapeau 26 · chiffres 52 · texte 17–19 (max. desktop ; mobile 40 / 30 / 22…). Approche négative sur les grands titres seulement, interlignage serré en haut de l'échelle, ample pour le texte.
- Signatures gardées mais ramenées : liste de projets 64 px, « On commence quand ? » 72 px, nom défilant du footer inchangé.
- Gris secondaire à 62 % : 5,0:1.
- Liens texte : zone cliquable de 44 px de haut, sans changer le rendu.
- Appui : scale(.97) en 160 ms ; ease-in remplacé par une ease-out forte ; verre plein en transparence réduite.
- Chiffres clés à chasse fixe (ne tremblent plus pendant le comptage).

## Laissé tel quel, à décider
- Blanc sur l'orange de « Je transmets » (« Enseignement » 2,9:1, légende de la case 1000+ 2,6:1) : choix validé par Maxime ; sous le minimum d'accessibilité. Option : graisse 600 et taille 15 px, ou encre sur l'orange (6,5:1).
- Révélations au défilement de 0,6 à 1,3 s : acceptables pour un site vitrine (moments rares), pas pour des éléments d'interface.
- 117 survols non réservés aux souris (`@media (hover:hover)`) : effet mineur sur mobile (survol collant après un tapotement).
