import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Équations dans ℂ » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. La séance fait choisir la méthode (discriminant ; racine carrée par
 * identification), calculer une étape (Δ), puis résoudre : second degré à coefficients réels avec Δ < 0, et racines
 * carrées d'un complexe A + iB (règle des signes par 2xy = B).
 * Erreurs suivies : oublier le i quand Δ < 0 ; se tromper de signes pour la racine carrée.
 * Vérifications : src/tutor/complexes.test.ts (chaque solution remplacée dans son équation).
 */

export const SEANCE_MATHS_CPLX_EQUATIONS: Seance = {
  id: 'seance-maths-cplx-equations',
  titre: 'Résoudre une équation dans ℂ',
  subjectId: 'maths',
  objectif: 'Résoudre une équation du second degré à coefficients réels quand Δ < 0, et trouver les racines carrées d’un nombre complexe.',
  objectifs: [
    'Résoudre une équation du second degré quand Δ < 0.',
    'Savoir que les deux solutions sont conjuguées.',
    'Trouver les racines carrées d’un nombre complexe.',
  ],
  chapterId: 'complexes',
  notions: ['equations-complexes'],
  competencyId: 'maths.complexes.equation',
  sousChapitre: 'maths/complexes/equations-c',
  review: 'pending',
  variantes: {
    'q-methode': ['v-methode'],
    'q-formule': ['v-formule'],
    'q-delta': ['v-delta'],
    'q-resoudre': ['v-resoudre'],
    'q-conjuguees': ['v-conjuguees'],
    'q-racine': ['v-racine'],
    'q-pb-delta': ['v-pb-delta'],
    'q-pb-solution': ['v-pb-solution'],
  },
  limite: 'La rédaction complète (les deux solutions, la vérification) se fait sur papier ; la séance demande une solution désignée.',

  deroule: [
    { kind: 'explication', id: 'e-second-degre' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-delta' },
    { kind: 'question', id: 'q-resoudre' },
    { kind: 'question', id: 'q-conjuguees' },
    { kind: 'explication', id: 'e-racine' },
    { kind: 'question', id: 'q-racine' },
    { kind: 'question', id: 'q-pb-delta' },
    { kind: 'question', id: 'q-pb-solution' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e1', titre: 'Une équation', texte: 'On veut résoudre dans ℂ l’équation z² − 6z + 13 = 0.' },
    { id: 'c-e2', titre: 'Une autre équation', texte: 'On veut résoudre dans ℂ l’équation z² + 2z + 17 = 0.' },
  ],

  explications: [
    {
      id: 'e-second-degre',
      titre: 'Le second degré quand Δ < 0',
      approches: [
        {
          titre: 'La méthode, et pourquoi',
          texte: 'Pour az² + bz + c = 0 (a, b, c réels), on calcule d’abord Δ = b² − 4ac, comme d’habitude.\n\nSi Δ < 0 : −Δ est positif, il a une racine carrée réelle. Avec i, on écrit Δ = (i√(−Δ))². Les solutions sont :\nz = (−b ± i$\\sqrt{−Δ}$) / (2a).\n\nCes deux solutions sont CONJUGUÉES l’une de l’autre (seul le signe devant i change).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dans les réels, Δ < 0 voulait dire « pas de solution ». Dans ℂ, on remplace simplement √Δ par i√(−Δ), et la formule habituelle marche.',
        },
      ],
      exemple: { enonce: 'Résous z² − 2z + 5 = 0.', etapes: ['Δ = (−2)² − 4 × 1 × 5 = 4 − 20 = −16.', 'Δ < 0 : √(−Δ) = √16 = 4.', 'z = (2 ± 4i)/2 = 1 ± 2i.', 'Vérification : les deux solutions 1 + 2i et 1 − 2i sont bien conjuguées.'] },
    },
    {
      id: 'e-racine',
      titre: 'Racine carrée d’un nombre complexe',
      approches: [
        {
          titre: 'Identifier, en trois équations',
          texte: 'On cherche δ = x + iy tel que δ² = A + iB.\n(x + iy)² = x² − y² + 2ixy. On identifie :\n1. x² − y² = A ;\n2. 2xy = B ;\n3. et avec les modules : x² + y² = |A + iB|.\n\nLes égalités 1 et 3 donnent x² et y². Puis le signe de B décide : B > 0, x et y de même signe ; B < 0, de signes contraires.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On cherche un nombre qui, élevé au carré, donne A + iB. On a 3 renseignements (partie réelle, partie imaginaire, module) pour trouver ses deux morceaux x et y.',
        },
      ],
      exemple: { enonce: 'Racines carrées de 3 − 4i.', etapes: ['|3 − 4i| = 5 : x² − y² = 3 et x² + y² = 5.', 'En ajoutant : 2x² = 8, x² = 4 ; puis y² = 1.', '2xy = −4 < 0 : x et y de signes contraires.', 'δ = 2 − i ou δ = −2 + i.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Deux outils',
          texte: 'Coefficients réels : Δ, puis (−b ± i$\\sqrt{−Δ}$)/(2a) si Δ < 0 ; les deux solutions sont conjuguées.\n\nRacine carrée de A + iB : identification x² − y² = A, 2xy = B, x² + y² = |Z|.',
        },
        {
          titre: 'Toujours vérifier',
          texte: 'Remplacer la solution dans l’équation : le résultat doit être 0. Pour une racine carrée : (x + iy)² doit redonner A + iB.',
        },
      ],
      exemple: { enonce: 'Vérifie que 2 − i est une racine carrée de 3 − 4i.', etapes: ['(2 − i)² = 4 − 4i + i² = 3 − 4i.'] },
    },
    {
      id: 'x-delta',
      titre: 'Le i quand Δ < 0',
      approches: [
        {
          titre: 'D’où vient le i',
          texte: '√Δ n’existe pas dans ℝ si Δ < 0. On écrit Δ = (i$\\sqrt{−Δ}$)² : par exemple −16 = (4i)².\n\nLes solutions sont (−b ± 4i)/(2a), pas (−b ± 4)/(2a).',
        },
        {
          titre: 'Contrôle',
          texte: 'Sans le i, on trouve des réels : en les remplaçant, on n’obtient pas 0. Pour z² − 2z + 5 : z = 3 donne 9 − 6 + 5 = 8.',
        },
      ],
      exemple: { enonce: 'z² + 6z + 25 = 0.', etapes: ['Δ = 36 − 100 = −64 = (8i)².', 'z = (−6 ± 8i)/2 = −3 ± 4i.'] },
    },
    {
      id: 'x-signes',
      titre: 'Choisir les signes avec 2xy = B',
      approches: [
        {
          titre: 'La règle',
          texte: 'x² et y² donnent x = ±… et y = ±… : quatre combinaisons, mais seulement deux conviennent. 2xy = B fixe le signe du produit xy.\n\nPour 3 − 4i, B = −4 < 0 : x et y de signes contraires.',
        },
        {
          titre: 'Vérifier',
          texte: '(2 + i)² = 3 + 4i, pas 3 − 4i : le mauvais choix de signes donne le conjugué.',
        },
      ],
      exemple: { enonce: 'Racine carrée de 8 − 6i, de partie réelle positive.', etapes: ['x² = 9, y² = 1 ; B < 0 : signes contraires.', 'δ = 3 − i ; (3 − i)² = 9 − 6i − 1 = 8 − 6i.'] },
    },
  ],

  hypotheses: [
    { id: 'delta', erreurId: 'maths.complexes.discriminant-negatif-sans-i', libelle: 'tu as peut-être pris √(−Δ) sans mettre le i devant', sondes: ['s-delta'], explication: 'x-delta', transferts: ['t-delta'] },
    { id: 'signes', erreurId: 'maths.complexes.racine-carree-signes', libelle: 'tu as peut-être choisi les signes de x et y sans regarder le signe de 2xy = B', sondes: ['s-signes'], explication: 'x-signes', transferts: ['t-signes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-formule', 'v-methode'] },
      enonce: 'Pour résoudre dans ℂ l’équation z² + 2z + 5 = 0, on commence par :',
      format: { kind: 'choix', choix: ['calculer le discriminant Δ = b² − 4ac', 'poser z = x + iy et identifier', 'prendre le module des deux membres', 'diviser par z'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-methode', contexte: 'second-degre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi de poser z = x + iy : c’est possible, mais long. Pour une équation du second degré à coefficients réels, Δ va beaucoup plus vite.' },
        { si: { choix: 2 }, texte: 'Tu as choisi le module : le module des deux membres perd de l’information, on ne peut pas résoudre ainsi.' },
        { si: { choix: 3 }, texte: 'Tu as choisi de diviser par z : ça ne fait pas disparaître le z², et z pourrait être nul.' },
      ],
      retourJuste: 'Oui : les coefficients sont réels, la formule du discriminant s’applique.',
      retourFaux: 'Coefficients réels, degré 2 : on calcule Δ. Poser z = x + iy est possible, mais bien plus long.',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-delta', 'v-formule'] },
      enonce: 'az² + bz + c = 0 avec a, b, c réels et Δ < 0. Les solutions sont :',
      format: { kind: 'choix', choix: ['(−b ± i$\\sqrt{−Δ}$) / (2a)', '(−b ± $\\sqrt{−Δ}$) / (2a)', 'il n’y en a pas', '(−b ± i√Δ) / (2a)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-delta-negatif', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['delta'] }, { si: { choix: 2 }, hypotheses: ['delta'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le i : √(−Δ) est réel, il faut le i pour que le carré donne Δ négatif.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « pas de solution » : c’était vrai dans ℝ. Dans ℂ, il y en a toujours.' },
        { si: { choix: 3 }, texte: 'Tu as écrit √Δ : Δ est négatif, sa racine n’existe pas dans ℝ. On utilise √(−Δ), positif.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Si Δ < 0, Δ = (i$\\sqrt{−Δ}$)², donc z = (−b ± i$\\sqrt{−Δ}$)/(2a). Il y a toujours deux solutions dans ℂ.',
    },
    {
      id: 'q-delta',
      accompagnement: { nouveauxCas: ['v-resoudre', 'v-delta'] },
      enonce: 'Calcule le discriminant de z² − 2z + 5 = 0.',
      format: { kind: 'nombre', attendu: '-16' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-delta', contexte: 'z2-2z+5' } },
      retourJuste: 'Oui : 4 − 20 = −16.',
      retourFaux: 'Δ = b² − 4ac = (−2)² − 4 × 1 × 5 = 4 − 20 = −16.',
    },
    {
      id: 'q-resoudre',
      accompagnement: { nouveauxCas: ['v-conjuguees', 't-delta'] },
      enonce: 'Donne la solution de z² − 2z + 5 = 0 dont la partie imaginaire est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '1+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-second-degre', contexte: 'z2-2z+5' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['delta'] }],
      retourJuste: 'Oui : (2 + 4i)/2 = 1 + 2i.',
      retourFaux: 'Δ = −16 = (4i)². z = (2 ± 4i)/2 = 1 ± 2i ; celle de partie imaginaire positive est 1 + 2i.',
    },
    {
      id: 'q-conjuguees',
      accompagnement: { nouveauxCas: ['v-racine', 'v-conjuguees'] },
      enonce: 'Une équation du second degré à coefficients réels a Δ < 0. Ses deux solutions sont :',
      format: { kind: 'choix', choix: ['conjuguées l’une de l’autre', 'opposées l’une de l’autre', 'toutes deux réelles', 'égales'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solutions-conjuguees', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « opposées » : 1 + 2i et 1 − 2i ne sont pas opposées (l’opposé de 1 + 2i est −1 − 2i). Elles sont conjuguées.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « réelles » : avec Δ < 0, il y a un i dans les solutions.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « égales » : le ± donne deux solutions différentes.' },
      ],
      retourJuste: 'Oui : (−b + i$\\sqrt{−Δ}$)/(2a) et (−b − i$\\sqrt{−Δ}$)/(2a).',
      retourFaux: 'Elles ne diffèrent que par le signe devant i$\\sqrt{−Δ}$ : elles sont conjuguées.',
    },
    {
      id: 'q-racine',
      accompagnement: { nouveauxCas: ['v-pb-delta', 't-signes'] },
      enonce: 'Donne la racine carrée de 3 − 4i dont la partie réelle est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '2-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'racine-carree', contexte: '3-4i' } },
      diagnostics: [{ si: { valeur: '2+i' }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : (2 − i)² = 4 − 4i − 1 = 3 − 4i.',
      retourFaux: 'x² − y² = 3, x² + y² = 5 : x² = 4, y² = 1. 2xy = −4 < 0 : signes contraires. Avec x > 0 : δ = 2 − i.',
    },
    {
      id: 'q-pb-delta',
      contexte: 'c-e1',
      accompagnement: { nouveauxCas: ['v-pb-solution', 'v-pb-delta'] },
      enonce: 'Calcule le discriminant de cette équation.',
      format: { kind: 'nombre', attendu: '-16' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-delta', contexte: 'e1' } },
      retourJuste: 'Oui : 36 − 52 = −16.',
      retourFaux: 'Δ = (−6)² − 4 × 13 = 36 − 52 = −16.',
    },
    {
      id: 'q-pb-solution',
      contexte: 'c-e1',
      accompagnement: { nouveauxCas: ['v-racine', 't-delta'] },
      enonce: 'Donne la solution dont la partie imaginaire est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '3+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-second-degre', contexte: 'e1' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['delta'] }],
      retourJuste: 'Oui : (6 + 4i)/2 = 3 + 2i.',
      retourFaux: 'Δ = −16 = (4i)². z = (6 ± 4i)/2 = 3 ± 2i. Celle demandée : 3 + 2i.',
    },

    // ─── Variantes ───
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-formule', 't-signes'] },
      enonce: 'Pour trouver δ tel que δ² = −3 + 4i, on :',
      format: { kind: 'choix', choix: ['pose δ = x + iy et écrit x² − y² = −3, 2xy = 4, x² + y² = 5', 'calcule $\\sqrt{−3}$ + $\\sqrt{4i}$', 'prend δ = −3 + 2i', 'calcule le discriminant de −3 + 4i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'choisir-methode', contexte: 'racine-carree' } },
      retourJuste: 'Oui : on identifie parties réelles, parties imaginaires et modules.',
      retourFaux: 'On pose δ = x + iy : δ² = x² − y² + 2ixy. On identifie, et on ajoute |δ|² = |−3 + 4i| = 5.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-delta', 't-delta'] },
      enonce: 'Combien de solutions une équation du second degré à coefficients réels et à Δ < 0 a-t-elle dans ℂ ?',
      format: { kind: 'choix', choix: ['Deux, conjuguées', 'Aucune', 'Une seule', 'Deux, réelles'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-delta-negatif', contexte: 'nombre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['delta'] }, { si: { choix: 3 }, hypotheses: ['delta'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Aucune dans ℝ, mais deux dans ℂ : (−b ± i$\\sqrt{−Δ}$)/(2a), conjuguées.',
    },
    {
      id: 'v-delta',
      accompagnement: { nouveauxCas: ['v-resoudre', 't-delta'] },
      enonce: 'Calcule le discriminant de z² + 4z + 13 = 0.',
      format: { kind: 'nombre', attendu: '-36' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-delta', contexte: 'z2+4z+13' } },
      retourJuste: 'Oui : 16 − 52 = −36.',
      retourFaux: 'Δ = 4² − 4 × 13 = 16 − 52 = −36.',
    },
    {
      id: 'v-resoudre',
      accompagnement: { nouveauxCas: ['v-conjuguees', 't-delta'] },
      enonce: 'Donne la solution de z² + 4z + 13 = 0 dont la partie imaginaire est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '-2+3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-second-degre', contexte: 'z2+4z+13' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['delta'] }],
      retourJuste: 'Oui : (−4 + 6i)/2.',
      retourFaux: 'Δ = −36 = (6i)². z = (−4 ± 6i)/2 = −2 ± 3i. Celle demandée : −2 + 3i.',
    },
    {
      id: 'v-conjuguees',
      accompagnement: { nouveauxCas: ['v-racine', 't-signes'] },
      enonce: '1 − 3i est solution d’une équation du second degré à coefficients réels. L’autre solution est :',
      format: { kind: 'choix', choix: ['1 + 3i', '−1 + 3i', '−1 − 3i', '3 − i'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'solutions-conjuguees', contexte: '1-3i' } },
      retourJuste: 'Oui : le conjugué.',
      retourFaux: 'Avec des coefficients réels et des solutions non réelles, les solutions sont conjuguées : 1 + 3i.',
    },
    {
      id: 'v-racine',
      accompagnement: { nouveauxCas: ['v-pb-delta', 't-signes'] },
      enonce: 'Donne la racine carrée de −5 + 12i dont la partie réelle est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '2+3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'racine-carree', contexte: '-5+12i' } },
      diagnostics: [{ si: { valeur: '2-3i' }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : (2 + 3i)² = 4 + 12i − 9 = −5 + 12i.',
      retourFaux: 'x² − y² = −5, x² + y² = 13 : x² = 4, y² = 9. 2xy = 12 > 0 : même signe. δ = 2 + 3i.',
    },
    {
      id: 'v-pb-delta',
      contexte: 'c-e2',
      accompagnement: { nouveauxCas: ['v-pb-solution', 't-delta'] },
      enonce: 'Calcule le discriminant de cette équation.',
      format: { kind: 'nombre', attendu: '-64' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-delta', contexte: 'e2' } },
      retourJuste: 'Oui : 4 − 68 = −64.',
      retourFaux: 'Δ = 2² − 4 × 17 = 4 − 68 = −64.',
    },
    {
      id: 'v-pb-solution',
      contexte: 'c-e2',
      accompagnement: { nouveauxCas: ['v-racine', 't-delta'] },
      enonce: 'Donne la solution dont la partie imaginaire est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '-1+4i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-second-degre', contexte: 'e2' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['delta'] }],
      retourJuste: 'Oui : (−2 + 8i)/2 = −1 + 4i.',
      retourFaux: 'Δ = −64 = (8i)². z = (−2 ± 8i)/2 = −1 ± 4i. Celle demandée : −1 + 4i.',
    },

    // ─── Transferts ───
    {
      id: 't-delta',
      enonce: 'Donne la solution de z² + 6z + 25 = 0 dont la partie imaginaire est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '-3+4i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-second-degre', contexte: 'z2+6z+25' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['delta'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Δ = 36 − 100 = −64 = (8i)². z = (−6 ± 8i)/2 = −3 ± 4i.',
    },
    {
      id: 't-signes',
      enonce: 'Donne la racine carrée de 8 − 6i dont la partie réelle est positive (forme a + ib).',
      format: { kind: 'complexe', attendu: '3-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'racine-carree', contexte: '8-6i' } },
      diagnostics: [{ si: { valeur: '3+i' }, hypotheses: ['signes'] }],
      retourJuste: 'Oui : (3 − i)² = 8 − 6i.',
      retourFaux: 'x² = 9, y² = 1 ; 2xy = −6 < 0 : signes contraires. δ = 3 − i.',
    },

    // ─── Sondes ───
    {
      id: 's-delta',
      enonce: 'Δ = −16. Les solutions s’écrivent (−b ± …)/(2a). Que met-on à la place des points ?',
      format: { kind: 'choix', choix: ['4i', '4'], bonne: 0 },
      sonde: { hypothese: 'delta', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : −16 = (4i)².',
      retourFaux: '−16 = (4i)² : c’est 4i.',
    },
    {
      id: 's-signes',
      enonce: 'On cherche δ = x + iy avec δ² = A + iB et B < 0. Alors x et y sont :',
      format: { kind: 'choix', choix: ['de signes contraires', 'de même signe'], bonne: 0 },
      sonde: { hypothese: 'signes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2xy = B < 0.',
      retourFaux: '2xy = B < 0 : le produit xy est négatif, donc x et y sont de signes contraires.',
    },
  ],
};
