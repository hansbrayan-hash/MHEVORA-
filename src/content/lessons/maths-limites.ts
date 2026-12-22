import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsLimites: Lesson = {
  id: 'maths-limites',
  subjectId: 'maths',
  chapterId: 'limites',
  notionIds: ['limites', 'continuite'],
  chapter: 'Limites et continuité des fonctions numériques',
  notion: 'Limites, opérations, formes indéterminées, asymptotes, continuité, théorème des valeurs intermédiaires, bijection',
  title: 'Limites et continuité',
  minutes: 50,
  review: 'pending',
  objectives: [
    'calculer une limite en levant une forme indéterminée',
    'utiliser les théorèmes de comparaison et des gendarmes',
    'interpréter une limite par une asymptote',
    'justifier la continuité d’une fonction',
    'appliquer le théorème des valeurs intermédiaires et le théorème de la bijection',
  ],
  blocks: [
    { type: 'section', title: 'Limites : rappels et opérations' },
    { type: 'text', text: 'Les limites usuelles se combinent par somme, produit et quotient. Les règles fonctionnent toujours, sauf dans quatre cas appelés formes indéterminées.' },
    { type: 'formula', formula: '∞ − ∞    0 × ∞    ∞ / ∞    0 / 0', caption: 'Les quatre formes indéterminées' },
    {
      type: 'method', title: 'Lever une forme indéterminée', steps: [
        'Polynôme en ±∞ : il a la même limite que son terme de plus haut degré.',
        'Fraction rationnelle en ±∞ : même limite que le quotient des termes de plus haut degré.',
        'Racine carrée : multiplier par l’expression conjuguée.',
        'Forme 0/0 en a : factoriser par (x − a) ou reconnaître un nombre dérivé.',
      ],
    },
    {
      type: 'example', title: 'Expression conjuguée', statement: 'Calcule la limite de √(x² + x) − x quand x → +∞.',
      steps: ['Forme ∞ − ∞ : on multiplie et on divise par √(x² + x) + x.', 'On obtient x / (√(x² + x) + x).', 'On factorise x : 1 / (√(1 + 1/x) + 1).', 'Quand x → +∞, √(1 + 1/x) → 1.'],
      result: 'La limite vaut 1/2.',
    },
    {
      type: 'example', title: 'Forme 0/0', statement: 'Calcule la limite de (x² − 4)/(x − 2) quand x → 2.',
      steps: ['x² − 4 = (x − 2)(x + 2).', 'Pour x ≠ 2, la fraction vaut x + 2.'],
      result: 'La limite vaut 4.',
    },
    { type: 'property', kind: 'propriete', title: 'Limite d’une composée', text: 'Si u(x) tend vers b quand x tend vers a, et si g(X) tend vers c quand X tend vers b, alors g(u(x)) tend vers c quand x tend vers a.' },

    { type: 'section', title: 'Comparaison et encadrement' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de comparaison', text: 'Si f(x) ≥ g(x) au voisinage de +∞ et si g tend vers +∞, alors f tend vers +∞. De même, si f(x) ≤ g(x) et g tend vers −∞, alors f tend vers −∞.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème des gendarmes', text: 'Si g(x) ≤ f(x) ≤ h(x) au voisinage de +∞ et si g et h ont la même limite ℓ, alors f tend aussi vers ℓ.' },
    {
      type: 'example', title: 'Encadrement', statement: 'Calcule la limite de (sin x)/x quand x → +∞.',
      steps: ['Pour x > 0 : −1 ≤ sin x ≤ 1, donc −1/x ≤ (sin x)/x ≤ 1/x.', '−1/x et 1/x tendent vers 0.'],
      result: 'D’après le théorème des gendarmes, la limite vaut 0.',
    },
    { type: 'property', kind: 'propriete', title: 'Limites trigonométriques de référence', text: 'Quand x tend vers 0 :', formula: 'sin x / x → 1      (1 − cos x) / x² → 1/2' },

    { type: 'section', title: 'Asymptotes' },
    {
      type: 'list', items: [
        'Si f(x) → ±∞ quand x → a, la droite x = a est asymptote verticale.',
        'Si f(x) → b quand x → ±∞, la droite y = b est asymptote horizontale.',
        'Si f(x) − (ax + b) → 0 quand x → ±∞, la droite y = ax + b est asymptote oblique.',
      ],
    },
    { type: 'note', kind: 'astuce', text: 'Le signe de f(x) − (ax + b) donne la position de la courbe par rapport à l’asymptote : positif, la courbe est au-dessus.' },
    {
      type: 'example', title: 'Asymptote oblique', statement: 'Soit f(x) = x + 1 + 1/(x − 1). Étudie le comportement de f en +∞.',
      steps: ['f(x) − (x + 1) = 1/(x − 1), qui tend vers 0 en +∞.', 'Pour x > 1, 1/(x − 1) > 0.'],
      result: 'La droite y = x + 1 est asymptote oblique en +∞ ; la courbe est au-dessus.',
    },

    { type: 'section', title: 'Continuité' },
    { type: 'definition', term: 'Fonction continue', text: 'f est continue en a si f(x) tend vers f(a) quand x tend vers a. Elle est continue sur un intervalle si elle l’est en chaque point de cet intervalle : sa courbe se trace sans lever le crayon.' },
    { type: 'property', kind: 'propriete', title: 'Fonctions continues usuelles', text: 'Les polynômes, les fonctions rationnelles, √, sin, cos, ln et exp sont continues sur leur ensemble de définition. Les sommes, produits, quotients et composées de fonctions continues sont continues. Toute fonction dérivable est continue.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème des valeurs intermédiaires', text: 'Si f est continue sur [a ; b], alors pour tout réel k compris entre f(a) et f(b), l’équation f(x) = k admet au moins une solution dans [a ; b].' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de la bijection', text: 'Si f est continue et strictement monotone sur un intervalle I, alors f réalise une bijection de I sur l’intervalle f(I) : pour tout k de f(I), l’équation f(x) = k a une solution unique dans I.' },
    {
      type: 'example', title: 'Solution unique', statement: 'Montre que x³ + x − 1 = 0 admet une unique solution α dans [0 ; 1], puis encadre α à 0,1 près.',
      steps: ['f(x) = x³ + x − 1 est continue et f′(x) = 3x² + 1 > 0 : f est strictement croissante.', 'f(0) = −1 < 0 et f(1) = 1 > 0 : 0 est compris entre f(0) et f(1).', 'Par le théorème de la bijection, α existe et est unique.', 'f(0,6) = −0,184 < 0 et f(0,7) = 0,043 > 0.'],
      result: '0,6 < α < 0,7.',
    },
    { type: 'note', kind: 'attention', text: 'Le théorème des valeurs intermédiaires donne l’existence, pas l’unicité. Pour l’unicité, il faut la stricte monotonie.' },
    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'definition', term: 'Fonction réciproque', text: 'Si f est continue et strictement monotone sur I, chaque y de J = f(I) a un seul antécédent x dans I. La fonction réciproque f⁻¹, de J dans I, associe à y cet antécédent : y = f(x) équivaut à x = f⁻¹(y).' },
    { type: 'property', kind: 'propriete', title: 'Propriétés de f⁻¹', text: 'f⁻¹ est continue et strictement monotone sur J, de même sens de variation que f. Dans un repère orthonormé, les courbes de f et de f⁻¹ sont symétriques par rapport à la droite d’équation y = x.' },
    {
      type: 'example', title: 'Une réciproque', statement: 'f(x) = x² + 1 sur [0 ; +∞[. Détermine f⁻¹.',
      steps: ['f est continue et strictement croissante sur [0 ; +∞[, et f([0 ; +∞[) = [1 ; +∞[.', 'Pour y ≥ 1 : y = x² + 1 avec x ≥ 0 donne x = √(y − 1).'],
      result: 'f⁻¹(y) = √(y − 1) sur [1 ; +∞[.',
    },
    { type: 'note', kind: 'attention', text: 'f⁻¹ n’est pas 1/f : f⁻¹ « défait » f, alors que 1/f(x) est l’inverse du nombre f(x).' },

    {
      type: 'summary', items: [
        'Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0.',
        'En ±∞, un polynôme se comporte comme son terme de plus haut degré.',
        'Gendarmes : un encadrement par deux fonctions de même limite.',
        'Asymptotes verticale, horizontale, oblique : f(x) − (ax + b) → 0.',
        'TVI : continuité ⇒ existence ; continuité + stricte monotonie ⇒ solution unique.',
      ],
    },
  ],
};
