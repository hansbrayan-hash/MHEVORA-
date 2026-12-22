import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Suites, sous-chapitre « Convergence » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Limite de qⁿ, opérations simples, théorème des gendarmes, théorème de la
 * limite monotone (existence de la limite, pas sa valeur).
 * Erreurs suivies : la limite prise égale au majorant donné ; cas de qⁿ mal appliqués.
 * Vérifications : src/tutor/suites.test.ts.
 */

export const SEANCE_MATHS_SUITES_CONVERGENCE: Seance = {
  id: 'seance-maths-suites-convergence',
  titre: 'Convergence d’une suite',
  subjectId: 'maths',
  objectif: 'Déterminer la limite d’une suite avec qⁿ, les gendarmes et le théorème de la limite monotone.',
  objectifs: [
    'Connaître la limite de qⁿ selon q.',
    'Utiliser le théorème des gendarmes.',
    'Utiliser le théorème de la limite monotone, puis trouver la valeur de la limite.',
  ],
  chapterId: 'suites',
  notions: ['limite-suite'],
  competencyId: 'maths.suites.limite',
  sousChapitre: 'maths/suites/convergence',
  review: 'pending',
  variantes: {
    'q-qn': ['v-qn'],
    'q-thm': ['v-thm'],
    'q-qn-neg': ['v-qn-neg'],
    'q-gendarmes': ['v-gendarmes'],
    'q-limite-calc': ['v-limite-calc'],
    'q-majorant': ['v-majorant'],
    'q-pb-converge': ['v-pb-converge'],
    'q-pb-limite': ['v-pb-limite'],
  },
  limite: 'Les démonstrations de monotonie et de bornes sont admises dans les problèmes : elles ont été travaillées à la séance précédente.',

  deroule: [
    { kind: 'explication', id: 'e-qn' },
    { kind: 'question', id: 'q-qn' },
    { kind: 'question', id: 'q-qn-neg' },
    { kind: 'question', id: 'q-limite-calc' },
    { kind: 'explication', id: 'e-gendarmes' },
    { kind: 'question', id: 'q-gendarmes' },
    { kind: 'explication', id: 'e-monotone' },
    { kind: 'question', id: 'q-thm' },
    { kind: 'question', id: 'q-majorant' },
    { kind: 'question', id: 'q-pb-converge' },
    { kind: 'question', id: 'q-pb-limite' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-u', titre: 'Une suite croissante', texte: '$u_{0} = 0$ et $u_{n+1} = 0,5u_{n} + 1$. On admet que (uₙ) est croissante et majorée par 3.' },
    { id: 'c-v', titre: 'Une suite décroissante', texte: '$v_{0} = 10$ et $v_{n+1} = 0,2v_{n} + 4$. On admet que (vₙ) est décroissante et minorée par 0.' },
  ],

  explications: [
    {
      id: 'e-qn',
      titre: 'La limite de qⁿ',
      approches: [
        {
          titre: 'Selon la valeur de q',
          texte: 'Si q > 1 : $q^{n}$ → +∞.\nSi −1 < q < 1 : $q^{n}$ → 0.\nSi q = 1 : $q^{n}$ = 1.\nSi q ≤ −1 : pas de limite (les termes changent de signe sans se rapprocher de rien : (−2)ⁿ donne 1, −2, 4, −8…).\n\nAttention : 0,99ⁿ → 0 et 1,01ⁿ → +∞, même si q est très proche de 1.\n\nOn combine avec les opérations : 4 − 3 × $0,2^{n}$ → 4 − 3 × 0 = 4.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Multiplier sans cesse par un nombre plus petit que 1 (en taille) écrase vers 0 : 0,5 ; 0,25 ; 0,125… Par un nombre plus grand que 1, ça explose.',
        },
      ],
      exemple: { enonce: 'lim (4 − 3 × $0,2^{n}$).', etapes: ['q = 0,2 est entre −1 et 1 : $0,2^{n}$ → 0.', 'Donc 3 × $0,2^{n}$ → 0.', 'La limite est 4 − 0 = 4.'] },
    },
    {
      id: 'e-gendarmes',
      titre: 'Le théorème des gendarmes',
      approches: [
        {
          titre: 'Coincer la suite',
          texte: 'Si, pour tout n (à partir d’un certain rang), $v_{n} ≤ u_{n} ≤ w_{n}$, et si (vₙ) et (wₙ) tendent vers la MÊME limite ℓ, alors (uₙ) tend vers ℓ.\n\nOn s’en sert quand uₙ est compliquée (avec un sinus, un (−1)ⁿ…) mais facile à encadrer.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux gendarmes marchent vers le même poste de police, et le suspect est coincé entre eux : il arrive au même endroit.',
        },
      ],
      exemple: { enonce: 'uₙ = 1 + $\\frac{(−1)^{n}}{n}$ : limite.', etapes: ['(−1)ⁿ vaut 1 ou −1 : $1 − \\frac{1}{n} ≤ u_{n} ≤ 1 + \\frac{1}{n}$.', '1/n → 0 : les deux gendarmes tendent vers 1.', 'Donc (uₙ) tend vers 1.'] },
    },
    {
      id: 'e-monotone',
      titre: 'Le théorème de la limite monotone',
      approches: [
        {
          titre: 'L’existence, puis la valeur',
          texte: 'Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge.\n\nLe théorème dit que la limite EXISTE. Il ne dit pas qu’elle vaut le majorant : on sait seulement qu’elle lui est inférieure ou égale. (1 − 1/(n + 1) est majorée par 5, mais tend vers 1.)\n\nPour trouver la valeur, si $u_{n+1}$ = f($u_{n}$) avec f continue, la limite ℓ vérifie ℓ = f(ℓ).\nPour $u_{n+1} = 0,5u_{n} + 1$ : ℓ = 0,5ℓ + 1, donc ℓ = 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une suite qui monte sans jamais dépasser un plafond finit par se stabiliser quelque part, sous le plafond. Mais pas forcément contre le plafond lui-même.',
        },
      ],
      exemple: { enonce: '$v_{0}$ = 10, $v_{n+1} = 0,2v_{n} + 4$, décroissante et minorée par 0.', etapes: ['Décroissante et minorée : elle converge (existence).', 'Valeur : ℓ = 0,2ℓ + 4, donc 0,8ℓ = 4.', 'ℓ = 5, et non 0 : le minorant n’est pas la limite.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les outils',
          texte: 'Limites de $q^{n}$, opérations, gendarmes, et théorème de la limite monotone pour prouver l’existence.',
        },
        {
          titre: 'Existence puis valeur',
          texte: 'Monotone et bornée : la limite existe. Sa valeur se calcule à part (point fixe, expression explicite).',
        },
      ],
      exemple: { enonce: '$v_{0}$ = 10, $v_{n+1} = 0,2v_{n} + 4$.', etapes: ['Décroissante, minorée par 0 : elle converge.', 'ℓ = 0,2ℓ + 4 donne ℓ = 5.'] },
    },
    {
      id: 'x-majorant',
      titre: 'Un majorant n’est pas la limite',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'Une suite majorée par 3 est aussi majorée par 4, par 100… Elle ne peut pas tendre vers tous ces nombres. Le majorant donné n’est qu’une borne.\n\n$1 − \\frac{1}{n + 1}$ est majorée par 5 et tend vers 1.',
        },
        {
          titre: 'Ce que dit le théorème',
          texte: 'Croissante et majorée par M : elle converge vers ℓ ≤ M. Pour trouver ℓ, on calcule (point fixe, forme explicite).',
        },
      ],
      exemple: { enonce: '$u_{n+1} = 0,5u_{n} + 1$, majorée par 3.', etapes: ['ℓ = 0,5ℓ + 1.', 'ℓ = 2 < 3.'] },
    },
    {
      id: 'x-qn',
      titre: 'La règle de qⁿ',
      approches: [
        {
          titre: 'Proche de 1 ne veut pas dire 1',
          texte: '$0,99^{100}$ ≈ 0,37 ; $0,99^{1000}$ ≈ 0,00004 : 0,99ⁿ → 0. À l’inverse, $1,01^{1000}$ ≈ 21 000 : 1,01ⁿ → +∞.\n\nSeule q = 1 donne la limite 1.',
        },
        {
          titre: 'Raison négative',
          texte: '$(−0,5)^{n}$ : 1 ; −0,5 ; 0,25 ; −0,125… Les signes alternent mais les termes se rapprochent de 0 : la limite est 0. Avec $(−2)^{n}$, ils s’éloignent en alternant : pas de limite.',
        },
      ],
      exemple: { enonce: 'lim $0,99^{n}$.', etapes: ['−1 < 0,99 < 1.', 'La limite est 0.'] },
    },
  ],

  hypotheses: [
    { id: 'majorant', erreurId: 'maths.suites.limite-egale-majorant', libelle: 'tu as peut-être cru qu’une suite croissante tend vers le majorant qu’on t’a donné', sondes: ['s-majorant'], explication: 'x-majorant', transferts: ['t-majorant'] },
    { id: 'qn', erreurId: 'maths.suites.limite-qn', libelle: 'tu as peut-être mal appliqué la règle de la limite de q puissance n', sondes: ['s-qn'], explication: 'x-qn', transferts: ['t-qn'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-qn',
      accompagnement: { nouveauxCas: ['v-thm', 'v-qn'] },
      enonce: 'Quelle est la limite de $0,7^{n}$ quand n tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '0,7', '+∞', '1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-qn', contexte: '0,7' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['qn'] }, { si: { choix: 3 }, hypotheses: ['qn'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 0,7 : c’est q lui-même. On multiplie 0,7 par lui-même sans cesse : 0,49 ; 0,343… ça tend vers 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu +∞ : il faudrait q > 1. Ici 0,7 < 1, les termes diminuent.' },
        { si: { choix: 3 }, texte: 'Tu as répondu 1 : c’est le cas q = 1 seulement.' },
      ],
      retourJuste: 'Oui : −1 < 0,7 < 1.',
      retourFaux: '−1 < 0,7 < 1 : $0,7^{n}$ → 0.',
    },
    {
      id: 'q-qn-neg',
      accompagnement: { nouveauxCas: ['v-thm', 'v-qn-neg'] },
      enonce: 'Quelle est la limite de $(−2)^{n}$ quand n tend vers +∞ ?',
      format: { kind: 'choix', choix: ['Elle n’a pas de limite', '+∞', '−∞', '0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-qn-negatif', contexte: 'moins-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['qn'] }, { si: { choix: 3 }, hypotheses: ['qn'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : les termes 1, −2, 4, −8… changent de signe, ils ne vont pas tous vers +∞.' },
        { si: { choix: 2 }, texte: 'Tu as répondu −∞ : un terme sur deux est positif et très grand.' },
        { si: { choix: 3 }, texte: 'Tu as répondu 0 : il faudrait |q| < 1. Ici |−2| = 2 > 1, les termes grandissent en taille.' },
      ],
      retourJuste: 'Oui : 1, −2, 4, −8…',
      retourFaux: 'q = −2 ≤ −1 : les termes alternent de signe en grandissant (1, −2, 4, −8…). Pas de limite.',
    },
    {
      id: 'q-limite-calc',
      accompagnement: { nouveauxCas: ['v-qn', 'v-limite-calc'] },
      enonce: 'Quelle est la limite de $4 − 3 × 0,2^{n}$ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-calcul', contexte: '0,2' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['qn'] }],
      retourJuste: 'Oui.',
      retourFaux: '$0,2^{n}$ → 0, donc 4 − 3 × $0,2^{n}$ → 4.',
    },
    {
      id: 'q-gendarmes',
      accompagnement: { nouveauxCas: ['v-thm', 'v-gendarmes'] },
      enonce: 'Pour tout n ≥ 1 : $1 − \\frac{1}{n} ≤ u_{n} ≤ 1 + \\frac{1}{n}$. Quelle est la limite de (uₙ) ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'gendarmes', contexte: 'un-sur-n' } },
      retourJuste: 'Oui : les deux bornes tendent vers 1.',
      retourFaux: '1 − 1/n → 1 et 1 + 1/n → 1 : par les gendarmes, uₙ → 1.',
    },
    {
      id: 'q-thm',
      accompagnement: { nouveauxCas: ['v-qn', 'v-thm'] },
      enonce: 'Toute suite croissante et majorée :',
      format: { kind: 'choix', choix: ['converge', 'tend vers son majorant', 'tend vers +∞', 'est constante'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-monotone', contexte: 'croissante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['majorant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « vers son majorant » : 1 − 1/(n + 1) est majorée par 5 mais tend vers 1.' },
        { si: { choix: 2 }, texte: 'Tu as répondu +∞ : elle est majorée, elle ne peut pas dépasser le majorant.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « constante » : elle peut monter tout en restant sous le plafond.' },
      ],
      retourJuste: 'Oui : vers une limite ℓ ≤ majorant.',
      retourFaux: 'Elle converge, vers une limite inférieure ou égale au majorant, pas forcément égale.',
    },
    {
      id: 'q-majorant',
      accompagnement: { nouveauxCas: ['v-qn-neg', 'v-majorant'] },
      enonce: '$u_{n} = 1 − \\frac{1}{n + 1}$ est croissante et majorée par 5. Quelle est sa limite ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-suite-majoree', contexte: 'un-moins' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui : 1 < 5.',
      retourFaux: '$\\frac{1}{n + 1}$ → 0, donc uₙ → 1. Le majorant 5 n’est qu’une borne.',
    },
    {
      id: 'q-pb-converge',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-gendarmes', 'v-pb-converge'] },
      enonce: 'Que peut-on conclure sur (uₙ) ?',
      format: { kind: 'choix', choix: ['Elle converge', 'Elle tend vers +∞', 'Elle converge vers 3', 'On ne peut rien dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-thm', contexte: 'u' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['majorant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : elle est majorée, donc elle ne peut pas tendre vers +∞.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « vers 3 » : 3 est le majorant. Le théorème donne l’existence, pas la valeur.' },
        { si: { choix: 3 }, texte: 'On peut conclure : croissante et majorée, elle converge.' },
      ],
      retourJuste: 'Oui : croissante et majorée.',
      retourFaux: 'Croissante et majorée : elle converge. Rien ne dit que la limite soit 3.',
    },
    {
      id: 'q-pb-limite',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-gendarmes', 't-majorant'] },
      enonce: 'Sa limite ℓ vérifie ℓ = 0,5ℓ + 1. Quelle est-elle ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-limite', contexte: 'u' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui : 0,5ℓ = 1.',
      retourFaux: 'ℓ − 0,5ℓ = 1, donc ℓ = 2. Le majorant 3 n’est pas la limite.',
    },

    // ─── Variantes ───
    {
      id: 'v-qn',
      accompagnement: { nouveauxCas: ['v-thm', 't-qn'] },
      enonce: 'Quelle est la limite de $1,3^{n}$ quand n tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '1,3', '1', '0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-qn', contexte: '1,3' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['qn'] }, { si: { choix: 3 }, hypotheses: ['qn'] }],
      retourJuste: 'Oui : 1,3 > 1.',
      retourFaux: '1,3 > 1 : $1,3^{n}$ → +∞.',
    },
    {
      id: 'v-qn-neg',
      accompagnement: { nouveauxCas: ['v-thm', 't-majorant'] },
      enonce: 'Quelle est la limite de $(−0,5)^{n}$ quand n tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', 'Elle n’a pas de limite', '−∞', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-qn-negatif', contexte: 'moins-0,5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['qn'] }],
      retourJuste: 'Oui : −1 < −0,5 < 1.',
      retourFaux: '−1 < −0,5 < 1 : les termes alternent mais se rapprochent de 0.',
    },
    {
      id: 'v-limite-calc',
      accompagnement: { nouveauxCas: ['v-qn', 't-qn'] },
      enonce: 'Quelle est la limite de $1 + 2 × 0,9^{n}$ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-calcul', contexte: '0,9' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['qn'] }],
      retourJuste: 'Oui : 0,9ⁿ → 0.',
      retourFaux: '−1 < 0,9 < 1 : $0,9^{n}$ → 0, la limite est 1. (3 supposerait $0,9^{n}$ → 1.)',
    },
    {
      id: 'v-gendarmes',
      accompagnement: { nouveauxCas: ['v-thm', 't-majorant'] },
      enonce: 'Pour tout n ≥ 1 : $2 − \\frac{1}{n^{2}} ≤ u_{n} ≤ 2 + \\frac{3}{n}$. Quelle est la limite de (uₙ) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'gendarmes', contexte: 'deux' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les deux bornes tendent vers 2 : uₙ → 2.',
    },
    {
      id: 'v-thm',
      accompagnement: { nouveauxCas: ['v-qn', 't-qn'] },
      enonce: 'Toute suite décroissante et minorée :',
      format: { kind: 'choix', choix: ['converge', 'tend vers son minorant', 'tend vers −∞', 'est constante'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-monotone', contexte: 'decroissante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Elle converge, vers une limite supérieure ou égale au minorant.',
    },
    {
      id: 'v-majorant',
      accompagnement: { nouveauxCas: ['v-qn-neg', 't-qn'] },
      enonce: '$u_{n} = 3 − \\frac{2}{n + 1}$ est croissante et majorée par 10. Quelle est sa limite ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-suite-majoree', contexte: 'trois-moins' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{2}{n + 1}$ → 0, donc uₙ → 3.',
    },
    {
      id: 'v-pb-converge',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-gendarmes', 't-qn'] },
      enonce: 'Que peut-on conclure sur (vₙ) ?',
      format: { kind: 'choix', choix: ['Elle converge', 'Elle tend vers −∞', 'Elle converge vers 0', 'On ne peut rien dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'appliquer-thm', contexte: 'v' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui : décroissante et minorée.',
      retourFaux: 'Décroissante et minorée : elle converge. Rien ne dit que la limite soit 0.',
    },
    {
      id: 'v-pb-limite',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-gendarmes', 't-qn'] },
      enonce: 'Sa limite ℓ vérifie ℓ = 0,2ℓ + 4. Quelle est-elle ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-limite', contexte: 'v' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui : 0,8ℓ = 4.',
      retourFaux: '0,8ℓ = 4, donc ℓ = 5. Le minorant 0 n’est pas la limite.',
    },

    // ─── Transferts ───
    {
      id: 't-majorant',
      enonce: 'Une suite est croissante et majorée par 7. Sa limite vaut-elle forcément 7 ?',
      format: { kind: 'choix', choix: ['Non : elle est seulement inférieure ou égale à 7', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-monotone', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['majorant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Non : ℓ ≤ 7 seulement.',
    },
    {
      id: 't-qn',
      enonce: 'Quelle est la limite de $0,99^{n}$ ?',
      format: { kind: 'choix', choix: ['0', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-qn', contexte: '0,99' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['qn'] }],
      retourJuste: 'Oui : $0,99^{1000}$ ≈ 0,00004.',
      retourFaux: '−1 < 0,99 < 1 : la limite est 0, même si 0,99 est proche de 1.',
    },

    // ─── Sondes ───
    {
      id: 's-majorant',
      enonce: '$1 − \\frac{1}{n + 1}$ est majorée par 1, par 2 et par 100. Peut-elle tendre vers chacun de ces nombres ?',
      format: { kind: 'choix', choix: ['Non : une suite a au plus une limite', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'majorant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : sa limite est 1.',
      retourFaux: 'Une suite a au plus une limite : ici 1.',
    },
    {
      id: 's-qn',
      enonce: '$0,5^{n}$ : 1 ; 0,5 ; 0,25 ; 0,125… Ces termes se rapprochent de :',
      format: { kind: 'choix', choix: ['0', '1'], bonne: 0 },
      sonde: { hypothese: 'qn', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ils se rapprochent de 0.',
    },
  ],
};
