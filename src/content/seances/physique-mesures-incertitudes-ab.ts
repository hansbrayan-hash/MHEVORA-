import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Mesures et incertitudes, sous-chapitre « incertitudes types A et B ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Rappel de l'ancien concept (moyenne, erreur aléatoire) avant la notion ; exemples à petits nombres.
 * Les racines sont données arrondies dans les énoncés quand le calcul n'est pas le but de la question.
 */

export const SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB: Seance = {
  id: 'seance-physique-mesures-incertitudes-ab',
  titre: 'Incertitudes de type A et de type B',
  subjectId: 'physique',
  objectif: 'Choisir entre une évaluation de type A (mesures répétées) et de type B (données de l’appareil), et calculer l’incertitude-type correspondante.',
  objectifs: [
    'Savoir ce qu’est une incertitude-type u.',
    'Distinguer une évaluation de type A d’une évaluation de type B.',
    'Calculer u = s / √n pour des mesures répétées (type A).',
    'Calculer u = a / √3 à partir de la précision d’un appareil (type B).',
  ],
  chapterId: 'mesures',
  notions: ['incertitudes'],
  competencyId: 'physique.mesures.resultat',
  sousChapitre: 'physique/mesures/incertitudes-types-a-b',
  review: 'pending',
  variantes: {
    'q-type': ['v-type'],
    'q-type-a': ['v-type-a'],
    'q-plus-mesures': ['v-plus-mesures'],
    'q-type-b': ['v-type-b'],
  },
  limite: 'L’écart type expérimental s est donné (calculatrice) ; la séance vérifie le choix de la méthode et le calcul de u.',

  deroule: [
    { kind: 'explication', id: 'e-incertitude' },
    { kind: 'question', id: 'q-type' },
    { kind: 'explication', id: 'e-type-a' },
    { kind: 'question', id: 'q-type-a' },
    { kind: 'question', id: 'q-plus-mesures' },
    { kind: 'explication', id: 'e-type-b' },
    { kind: 'question', id: 'q-type-b' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-incertitude',
      titre: 'L’incertitude : de combien on peut se tromper',
      approches: [
        {
          titre: 'Partir de ce qu’on sait',
          texte: 'Tu as vu qu’une mesure n’est jamais parfaite : il reste toujours une erreur, qu’on ne connaît pas exactement. On ne peut donc pas dire « la valeur vraie est 1,50 s ».\n\nOn dit plutôt : « la valeur vraie est PROCHE de 1,50 s, à environ 0,01 s près ». Ce « à 0,01 s près » s’appelle l’incertitude-type, notée u.\n\nIl y a deux façons de l’évaluer :\n• type A : on répète la mesure et on fait des statistiques ;\n• type B : on ne mesure qu’une fois et on utilise les données de l’appareil (graduation, précision du fabricant).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plusieurs mesures → type A (les statistiques).\n\nUne seule mesure → type B (l’appareil).',
        },
      ],
      exemple: { enonce: 'On mesure une seule fois une longueur à la règle graduée au millimètre. Quel type d’évaluation ?', etapes: ['Une seule mesure : pas de statistiques possibles.', 'On utilise la graduation de la règle : type B.'] },
    },
    {
      id: 'e-type-a',
      titre: 'Type A : u = s / √n',
      approches: [
        {
          titre: 'Des mesures répétées',
          texte: 'On fait n mesures. On calcule leur moyenne (tu sais déjà le faire) et leur écart type expérimental s, qui dit à quel point les mesures sont dispersées (la calculatrice le donne).\n\nL’incertitude-type sur la moyenne est :\nu = s / √n\n\nPourquoi diviser par √n ? Parce que plus on fait de mesures, plus leurs erreurs aléatoires se compensent dans la moyenne : la moyenne est plus sûre qu’une seule mesure.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Prends l’écart type s, divise-le par la racine du nombre de mesures.\n\nAvec 4 mesures, √4 = 2 : u = s / 2. Avec 16 mesures, √16 = 4 : u = s / 4.',
        },
      ],
      exemple: { enonce: '4 mesures d’une période, écart type s = 0,06 s. Calcule u.', etapes: ['n = 4, donc √n = √4 = 2.', 'u = s / √n = 0,06 / 2 = 0,03 s.'] },
    },
    {
      id: 'e-type-b',
      titre: 'Type B : u = a / √3',
      approches: [
        {
          titre: 'Une seule mesure',
          texte: 'Quand on ne mesure qu’une fois, on ne peut pas calculer d’écart type. On utilise alors l’appareil.\n\nLe fabricant annonce une précision « ± a » (ou bien a est la demi-graduation). La valeur vraie est quelque part entre (mesure − a) et (mesure + a), sans préférence.\n\nDans ce cas, on prend :\nu = a / √3   (√3 ≈ 1,73)',
        },
        {
          titre: 'Plus simplement',
          texte: 'Repère le « ± a » de l’appareil, puis divise a par 1,73.\n\nAttention : u n’est pas a lui-même ; u est plus petit que a.',
        },
      ],
      exemple: { enonce: 'Un thermomètre est donné à ± 0,5 °C. Calcule u.', etapes: ['a = 0,5 °C.', 'u = 0,5 / √3 ≈ 0,5 / 1,73 ≈ 0,29 °C.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les deux formules',
          texte: 'Type A (n mesures répétées) : u = s / √n.\n\nType B (une mesure, précision ± a) : u = a / √3.\n\nDans les deux cas, u dit « à combien près » on connaît la valeur.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Plus de mesures → u plus petit (type A). Et en type B, u est toujours plus petit que a.',
        },
      ],
      exemple: { enonce: 'Passer de 4 à 16 mesures, avec le même s.', etapes: ['√4 = 2 et √16 = 4.', 'u est divisé par 2.'] },
    },
    {
      id: 'x-racine',
      titre: 'On divise par √n, pas par n',
      approches: [
        {
          titre: 'La formule exacte',
          texte: 'u = s / √n. Avec 4 mesures et s = 0,04 : √4 = 2, donc u = 0,04 / 2 = 0,02.\n\nDiviser par n (0,04 / 4 = 0,01) rend u deux fois trop petit ; ne pas diviser du tout (0,04) le rend deux fois trop grand.',
        },
        {
          titre: 'Retenir l’ordre',
          texte: 'D’abord la racine du nombre de mesures, ensuite la division.',
        },
      ],
      exemple: { enonce: 's = 0,09 ; n = 9.', etapes: ['√9 = 3.', 'u = 0,09 / 3 = 0,03.'] },
    },
    {
      id: 'x-a',
      titre: 'u n’est pas égal à a',
      approches: [
        {
          titre: 'La précision n’est pas l’incertitude-type',
          texte: '« ± a » donne les bornes extrêmes. L’incertitude-type, qui sert dans les calculs, est plus petite : u = a / √3.\n\nPour ± 0,3 : u = 0,3 / 1,73 ≈ 0,17, et non 0,3.',
        },
        {
          titre: 'Contrôle',
          texte: 'En type B, si ton u est égal à a, tu as oublié de diviser par √3.',
        },
      ],
      exemple: { enonce: '± 0,6 V.', etapes: ['u = 0,6 / 1,73 ≈ 0,35 V.'] },
    },
  ],

  hypotheses: [
    { id: 'racine-n', erreurId: 'physique.mesures.type-a-sans-racine', libelle: 'tu as peut-être divisé par n (ou pas divisé du tout) au lieu de diviser par √n', sondes: ['s-racine'], explication: 'x-racine', transferts: ['t-type-a'] },
    { id: 'u-egal-a', erreurId: 'physique.mesures.type-b-u-egal-a', libelle: 'tu as peut-être pris u égal à la précision a, sans diviser par √3', sondes: ['s-a'], explication: 'x-a', transferts: ['t-type-b'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-type-a', 'v-type'] },
      enonce: 'Range chaque situation selon la façon d’évaluer l’incertitude.',
      format: {
        kind: 'classement',
        elements: ['On chronomètre 10 fois la même oscillation', 'On lit une seule fois un voltmètre donné à ± 0,1 V', 'Toute la classe mesure la même longueur et on rassemble les résultats', 'On mesure une fois avec une règle graduée au mm'],
        categories: [{ id: 'a', label: 'Type A' }, { id: 'b', label: 'Type B' }],
        attendu: ['a', 'b', 'a', 'b'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-type', contexte: 'laboratoire' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'b' }, texte: '10 mesures répétées : on peut faire des statistiques, c’est le type A.' },
        { si: { element: 1, categorie: 'a' }, texte: 'Une seule lecture : pas de statistiques possibles. On utilise la précision de l’appareil : type B.' },
        { si: { element: 3, categorie: 'a' }, texte: 'Une seule mesure à la règle : on se sert de la graduation, type B.' },
      ],
      retourJuste: 'Oui : plusieurs mesures → A ; une mesure et l’appareil → B.',
      retourFaux: 'Mesures répétées (chronométrages, résultats de la classe) : type A. Une seule lecture avec la précision de l’appareil : type B.',
    },
    {
      id: 'q-type-a',
      accompagnement: { raisonnement: 'r-type-a', guidage: ['g-racine'], nouveauxCas: ['v-type-b', 'v-type-a'] },
      enonce: 'On fait 4 mesures d’une durée. La calculatrice donne l’écart type s = 0,04 s. Calcule l’incertitude-type u, en s.',
      format: { kind: 'nombre', attendu: '0.02' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-a', contexte: '4-mesures' } },
      indice: 'u = s / √n, et √4 = 2.',
      diagnostics: [{ si: { valeur: '0.01' }, hypotheses: ['racine-n'] }, { si: { valeur: '0.04' }, hypotheses: ['racine-n'] }],
      pourquoiFaux: [
        { si: { valeur: '0.01' }, texte: 'Tu as divisé par n = 4. La formule divise par la RACINE de n : √4 = 2.' },
        { si: { valeur: '0.04' }, texte: 'Tu as gardé s. Or u concerne la moyenne de 4 mesures : on divise s par √4.' },
      ],
      retourJuste: 'Oui : u = 0,04 / √4 = 0,04 / 2 = 0,02 s.',
      retourFaux: 'u = s / √n = 0,04 / √4 = 0,04 / 2 = 0,02 s.',
    },
    {
      id: 'q-plus-mesures',
      accompagnement: { nouveauxCas: ['v-type', 'v-plus-mesures'] },
      enonce: 'On passe de 4 mesures à 16 mesures, et l’écart type s ne change pas. Que devient l’incertitude-type u ?',
      format: { kind: 'choix', choix: ['Elle est divisée par 2', 'Elle est divisée par 4', 'Elle ne change pas', 'Elle est multipliée par 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-du-nombre', contexte: '4-vers-16' } },
      indice: 'Compare √4 et √16.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['racine-n'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le nombre de mesures est multiplié par 4, mais c’est √n qui compte : √16 / √4 = 4 / 2 = 2.' },
        { si: { choix: 2 }, texte: 'u = s / √n dépend de n : plus de mesures, moyenne plus sûre.' },
        { si: { choix: 3 }, texte: 'On divise par √n, qui augmente : u diminue, il ne grandit pas.' },
      ],
      retourJuste: 'Oui : √4 = 2 devient √16 = 4, donc u est divisé par 2.',
      retourFaux: 'u = s / √n : on passe de s / 2 à s / 4. u est divisé par 2.',
    },
    {
      id: 'q-type-b',
      accompagnement: { nouveauxCas: ['v-plus-mesures', 'v-type-b'] },
      enonce: 'Un ampèremètre est donné à ± 0,3 A. On fait une seule mesure. Calcule u (√3 ≈ 1,73), en A, à 0,01 près.',
      format: { kind: 'nombre', attendu: '0.17', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-b', contexte: 'amperemetre' } },
      diagnostics: [{ si: { valeur: '0.3' }, hypotheses: ['u-egal-a'] }],
      pourquoiFaux: [{ si: { valeur: '0.3' }, texte: 'Tu as pris u = a. En type B, on divise a par √3 : u est plus petit que a.' }],
      retourJuste: 'Oui : u = 0,3 / 1,73 ≈ 0,17 A.',
      retourFaux: 'Type B : u = a / √3 = 0,3 / 1,73 ≈ 0,17 A.',
    },

    // ─── Variantes ───
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-type-a', 'v-plus-mesures'] },
      enonce: 'Range chaque situation selon la façon d’évaluer l’incertitude.',
      format: {
        kind: 'classement',
        elements: ['On pèse une fois sur une balance donnée à ± 0,01 g', 'On mesure 8 fois la hauteur de chute d’une bille', 'On lit une fois un thermomètre gradué au degré'],
        categories: [{ id: 'a', label: 'Type A' }, { id: 'b', label: 'Type B' }],
        attendu: ['b', 'a', 'b'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-type', contexte: 'pesee-chute' } },
      retourJuste: 'Oui : une seule lecture → B ; 8 mesures → A.',
      retourFaux: 'Pesée unique et thermomètre lu une fois : type B. Huit mesures de la hauteur : type A.',
    },
    {
      id: 'v-type-a',
      accompagnement: { nouveauxCas: ['v-type-b', 't-type-a'] },
      enonce: 'On fait 9 mesures d’une longueur ; l’écart type vaut s = 0,6 mm. Calcule u, en mm.',
      format: { kind: 'nombre', attendu: '0.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-a', contexte: '9-mesures' } },
      diagnostics: [{ si: { valeur: '0.6' }, hypotheses: ['racine-n'] }],
      retourJuste: 'Oui : √9 = 3, u = 0,6 / 3 = 0,2 mm.',
      retourFaux: 'u = s / √n = 0,6 / √9 = 0,6 / 3 = 0,2 mm.',
    },
    {
      id: 'v-plus-mesures',
      accompagnement: { nouveauxCas: ['v-type', 'v-type-b'] },
      enonce: 'Avec le même écart type, on passe de 25 mesures à 100 mesures. Par combien est divisée l’incertitude-type u ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-du-nombre', contexte: '25-vers-100' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['racine-n'] }],
      retourJuste: 'Oui : √25 = 5 et √100 = 10, u est divisé par 2.',
      retourFaux: '√25 = 5 devient √100 = 10 : u = s / √n est divisé par 2, pas par 4.',
    },
    {
      id: 'v-type-b',
      accompagnement: { nouveauxCas: ['v-plus-mesures', 't-type-b'] },
      enonce: 'Une balance est donnée à ± 0,6 g. Calcule u pour une seule pesée (√3 ≈ 1,73), en g, à 0,01 près.',
      format: { kind: 'nombre', attendu: '0.35', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-b', contexte: 'balance' } },
      diagnostics: [{ si: { valeur: '0.6' }, hypotheses: ['u-egal-a'] }],
      retourJuste: 'Oui : 0,6 / 1,73 ≈ 0,35 g.',
      retourFaux: 'u = a / √3 = 0,6 / 1,73 ≈ 0,35 g.',
    },

    // ─── Transferts ───
    {
      id: 't-type-a',
      enonce: 'On fait 16 mesures de la période d’un pendule ; l’écart type vaut s = 0,08 s. Calcule u, en s.',
      format: { kind: 'nombre', attendu: '0.02' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-a', contexte: '16-mesures' } },
      diagnostics: [{ si: { valeur: '0.005' }, hypotheses: ['racine-n'] }, { si: { valeur: '0.08' }, hypotheses: ['racine-n'] }],
      retourJuste: 'Oui : √16 = 4, u = 0,08 / 4 = 0,02 s.',
      retourFaux: 'u = 0,08 / √16 = 0,08 / 4 = 0,02 s.',
    },
    {
      id: 't-type-b',
      enonce: 'Un voltmètre est donné à ± 0,9 V. Calcule u pour une seule mesure (√3 ≈ 1,73), en V, à 0,01 près.',
      format: { kind: 'nombre', attendu: '0.52', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-type-b', contexte: 'voltmetre' } },
      diagnostics: [{ si: { valeur: '0.9' }, hypotheses: ['u-egal-a'] }],
      retourJuste: 'Oui : 0,9 / 1,73 ≈ 0,52 V.',
      retourFaux: 'u = 0,9 / √3 ≈ 0,9 / 1,73 ≈ 0,52 V.',
    },

    // ─── Sondes ───
    {
      id: 's-racine',
      enonce: 'Dans u = s / √n, avec n = 4 mesures, on divise s par :',
      format: { kind: 'choix', choix: ['2', '4'], bonne: 0 },
      sonde: { hypothese: 'racine-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : √4 = 2.',
      retourFaux: 'On divise par √4, c’est-à-dire par 2, et non par 4.',
    },
    {
      id: 's-a',
      enonce: 'Un appareil est donné à ± 0,3. Son incertitude-type u (type B) est :',
      format: { kind: 'choix', choix: ['plus petite que 0,3', 'égale à 0,3'], bonne: 0 },
      sonde: { hypothese: 'u-egal-a', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : u = 0,3 / √3 ≈ 0,17.',
      retourFaux: 'u = a / √3 : elle est plus petite que a.',
    },

    // ─── Appui ───
    {
      id: 'r-type-a',
      appui: 'raisonnement',
      enonce: 'On a 4 mesures et l’écart type s. Quelle formule donne l’incertitude-type sur la moyenne ?',
      format: { kind: 'choix', choix: ['u = s / √n', 'u = s / n', 'u = s × √n', 'u = s'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['racine-n'] }, { si: { choix: 3 }, hypotheses: ['racine-n'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Diviser par n rendrait u trop petit : c’est la racine de n qui intervient.' },
        { si: { choix: 2 }, texte: 'Multiplier ferait grandir u avec le nombre de mesures. Or plus on mesure, plus la moyenne est sûre.' },
        { si: { choix: 3 }, texte: 's dit la dispersion d’UNE mesure ; la moyenne de plusieurs mesures est plus sûre, donc u est plus petit que s.' },
      ],
      retourJuste: 'Exact. Pourquoi : les erreurs aléatoires se compensent dans la moyenne ; on divise donc s par √n.',
      retourFaux: 'u = s / √n : la moyenne de n mesures est plus sûre qu’une mesure seule, d’où la division par √n.',
    },
    {
      id: 'g-racine',
      appui: 'guidage',
      enonce: 'n = 4. Combien vaut √n ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '16' }, texte: '16, c’est 4². La racine de 4 est le nombre qui, multiplié par lui-même, donne 4.' }],
      retourJuste: 'Exact : √4 = 2. Donc u = 0,04 / 2.',
      retourFaux: '2 × 2 = 4, donc √4 = 2. Ainsi u = 0,04 / 2.',
    },
  ],
};
