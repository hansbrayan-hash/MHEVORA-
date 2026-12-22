import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Matrices associées » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Les colonnes de la matrice sont les images des vecteurs de base ;
 * f(u) se calcule par produit matrice × colonne ; le produit représente la composition (ordre imposé) ; une
 * matrice 2 × 2 est inversible si et seulement si son déterminant est non nul.
 * Notation : une matrice 2 × 2 est écrite (a b / c d), lignes séparées par « / », comme dans le cours.
 * Erreurs suivies : écrire les images en lignes ; supposer le produit commutatif (erreur déjà répertoriée au
 * catalogue, maths.matrices.commutativite-supposee, complétée par cette séance).
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_MATRICES: Seance = {
  id: 'seance-maths-ev-matrices',
  titre: 'Matrice d’une application linéaire',
  subjectId: 'maths',
  objectif: 'Écrire la matrice d’une application linéaire, calculer une image et un produit de matrices dans le bon ordre, et utiliser le déterminant.',
  objectifs: [
    'Écrire la matrice d’une application linéaire.',
    'Calculer une image avec la matrice.',
    'Composer : produit de matrices dans le bon ordre.',
    'Utiliser le déterminant.',
  ],
  chapterId: 'espaces-vectoriels',
  notions: ['application-lineaire'],
  competencyId: 'maths.ev.lineaire',
  sousChapitre: 'maths/espaces-vectoriels/matrices-associees',
  review: 'pending',
  variantes: {
    'q-colonnes': ['v-colonnes'],
    'q-inversible': ['v-inversible'],
    'q-matrice': ['v-matrice'],
    'q-ordre': ['v-ordre'],
    'q-image': ['v-image'],
    'q-det': ['v-det'],
    'q-pb-produit': ['v-pb-produit'],
    'q-pb-comparer': ['v-pb-comparer'],
  },
  limite: 'Les matrices sont limitées aux tailles 2 × 2 et 2 × 3 ; les produits plus grands se calculent sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-colonnes' },
    { kind: 'question', id: 'q-matrice' },
    { kind: 'explication', id: 'e-image' },
    { kind: 'question', id: 'q-image' },
    { kind: 'explication', id: 'e-produit' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'explication', id: 'e-det' },
    { kind: 'question', id: 'q-inversible' },
    { kind: 'question', id: 'q-det' },
    { kind: 'question', id: 'q-pb-produit' },
    { kind: 'question', id: 'q-pb-comparer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-mn', titre: 'Deux matrices M et N', texte: 'M = (1 1 / 0 1) et N = (1 0 / 1 1) (lignes séparées par « / »).' },
    { id: 'c-pq', titre: 'Deux matrices P et Q', texte: 'P = (2 0 / 0 1) et Q = (0 1 / 1 0) (lignes séparées par « / »).' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Les colonnes sont les images',
      approches: [
        {
          titre: 'La règle',
          texte: 'Dans des bases fixées, la j-ième COLONNE de la matrice de f contient les coordonnées de f(eⱼ), l’image du j-ième vecteur de base.\n\nExemple : f(x ; y) = (x + 2y ; 3x − y).\nf(1 ; 0) = (1 ; 3) : première colonne. f(0 ; 1) = (2 ; −1) : deuxième colonne.\nM = (1 2 / 3 −1).\n\nf : ℝ³ → ℝ² a une matrice à 3 colonnes (départ) et 2 lignes (arrivée).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour écrire la matrice, on calcule l’image de chaque vecteur de base, et on la range en colonne, l’une à côté de l’autre.',
        },
      ],
      exemple: { enonce: 'Matrice de f(x ; y) = (2x ; x + y).', etapes: ['f(1 ; 0) = (2 ; 1) : première colonne.', 'f(0 ; 1) = (0 ; 1) : deuxième colonne.', 'M = (2 0 / 1 1).'] },
    },
    {
      id: 'e-image',
      titre: 'Calculer une image',
      approches: [
        {
          titre: 'Ligne fois colonne',
          texte: 'Si X est la colonne des coordonnées de u, celle de f(u) est M × X.\nChaque coefficient du résultat est « ligne de M fois colonne X » : on multiplie terme à terme et on additionne.\n\nM = (2 1 / −1 3) et X = (1 / 2) :\npremière ligne : 2 × 1 + 1 × 2 = 4 ; deuxième ligne : −1 × 1 + 3 × 2 = 5.\nf(1 ; 2) = (4 ; 5).',
        },
        {
          titre: 'Plus simplement',
          texte: 'On « couche » chaque ligne de M sur la colonne X, on multiplie case par case, et on additionne.',
        },
      ],
      exemple: { enonce: 'M = (1 2 / 3 −1), image de (2 ; 1).', etapes: ['Ligne 1 : 1 × 2 + 2 × 1 = 4.', 'Ligne 2 : 3 × 2 + (−1) × 1 = 5.', 'f(2 ; 1) = (4 ; 5).'] },
    },
    {
      id: 'e-produit',
      titre: 'Produit et composition',
      approches: [
        {
          titre: 'Le produit compose, dans l’ordre',
          texte: 'La matrice de g ∘ f est $M_g × M_f$ : on applique f d’abord, mais sa matrice est écrite à DROITE (comme dans g(f(u))).\n\nEn général, M × N ≠ N × M : l’ordre compte.\nM = (1 1 / 0 1), N = (1 0 / 1 1) : M × N = (2 1 / 1 1), mais N × M = (1 1 / 1 2).',
        },
        {
          titre: 'Plus simplement',
          texte: 'On lit de droite à gauche, comme g(f(u)) : d’abord f, puis g. Mettre ses chaussettes puis ses chaussures n’est pas pareil que l’inverse.',
        },
      ],
      exemple: { enonce: 'M = (1 1 / 0 1), N = (1 0 / 1 1) : M × N.', etapes: ['Case en haut à gauche : ligne 1 de M (1 1) fois colonne 1 de N (1 / 1) : 1 + 1 = 2.', 'En haut à droite : (1 1) fois (0 / 1) = 1. En bas : (0 1) fois les colonnes : 1 et 1.', 'M × N = (2 1 / 1 1).'] },
    },
    {
      id: 'e-det',
      titre: 'Le déterminant',
      approches: [
        {
          titre: 'Inversible ou non',
          texte: 'Pour M = (a b / c d) : det M = ad − bc.\n\nM est inversible ⇔ det M ≠ 0 ⇔ f est bijective.\n\nPourquoi : si det M = 0, les deux colonnes sont colinéaires, f écrase le plan sur une droite (ou un point), et on ne peut pas revenir en arrière.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On fait « diagonale moins anti-diagonale ». Si ça fait 0, la matrice écrase quelque chose : pas d’inverse.',
        },
      ],
      exemple: { enonce: 'det (3 2 / 4 1) ?', etapes: ['Diagonale : 3 × 1 = 3. Anti-diagonale : 2 × 4 = 8.', 'det = 3 − 8 = −5.', 'Non nul : la matrice est inversible.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les règles',
          texte: 'Colonnes = images des vecteurs de base. f(u) ↔ M × X. g ∘ f ↔ $M_g × M_f$. Inversible ⇔ déterminant non nul.',
        },
        {
          titre: 'Les deux pièges',
          texte: 'Ne pas écrire les images en lignes. Ne pas échanger l’ordre d’un produit de matrices.',
        },
      ],
      exemple: { enonce: 'det (3 2 / 4 1) ?', etapes: ['3 × 1 − 2 × 4 = −5.', 'Non nul : la matrice est inversible.'] },
    },
    {
      id: 'x-lignes',
      titre: 'Colonnes, pas lignes',
      approches: [
        {
          titre: 'Le repère',
          texte: 'f(x ; y) = (x + 2y ; 3x − y) : f(1 ; 0) = (1 ; 3) se lit VERTICALEMENT dans la première colonne de M = (1 2 / 3 −1).\n\nSi on l’écrit en ligne, on obtient la transposée (1 3 / 2 −1), qui ne donne pas les bonnes images.',
        },
        {
          titre: 'Vérifier',
          texte: 'Contrôle simple : chaque LIGNE de M contient les coefficients d’une coordonnée de f(x ; y). Ici la première ligne (1 2) correspond à x + 2y.',
        },
      ],
      exemple: { enonce: 'f(x ; y ; z) = (x + z ; y) : taille et matrice ?', etapes: ['3 colonnes (départ ℝ³), 2 lignes (arrivée ℝ²).', 'Colonnes : f(e₁) = (1 ; 0), f(e₂) = (0 ; 1), f(e₃) = (1 ; 0).', 'M = (1 0 1 / 0 1 0).'] },
    },
    {
      id: 'x-commutatif',
      titre: 'L’ordre d’un produit compte',
      approches: [
        {
          titre: 'Un calcul qui tranche',
          texte: 'M = (1 1 / 0 1), N = (1 0 / 1 1) : M × N = (2 1 / 1 1) mais N × M = (1 1 / 1 2).\n\nContrairement aux nombres, on ne peut pas échanger les facteurs.',
        },
        {
          titre: 'Pourquoi',
          texte: 'Un produit représente une composition : tourner puis étirer ne donne pas, en général, la même chose qu’étirer puis tourner.',
        },
      ],
      exemple: { enonce: 'P = (2 0 / 0 1), Q = (0 1 / 1 0).', etapes: ['P × Q = (0 2 / 1 0).', 'Q × P = (0 1 / 2 0).', 'Différents.'] },
    },
  ],

  hypotheses: [
    { id: 'lignes', erreurId: 'maths.matrices.images-en-lignes', libelle: 'tu as peut-être écrit les images des vecteurs de base en lignes au lieu de colonnes', sondes: ['s-lignes'], explication: 'x-lignes', transferts: ['t-lignes'] },
    { id: 'commutatif', erreurId: 'maths.matrices.commutativite-supposee', libelle: 'tu as peut-être échangé l’ordre des facteurs d’un produit de matrices', sondes: ['s-commutatif'], explication: 'x-commutatif', transferts: ['t-commutatif'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-colonnes',
      accompagnement: { nouveauxCas: ['v-inversible', 'v-colonnes'] },
      enonce: 'Dans des bases fixées, la j-ième colonne de la matrice de f contient :',
      format: { kind: 'choix', choix: ['les coordonnées de f(eⱼ)', 'les coordonnées de eⱼ', 'la j-ième coordonnée de toutes les images', 'les coefficients de la j-ième coordonnée de f(x ; y)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-colonnes', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['lignes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi les coordonnées de eⱼ : ce serait la matrice de l’identité. On range les IMAGES.' },
        { si: { choix: 2 }, texte: 'Tu as choisi une ligne : la j-ième coordonnée de toutes les images forme une LIGNE, pas une colonne.' },
        { si: { choix: 3 }, texte: 'Tu as lu les coefficients de la formule en colonnes : ils se lisent en LIGNES. Les colonnes sont les images.' },
      ],
      retourJuste: 'Oui : colonne j = image du j-ième vecteur de base.',
      retourFaux: 'Les colonnes sont les images des vecteurs de base : colonne j = coordonnées de f(eⱼ). Les coefficients d’une coordonnée de f(x ; y) forment une LIGNE.',
    },
    {
      id: 'q-matrice',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-matrice'] },
      enonce: 'Quelle est la matrice de f(x ; y) = (x + 2y ; 3x − y) dans la base canonique ?',
      format: { kind: 'choix', choix: ['(1 2 / 3 −1)', '(1 3 / 2 −1)', '(1 2 / −1 3)', '(3 −1 / 1 2)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ecrire-matrice', contexte: 'R2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lignes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as rangé les images en lignes : f(1 ; 0) = (1 ; 3) va en COLONNE.' },
        { si: { choix: 2 }, texte: 'Vérifie la deuxième ligne : 3x − y donne (3 −1), dans cet ordre.' },
        { si: { choix: 3 }, texte: 'Tu as échangé les lignes : la première ligne correspond à la première coordonnée, x + 2y.' },
      ],
      retourJuste: 'Oui : colonnes (1 ; 3) et (2 ; −1).',
      retourFaux: 'f(1 ; 0) = (1 ; 3) et f(0 ; 1) = (2 ; −1) sont les COLONNES : M = (1 2 / 3 −1).',
    },
    {
      id: 'q-image',
      accompagnement: { nouveauxCas: ['v-det', 'v-image'] },
      enonce: 'f a pour matrice M = (2 1 / −1 3). Quelle est la deuxième coordonnée de f(1 ; 2) ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-image', contexte: 'R2' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['lignes'] }],
      retourJuste: 'Oui : f(1 ; 2) = (4 ; 5).',
      retourFaux: 'Deuxième ligne de M fois la colonne (1 ; 2) : −1 × 1 + 3 × 2 = 5. (Première coordonnée : 2 + 2 = 4.)',
    },
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['v-inversible', 'v-ordre'] },
      enonce: 'f et g ont pour matrices $M_f$ et $M_g$. La matrice de g ∘ f est :',
      format: { kind: 'choix', choix: ['$M_g × M_f$', '$M_f × M_g$', '$M_f + M_g$', 'indifféremment $M_g × M_f$ ou $M_f × M_g$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit-composition', contexte: 'g-rond-f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['commutatif'] }, { si: { choix: 3 }, hypotheses: ['commutatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit $M_f × M_g$ : ce serait f ∘ g. Pour g ∘ f, la matrice de f est à droite.' },
        { si: { choix: 2 }, texte: 'Tu as choisi la somme : composer, c’est enchaîner, donc multiplier.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « indifféremment » : le produit de matrices ne commute pas en général.' },
      ],
      retourJuste: 'Oui : f agit en premier, sa matrice est à droite.',
      retourFaux: '(g ∘ f)(u) = g(f(u)) ↔ $M_g × (M_f × X)$ : la matrice est $M_g × M_f$, et l’ordre ne peut pas être échangé.',
    },
    {
      id: 'q-inversible',
      accompagnement: { nouveauxCas: ['v-image', 'v-inversible'] },
      enonce: 'La matrice M = (a b / c d) est inversible si et seulement si :',
      format: { kind: 'choix', choix: ['ad − bc ≠ 0', 'ad − bc = 0', 'a, b, c, d sont tous non nuls', 'ad + bc ≠ 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'critere-inversible', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi ad − bc = 0 : c’est le cas NON inversible.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « tous non nuls » : (1 1 / 1 1) a tous ses coefficients non nuls, et det = 0.' },
        { si: { choix: 3 }, texte: 'Tu as mis un + : le déterminant est ad MOINS bc.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'M est inversible ⇔ det M = ad − bc ≠ 0.',
    },
    {
      id: 'q-det',
      accompagnement: { nouveauxCas: ['v-image', 'v-det'] },
      enonce: 'Calcule le déterminant de M = (3 2 / 4 1).',
      format: { kind: 'nombre', attendu: '-5' },
      evaluation: { niveau: 'application', situation: { capacite: 'determinant', contexte: '3241' } },
      retourJuste: 'Oui : 3 − 8 = −5, la matrice est inversible.',
      retourFaux: 'det M = ad − bc = 3 × 1 − 2 × 4 = −5.',
    },
    {
      id: 'q-pb-produit',
      contexte: 'c-mn',
      accompagnement: { nouveauxCas: ['v-det', 'v-pb-produit'] },
      enonce: 'Quel est le coefficient en haut à gauche de M × N ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-matrices', contexte: 'MN' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui : 1 × 1 + 1 × 1 = 2.',
      retourFaux: 'Première ligne de M (1 1) fois première colonne de N (1 ; 1) : 1 + 1 = 2. (Avec N × M, on trouverait 1.)',
    },
    {
      id: 'q-pb-comparer',
      contexte: 'c-mn',
      accompagnement: { nouveauxCas: ['v-image', 't-commutatif'] },
      enonce: 'A-t-on M × N = N × M ?',
      format: { kind: 'choix', choix: ['Non : M × N = (2 1 / 1 1) et N × M = (1 1 / 1 2)', 'Oui : le produit est commutatif', 'Oui : M et N ont le même déterminant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-produits', contexte: 'MN' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['commutatif'] }, { si: { choix: 2 }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui : l’ordre compte.',
      retourFaux: 'M × N = (2 1 / 1 1) mais N × M = (1 1 / 1 2) : les deux produits sont différents.',
    },

    // ─── Variantes ───
    {
      id: 'v-colonnes',
      accompagnement: { nouveauxCas: ['v-inversible', 't-lignes'] },
      enonce: 'f : ℝ³ → ℝ² est linéaire. Dans les bases canoniques, sa matrice a :',
      format: { kind: 'choix', choix: ['2 lignes et 3 colonnes', '3 lignes et 2 colonnes', '3 lignes et 3 colonnes', '2 lignes et 2 colonnes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-colonnes', contexte: 'taille' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lignes'] }],
      retourJuste: 'Oui : une colonne par vecteur de base de ℝ³, une ligne par coordonnée de ℝ².',
      retourFaux: 'Une colonne par vecteur de la base de départ (3), une ligne par coordonnée d’arrivée (2) : 2 lignes et 3 colonnes.',
    },
    {
      id: 'v-matrice',
      accompagnement: { nouveauxCas: ['v-ordre', 't-commutatif'] },
      enonce: 'Quelle est la matrice de f(x ; y) = (2x − y ; x + 4y) dans la base canonique ?',
      format: { kind: 'choix', choix: ['(2 −1 / 1 4)', '(2 1 / −1 4)', '(−1 2 / 4 1)', '(1 4 / 2 −1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ecrire-matrice', contexte: 'R2-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lignes'] }],
      retourJuste: 'Oui : colonnes (2 ; 1) et (−1 ; 4).',
      retourFaux: 'f(1 ; 0) = (2 ; 1) et f(0 ; 1) = (−1 ; 4) sont les colonnes : M = (2 −1 / 1 4).',
    },
    {
      id: 'v-image',
      accompagnement: { nouveauxCas: ['v-det', 't-lignes'] },
      enonce: 'f a pour matrice M = (1 −2 / 3 0). Quelle est la première coordonnée de f(2 ; 1) ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-image', contexte: 'R2-bis' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['lignes'] }],
      retourJuste: 'Oui : f(2 ; 1) = (0 ; 6).',
      retourFaux: 'Première ligne (1 −2) fois la colonne (2 ; 1) : 2 − 2 = 0. (Deuxième coordonnée : 6.)',
    },
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-inversible', 't-lignes'] },
      enonce: 'Le produit $M_f × M_g$ est la matrice de :',
      format: { kind: 'choix', choix: ['f ∘ g', 'g ∘ f', 'f + g', 'f ∘ g et g ∘ f, qui sont égales'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit-composition', contexte: 'f-rond-g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['commutatif'] }, { si: { choix: 3 }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui : la matrice de droite agit en premier.',
      retourFaux: '$M_f × M_g × X$ : g agit d’abord, puis f. C’est la matrice de f ∘ g, en général différente de g ∘ f.',
    },
    {
      id: 'v-inversible',
      accompagnement: { nouveauxCas: ['v-image', 't-lignes'] },
      enonce: 'Si det M = 0, alors :',
      format: { kind: 'choix', choix: ['M n’est pas inversible', 'M est inversible', 'M est la matrice nulle', 'M est l’identité'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'critere-inversible', contexte: 'det-nul' } },
      retourJuste: 'Oui : l’application associée n’est pas bijective.',
      retourFaux: 'det M = 0 ⇔ M non inversible. Exemple : (1 2 / 2 4) a un déterminant nul sans être nulle.',
    },
    {
      id: 'v-det',
      accompagnement: { nouveauxCas: ['v-image', 't-commutatif'] },
      enonce: 'Calcule le déterminant de M = (2 −1 / 5 3).',
      format: { kind: 'nombre', attendu: '11' },
      evaluation: { niveau: 'application', situation: { capacite: 'determinant', contexte: '2-153' } },
      retourJuste: 'Oui : 6 + 5 = 11.',
      retourFaux: 'det M = 2 × 3 − (−1) × 5 = 6 + 5 = 11.',
    },
    {
      id: 'v-pb-produit',
      contexte: 'c-pq',
      accompagnement: { nouveauxCas: ['v-det', 't-lignes'] },
      enonce: 'Quel est le coefficient en haut à droite de P × Q ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-matrices', contexte: 'PQ' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui : P × Q = (0 2 / 1 0).',
      retourFaux: 'Première ligne de P (2 0) fois deuxième colonne de Q (1 ; 0) : 2. (Avec Q × P, on trouverait 1.)',
    },
    {
      id: 'v-pb-comparer',
      contexte: 'c-pq',
      accompagnement: { nouveauxCas: ['v-image', 't-commutatif'] },
      enonce: 'A-t-on P × Q = Q × P ?',
      format: { kind: 'choix', choix: ['Non : P × Q = (0 2 / 1 0) et Q × P = (0 1 / 2 0)', 'Oui : le produit est commutatif', 'Oui : P est diagonale'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-produits', contexte: 'PQ' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['commutatif'] }, { si: { choix: 2 }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P × Q = (0 2 / 1 0) et Q × P = (0 1 / 2 0) : différents, même avec P diagonale.',
    },

    // ─── Transferts ───
    {
      id: 't-lignes',
      enonce: 'Quelle est la matrice de f(x ; y ; z) = (x + z ; y) dans les bases canoniques ?',
      format: { kind: 'choix', choix: ['(1 0 1 / 0 1 0)', '(1 0 / 0 1 / 1 0)', '(1 1 / 0 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ecrire-matrice', contexte: 'R3-R2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['lignes'] }],
      retourJuste: 'Oui : 2 lignes, 3 colonnes.',
      retourFaux: 'Colonnes f(e₁) = (1 ; 0), f(e₂) = (0 ; 1), f(e₃) = (1 ; 0) : M = (1 0 1 / 0 1 0).',
    },
    {
      id: 't-commutatif',
      enonce: 'A = (1 2 / 0 1) et B = (0 0 / 1 0). Quel est le coefficient en bas à droite de A × B ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-matrices', contexte: 'AB' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['commutatif'] }],
      retourJuste: 'Oui : A × B = (2 0 / 1 0).',
      retourFaux: 'Deuxième ligne de A (0 1) fois deuxième colonne de B (0 ; 0) : 0. (B × A donnerait 2 à cette place.)',
    },

    // ─── Sondes ───
    {
      id: 's-lignes',
      enonce: 'Dans la matrice de f, où écrit-on les coordonnées de f(e₁) ?',
      format: { kind: 'choix', choix: ['Dans la première colonne', 'Dans la première ligne'], bonne: 0 },
      sonde: { hypothese: 'lignes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Dans la première colonne.',
    },
    {
      id: 's-commutatif',
      enonce: 'Pour deux matrices carrées A et B, a-t-on toujours A × B = B × A ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'commutatif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : en général, A × B ≠ B × A.',
      retourFaux: 'Non : (1 1 / 0 1) × (1 0 / 1 1) = (2 1 / 1 1), mais dans l’autre ordre on trouve (1 1 / 1 2).',
    },
  ],
};
