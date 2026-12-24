import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsArithmetique: Lesson = {
  id: 'maths-arithmetique',
  subjectId: 'maths',
  chapterId: 'arithmetique',
  notionIds: ['pgcd', 'congruences', 'bezout'],
  chapter: 'Arithmétique dans ℤ',
  notion: 'Divisibilité, division euclidienne, numération, congruences, PGCD, Bézout, Gauss, nombres premiers, Fermat, équations diophantiennes',
  title: 'Arithmétique dans ℤ',
  minutes: 55,
  review: 'pending',
  objectives: [
    'utiliser la divisibilité et la division euclidienne',
    'écrire un entier en base 2 et en base 10',
    'calculer avec les congruences, notamment pour trouver un reste',
    'calculer un PGCD avec l’algorithme d’Euclide',
    'utiliser les théorèmes de Bézout, de Gauss et de Fermat',
    'résoudre une équation diophantienne ax + by = c',
  ],
  blocks: [
    { type: 'section', title: 'Divisibilité et division euclidienne' },
    { type: 'definition', term: 'Diviseur', text: 'Soient a et b deux entiers relatifs. On dit que a divise b, et on note a | b, s’il existe un entier k tel que b = k·a. On dit aussi que b est un multiple de a.' },
    { type: 'property', kind: 'propriete', title: 'Combinaisons', text: 'Si a divise b et a divise c, alors a divise bu + cv pour tous entiers u et v.' },
    { type: 'property', kind: 'theoreme', title: 'Division euclidienne', text: 'Pour tout entier a et tout entier b ≠ 0, il existe un unique couple d’entiers (q ; r) tel que :', formula: 'a = b·q + r   avec   0 ≤ r < |b|' },
    { type: 'note', kind: 'attention', text: 'Le reste est toujours positif ou nul. Exemple : −17 = 5 × (−4) + 3 ; le reste de −17 par 5 est 3, et non −2.' },

    { type: 'section', title: 'Systèmes de numération' },
    { type: 'text', text: 'En base 10, 357 signifie 3 × 10² + 5 × 10 + 7. En base 2 (binaire), on n’utilise que les chiffres 0 et 1, et les poids sont les puissances de 2 : 1, 2, 4, 8, 16, 32…' },
    {
      type: 'example', title: 'Passer d’une base à l’autre', statement: 'Écris 45 en base 2, puis écris 1101₂ en base 10.',
      steps: ['45 = 32 + 8 + 4 + 1 = 1×2⁵ + 0×2⁴ + 1×2³ + 1×2² + 0×2 + 1.', 'Autre méthode : divisions successives par 2 ; on lit les restes de bas en haut.', '1101₂ = 1×8 + 1×4 + 0×2 + 1 = 13.'],
      result: '45 = 101101₂ et 1101₂ = 13.',
    },

    { type: 'section', title: 'Congruences' },
    { type: 'text', text: 'Idée : on ne regarde plus un nombre, seulement son reste. Une horloge fait pareil avec 12 : 15 h et 3 h tombent au même endroit du cadran. De même, 17 et 2 ont le même reste dans la division par 5 (17 = 3 × 5 + 2) : on dit qu’ils sont « congrus modulo 5 ».' },
    { type: 'definition', term: 'Congruence modulo n', text: 'Soit n un entier naturel non nul. Deux entiers a et b sont congrus modulo n, et on note a ≡ b [n], si n divise a − b. Cela revient à dire que a et b ont le même reste dans la division par n.' },
    {
      type: 'property', kind: 'propriete', title: 'Compatibilité avec les opérations', text: 'Si a ≡ b [n] et c ≡ d [n], alors pour tout entier naturel p :',
      formula: 'a + c ≡ b + d [n]\na·c ≡ b·d [n]\naᵖ ≡ bᵖ [n]',
    },
    {
      type: 'example', title: 'Trouver un reste', statement: 'Quel est le reste de la division de 2²⁰²⁶ par 7 ?',
      steps: ['2³ = 8 ≡ 1 [7].', '2026 = 3 × 675 + 1, donc 2²⁰²⁶ = (2³)⁶⁷⁵ × 2.', '(2³)⁶⁷⁵ ≡ 1⁶⁷⁵ = 1 [7], donc 2²⁰²⁶ ≡ 2 [7].'],
      result: 'Le reste est 2.',
    },
    { type: 'note', kind: 'astuce', text: 'Pour une grande puissance, cherche d’abord une petite puissance congrue à 1 (ou à −1) modulo n.' },
    {
      type: 'table', table: {
        entetes: ['k', '1', '2', '3', '4', '5', '6'],
        lignes: [['2ᵏ', '2', '4', '8', '16', '32', '64'], ['reste mod 7', '2', '4', '**1**', '2', '4', '**1**']],
        legende: 'Cycle des restes de 2ᵏ modulo 7 : 2, 4, 1, puis ça recommence. Le reste 1 revient tous les 3 rangs.',
      },
    },
    {
      type: 'method', title: 'Prouver « pour tout entier n » avec un tableau de congruences', steps: [
        'Choisir le modulo de l’énoncé (par exemple 3 pour « divisible par 3 »).',
        'Faire une colonne par reste possible de n : 0, 1, …, jusqu’au modulo moins 1. Ces colonnes couvrent TOUS les entiers.',
        'Ligne après ligne, calculer le reste de chaque morceau de l’expression (n², n³…) dans chaque colonne.',
        'Dernière ligne : le reste de l’expression entière. Si cette ligne ne contient que 0, l’expression est divisible par le modulo pour tout n.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['n ≡ … [3]', '0', '1', '2'],
        lignes: [['n³ ≡', '0', '1', '8 ≡ 2'], ['n³ − n ≡', '**0**', '**0**', '**0**']],
        legende: 'n³ − n est divisible par 3 pour tout entier n : la dernière ligne ne contient que des 0.',
      },
    },

    { type: 'section', title: 'PGCD, PPCM, Bézout et Gauss' },
    { type: 'definition', term: 'PGCD et PPCM', text: 'Le PGCD de deux entiers non nuls a et b est le plus grand diviseur commun à a et b. Le PPCM est le plus petit multiple commun strictement positif. On a PGCD(a ; b) × PPCM(a ; b) = |a·b|.' },
    { type: 'method', title: 'Algorithme d’Euclide', steps: ['Effectue la division euclidienne de a par b : a = bq + r.', 'PGCD(a ; b) = PGCD(b ; r) : recommence avec b et r.', 'Continue jusqu’à obtenir un reste nul.', 'Le PGCD est le dernier reste non nul.'] },
    {
      type: 'example', title: 'PGCD et PPCM de 252 et 198', statement: 'Calcule PGCD(252 ; 198) puis PPCM(252 ; 198).',
      steps: ['252 = 198 × 1 + 54', '198 = 54 × 3 + 36', '54 = 36 × 1 + 18', '36 = 18 × 2 + 0 : le dernier reste non nul est 18.', 'PPCM = 252 × 198 / 18 = 252 × 11 = 2772.'],
      result: 'PGCD = 18 et PPCM = 2772.',
    },
    { type: 'definition', term: 'Nombres premiers entre eux', text: 'a et b sont premiers entre eux si PGCD(a ; b) = 1.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de Bézout', text: 'a et b sont premiers entre eux si et seulement s’il existe deux entiers u et v tels que a·u + b·v = 1. Plus généralement, il existe toujours u et v tels que a·u + b·v = PGCD(a ; b).' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de Gauss', text: 'Si a divise b·c et si a est premier avec b, alors a divise c.' },
    { type: 'note', kind: 'remarque', text: 'Pour trouver u et v, on « remonte » l’algorithme d’Euclide en exprimant chaque reste à l’aide des deux nombres de départ.' },

    { type: 'section', title: 'Nombres premiers et petit théorème de Fermat' },
    { type: 'definition', term: 'Nombre premier', text: 'Un entier naturel p est premier s’il a exactement deux diviseurs positifs : 1 et p. Il y a une infinité de nombres premiers : 2, 3, 5, 7, 11, 13…' },
    { type: 'property', kind: 'theoreme', title: 'Décomposition en facteurs premiers', text: 'Tout entier n ≥ 2 s’écrit de façon unique (à l’ordre près) comme produit de nombres premiers. Si n = p₁^α₁ × … × pₖ^αₖ, le nombre de diviseurs positifs de n est (α₁ + 1) × … × (αₖ + 1).' },
    { type: 'list', items: ['360 = 2³ × 3² × 5.', '360 a donc (3 + 1)(2 + 1)(1 + 1) = 24 diviseurs positifs.'] },
    { type: 'note', kind: 'astuce', text: 'Pour savoir si n est premier, il suffit de tester sa divisibilité par les nombres premiers p tels que p² ≤ n.' },
    { type: 'property', kind: 'theoreme', title: 'Petit théorème de Fermat', text: 'Si p est premier et si p ne divise pas a, alors :', formula: 'a^(p − 1) ≡ 1 [p]' },
    { type: 'note', kind: 'remarque', text: 'Forme équivalente, valable pour tout entier a : aᵖ ≡ a [p].' },

    { type: 'section', title: 'Équations diophantiennes ax + by = c' },
    { type: 'property', kind: 'theoreme', title: 'Existence des solutions', text: 'L’équation ax + by = c, d’inconnues entières x et y, a des solutions si et seulement si PGCD(a ; b) divise c.' },
    {
      type: 'method', title: 'Résoudre ax + by = c', steps: [
        'Vérifie que PGCD(a ; b) divise c ; divise au besoin toute l’équation par ce PGCD.',
        'Trouve une solution particulière (x₀ ; y₀), à vue ou avec l’algorithme d’Euclide.',
        'Soustrais : a(x − x₀) = −b(y − y₀).',
        'Applique le théorème de Gauss pour obtenir x en fonction d’un entier k, puis y.',
        'Vérifie que les couples trouvés sont bien solutions.',
      ],
    },
    {
      type: 'example', title: 'Résoudre 5x + 7y = 1', statement: 'Résous dans ℤ² l’équation 5x + 7y = 1.',
      steps: ['PGCD(5 ; 7) = 1 divise 1 : il y a des solutions.', 'Solution particulière : 5 × 3 + 7 × (−2) = 15 − 14 = 1.', 'Par soustraction : 5(x − 3) = −7(y + 2).', '7 divise 5(x − 3) et 7 est premier avec 5 : par Gauss, 7 divise x − 3, donc x = 3 + 7k (k entier).', 'Alors 5 × 7k = −7(y + 2), donc y = −2 − 5k.'],
      result: 'Les solutions sont les couples (3 + 7k ; −2 − 5k), k ∈ ℤ.',
    },
    { type: 'note', kind: 'remarque', text: 'Ces outils servent au codage et à la cryptographie : par exemple, un chiffrement affine y ≡ ax + b [26] ne peut être déchiffré que si a est premier avec 26.' },

    {
      type: 'summary', items: [
        'Division euclidienne : a = bq + r avec 0 ≤ r < |b|.',
        'a ≡ b [n] ⇔ n divise a − b ; les congruences se conservent par addition, multiplication et puissance.',
        'Euclide : PGCD(a ; b) = PGCD(b ; r) ; le PGCD est le dernier reste non nul.',
        'Bézout : PGCD(a ; b) = 1 ⇔ il existe u, v avec au + bv = 1.',
        'Gauss : a | bc et PGCD(a ; b) = 1 ⇒ a | c.',
        'Fermat : p premier, p ne divise pas a ⇒ a^(p − 1) ≡ 1 [p].',
        'ax + by = c a des solutions ⇔ PGCD(a ; b) divise c.',
      ],
    },
  ],
};
