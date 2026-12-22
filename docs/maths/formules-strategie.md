# Formules et figures : besoins et stratégie (phase M0)

_Rédigé par MHÉVORA le 20 décembre 2026. Aucune conversion massive n'a été faite : cette stratégie est à valider._

## 1. Ce qui existe déjà (rien n'est reconstruit)

- **Rendu mathématique** (`src/math/`) :
  - un analyseur de notation (sous-ensemble de LaTeX, complété par l'Unicode) ;
  - une mise en page ;
  - une lecture à voix haute pour les lecteurs d'écran ;
  - les composants `MathView` (formule) et `MathParagraphe` (texte avec formules entre `$…$`). La séance « Le nombre i » s'en sert déjà.
- **Convertisseur de l'ancienne notation** (`depuisAncienneNotation`) : il transforme l'écriture Unicode des cours (x², √, →AB…) en notation du rendu.
- **Figures des cours** (`src/features/learn/figures.tsx`) : trois figures dessinées à la main. Elles sont conservées.

## 2. Besoins mesurés dans les 17 cours

- **Volume étudié** : 1 094 textes et 73 blocs de formules.
  - Les 73 blocs sont lus **sans aucune erreur** après conversion.
  - Les formules dans le texte sont aujourd'hui écrites en Unicode simple, sans rendu.
- **Notations rencontrées dans le texte** (nombre d'occurrences) :

| Notation | Occurrences |
|---|---|
| exposants | 216 |
| fractions | 166 |
| indices | 132 |
| vecteurs | 55 |
| racines | 46 |
| valeurs absolues | 40 |
| intégrales | 20 |
| ensembles | 19 |
| intervalles | 17 |
| limites | 16 |
| produits vectoriels | 15 |
| congruences | 10 |
| coefficients binomiaux | 10 |
| conjugués | 7 |
| normes | 7 |
| sommes | 6 |
| matrices | 2 |

- **Ce qui manquait** :
  1. le coefficient binomial `\binom{n}{k}` : **ajouté en M0** (rendu, et lecture « k parmi n ») ;
  2. des **objets visuels** que la notation ne couvre pas :
     - tableaux de variations et de signes ;
     - arbres pondérés ;
     - graphes ;
     - figures géométriques (coniques, tangentes, transformations) ;
     - vues de l'espace.

## 3. Stratégie proposée

### 3.1 Une seule notation

- **Dans le texte**, toute formule s'écrit entre `$…$` dans la notation du rendu, par exemple :
  - `$\frac{1}{2}$` ;
  - `$\vec{AB}$` ;
  - `$\binom{n}{k}$`.
- **Dans les blocs de formules**, c'est la même notation.
- **Les séances, les cours et les exercices** utilisent les mêmes composants (`MathParagraphe`, `MathView`). Aucun nouveau format.
- **Contrôle automatique** : les tests vérifient chaque formule. Le validateur de séance signale toute formule illisible ou mal fermée.

### 3.2 Conversion chapitre par chapitre, jamais en masse

- **Chaque cours est converti au moment où son chapitre est retravaillé** (M2 à M6), et pas avant :
  - le convertisseur produit un **brouillon** ;
  - chaque formule convertie est **relue à l'écran** à 360 px ;
  - les tests de lecture passent.
- **Les 17 cours ne sont pas convertis d'un coup**. Cela fait partie du chantier « R1 », qui n'est pas autorisé.
- **Une conversion ne change jamais le sens.** Si une formule est ambiguë, elle est signalée à l'enseignant, pas devinée.

### 3.3 Figures déclaratives (ajoutées en M0)

- **Principe** : une figure est **décrite par des données** au lieu d'être dessinée à la main.
  - Fichiers : `src/math/figure.ts` pour le calcul, `src/math/FigureView.tsx` pour le dessin.
- **Éléments disponibles** :
  - repère (axes, grille, orthonormé) ;
  - courbe y = f(x), coupée automatiquement aux valeurs interdites ;
  - courbe paramétrée (coniques) ;
  - points, segments, droites, vecteurs, cercles, polygones, textes ;
  - graphes (sommets, arêtes orientées ou pondérées) : un arbre pondéré est un graphe orienté.
- **Lecture des expressions** : les courbes utilisent le **même lecteur d'expressions** que les réponses des élèves (`src/math/expression.ts`). Rien n'est jamais exécuté comme du code.
- **Description obligatoire** : chaque figure a une description en phrases, lue par les lecteurs d'écran et vérifiée par les tests.
- **Où les mettre** : une figure peut accompagner une explication, une question ou un énoncé partagé.

### 3.4 Plus tard, seulement si un chapitre le demande

- **Tableau de variations et de signes** : un composant déclaratif dédié, avec des lignes, des valeurs et des flèches.
  - Il sera utile dès le pilote « Dérivation ».
  - Il sera proposé en M1 **si** le pilote en a besoin, et pas avant.
- **Vues de l'espace (3D)** : elles ne sont pas prévues en M0. Une perspective cavalière dessinée avec les figures déclaratives peut suffire ; à décider au chapitre « Géométrie de l'espace ».

## 4. Ce que M0 n'a pas fait

- Aucun cours n'a été converti.
- Aucune figure ancienne n'a été remplacée.
- Les figures déclaratives ne sont utilisées par **aucun contenu publié** : seulement par les tests (une séance d'essai, non inscrite).
