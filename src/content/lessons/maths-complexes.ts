import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsComplexes: Lesson = {
  id: 'maths-complexes',
  subjectId: 'maths',
  chapterId: 'complexes',
  notionIds: ['forme-algebrique', 'forme-exponentielle', 'equations-complexes'],
  chapter: 'Nombres complexes',
  notion: 'Forme algébrique, module et argument, forme exponentielle, Moivre et Euler, équations dans ℂ, transformations',
  title: 'Les nombres complexes',
  minutes: 55,
  review: 'pending',
  objectives: [
    'calculer avec la forme algébrique et le conjugué',
    'déterminer le module et un argument d’un nombre complexe',
    'passer de la forme algébrique à la forme trigonométrique ou exponentielle',
    'résoudre une équation du second degré dans ℂ',
    'linéariser une expression trigonométrique avec les formules d’Euler',
    'reconnaître une transformation à partir de son écriture complexe',
    'utiliser les nombres complexes pour démontrer une propriété géométrique',
  ],
  blocks: [
    { type: 'section', title: 'La forme algébrique' },
    { type: 'text', text: 'Dans ℝ, l’équation x² = −1 n’a pas de solution. On construit un ensemble plus grand, noté ℂ, qui contient ℝ et un nombre i tel que i² = −1. On y calcule avec les mêmes règles que dans ℝ.' },
    { type: 'definition', term: 'Nombre complexe', text: 'Tout nombre complexe z s’écrit de façon unique z = a + ib, avec a et b réels. a est la partie réelle de z, notée Re(z) ; b est la partie imaginaire, notée Im(z).' },
    { type: 'list', items: ['z est réel si et seulement si Im(z) = 0.', 'z est imaginaire pur si et seulement si Re(z) = 0.', 'Deux nombres complexes sont égaux si et seulement s’ils ont la même partie réelle et la même partie imaginaire.'] },
    { type: 'definition', term: 'Conjugué', text: 'Le conjugué de z = a + ib est le nombre z̄ = a − ib.' },
    {
      type: 'property', kind: 'propriete', title: 'Règles du conjugué', text: 'Pour tous nombres complexes z et z′ (z′ ≠ 0 pour le quotient) :',
      formula: 'conj(z + z′) = z̄ + z̄′\nconj(z·z′) = z̄ · z̄′\nconj(z / z′) = z̄ / z̄′\nz · z̄ = a² + b²',
    },
    { type: 'note', kind: 'astuce', text: 'Pour écrire un quotient sous forme algébrique, multiplie le numérateur et le dénominateur par le conjugué du dénominateur : le dénominateur devient le réel a² + b².' },
    {
      type: 'example', title: 'Calculer sous forme algébrique', statement: 'Écris sous la forme a + ib : z₁ = (2 + 3i)(1 − i) et z₂ = 1 / (1 + i).',
      steps: ['z₁ = 2 − 2i + 3i − 3i² = 2 + i + 3, car i² = −1.', 'z₂ = (1 − i) / ((1 + i)(1 − i)) = (1 − i) / (1² + 1²) = (1 − i) / 2.'],
      result: 'z₁ = 5 + i et z₂ = ½ − ½ i.',
    },

    { type: 'section', title: 'Module et argument' },
    { type: 'text', text: 'Dans un repère orthonormé direct (O ; →u, →v), le point M de coordonnées (a ; b) est l’image de z = a + ib ; on dit que z est l’affixe de M et du vecteur →OM (la flèche placée devant le nom indique un vecteur).' },
    { type: 'definition', term: 'Module', text: 'Le module de z = a + ib est le réel positif |z| = √(a² + b²). C’est la distance OM.' },
    { type: 'definition', term: 'Argument', text: 'Si z ≠ 0, un argument de z est une mesure θ de l’angle orienté (→u, →OM). Il est défini à 2π près : on écrit arg(z) = θ (2π).' },
    { type: 'formula', formula: 'cos θ = a / |z|     sin θ = b / |z|', caption: 'Pour trouver un argument θ de z = a + ib (z ≠ 0)' },
    {
      type: 'property', kind: 'propriete', title: 'Module et argument d’un produit, d’un quotient', text: 'Pour z et z′ non nuls et n entier :',
      formula: '|z·z′| = |z|·|z′|     arg(z·z′) = arg z + arg z′ (2π)\n|z / z′| = |z| / |z′|     arg(z / z′) = arg z − arg z′ (2π)\n|zⁿ| = |z|ⁿ     arg(zⁿ) = n·arg z (2π)\n|z̄| = |z|     arg(z̄) = −arg z (2π)',
    },
    { type: 'note', kind: 'attention', text: 'Le module d’une somme n’est pas la somme des modules : en général |z + z′| ≠ |z| + |z′|. On a seulement |z + z′| ≤ |z| + |z′|.' },

    { type: 'section', title: 'Formes trigonométrique et exponentielle' },
    { type: 'property', kind: 'propriete', title: 'Forme trigonométrique', text: 'Tout nombre complexe non nul de module r et d’argument θ s’écrit :', formula: 'z = r(cos θ + i sin θ)' },
    { type: 'definition', term: 'Notation exponentielle', text: 'Pour tout réel θ, on note e^(iθ) = cos θ + i sin θ. Un nombre complexe non nul s’écrit alors z = r·e^(iθ), avec r = |z| et θ = arg z : c’est sa forme exponentielle.' },
    {
      type: 'property', kind: 'propriete', title: 'Règles de calcul', text: 'Pour tous réels θ et θ′ et tout entier n :',
      formula: 'e^(iθ) · e^(iθ′) = e^(i(θ + θ′))\n(e^(iθ))ⁿ = e^(inθ)   (formule de Moivre)\ncos θ = (e^(iθ) + e^(−iθ)) / 2\nsin θ = (e^(iθ) − e^(−iθ)) / (2i)   (formules d’Euler)',
    },
    {
      type: 'example', title: 'Passer à la forme exponentielle', statement: 'Écris z = 1 + i√3 sous forme exponentielle, puis calcule z⁶.',
      steps: ['|z| = √(1² + (√3)²) = √4 = 2.', 'cos θ = 1/2 et sin θ = √3/2, donc θ = π/3 (2π).', 'z = 2e^(iπ/3), donc z⁶ = 2⁶·e^(i·6π/3) = 64·e^(2iπ) = 64.'],
      result: 'z = 2e^(iπ/3) et z⁶ = 64.',
    },
    {
      type: 'example', title: 'Linéariser avec les formules d’Euler', statement: 'Écris cos³x comme une somme de cosinus de multiples de x (linéarisation).',
      steps: ['cos x = (e^(ix) + e^(−ix)) / 2, donc cos³x = (e^(ix) + e^(−ix))³ / 8.', 'Formule du binôme : (e^(ix) + e^(−ix))³ = e^(3ix) + 3e^(ix) + 3e^(−ix) + e^(−3ix).', 'On regroupe : (e^(3ix) + e^(−3ix)) + 3(e^(ix) + e^(−ix)) = 2cos 3x + 6cos x.', 'cos³x = (2cos 3x + 6cos x) / 8.'],
      result: 'cos³x = (cos 3x + 3cos x) / 4. La linéarisation sert surtout à calculer des primitives.',
    },
    {
      type: 'method', title: 'Trouver la forme exponentielle de z = a + ib', steps: [
        'Calcule le module r = √(a² + b²).',
        'Calcule cos θ = a / r et sin θ = b / r.',
        'Reconnais un angle connu (π/6, π/4, π/3…) en tenant compte des signes de cos θ et de sin θ.',
        'Écris z = r·e^(iθ) et vérifie avec une valeur approchée si besoin.',
      ],
    },

    { type: 'section', title: 'Équations dans ℂ' },
    {
      type: 'property', kind: 'theoreme', title: 'Équation du second degré à coefficients réels', text: 'Soit az² + bz + c = 0 avec a, b, c réels, a ≠ 0, et Δ = b² − 4ac.',
      formula: 'Δ > 0 : z = (−b ± √Δ) / (2a)\nΔ = 0 : z = −b / (2a)\nΔ < 0 : z = (−b ± i√(−Δ)) / (2a)',
    },
    { type: 'note', kind: 'remarque', text: 'Quand Δ < 0, les deux solutions sont conjuguées l’une de l’autre.' },
    {
      type: 'example', title: 'Résoudre une équation du second degré', statement: 'Résous dans ℂ l’équation z² − 2z + 5 = 0.',
      steps: ['Δ = (−2)² − 4 × 1 × 5 = 4 − 20 = −16.', 'Δ < 0 et √(−Δ) = 4.', 'z = (2 ± 4i) / 2.'],
      result: 'S = { 1 − 2i ; 1 + 2i }.',
    },
    {
      type: 'method', title: 'Racines carrées d’un nombre complexe Z = A + iB', steps: [
        'Cherche δ = x + iy tel que δ² = Z.',
        'Écris les trois équations : x² − y² = A, 2xy = B et x² + y² = |Z|.',
        'Déduis x² et y² des deux équations qui les contiennent.',
        'Choisis les signes de x et y grâce au signe de xy (donné par 2xy = B).',
      ],
    },
    {
      type: 'example', title: 'Racines carrées de −3 + 4i', statement: 'Détermine les nombres complexes δ tels que δ² = −3 + 4i.',
      steps: ['|−3 + 4i| = √(9 + 16) = 5.', 'x² − y² = −3 et x² + y² = 5, donc x² = 1 et y² = 4.', '2xy = 4 > 0 : x et y ont le même signe.', 'Vérification : (1 + 2i)² = 1 + 4i − 4 = −3 + 4i.'],
      result: 'δ = 1 + 2i ou δ = −1 − 2i.',
    },
    {
      type: 'property', kind: 'propriete', title: 'Racines n-ièmes de l’unité', text: 'Pour n ≥ 2, l’équation zⁿ = 1 a exactement n solutions dans ℂ ; leurs images forment un polygone régulier inscrit dans le cercle de centre O et de rayon 1.',
      formula: 'z_k = e^(2ikπ/n),   k = 0, 1, …, n − 1',
    },
    { type: 'note', kind: 'remarque', text: 'Pour n = 3, les solutions sont 1, j = e^(2iπ/3) et j² ; on a 1 + j + j² = 0.' },
    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    {
      type: 'property', kind: 'propriete', title: 'Racines n-ièmes d’un nombre complexe', text: 'Soit a = r e^(iθ) avec r > 0 et n ≥ 2. L’équation zⁿ = a a exactement n solutions ; leurs images sont les sommets d’un polygone régulier à n côtés, inscrit dans le cercle de centre O et de rayon ⁿ√r.',
      formula: 'z_k = ⁿ√r × e^(i(θ + 2kπ)/n),   k = 0, 1, …, n − 1',
    },
    {
      type: 'example', title: 'Racines cubiques de 8i', statement: 'Résous z³ = 8i.',
      steps: ['8i = 8 e^(iπ/2) : r = 8, donc ³√8 = 2, et θ = π/2.', 'z_k = 2 e^(i(π/6 + 2kπ/3)) pour k = 0, 1, 2.', 'k = 0 : 2 e^(iπ/6) = √3 + i ; k = 1 : 2 e^(5iπ/6) = −√3 + i ; k = 2 : 2 e^(3iπ/2) = −2i.'],
      result: 'S = { √3 + i ; −√3 + i ; −2i }.',
    },

    { type: 'section', title: 'Écriture complexe des transformations' },
    { type: 'text', text: 'Une transformation du plan associe à tout point M d’affixe z un point M′ d’affixe z′. Son écriture complexe donne z′ en fonction de z.' },
    {
      type: 'property', kind: 'propriete', title: 'Transformations usuelles', text: 'Ω est le point d’affixe ω, b est un nombre complexe, k un réel non nul et θ un réel :',
      formula: 'Translation de vecteur d’affixe b : z′ = z + b\nHomothétie de centre Ω, de rapport k : z′ − ω = k(z − ω)\nRotation de centre Ω, d’angle θ : z′ − ω = e^(iθ)(z − ω)',
    },
    { type: 'property', kind: 'theoreme', title: 'Écriture z′ = az + b', text: 'Avec a ≠ 0 : si a = 1, c’est une translation ; si a ≠ 1, la transformation a un seul point fixe Ω, d’affixe ω = b / (1 − a), et z′ − ω = a(z − ω). Si de plus |a| = 1, c’est une rotation d’angle arg a ; si a est réel, c’est une homothétie de rapport a. Dans tous les cas, c’est une similitude directe de rapport |a| et d’angle arg a (chapitre « Similitudes planes »).' },
    {
      type: 'example', title: 'Reconnaître une transformation', statement: 'Quelle est la transformation d’écriture complexe z′ = iz + 1 + i ?',
      steps: ['a = i ≠ 1 : un seul point fixe, ω = (1 + i) / (1 − i).', '(1 + i) / (1 − i) = (1 + i)² / 2 = 2i / 2 = i, donc ω = i.', '|a| = |i| = 1 et arg i = π/2.'],
      result: 'C’est la rotation de centre Ω(i) et d’angle π/2.',
    },

    { type: 'section', title: 'Nombres complexes et géométrie' },
    { type: 'formula', formula: 'AB = |z_B − z_A|     (→u, →AB) = arg(z_B − z_A) (2π)', caption: 'Pour deux points distincts A et B d’affixes z_A et z_B' },
    {
      type: 'property', kind: 'propriete', title: 'Angle de deux vecteurs', text: 'Pour A, B, C deux à deux distincts :',
      formula: '(→AB, →AC) = arg((z_C − z_A) / (z_B − z_A)) (2π)',
    },
    {
      type: 'list', items: [
        'A, B, C sont alignés si et seulement si (z_C − z_A) / (z_B − z_A) est réel.',
        '(AB) et (AC) sont perpendiculaires si et seulement si ce quotient est imaginaire pur.',
        'Si ce quotient vaut i, le triangle ABC est rectangle isocèle en A.',
      ],
    },
    {
      type: 'example', title: 'Reconnaître un triangle', statement: 'A, B et C ont pour affixes 1 + i, 3 + 2i et 3i. Quelle est la nature du triangle ABC ?',
      steps: ['z_B − z_A = 2 + i et z_C − z_A = −1 + 2i.', '(−1 + 2i) / (2 + i) = (−1 + 2i)(2 − i) / 5 = (−2 + i + 4i + 2) / 5 = 5i / 5 = i.', 'Le module du quotient vaut 1, donc AC = AB ; son argument vaut π/2, donc (→AB, →AC) = π/2.'],
      result: 'ABC est rectangle isocèle en A.',
    },

    {
      type: 'summary', items: [
        'i² = −1 ; z = a + ib avec Re(z) = a et Im(z) = b.',
        'z · z̄ = a² + b² = |z|² : c’est la clé des quotients.',
        '|z| = √(a² + b²) ; un argument θ vérifie cos θ = a/|z| et sin θ = b/|z|.',
        'Forme exponentielle : z = r·e^(iθ) ; les modules se multiplient, les arguments s’ajoutent.',
        'Second degré à coefficients réels avec Δ < 0 : z = (−b ± i√(−Δ)) / (2a).',
        'z′ − ω = e^(iθ)(z − ω) : rotation ; z′ − ω = k(z − ω) : homothétie ; z′ = z + b : translation.',
        'En géométrie : AB = |z_B − z_A| et (→AB, →AC) = arg((z_C − z_A) / (z_B − z_A)).',
      ],
    },
  ],
};
