import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Statistique à deux variables, sous-chapitre « Covariance » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Formule développée et formule des écarts, cov(x, x) = V(x), signe,
 * invariance par translation, effet d'un facteur, tableau avec effectifs.
 * TOUTES LES DONNÉES SONT FICTIVES. Séries différentes de celles du pilote M1-6.
 * Erreurs suivies : les deux erreurs du catalogue déjà observées au pilote M1-6 (oubli du produit des moyennes,
 * oubli de la division par l'effectif), complétées pour ce sous-chapitre.
 * Vérifications : src/tutor/statistiques.test.ts (chaque covariance et chaque motif recalculés sur les séries).
 */

export const SEANCE_MATHS_STATISTIQUES_COVARIANCE: Seance = {
  id: 'seance-maths-statistiques-covariance',
  titre: 'La covariance',
  subjectId: 'maths',
  objectif: 'Calculer la covariance d’une série double, avec ou sans effectifs, et interpréter son signe.',
  objectifs: [
    'Calculer la covariance d’une série double.',
    'Savoir que cov(x, x) = V(x).',
    'Interpréter son signe, et ce qui la change ou non.',
  ],
  chapterId: 'statistiques',
  notions: ['ajustement'],
  competencyId: 'maths.stats.ajustement',
  sousChapitre: 'maths/statistiques/covariance',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-variance': ['v-variance'],
    'q-signe': ['v-signe'],
    'q-translation': ['v-translation'],
    'q-calcul': ['v-calcul'],
    'q-effectifs': ['v-effectifs'],
    'q-pb-produits': ['v-pb-produits'],
    'q-pb-cov': ['v-pb-cov'],
  },
  limite: 'Le tableau des produits se remplit sur papier : ici on vérifie les sommes intermédiaires et la covariance.',

  deroule: [
    { kind: 'explication', id: 'e-formule' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-variance' },
    { kind: 'question', id: 'q-pb-produits' },
    { kind: 'question', id: 'q-pb-cov' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'question', id: 'q-translation' },
    { kind: 'question', id: 'q-effectifs' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-c', titre: 'Âge et taille d’un arbre (données fictives)', texte: 'On mesure l’âge x (en années) et la hauteur y (en m) de cinq jeunes arbres. Point moyen : G(2 ; 3).\n\nx : 0 ; 1 ; 2 ; 3 ; 4\n\ny : 1 ; 1 ; 2 ; 4 ; 7' },
    { id: 'c-d', titre: 'Distance et fréquentation (données fictives)', texte: 'On relève la distance x (en km) entre cinq villages et un marché, et le nombre y de vendeurs venus de chaque village. Point moyen : G(5 ; 6).\n\nx : 1 ; 3 ; 5 ; 7 ; 9\n\ny : 9 ; 8 ; 6 ; 3 ; 4' },
  ],

  explications: [
    {
      id: 'e-formule',
      titre: 'La covariance',
      approches: [
        {
          titre: 'Deux écritures, et un cas particulier',
          texte: 'cov(x, y) = $\\frac{1}{n}\\sum x_{i}y_{i} − \\bar{x}\\bar{y}$ : moyenne des produits MOINS produit des moyennes.\n\nAvec les écarts : cov(x, y) = $\\frac{1}{n}\\sum (x_{i} − \\bar{x})(y_{i} − \\bar{y})$.\n\nCas particulier : cov(x, x) = $\\frac{1}{n}\\sum x_{i}^{2} − \\bar{x}^{2}$ = V(x). La variance est la covariance d’un caractère avec lui-même.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On multiplie x et y pour chaque individu, on fait la moyenne de ces produits, et on retire le produit des deux moyennes.',
        },
      ],
      exemple: { enonce: 'x : 0 ; 1 ; 2 ; 3 ; 4 et y : 1 ; 1 ; 2 ; 4 ; 7.', etapes: ['Moyennes : $\\bar{x}$ = 10/5 = 2 et $\\bar{y}$ = 15/5 = 3.', 'Produits : 0 ; 1 ; 4 ; 12 ; 28, somme 45, moyenne 45/5 = 9.', 'cov = 9 − 2 × 3 = 3.'] },
    },
    {
      id: 'e-sens',
      titre: 'Ce que dit la covariance',
      approches: [
        {
          titre: 'Le signe, et ce qui la change',
          texte: 'cov > 0 : x et y tendent à varier dans le même sens (nuage qui monte).\ncov < 0 : en sens contraires (nuage qui descend).\n\nAjouter une même constante à tous les xᵢ ne change pas les écarts $x_{i} − \\bar{x}$ : la covariance ne change pas.\nMultiplier tous les yᵢ par 2 multiplie la covariance par 2.\n\nAvec des effectifs : cov = $\\frac{1}{N}\\sum n_{i}x_{i}y_{i} − \\bar{x}\\bar{y}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le signe dit si le nuage monte ou descend. Décaler tout le nuage ne change pas sa forme, donc pas sa covariance.',
        },
      ],
      exemple: { enonce: '(1 ; 1) trois fois et (5 ; 5) une fois, G(2 ; 2).', etapes: ['N = 4. Produits pondérés : 3 × 1 + 1 × 25 = 28.', 'Moyenne des produits : 28/4 = 7.', 'cov = 7 − 2 × 2 = 3, positive : le nuage monte.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'Tableau des produits, somme, division par n (ou N), puis on retranche $\\bar{x}\\bar{y}$.',
        },
        {
          titre: 'Les contrôles',
          texte: 'Le signe doit correspondre à la tendance du nuage. Avec la formule des écarts, on trouve le même résultat.',
        },
      ],
      exemple: { enonce: 'Série c-c avec les écarts.', etapes: ['Produits des écarts : 4 ; 2 ; 0 ; 1 ; 8.', 'Somme 15, puis $\\frac{15}{5}$ = 3.'] },
    },
    {
      id: 'x-produit',
      titre: 'Retrancher le produit des moyennes',
      approches: [
        {
          titre: 'Les deux temps',
          texte: 'Série c-c : la moyenne des produits vaut 9. Ce n’est PAS la covariance : il faut encore retrancher $\\bar{x}\\bar{y}$ = 6. cov = 3.\n\nSans la soustraction, le résultat dépendrait de la position du nuage dans le repère.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Si y est constant, la covariance doit être nulle. Avec y = 5 partout : moyenne des produits = 5$\\bar{x}$, et 5$\\bar{x}$ − $\\bar{x}$ × 5 = 0.',
        },
      ],
      exemple: { enonce: 'Série c-d.', etapes: ['Moyenne des produits : 24.', '24 − 5 × 6 = −6.'] },
    },
    {
      id: 'x-division',
      titre: 'Une covariance est une moyenne',
      approches: [
        {
          titre: 'Diviser par n',
          texte: 'Série c-c : la SOMME des produits des écarts vaut 15. La covariance est leur MOYENNE : $\\frac{15}{5}$ = 3.\n\nDe même, $\\sum x_{i}y_{i}$ = 45 doit être divisée par 5 avant de retrancher $\\bar{x}\\bar{y}$.',
        },
        {
          titre: 'Avec des effectifs',
          texte: 'On divise par l’effectif total N, somme des effectifs.',
        },
      ],
      exemple: { enonce: 'x : 1 ; 3 et y : 2 ; 6.', etapes: ['Écarts : (−1)(−2) + (1)(2) = 4.', 'cov = $\\frac{4}{2}$ = 2.'] },
    },
  ],

  hypotheses: [
    { id: 'produit', erreurId: 'maths.stats.oubli-produit-moyennes', libelle: 'tu as peut-être oublié de retrancher le produit des moyennes', sondes: ['s-produit'], explication: 'x-produit', transferts: ['t-produit'] },
    { id: 'division', erreurId: 'maths.stats.oubli-division-effectif', libelle: 'tu as peut-être additionné les produits sans diviser par l’effectif', sondes: ['s-division'], explication: 'x-division', transferts: ['t-division'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-variance', 'v-formule'] },
      enonce: 'La covariance de x et y est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{n}\\sum x_{i}y_{i} − \\bar{x}\\bar{y}$', '$\\frac{1}{n}\\sum x_{i}y_{i}$', '$\\sum x_{i}y_{i} − \\bar{x}\\bar{y}$', '$\\bar{x}\\bar{y}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'developpee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }, { si: { choix: 2 }, hypotheses: ['division'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié de retirer le produit des moyennes.' },
        { si: { choix: 2 }, texte: 'Tu as oublié de diviser par n : on fait la MOYENNE des produits.' },
        { si: { choix: 3 }, texte: 'Le produit des moyennes seul ne mesure pas la liaison.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Moyenne des produits moins produit des moyennes.',
    },
    {
      id: 'q-variance',
      accompagnement: { nouveauxCas: ['v-formule', 'v-variance'] },
      enonce: 'cov(x, x) est égale à :',
      format: { kind: 'choix', choix: ['V(x)', '0', '$\\bar{x}^{2}$', '1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lien-variance', contexte: 'cov-xx' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'cov(x, x) = moyenne des x² − $\\bar{x}$², c’est la variance, pas 0.' },
        { si: { choix: 2 }, texte: 'Il faut retirer $\\bar{x}$² de la moyenne des carrés : c’est V(x).' },
        { si: { choix: 3 }, texte: 'cov(x, x) dépend des données : c’est V(x).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'cov(x, x) = $\\frac{1}{n}\\sum x_{i}^{2} − \\bar{x}^{2}$ = V(x).',
    },
    {
      id: 'q-pb-produits',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-produits'] },
      enonce: 'Calcule la moyenne des produits $\\frac{1}{5}\\sum x_{i}y_{i}$.',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne-produits', contexte: 'c' } },
      diagnostics: [{ si: { valeur: '45' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{45}{5}$.',
      retourFaux: '0 + 1 + 4 + 12 + 28 = 45, puis 45 ÷ 5 = 9.',
    },
    {
      id: 'q-pb-cov',
      contexte: 'c-c',
      accompagnement: { nouveauxCas: ['v-effectifs', 'v-pb-cov'] },
      enonce: 'Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'covariance', contexte: 'c' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['produit'] }, { si: { valeur: '15' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : 9 − 6.',
      retourFaux: 'cov = 9 − $\\bar{x}\\bar{y}$ = 9 − 2 × 3 = 3.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-effectifs', 'v-calcul'] },
      enonce: 'x : 1 ; 2 ; 3 ; 4 et y : 2 ; 3 ; 5 ; 6. Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '7/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'covariance', contexte: 'quatre-points' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '47/4' }, hypotheses: ['produit'] }, { si: { valeur: '7' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{47}{4}$ − 2,5 × 4.',
      retourFaux: '$\\bar{x}$ = 2,5, $\\bar{y}$ = 4, $\\sum x_{i}y_{i}$ = 47 : cov = $\\frac{47}{4}$ − 10 = $\\frac{7}{4}$.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-translation', 'v-signe'] },
      enonce: 'La covariance d’une série double est positive. Cela signifie que :',
      format: { kind: 'choix', choix: ['x et y tendent à varier dans le même sens', 'x et y varient en sens contraires', 'tous les yᵢ sont positifs', 'x est la cause de y'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'positif' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sens contraires donnerait une covariance négative.' },
        { si: { choix: 2 }, texte: 'Le signe de cov ne parle pas du signe des valeurs, mais du sens de variation commun.' },
        { si: { choix: 3 }, texte: 'La covariance mesure une liaison, pas une cause.' },
      ],
      retourJuste: 'Oui : le nuage monte, en tendance.',
      retourFaux: 'cov > 0 : les deux caractères tendent à augmenter ensemble.',
    },
    {
      id: 'q-translation',
      accompagnement: { nouveauxCas: ['v-signe', 'v-translation'] },
      enonce: 'On ajoute 10 à toutes les valeurs de x. La covariance :',
      format: { kind: 'choix', choix: ['ne change pas', 'augmente de 10', 'est multipliée par 10', 'augmente de 10$\\bar{y}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'x-plus-dix' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les écarts à la moyenne ne changent pas : la covariance non plus.' },
        { si: { choix: 2 }, texte: 'On ajoute 10, on ne multiplie pas : les écarts restent les mêmes.' },
        { si: { choix: 3 }, texte: 'Les écarts xᵢ − $\\bar{x}$ ne bougent pas, donc la covariance ne change pas.' },
      ],
      retourJuste: 'Oui : les écarts $x_{i} − \\bar{x}$ sont les mêmes.',
      retourFaux: 'xᵢ et $\\bar{x}$ augmentent de 10 : les écarts, donc la covariance, ne changent pas.',
    },
    {
      id: 'q-effectifs',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-effectifs'] },
      enonce: 'Série : (1 ; 1) 3 fois et (5 ; 5) 1 fois. Le point moyen est G(2 ; 2). Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'deux-couples' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['produit'] }, { si: { valeur: '12' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{3 + 25}{4}$ − 4.',
      retourFaux: 'N = 4 : $\\frac{3 × 1 + 1 × 25}{4}$ = 7, puis 7 − 2 × 2 = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-variance', 't-produit'] },
      enonce: 'Avec les écarts aux moyennes, la covariance s’écrit :',
      format: { kind: 'choix', choix: ['$\\frac{1}{n}\\sum (x_{i} − \\bar{x})(y_{i} − \\bar{y})$', '$\\sum (x_{i} − \\bar{x})(y_{i} − \\bar{y})$', '$\\frac{1}{n}\\sum (x_{i} − \\bar{x})^{2}$', '$(\\bar{x} − \\bar{y})^{2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'ecarts' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }],
      retourJuste: 'Oui.',
      retourFaux: 'C’est la MOYENNE des produits des écarts : on divise par n.',
    },
    {
      id: 'v-variance',
      accompagnement: { nouveauxCas: ['v-formule', 't-division'] },
      enonce: 'cov(y, x) est égale à :',
      format: { kind: 'choix', choix: ['cov(x, y)', '−cov(x, y)', 'V(y)', '$\\frac{1}{\\text{cov}(x, y)}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lien-variance', contexte: 'symetrie' } },
      retourJuste: 'Oui : xᵢyᵢ = yᵢxᵢ.',
      retourFaux: 'Les produits xᵢyᵢ et yᵢxᵢ sont égaux : cov(y, x) = cov(x, y).',
    },
    {
      id: 'v-pb-produits',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-calcul', 't-division'] },
      enonce: 'Calcule la moyenne des produits $\\frac{1}{5}\\sum x_{i}y_{i}$.',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne-produits', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '120' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{120}{5}$.',
      retourFaux: '9 + 24 + 30 + 21 + 36 = 120, puis 120 ÷ 5 = 24.',
    },
    {
      id: 'v-pb-cov',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-effectifs', 't-produit'] },
      enonce: 'Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'covariance', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '24' }, hypotheses: ['produit'] }, { si: { valeur: '-30' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : 24 − 30.',
      retourFaux: 'cov = 24 − 5 × 6 = −6.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-effectifs', 't-produit'] },
      enonce: 'x : 2 ; 4 ; 6 et y : 1 ; 3 ; 8. Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '14/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'covariance', contexte: 'trois-points' } },
      aide: 'Tu peux écrire une fraction, par exemple 7/3.',
      diagnostics: [{ si: { valeur: '62/3' }, hypotheses: ['produit'] }, { si: { valeur: '14' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{62}{3}$ − 16.',
      retourFaux: '$\\bar{x}$ = 4, $\\bar{y}$ = 4, $\\sum x_{i}y_{i}$ = 62 : cov = $\\frac{62}{3}$ − 16 = $\\frac{14}{3}$.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-translation', 't-division'] },
      enonce: 'Le nuage d’une série descend nettement de gauche à droite. Le signe de la covariance est :',
      format: { kind: 'choix', choix: ['négatif', 'positif', 'nul', 'on ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'nuage' } },
      retourJuste: 'Oui.',
      retourFaux: 'Sens contraires : covariance négative.',
    },
    {
      id: 'v-translation',
      accompagnement: { nouveauxCas: ['v-signe', 't-produit'] },
      enonce: 'On multiplie toutes les valeurs de y par 2. La covariance :',
      format: { kind: 'choix', choix: ['est multipliée par 2', 'ne change pas', 'est multipliée par 4', 'augmente de 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'y-fois-deux' } },
      retourJuste: 'Oui : chaque écart $y_{i} − \\bar{y}$ est doublé.',
      retourFaux: 'Les écarts $y_{i} − \\bar{y}$ sont doublés, donc la covariance aussi.',
    },
    {
      id: 'v-effectifs',
      accompagnement: { nouveauxCas: ['v-calcul', 't-division'] },
      enonce: 'Série : (0 ; 4) 3 fois et (2 ; 0) 1 fois. Le point moyen est G(0,5 ; 3). Calcule cov(x, y).',
      format: { kind: 'nombre', attendu: '-3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'deux-couples-b' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['produit'] }, { si: { valeur: '-6' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : 0 − 0,5 × 3.',
      retourFaux: 'Tous les produits xᵢyᵢ sont nuls : moyenne 0, puis 0 − 0,5 × 3 = −1,5.',
    },

    // ─── Transferts ───
    {
      id: 't-produit',
      enonce: 'x : 0 ; 2 ; 4 et y : 3 ; 3 ; 6, de point moyen G(2 ; 4). La covariance vaut :',
      format: { kind: 'choix', choix: ['2', '10'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'covariance', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : 10 − 8.',
      retourFaux: 'Moyenne des produits : $\\frac{30}{3}$ = 10, puis 10 − 2 × 4 = 2.',
    },
    {
      id: 't-division',
      enonce: 'x : 1 ; 3 et y : 2 ; 6. La somme des produits des écarts vaut 4. La covariance vaut :',
      format: { kind: 'choix', choix: ['2', '4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{4}{2}$.',
      retourFaux: 'On divise par n = 2 : cov = 2.',
    },

    // ─── Sondes ───
    {
      id: 's-produit',
      enonce: 'Si y vaut 5 pour tous les individus, la covariance de x et y vaut :',
      format: { kind: 'choix', choix: ['0', '5$\\bar{x}$'], bonne: 0 },
      sonde: { hypothese: 'produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : y ne varie pas.',
      retourFaux: '5$\\bar{x}$ − $\\bar{x}$ × 5 = 0.',
    },
    {
      id: 's-division',
      enonce: 'Une covariance est :',
      format: { kind: 'choix', choix: ['une moyenne de produits', 'une somme de produits'], bonne: 0 },
      sonde: { hypothese: 'division', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est une moyenne : on divise par l’effectif.',
    },
  ],
};
