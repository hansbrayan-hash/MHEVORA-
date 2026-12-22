import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsSuites: Lesson = {
  id: 'maths-suites',
  subjectId: 'maths',
  chapterId: 'suites',
  notionIds: ['suites-arith-geo', 'recurrence', 'limite-suite'],
  chapter: 'Suites numériques',
  notion: 'Suites arithmétiques, géométriques et arithmético-géométriques, récurrence, suites bornées, uₙ₊₁ = f(uₙ), limites',
  title: 'Les suites numériques',
  minutes: 45,
  review: 'pending',
  objectives: [
    'reconnaître une suite arithmétique ou géométrique et calculer ses termes',
    'calculer la somme de termes consécutifs',
    'étudier le sens de variation d’une suite',
    'rédiger un raisonnement par récurrence',
    'déterminer la limite d’une suite',
  ],
  blocks: [
    { type: 'section', title: 'Qu’est-ce qu’une suite ?' },
    { type: 'definition', term: 'Suite numérique', text: 'Une suite numérique (uₙ) associe à chaque entier naturel n un nombre réel noté uₙ, appelé terme de rang n.' },
    { type: 'text', text: 'Une suite peut être définie de deux façons. De façon explicite, uₙ est donné directement en fonction de n : on calcule n’importe quel terme sans connaître les précédents. Par récurrence, on donne le premier terme et une relation qui permet de calculer chaque terme à partir du précédent.' },
    { type: 'list', items: ['Forme explicite : uₙ = 3n + 2, donc u₁₀ = 32.', 'Par récurrence : u₀ = 0 et uₙ₊₁ = ½ uₙ + 1, donc u₁ = 1, u₂ = 1,5, u₃ = 1,75.'] },
    { type: 'note', kind: 'attention', text: 'Ne confonds pas uₙ₊₁ (le terme qui suit uₙ) et uₙ + 1 (le terme uₙ auquel on ajoute 1).' },

    { type: 'section', title: 'Suites arithmétiques' },
    { type: 'definition', term: 'Suite arithmétique', text: 'Une suite (uₙ) est arithmétique s’il existe un réel r, appelé raison, tel que pour tout entier n : uₙ₊₁ = uₙ + r. On passe d’un terme au suivant en ajoutant toujours le même nombre.' },
    { type: 'property', kind: 'propriete', title: 'Terme général', text: 'Si (uₙ) est arithmétique de raison r, alors pour tous entiers n et p :', formula: 'uₙ = u₀ + n·r\nuₙ = uₚ + (n − p)·r' },
    { type: 'property', kind: 'propriete', title: 'Somme de termes consécutifs', formula: 'S = (nombre de termes) × (premier terme + dernier terme) / 2' },
    { type: 'note', kind: 'astuce', text: 'Pour montrer qu’une suite est arithmétique, calcule uₙ₊₁ − uₙ : si le résultat ne dépend pas de n, c’est la raison.' },
    {
      type: 'example', title: 'Reconnaître et sommer',
      statement: 'Soit uₙ = 3n + 2. Montre que (uₙ) est arithmétique, puis calcule S = u₀ + u₁ + … + u₂₀.',
      steps: [
        'uₙ₊₁ − uₙ = 3(n + 1) + 2 − (3n + 2) = 3. Le résultat ne dépend pas de n : la suite est arithmétique de raison r = 3.',
        'De u₀ à u₂₀, il y a 21 termes. Premier terme : u₀ = 2. Dernier terme : u₂₀ = 62.',
        'S = 21 × (2 + 62) / 2 = 21 × 32 = 672.',
      ],
      result: 'S = 672',
    },

    { type: 'section', title: 'Suites géométriques' },
    { type: 'definition', term: 'Suite géométrique', text: 'Une suite (uₙ) est géométrique s’il existe un réel q, appelé raison, tel que pour tout entier n : uₙ₊₁ = q·uₙ. On passe d’un terme au suivant en multipliant toujours par le même nombre.' },
    { type: 'property', kind: 'propriete', title: 'Terme général', text: 'Si (uₙ) est géométrique de raison q, alors pour tous entiers n et p :', formula: 'uₙ = u₀·qⁿ\nuₙ = uₚ·qⁿ⁻ᵖ' },
    { type: 'property', kind: 'propriete', title: 'Somme de termes consécutifs', text: 'Pour q ≠ 1 :', formula: '1 + q + q² + … + qⁿ\n= (1 − qⁿ⁺¹) / (1 − q)' },
    { type: 'text', text: 'Plus généralement, la somme de termes consécutifs d’une suite géométrique de raison q ≠ 1 vaut : premier terme × (1 − qᴺ) / (1 − q), où N est le nombre de termes.' },
    {
      type: 'example', title: 'Une population qui double',
      statement: 'Une culture compte 500 bactéries et leur nombre double chaque heure. Combien y en a-t-il au bout de 6 heures ?',
      steps: [
        'On note uₙ le nombre de bactéries au bout de n heures. On a u₀ = 500 et uₙ₊₁ = 2·uₙ : la suite est géométrique de raison q = 2.',
        'Donc uₙ = 500 × 2ⁿ.',
        'u₆ = 500 × 2⁶ = 500 × 64 = 32 000.',
      ],
      result: '32 000 bactéries',
    },

    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'method', title: 'Suite arithmético-géométrique uₙ₊₁ = a·uₙ + b (a ≠ 1)', steps: [
      'Cherche le réel ℓ tel que ℓ = aℓ + b, soit ℓ = b/(1 − a).',
      'Pose vₙ = uₙ − ℓ : alors vₙ₊₁ = a·vₙ, donc (vₙ) est géométrique de raison a.',
      'Conclus : vₙ = v₀·aⁿ, donc uₙ = ℓ + aⁿ(u₀ − ℓ).',
    ] },
    {
      type: 'example', title: 'Une suite qui se stabilise', statement: 'u₀ = 5 et uₙ₊₁ = 0,5·uₙ + 2. Exprime uₙ en fonction de n et trouve sa limite.',
      steps: ['ℓ = 0,5ℓ + 2 donne ℓ = 4.', 'vₙ = uₙ − 4 est géométrique de raison 0,5, avec v₀ = 1.', 'Donc uₙ = 4 + 0,5ⁿ ; comme 0 < 0,5 < 1, 0,5ⁿ tend vers 0.'],
      result: 'uₙ = 4 + 0,5ⁿ, et (uₙ) converge vers 4.',
    },

    { type: 'section', title: 'Sens de variation' },
    { type: 'definition', term: 'Suite croissante, décroissante', text: 'La suite (uₙ) est croissante si, pour tout n, uₙ₊₁ ≥ uₙ. Elle est décroissante si, pour tout n, uₙ₊₁ ≤ uₙ. Elle est monotone si elle est croissante ou décroissante.' },
    { type: 'method', title: 'Étudier le sens de variation', steps: [
      'Calcule la différence uₙ₊₁ − uₙ et simplifie-la.',
      'Étudie son signe : positive pour tout n, la suite est croissante ; négative pour tout n, elle est décroissante.',
      'Si tous les termes sont strictement positifs, tu peux aussi comparer le quotient uₙ₊₁ / uₙ à 1.',
      'Si uₙ = f(n) avec f monotone sur [0 ; +∞[, la suite a le même sens de variation que f.',
    ] },
    { type: 'list', items: ['Suite arithmétique : croissante si r > 0, décroissante si r < 0.', 'Suite géométrique de premier terme positif : croissante si q > 1, décroissante si 0 < q < 1.'] },

    { type: 'section', title: 'Le raisonnement par récurrence' },
    { type: 'text', text: 'Pour démontrer qu’une propriété P(n) est vraie pour tous les entiers n à partir d’un rang n₀, on utilise l’image d’un escalier : si l’on peut monter sur la première marche, et si de chaque marche on peut monter sur la suivante, alors on peut atteindre toutes les marches.' },
    { type: 'property', kind: 'theoreme', title: 'Principe de récurrence', text: 'Si P(n₀) est vraie (initialisation) et si, pour tout n ≥ n₀, P(n) vraie entraîne P(n + 1) vraie (hérédité), alors P(n) est vraie pour tout n ≥ n₀.' },
    { type: 'method', title: 'Rédiger une récurrence', steps: [
      'Énonce clairement la propriété P(n).',
      'Initialisation : vérifie que P(n₀) est vraie.',
      'Hérédité : suppose P(n) vraie pour un entier n ≥ n₀ fixé, et démontre P(n + 1).',
      'Conclusion : par récurrence, P(n) est vraie pour tout n ≥ n₀.',
    ] },
    {
      type: 'example', title: 'Encadrer une suite',
      statement: 'Soit u₀ = 0 et uₙ₊₁ = ½ uₙ + 1. Démontre que pour tout n, 0 ≤ uₙ ≤ 2.',
      steps: [
        'Propriété : P(n) : « 0 ≤ uₙ ≤ 2 ».',
        'Initialisation : u₀ = 0 et 0 ≤ 0 ≤ 2, donc P(0) est vraie.',
        'Hérédité : supposons 0 ≤ uₙ ≤ 2. En multipliant par ½ : 0 ≤ ½ uₙ ≤ 1. En ajoutant 1 : 1 ≤ ½ uₙ + 1 ≤ 2, c’est-à-dire 1 ≤ uₙ₊₁ ≤ 2. A fortiori 0 ≤ uₙ₊₁ ≤ 2 : P(n + 1) est vraie.',
        'Conclusion : par récurrence, 0 ≤ uₙ ≤ 2 pour tout entier n.',
      ],
    },
    { type: 'note', kind: 'attention', text: 'Sans initialisation, l’hérédité seule ne prouve rien : une propriété toujours fausse peut avoir une hérédité vraie.' },

    { type: 'section', title: 'Limite d’une suite' },
    { type: 'definition', term: 'Suite convergente', text: 'La suite (uₙ) converge vers le réel ℓ si les termes uₙ deviennent aussi proches de ℓ que l’on veut, à partir d’un certain rang. On note lim uₙ = ℓ. Une suite qui ne converge pas est dite divergente.' },
    { type: 'property', kind: 'propriete', title: 'Limite de qⁿ', formula: 'si q > 1 : qⁿ → +∞\nsi −1 < q < 1 : qⁿ → 0\nsi q = 1 : qⁿ = 1', text: 'Si q ≤ −1, la suite (qⁿ) n’a pas de limite.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de la limite monotone', text: 'Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème des gendarmes', text: 'Si vₙ ≤ uₙ ≤ wₙ à partir d’un certain rang, et si (vₙ) et (wₙ) convergent vers la même limite ℓ, alors (uₙ) converge aussi vers ℓ.' },
    {
      type: 'example', title: 'Utiliser une suite auxiliaire',
      statement: 'On reprend u₀ = 0 et uₙ₊₁ = ½ uₙ + 1. On pose vₙ = uₙ − 2. Montre que (vₙ) est géométrique, puis déduis-en la limite de (uₙ).',
      steps: [
        'vₙ₊₁ = uₙ₊₁ − 2 = ½ uₙ + 1 − 2 = ½ uₙ − 1 = ½ (uₙ − 2) = ½ vₙ.',
        'Donc (vₙ) est géométrique de raison ½ et de premier terme v₀ = u₀ − 2 = −2. Ainsi vₙ = −2 × (½)ⁿ.',
        'On en déduit uₙ = vₙ + 2 = 2 − 2 × (½)ⁿ.',
        'Comme −1 < ½ < 1, (½)ⁿ tend vers 0, donc uₙ tend vers 2.',
      ],
      result: 'lim uₙ = 2',
    },
    { type: 'figure', figure: 'suite-vers-2', caption: 'Les termes uₙ = 2 − 2 × (½)ⁿ se rapprochent de 2 sans jamais le dépasser : la suite est croissante, majorée par 2, et converge vers 2.' },
    { type: 'note', kind: 'remarque', text: 'La suite de l’exemple est arithmético-géométrique : uₙ₊₁ = a·uₙ + b avec a ≠ 1. La méthode est toujours la même : on cherche le réel ℓ tel que ℓ = aℓ + b, puis on pose vₙ = uₙ − ℓ, qui est géométrique de raison a.' },

    { type: 'section', title: 'Suites bornées et suites uₙ₊₁ = f(uₙ)' },
    { type: 'definition', term: 'Suite bornée', text: '(uₙ) est majorée s’il existe M tel que uₙ ≤ M pour tout n, minorée s’il existe m tel que uₙ ≥ m pour tout n, et bornée si elle est à la fois majorée et minorée.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème du point fixe', text: 'Si uₙ₊₁ = f(uₙ), si (uₙ) converge vers ℓ et si f est continue en ℓ, alors ℓ vérifie l’équation ℓ = f(ℓ).' },
    {
      type: 'method', title: 'Étudier une suite uₙ₊₁ = f(uₙ)', steps: [
        'Étudier les variations de f sur un intervalle I stable (f(I) ⊂ I).',
        'Montrer par récurrence que tous les termes restent dans I et que la suite est monotone.',
        'Conclure à la convergence avec le théorème de la limite monotone.',
        'Trouver la limite en résolvant ℓ = f(ℓ) dans I.',
      ],
    },
    {
      type: 'example', title: 'Une suite définie par une racine', statement: 'u₀ = 1 et uₙ₊₁ = √(uₙ + 2). Montre que (uₙ) converge et trouve sa limite.',
      steps: [
        'Récurrence : 1 ≤ uₙ ≤ uₙ₊₁ ≤ 2. Initialisation : u₁ = √3 ≈ 1,73, donc 1 ≤ u₀ ≤ u₁ ≤ 2.',
        'Hérédité : f(x) = √(x + 2) est croissante, donc f(1) ≤ f(uₙ) ≤ f(uₙ₊₁) ≤ f(2), soit √3 ≤ uₙ₊₁ ≤ uₙ₊₂ ≤ 2.',
        'La suite est croissante et majorée par 2 : elle converge vers ℓ, avec 1 ≤ ℓ ≤ 2.',
        'ℓ = √(ℓ + 2) donne ℓ² − ℓ − 2 = 0, soit ℓ = 2 ou ℓ = −1 ; on garde ℓ = 2.',
      ],
      result: 'lim uₙ = 2',
    },

    { type: 'summary', items: [
      'Arithmétique : uₙ₊₁ = uₙ + r et uₙ = u₀ + n·r.',
      'Géométrique : uₙ₊₁ = q·uₙ et uₙ = u₀·qⁿ.',
      'Sens de variation : étudier le signe de uₙ₊₁ − uₙ.',
      'Récurrence : initialisation, hérédité, conclusion. Les trois sont obligatoires.',
      'Si −1 < q < 1, qⁿ tend vers 0 ; si q > 1, qⁿ tend vers +∞.',
      'Croissante et majorée ⇒ convergente.',
      'Si uₙ₊₁ = f(uₙ) converge vers ℓ et f est continue, alors ℓ = f(ℓ).',
    ] },
  ],
};
