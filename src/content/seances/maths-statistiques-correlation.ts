import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Statistique à deux variables, sous-chapitre « Coefficient de corrélation linéaire »
 * (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. r = cov / (σ(x)σ(y)), −1 ≤ r ≤ 1, signe, qualité de l'ajustement selon |r|,
 * seuil fixé par l'énoncé, corrélation n'est pas causalité.
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : division par le produit des variances (au lieu des écarts types) ; erreur existante
 * maths.statistiques.correlation-causalite, complétée.
 * Vérifications : src/tutor/statistiques.test.ts.
 */

export const SEANCE_MATHS_STATISTIQUES_CORRELATION: Seance = {
  id: 'seance-maths-statistiques-correlation',
  titre: 'Le coefficient de corrélation',
  subjectId: 'maths',
  objectif: 'Calculer le coefficient de corrélation linéaire et dire ce qu’il permet de conclure.',
  objectifs: [
    'Calculer le coefficient de corrélation r.',
    'Savoir qu’il est entre −1 et 1.',
    'Juger la qualité d’un ajustement, sans parler de cause.',
  ],
  chapterId: 'statistiques',
  notions: ['ajustement'],
  competencyId: 'maths.stats.ajustement',
  sousChapitre: 'maths/statistiques/coefficient-correlation-lineaire',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-bornes': ['v-bornes'],
    'q-signe': ['v-signe'],
    'q-qualite': ['v-qualite'],
    'q-calcul': ['v-calcul'],
    'q-cause': ['v-cause'],
    'q-pb-r': ['v-pb-r'],
    'q-pb-conclusion': ['v-pb-conclusion'],
  },
  limite: 'Les racines carrées se calculent à la main ou à la calculatrice : ici les valeurs sont choisies pour des calculs exacts.',

  deroule: [
    { kind: 'explication', id: 'e-formule' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-bornes' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-pb-r' },
    { kind: 'explication', id: 'e-interpreter' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'question', id: 'q-qualite' },
    { kind: 'question', id: 'q-pb-conclusion' },
    { kind: 'question', id: 'q-cause' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-r', titre: 'Pluie et ventes de sandales (données fictives)', texte: 'Pour une série double, on a calculé : cov(x, y) = −12, V(x) = 9, V(y) = 25.\n\nL’énoncé précise : on juge l’ajustement affine justifié si |r| ≥ 0,87.' },
    { id: 'c-s', titre: 'Superficie et récolte (données fictives)', texte: 'Pour une série double, on a calculé : cov(x, y) = 9, V(x) = 4, V(y) = 25.\n\nL’énoncé précise : on juge l’ajustement affine justifié si |r| ≥ 0,87.' },
  ],

  explications: [
    {
      id: 'e-formule',
      titre: 'Le coefficient r',
      approches: [
        {
          titre: 'La formule et ses valeurs',
          texte: 'r = $\\frac{\\text{cov}(x, y)}{σ(x)σ(y)}$, avec σ(x) = $\\sqrt{V(x)}$ et σ(y) = $\\sqrt{V(y)}$.\nOn divise par les ÉCARTS TYPES, pas par les variances.\n\nr est toujours compris entre −1 et 1, et il a le signe de la covariance. Un résultat hors de [−1 ; 1] signale une erreur de calcul.',
        },
        {
          titre: 'Plus simplement',
          texte: 'r est une « note d’alignement » entre −1 et 1. Le signe dit si ça monte ou descend, la taille dit si les points sont bien alignés.',
        },
      ],
      exemple: { enonce: 'cov = 6, V(x) = 4, V(y) = 16 : calcule r.', etapes: ['Écarts types : σ(x) = √4 = 2 et σ(y) = √16 = 4.', 'r = 6/(2 × 4) = 6/8.', 'r = 0,75, bien entre −1 et 1.'] },
    },
    {
      id: 'e-interpreter',
      titre: 'Ce que r permet de dire',
      approches: [
        {
          titre: 'Qualité de l’ajustement, et pas de cause',
          texte: 'Plus |r| est proche de 1, plus les points sont proches d’une droite. r = −0,97 indique un meilleur ajustement que r = 0,85 : c’est |r| qui compte.\nLe seuil (souvent |r| ≥ 0,87) est donné par l’énoncé.\n\nr mesure une liaison LINÉAIRE. Il ne prouve pas que l’un est la cause de l’autre : un troisième facteur (la taille d’une ville, par exemple) ou le hasard peuvent expliquer la liaison.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On regarde la taille de r sans son signe. Proche de 1 : bien aligné. Et deux choses qui montent ensemble ne se causent pas forcément l’une l’autre.',
        },
      ],
      exemple: { enonce: 'cov = −12, σ(x) = 3, σ(y) = 5, seuil 0,87.', etapes: ['r = −12/(3 × 5) = −0,8.', '|r| = 0,8 < 0,87.', 'L’ajustement affine n’est pas jugé justifié.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'r = cov / (σ(x)σ(y)) ; résultat entre −1 et 1, du signe de cov.',
        },
        {
          titre: 'La conclusion',
          texte: 'Comparer |r| au seuil de l’énoncé. Conclure sur l’ajustement, jamais sur une cause.',
        },
      ],
      exemple: { enonce: 'Série c-s.', etapes: ['r = $\\frac{9}{2 × 5}$ = 0,9.', '0,9 ≥ 0,87 : ajustement justifié.'] },
    },
    {
      id: 'x-variances',
      titre: 'Écarts types, pas variances',
      approches: [
        {
          titre: 'Le piège',
          texte: 'cov = 6, V(x) = 4, V(y) = 16. Avec les variances : $\\frac{6}{64}$ ≈ 0,09, qui ferait croire à une liaison très faible. Avec les écarts types : $\\frac{6}{2 × 4}$ = 0,75.\n\nLe dénominateur est σ(x)σ(y) = $\\sqrt{V(x) × V(y)}$.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Si y = x pour tous les individus, r doit valoir 1 : cov = V(x) et σ(x)σ(y) = V(x). Avec les variances, on trouverait $\\frac{1}{V(x)}$.',
        },
      ],
      exemple: { enonce: 'cov = 4, V(x) = 4, V(y) = 9.', etapes: ['σ(x)σ(y) = 2 × 3 = 6.', 'r = $\\frac{4}{6} = \\frac{2}{3}$.'] },
    },
    {
      id: 'x-cause',
      titre: 'Liaison n’est pas cause',
      approches: [
        {
          titre: 'Un facteur commun',
          texte: 'Dans des villes, le nombre de pharmacies et le nombre de naissances sont très corrélés. Les pharmacies ne font pas naître d’enfants : les deux nombres augmentent avec la TAILLE de la ville.',
        },
        {
          titre: 'Ce qu’on peut écrire',
          texte: '« Les deux caractères sont fortement liés linéairement ; un ajustement affine est justifié. » Parler de cause demande une autre information que r.',
        },
      ],
      exemple: { enonce: 'Ventes de glaces et noyades, r = 0,93.', etapes: ['Facteur commun : la chaleur.', 'Les glaces ne causent pas les noyades.'] },
    },
  ],

  hypotheses: [
    { id: 'variances', erreurId: 'maths.statistiques.r-variances', libelle: 'tu as peut-être divisé par les variances au lieu des écarts types', sondes: ['s-variances'], explication: 'x-variances', transferts: ['t-variances'] },
    { id: 'cause', erreurId: 'maths.statistiques.correlation-causalite', libelle: 'tu as peut-être conclu à une cause à partir du seul coefficient', sondes: ['s-cause'], explication: 'x-cause', transferts: ['t-cause'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-bornes', 'v-formule'] },
      enonce: 'Le coefficient de corrélation linéaire est :',
      format: { kind: 'choix', choix: ['r = $\\frac{\\text{cov}(x, y)}{σ(x)σ(y)}$', 'r = $\\frac{\\text{cov}(x, y)}{V(x)V(y)}$', 'r = $\\frac{\\text{cov}(x, y)}{V(x)}$', 'r = cov(x, y) × σ(x)σ(y)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['variances'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as divisé par les variances : il faut les écarts types, leurs racines.' },
        { si: { choix: 2 }, texte: 'Il faut diviser par σ(x)σ(y), pas par V(x) seule.' },
        { si: { choix: 3 }, texte: 'On DIVISE par σ(x)σ(y), on ne multiplie pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'r = cov / (σ(x)σ(y)) : on divise par les écarts types.',
    },
    {
      id: 'q-bornes',
      accompagnement: { nouveauxCas: ['v-formule', 'v-bornes'] },
      enonce: 'Le coefficient de corrélation r vérifie toujours :',
      format: { kind: 'choix', choix: ['−1 ≤ r ≤ 1', '0 ≤ r ≤ 1', 'r ≥ 0', '−100 ≤ r ≤ 100'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'r peut être négatif, quand le nuage descend.' },
        { si: { choix: 2 }, texte: 'r a le signe de la covariance : il peut être négatif.' },
        { si: { choix: 3 }, texte: 'r est toujours entre −1 et 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'r est compris entre −1 et 1, et peut être négatif.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-cause', 'v-calcul'] },
      enonce: 'cov(x, y) = 6, V(x) = 4 et V(y) = 16. Calcule r.',
      format: { kind: 'nombre', attendu: '3/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'positif' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '3/32' }, hypotheses: ['variances'] }],
      retourJuste: 'Oui : $\\frac{6}{2 × 4}$.',
      retourFaux: 'σ(x) = 2, σ(y) = 4 : r = $\\frac{6}{8} = \\frac{3}{4}$.',
    },
    {
      id: 'q-pb-r',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-cause', 'v-pb-r'] },
      enonce: 'Calcule r.',
      format: { kind: 'nombre', attendu: '-4/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'coefficient', contexte: 'r' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '-4/75' }, hypotheses: ['variances'] }],
      retourJuste: 'Oui : $\\frac{−12}{3 × 5}$.',
      retourFaux: 'σ(x) = 3, σ(y) = 5 : r = $\\frac{−12}{15} = −\\frac{4}{5}$.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-qualite', 'v-signe'] },
      enonce: 'Pour une série, r = −0,92. Cela signifie que :',
      format: { kind: 'choix', choix: ['les points sont proches d’une droite qui descend', 'il n’y a aucune liaison', 'les points sont proches d’une droite qui monte', 'x diminue y'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'negatif' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['cause'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '|r| = 0,92 est proche de 1 : la liaison est forte.' },
        { si: { choix: 2 }, texte: 'r est négatif : la droite descend.' },
        { si: { choix: 3 }, texte: 'r ne prouve aucune cause.' },
      ],
      retourJuste: 'Oui : |r| proche de 1, r négatif.',
      retourFaux: '|r| = 0,92 est proche de 1 (forte liaison linéaire), et r < 0 : la droite descend.',
    },
    {
      id: 'q-qualite',
      accompagnement: { nouveauxCas: ['v-signe', 'v-qualite'] },
      enonce: 'Quel coefficient indique le MEILLEUR ajustement affine ?',
      format: { kind: 'choix', choix: ['r = −0,97', 'r = 0,85', 'r = 0,5', 'r = 0,1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'qualite', contexte: 'comparer' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est |r| qui compte : 0,97 > 0,85.' },
        { si: { choix: 2 }, texte: '|0,5| est loin de 1 : ajustement médiocre.' },
        { si: { choix: 3 }, texte: '0,1 est proche de 0 : presque pas de liaison linéaire.' },
      ],
      retourJuste: 'Oui : c’est |r| qui compte.',
      retourFaux: '|−0,97| = 0,97 est le plus proche de 1. Le signe donne seulement le sens.',
    },
    {
      id: 'q-pb-conclusion',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-cause', 'v-pb-conclusion'] },
      enonce: 'Avec ce coefficient, que conclut-on ?',
      format: { kind: 'choix', choix: ['L’ajustement affine n’est pas jugé justifié', 'L’ajustement est justifié car r est négatif', 'L’ajustement est justifié car |r| > 0,5', 'La pluie fait baisser les ventes'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'justification', contexte: 'r' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['cause'] }],
      retourJuste: 'Oui : 0,8 < 0,87.',
      retourFaux: '|r| = 0,8 est inférieur au seuil 0,87 fixé par l’énoncé.',
    },
    {
      id: 'q-cause',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-cause'] },
      enonce: 'Dans six villes (données fictives), le nombre de pharmacies et le nombre de naissances ont un coefficient r = 0,95. Quelle conclusion est correcte ?',
      format: { kind: 'choix', choix: ['Les deux nombres sont fortement liés linéairement ; la taille des villes peut l’expliquer', 'Les pharmacies font augmenter les naissances', 'Les naissances font ouvrir des pharmacies, c’est prouvé', 'r ne permet rien de conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'interpretation', contexte: 'pharmacies' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cause'] }, { si: { choix: 2 }, hypotheses: ['cause'] }],
      retourJuste: 'Oui : liaison forte, pas forcément une cause.',
      retourFaux: 'r mesure une liaison linéaire ; un facteur commun (la taille de la ville) l’explique ici.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-bornes', 't-variances'] },
      enonce: 'Le coefficient r a toujours le même signe que :',
      format: { kind: 'choix', choix: ['la covariance', 'V(x)', '$\\bar{x}$', '$\\bar{y}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'signe' } },
      retourJuste: 'Oui : σ(x)σ(y) est positif.',
      retourFaux: 'Le dénominateur σ(x)σ(y) est positif : r a le signe de cov.',
    },
    {
      id: 'v-bornes',
      accompagnement: { nouveauxCas: ['v-formule', 't-cause'] },
      enonce: 'Un élève trouve r = 1,4. Que conclure ?',
      format: { kind: 'choix', choix: ['Il a fait une erreur de calcul', 'L’ajustement est excellent', 'La liaison est plus que parfaite', 'Rien de particulier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes', contexte: 'controle' } },
      retourJuste: 'Oui : r ne dépasse jamais 1.',
      retourFaux: 'r est toujours entre −1 et 1 : 1,4 signale une erreur.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-cause', 't-variances'] },
      enonce: 'cov(x, y) = −3, V(x) = 1 et V(y) = 25. Calcule r.',
      format: { kind: 'nombre', attendu: '-3/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'negatif' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '-3/25' }, hypotheses: ['variances'] }],
      retourJuste: 'Oui : $\\frac{−3}{1 × 5}$.',
      retourFaux: 'σ(x) = 1, σ(y) = 5 : r = $−\\frac{3}{5}$.',
    },
    {
      id: 'v-pb-r',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-cause', 't-variances'] },
      enonce: 'Calcule r.',
      format: { kind: 'nombre', attendu: '9/10' },
      evaluation: { niveau: 'application', situation: { capacite: 'coefficient', contexte: 's' } },
      aide: 'Tu peux écrire une fraction ou un nombre décimal.',
      diagnostics: [{ si: { valeur: '9/100' }, hypotheses: ['variances'] }],
      retourJuste: 'Oui : $\\frac{9}{2 × 5}$.',
      retourFaux: 'σ(x) = 2, σ(y) = 5 : r = $\\frac{9}{10}$.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-qualite', 't-cause'] },
      enonce: 'Pour une série, r = 0,08. Cela signifie que :',
      format: { kind: 'choix', choix: ['il n’y a pratiquement pas de liaison linéaire', 'les points sont presque alignés sur une droite qui monte', 'les points sont presque alignés sur une droite qui descend', 'x est presque la cause de y'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'proche-zero' } },
      retourJuste: 'Oui.',
      retourFaux: '|r| proche de 0 : pas de liaison linéaire nette.',
    },
    {
      id: 'v-qualite',
      accompagnement: { nouveauxCas: ['v-signe', 't-variances'] },
      enonce: 'Deux séries ont r₁ = 0,9 et r₂ = −0,95. Laquelle est la mieux ajustée par une droite ?',
      format: { kind: 'choix', choix: ['La seconde', 'La première', 'Elles se valent', 'On ne peut pas comparer un r négatif'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'qualite', contexte: 'deux-series' } },
      retourJuste: 'Oui : 0,95 > 0,9.',
      retourFaux: 'On compare |r₁| = 0,9 et |r₂| = 0,95.',
    },
    {
      id: 'v-pb-conclusion',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-cause', 't-variances'] },
      enonce: 'Avec ce coefficient, que conclut-on ?',
      format: { kind: 'choix', choix: ['L’ajustement affine est jugé justifié', 'L’ajustement n’est pas justifié car r < 1', 'La superficie est la seule cause de la récolte', 'On ne peut rien conclure sans la droite'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'justification', contexte: 's' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['cause'] }],
      retourJuste: 'Oui : 0,9 ≥ 0,87.',
      retourFaux: '|r| = 0,9 dépasse le seuil 0,87 de l’énoncé.',
    },
    {
      id: 'v-cause',
      accompagnement: { nouveauxCas: ['v-calcul', 't-variances'] },
      enonce: 'Sur plusieurs mois (données fictives), les ventes de glaces et le nombre de noyades ont un coefficient r = 0,93. Quelle conclusion est correcte ?',
      format: { kind: 'choix', choix: ['Les deux sont fortement liés linéairement ; la chaleur peut l’expliquer', 'Manger une glace fait courir un risque de noyade', 'Interdire les glaces ferait baisser les noyades', 'r = 0,93 ne veut rien dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'interpretation', contexte: 'glaces' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cause'] }, { si: { choix: 2 }, hypotheses: ['cause'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un facteur commun, la chaleur, fait monter les deux. r ne prouve pas de cause.',
    },

    // ─── Transferts ───
    {
      id: 't-variances',
      enonce: 'cov(x, y) = 4, V(x) = 4 et V(y) = 9. Le coefficient r vaut :',
      format: { kind: 'choix', choix: ['$\\frac{2}{3}$', '$\\frac{1}{9}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['variances'] }],
      retourJuste: 'Oui : $\\frac{4}{2 × 3}$.',
      retourFaux: 'σ(x)σ(y) = 2 × 3 = 6, donc r = $\\frac{4}{6} = \\frac{2}{3}$.',
    },
    {
      id: 't-cause',
      enonce: 'Chez des enfants de 6 à 12 ans (données fictives), la pointure et le score en lecture ont r = 0,9. On peut dire :',
      format: { kind: 'choix', choix: ['Les deux sont liés ; l’âge peut l’expliquer', 'Avoir de grands pieds fait mieux lire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'interpretation', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cause'] }],
      retourJuste: 'Oui : l’âge fait grandir les pieds et progresser en lecture.',
      retourFaux: 'Un facteur commun, l’âge, explique la liaison.',
    },

    // ─── Sondes ───
    {
      id: 's-variances',
      enonce: 'L’écart type σ(x) est :',
      format: { kind: 'choix', choix: ['la racine carrée de V(x)', 'égal à V(x)'], bonne: 0 },
      sonde: { hypothese: 'variances', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'σ(x) = $\\sqrt{V(x)}$.',
    },
    {
      id: 's-cause',
      enonce: 'Un coefficient de corrélation proche de 1 prouve-t-il que x est la cause de y ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'cause', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, il ne le prouve pas.',
      retourFaux: 'Il mesure une liaison linéaire, pas une cause.',
    },
  ],
};
