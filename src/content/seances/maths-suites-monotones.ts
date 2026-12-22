import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Suites, sous-chapitre « Suites monotones et bornées » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Définitions (croissante, décroissante, majorée, minorée, bornée), étude du
 * signe de uₙ₊₁ − uₙ, comparaison du quotient à 1, cas des suites géométriques, majorants.
 * Erreurs suivies : quelques termes vérifiés pris pour une preuve (erreur existante
 * maths.suites.verification-comme-preuve, complétée) ; signe de uₙ confondu avec celui de uₙ₊₁ − uₙ.
 * Vérifications : src/tutor/suites.test.ts.
 */

export const SEANCE_MATHS_SUITES_MONOTONES: Seance = {
  id: 'seance-maths-suites-monotones',
  titre: 'Suites monotones et bornées',
  subjectId: 'maths',
  objectif: 'Étudier le sens de variation d’une suite et reconnaître un majorant ou un minorant.',
  objectifs: [
    'Étudier le sens de variation d’une suite.',
    'Savoir pourquoi quelques termes ne suffisent pas.',
    'Reconnaître un majorant ou un minorant.',
  ],
  chapterId: 'suites',
  notions: ['suites-arith-geo'],
  competencyId: 'maths.suites.limite',
  sousChapitre: 'maths/suites/suites-monotones-bornees',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-bornee': ['v-bornee'],
    'q-verif': ['v-verif'],
    'q-signe': ['v-signe'],
    'q-quotient': ['v-quotient'],
    'q-geo-sens': ['v-geo-sens'],
    'q-pb-difference': ['v-pb-difference'],
    'q-pb-majorant': ['v-pb-majorant'],
  },
  limite: 'Les démonstrations (signe d’une différence, encadrement par récurrence) se rédigent sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-variations' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-verif' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'explication', id: 'e-geo-sens' },
    { kind: 'question', id: 'q-quotient' },
    { kind: 'question', id: 'q-geo-sens' },
    { kind: 'explication', id: 'e-bornes' },
    { kind: 'question', id: 'q-bornee' },
    { kind: 'question', id: 'q-pb-difference' },
    { kind: 'question', id: 'q-pb-majorant' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-u', titre: 'La suite u', texte: 'Pour tout entier n, $u_{n} = \\frac{n}{n + 1}$.' },
    { id: 'c-w', titre: 'La suite w', texte: 'Pour tout entier n, $w_{n} = \\frac{2n + 1}{n + 3}$.' },
  ],

  explications: [
    {
      id: 'e-variations',
      titre: 'Sens de variation',
      approches: [
        {
          titre: 'Définitions et méthode',
          texte: '(uₙ) est croissante si $u_{n+1} ≥ u_{n}$ pour TOUT n, décroissante si $u_{n+1} ≤ u_{n}$ pour tout n.\n\nMéthode 1 : étudier le signe de $u_{n+1} − u_{n}$.\nMéthode 2 (termes tous strictement positifs) : comparer $\\frac{u_{n+1}}{u_{n}}$ à 1.\n\nQuelques termes calculés permettent de CONJECTURER, pas de conclure : $u_{n} = n(10 − n)$ croît jusqu’à u₅, puis décroît.\nEt le signe de uₙ ne dit rien du sens : $−\\frac{1}{n + 1}$ est négative, mais croissante (−1, −1/2, −1/3…).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une suite croît si chaque terme est au-dessus du précédent, à chaque fois, sans exception. On regarde donc la différence « suivant moins actuel » : positive partout, ça monte.',
        },
      ],
      exemple: { enonce: '$u_{n} = \\frac{n}{n + 1}$ : sens de variation.', etapes: ['On calcule $u_{n+1} − u_{n}$ = $\\frac{n + 1}{n + 2} − \\frac{n}{n + 1}$.', 'Même dénominateur : $\\frac{(n + 1)^{2} − n(n + 2)}{(n + 1)(n + 2)}$ = $\\frac{1}{(n + 1)(n + 2)}$.', 'C’est positif pour tout n : (uₙ) est croissante.'] },
    },
    {
      id: 'e-geo-sens',
      titre: 'Le cas des suites géométriques',
      approches: [
        {
          titre: 'Le quotient vaut q',
          texte: '$u_{n} = u_{0}q^{n}$ avec q > 0 : $\\frac{u_{n+1}}{u_{n}}$ = q.\n\nSi u₀ > 0 : croissante pour q > 1, décroissante pour 0 < q < 1.\nSi u₀ < 0 : c’est l’INVERSE, car multiplier un nombre négatif par q > 1 le rend « plus négatif ».\n\nExemple : $u_{n} = −3 × 2^{n}$ donne −3, −6, −12… : décroissante.',
        },
        {
          titre: 'Plus simplement',
          texte: 'q > 1 agrandit la taille des termes. Si les termes sont positifs, ça monte ; s’ils sont négatifs, ils s’enfoncent : ça descend.',
        },
      ],
      exemple: { enonce: '$u_{n} = 5 × 0,8^{n}$ : sens de variation.', etapes: ['Le quotient vaut q = 0,8.', 'u₀ = 5 > 0 et 0 < q < 1 : chaque terme est 80 % du précédent.', 'La suite est décroissante : 5 ; 4 ; 3,2…'] },
    },
    {
      id: 'e-bornes',
      titre: 'Suites bornées',
      approches: [
        {
          titre: 'Majorant, minorant',
          texte: '(uₙ) est majorée s’il existe UN réel M tel que $u_{n} ≤ M$ pour TOUT n ; minorée s’il existe m tel que $u_{n} ≥ m$ pour tout n ; bornée si elle est les deux.\n\nUn majorant n’a pas besoin d’être atteint : 1 majore $\\frac{n}{n + 1}$ sans jamais être égal à un terme.\n\nAttention à l’ordre des mots : c’est le MÊME M pour tous les termes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un majorant, c’est un plafond que la suite ne traverse jamais. Un seul terme qui dépasse, et ce n’est plus un plafond.',
        },
      ],
      exemple: { enonce: 'Est-ce que 0,9 majore $\\frac{n}{n + 1}$ ?', etapes: ['u₉ = 9/10 = 0,9 : pour l’instant, ça tient.', 'u₁₀ = 10/11 ≈ 0,909 > 0,9.', 'Un terme dépasse : 0,9 n’est pas un majorant. En revanche 1 en est un, car n < n + 1.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Variations',
          texte: 'Signe de $u_{n+1} − u_{n}$ pour tout n (ou quotient comparé à 1 si les termes sont positifs). Des termes calculés ne prouvent rien.',
        },
        {
          titre: 'Bornes',
          texte: 'Un majorant vaut pour TOUS les termes. Pour le prouver, on encadre uₙ (souvent par récurrence ou par un calcul de différence).',
        },
      ],
      exemple: { enonce: '$u_{n} = −3 × 2^{n}$.', etapes: ['q = 2 > 1, mais $u_{0}$ < 0.', 'La suite est décroissante.'] },
    },
    {
      id: 'x-verif',
      titre: 'Quelques termes ne prouvent rien',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: '$u_{n} = n(10 − n)$ : 0, 9, 16, 21, 24, 25, puis 24, 21… Les premiers termes croissent, la suite n’est pas croissante.\n\nDe même, $\\frac{n}{n + 1}$ ≤ 0,9 jusqu’à u₉, mais u₁₀ ≈ 0,909.',
        },
        {
          titre: 'Ce qu’il faut faire',
          texte: 'Utiliser les termes pour conjecturer, puis démontrer pour TOUT n : signe de $u_{n+1} − u_{n}$, encadrement, récurrence.',
        },
      ],
      exemple: { enonce: '$u_{n} = n^{2} − 10n + 30$.', etapes: ['30, 21, 14, 9, 6, 5, 6…', 'Décroissante au début, croissante ensuite.'] },
    },
    {
      id: 'x-signe',
      titre: 'Signe des termes et sens de variation',
      approches: [
        {
          titre: 'Deux questions différentes',
          texte: '« uₙ > 0 » dit que les termes sont positifs. « $u_{n+1} − u_{n}$ > 0 » dit qu’ils augmentent.\n\n$1 + \\frac{1}{n + 1}$ est positive et décroissante ; $−\\frac{1}{n + 1}$ est négative et croissante.',
        },
        {
          titre: 'Pour une suite géométrique',
          texte: 'Le signe de $u_{0}$ compte : $−3 × 2^{n}$ s’éloigne de 0 vers −∞, donc décroît, alors que q = 2 > 1.',
        },
      ],
      exemple: { enonce: '$u_{n} = n − 5$.', etapes: ['u₀ à u₄ sont négatifs.', '$u_{n+1} − u_{n}$ = 1 > 0 : croissante.'] },
    },
  ],

  hypotheses: [
    { id: 'verif', erreurId: 'maths.suites.verification-comme-preuve', libelle: 'tu as peut-être conclu pour tous les termes à partir de quelques termes calculés', sondes: ['s-verif'], explication: 'x-verif', transferts: ['t-verif'] },
    { id: 'signe', erreurId: 'maths.suites.signe-terme-variation', libelle: 'tu as peut-être confondu le signe des termes avec le sens de variation de la suite', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-bornee', 'v-def'] },
      enonce: 'La suite (uₙ) est croissante lorsque :',
      format: { kind: 'choix', choix: ['$u_{n+1} ≥ u_{n}$ pour tout entier n', '$u_{n} ≥ 0$ pour tout entier n', '$u_{1} ≥ u_{0}$', '$u_{n+1} ≥ 0$ pour tout entier n'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-monotonie', contexte: 'croissante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }, { si: { choix: 2 }, hypotheses: ['verif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « uₙ ≥ 0 » : c’est le signe, pas le sens. −1/(n + 1) est négative et croissante.' },
        { si: { choix: 2 }, texte: 'Tu as choisi u₁ ≥ u₀ : il faut que ça monte à CHAQUE pas, pas seulement au premier.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « uₙ₊₁ ≥ 0 » : c’est encore un signe. On compare uₙ₊₁ à uₙ.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Croissante : chaque terme est supérieur ou égal au précédent, pour TOUT n.',
    },
    {
      id: 'q-verif',
      accompagnement: { nouveauxCas: ['v-def', 'v-verif'] },
      enonce: '$u_{n} = n(10 − n)$. On calcule u₀ = 0, u₁ = 9, u₂ = 16, u₃ = 21. Peut-on conclure que (uₙ) est croissante ?',
      format: { kind: 'choix', choix: ['Non : quelques termes ne prouvent rien', 'Oui : les termes augmentent'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conjecture-preuve', contexte: 'parabole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui : quatre termes ne prouvent rien. Ici u₆ = 24 < u₅ = 25, la suite redescend.' },
      ],
      retourJuste: 'Oui : u₆ = 24 < u₅ = 25.',
      retourFaux: 'u₅ = 25 et u₆ = 24 : la suite n’est pas croissante. Les premiers termes suggèrent, ils ne prouvent pas.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-def', 'v-signe'] },
      enonce: '$u_{n} = −\\frac{1}{n + 1}$. Tous les termes sont négatifs. La suite (uₙ) est :',
      format: { kind: 'choix', choix: ['croissante', 'décroissante', 'ni l’un ni l’autre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-variation', contexte: 'negative' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu décroissante parce que les termes sont négatifs : −1, −1/2, −1/3… se rapprochent de 0, ils augmentent.' },
        { si: { choix: 2 }, texte: 'Calcule la différence : uₙ₊₁ − uₙ = 1/(n + 1) − 1/(n + 2) > 0. Elle est croissante.' },
      ],
      retourJuste: 'Oui : −1, −1/2, −1/3… se rapprochent de 0.',
      retourFaux: '$u_{n+1} − u_{n}$ = $\\frac{1}{n + 1} − \\frac{1}{n + 2}$ > 0 : croissante, bien que négative.',
    },
    {
      id: 'q-quotient',
      accompagnement: { nouveauxCas: ['v-verif', 'v-quotient'] },
      enonce: '$u_{n} = 5 × 0,8^{n}$. Calcule le quotient $\\frac{u_{n+1}}{u_{n}}$.',
      format: { kind: 'nombre', attendu: '0.8' },
      evaluation: { niveau: 'application', situation: { capacite: 'quotient', contexte: '0,8' } },
      retourJuste: 'Oui : < 1 et termes positifs, donc décroissante.',
      retourFaux: '$\\frac{5 × 0,8^{n+1}}{5 × 0,8^{n}}$ = 0,8. Il est inférieur à 1 et les termes sont positifs : la suite décroît.',
    },
    {
      id: 'q-geo-sens',
      accompagnement: { nouveauxCas: ['v-verif', 'v-geo-sens'] },
      enonce: '$u_{n} = −3 × 2^{n}$. La suite (uₙ) est :',
      format: { kind: 'choix', choix: ['décroissante', 'croissante', 'constante'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-geometrique', contexte: 'premier-negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu croissante car q = 2 > 1 : u₀ est négatif. −3, −6, −12… descendent.' },
        { si: { choix: 2 }, texte: 'Les termes −3, −6, −12 changent : la suite n’est pas constante.' },
      ],
      retourJuste: 'Oui : −3, −6, −12…',
      retourFaux: '$u_{n+1} − u_{n}$ = $−3 × 2^{n}$ < 0 : décroissante. q > 1 ne suffit pas, il faut tenir compte du signe de $u_{0}$.',
    },
    {
      id: 'q-bornee',
      accompagnement: { nouveauxCas: ['v-signe', 'v-bornee'] },
      enonce: 'La suite (uₙ) est majorée lorsque :',
      format: { kind: 'choix', choix: ['il existe un réel M tel que $u_{n} ≤ M$ pour tout n', '$u_{n} ≤ u_{n+1}$ pour tout n', '$u_{0}$ est le plus grand terme calculé', 'pour tout n, il existe M tel que $u_{n} ≤ M$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-bornes', contexte: 'majoree' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['verif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi uₙ ≤ uₙ₊₁ : c’est la définition de « croissante », pas de « majorée ».' },
        { si: { choix: 2 }, texte: 'Tu as choisi le plus grand terme CALCULÉ : un terme non calculé pourrait être plus grand.' },
        { si: { choix: 3 }, texte: 'Ordre des mots : « pour tout n, il existe M » permet un M différent pour chaque n, c’est toujours vrai. Il faut UN M pour tous.' },
      ],
      retourJuste: 'Oui : un même M pour tous les termes.',
      retourFaux: 'Un MÊME réel M doit dépasser tous les termes. (« pour tout n, il existe M » est toujours vrai : il suffit de prendre M = uₙ.)',
    },
    {
      id: 'q-pb-difference',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-quotient', 'v-pb-difference'] },
      enonce: 'Exprime $u_{n+1} − u_{n}$ en fonction de n, sous forme d’une seule fraction.',
      format: { kind: 'expression', attendu: '1/((n+1)(n+2))', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'difference', contexte: 'u' } },
      aide: 'Écris par exemple 3/((n+2)(n+5)).',
      retourJuste: 'Oui : positive, donc (uₙ) croissante.',
      retourFaux: '$\\frac{n + 1}{n + 2} − \\frac{n}{n + 1}$ = $\\frac{(n + 1)^{2} − n(n + 2)}{(n + 1)(n + 2)}$ = $\\frac{1}{(n + 1)(n + 2)}$.',
    },
    {
      id: 'q-pb-majorant',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-quotient', 't-verif'] },
      enonce: 'Lequel de ces nombres est un majorant de (uₙ) ?',
      format: { kind: 'choix', choix: ['1', '0,9', '1/2', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'majorant', contexte: 'u' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 0,9 : u₁₀ = 10/11 ≈ 0,909 dépasse 0,9.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 1/2 : u₂ = 2/3 dépasse déjà 1/2.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 0 : u₁ = 1/2 dépasse 0. 0 est plutôt un minorant.' },
      ],
      retourJuste: 'Oui : n < n + 1, donc uₙ < 1.',
      retourFaux: 'n < n + 1 donne $u_{n}$ < 1 pour tout n. 0,9 ne convient pas : u₁₀ = 10/11 ≈ 0,909.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-bornee', 't-signe'] },
      enonce: 'La suite (uₙ) est décroissante lorsque :',
      format: { kind: 'choix', choix: ['$u_{n+1} ≤ u_{n}$ pour tout entier n', '$u_{n} ≤ 0$ pour tout entier n', '$u_{1} ≤ u_{0}$', '$u_{n+1} ≤ 0$ pour tout entier n'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-monotonie', contexte: 'decroissante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }, { si: { choix: 2 }, hypotheses: ['verif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Décroissante : chaque terme est inférieur ou égal au précédent, pour tout n.',
    },
    {
      id: 'v-verif',
      accompagnement: { nouveauxCas: ['v-def', 't-signe'] },
      enonce: '$u_{n} = n^{2} − 6n$. On calcule u₀ = 0, u₁ = −5, u₂ = −8, u₃ = −9. Peut-on conclure que (uₙ) est décroissante ?',
      format: { kind: 'choix', choix: ['Non : quelques termes ne prouvent rien', 'Oui : les termes diminuent'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conjecture-preuve', contexte: 'parabole-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif'] }],
      retourJuste: 'Oui : u₄ = −8 > u₃.',
      retourFaux: 'u₄ = −8 > u₃ = −9 : la suite n’est pas décroissante.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-def', 't-verif'] },
      enonce: '$u_{n} = 1 + \\frac{1}{n + 1}$. Tous les termes sont positifs. La suite (uₙ) est :',
      format: { kind: 'choix', choix: ['décroissante', 'croissante', 'ni l’un ni l’autre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-variation', contexte: 'positive' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 2, 1,5, 1,33…',
      retourFaux: '$u_{n+1} − u_{n}$ = $\\frac{1}{n + 2} − \\frac{1}{n + 1}$ < 0 : décroissante, bien que positive.',
    },
    {
      id: 'v-quotient',
      accompagnement: { nouveauxCas: ['v-verif', 't-signe'] },
      enonce: '$u_{n} = 2 × 1,5^{n}$. Calcule le quotient $\\frac{u_{n+1}}{u_{n}}$.',
      format: { kind: 'nombre', attendu: '1.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'quotient', contexte: '1,5' } },
      retourJuste: 'Oui : > 1 et termes positifs, donc croissante.',
      retourFaux: 'Le quotient vaut 1,5 > 1, et les termes sont positifs : la suite croît.',
    },
    {
      id: 'v-geo-sens',
      accompagnement: { nouveauxCas: ['v-verif', 't-verif'] },
      enonce: '$u_{n} = −4 × 0,5^{n}$. La suite (uₙ) est :',
      format: { kind: 'choix', choix: ['croissante', 'décroissante', 'constante'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-geometrique', contexte: 'premier-negatif-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : −4, −2, −1…',
      retourFaux: '−4, −2, −1, −0,5… se rapprochent de 0 : la suite croît, car $u_{0}$ < 0.',
    },
    {
      id: 'v-bornee',
      accompagnement: { nouveauxCas: ['v-signe', 't-verif'] },
      enonce: 'La suite (uₙ) est minorée lorsque :',
      format: { kind: 'choix', choix: ['il existe un réel m tel que $u_{n} ≥ m$ pour tout n', '$u_{n} ≥ u_{n+1}$ pour tout n', '$u_{0}$ est le plus petit terme calculé', 'pour tout n, il existe m tel que $u_{n} ≥ m$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-bornes', contexte: 'minoree' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['verif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un même réel m doit être inférieur à tous les termes.',
    },
    {
      id: 'v-pb-difference',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-quotient', 't-signe'] },
      enonce: 'Exprime $w_{n+1} − w_{n}$ en fonction de n, sous forme d’une seule fraction.',
      format: { kind: 'expression', attendu: '5/((n+3)(n+4))', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'difference', contexte: 'w' } },
      aide: 'Écris par exemple 3/((n+2)(n+5)).',
      retourJuste: 'Oui : positive, donc (wₙ) croissante.',
      retourFaux: '$\\frac{2n + 3}{n + 4} − \\frac{2n + 1}{n + 3}$ = $\\frac{5}{(n + 3)(n + 4)}$.',
    },
    {
      id: 'v-pb-majorant',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-quotient', 't-signe'] },
      enonce: 'On peut écrire $w_{n} = 2 − \\frac{5}{n + 3}$. Lequel de ces nombres est un majorant de (wₙ) ?',
      format: { kind: 'choix', choix: ['2', '1,5', '1/3', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'majorant', contexte: 'w' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif'] }],
      retourJuste: 'Oui : on retire toujours un nombre positif à 2.',
      retourFaux: '$w_{n}$ = 2 − (un positif) < 2. 1,5 ne convient pas : w₈ = 2 − 5/11 ≈ 1,55.',
    },

    // ─── Transferts ───
    {
      id: 't-verif',
      enonce: '$u_{n} = n^{2} − 10n + 30$ : 30, 21, 14, 9 pour n = 0 à 3. La suite est-elle décroissante ?',
      format: { kind: 'choix', choix: ['Non : u₆ > u₅', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conjecture-preuve', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif'] }],
      retourJuste: 'Oui : u₅ = 5, u₆ = 6.',
      retourFaux: 'u₅ = 5 et u₆ = 6 : elle remonte.',
    },
    {
      id: 't-signe',
      enonce: '$u_{n} = n − 5$ : u₀ à u₄ sont négatifs. La suite est-elle décroissante ?',
      format: { kind: 'choix', choix: ['Non, elle est croissante', 'Oui, car ses premiers termes sont négatifs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-variation', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : $u_{n+1} − u_{n}$ = 1.',
      retourFaux: '$u_{n+1} − u_{n}$ = 1 > 0 : croissante.',
    },

    // ─── Sondes ───
    {
      id: 's-verif',
      enonce: 'Vérifier une propriété sur les quatre premiers termes suffit-il à la prouver pour tout n ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'verif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : il faut une démonstration valable pour tout n.',
    },
    {
      id: 's-signe',
      enonce: 'Pour savoir si (uₙ) est croissante, on étudie le signe de :',
      format: { kind: 'choix', choix: ['$u_{n+1} − u_{n}$', '$u_{n}$'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le signe de $u_{n+1} − u_{n}$.',
    },
  ],
};
