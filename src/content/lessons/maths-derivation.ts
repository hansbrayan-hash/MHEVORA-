import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsDerivation: Lesson = {
  id: 'maths-derivation',
  subjectId: 'maths',
  chapterId: 'derivation',
  notionIds: ['derivee', 'tangente', 'etude-fonction'],
  chapter: 'Dérivabilité et étude de fonctions',
  notion: 'Nombre dérivé, tangente, dérivées usuelles et composées, sens de variation, extremums, convexité, étude complète',
  title: 'Dérivabilité et étude de fonctions',
  minutes: 55,
  review: 'pending',
  objectives: [
    'étudier la dérivabilité d’une fonction en un point',
    'écrire l’équation d’une tangente',
    'calculer la dérivée d’une fonction composée',
    'déduire les variations et les extremums du signe de la dérivée',
    'mener une étude complète de fonction',
  ],
  blocks: [
    { type: 'section', title: 'Nombre dérivé et tangente' },
    { type: 'definition', term: 'Fonction dérivable en a', text: 'f est dérivable en a si le taux d’accroissement (f(a + h) − f(a))/h admet une limite finie quand h tend vers 0. Cette limite est le nombre dérivé f′(a).' },
    { type: 'formula', formula: 'y = f′(a)(x − a) + f(a)', caption: 'Équation de la tangente à la courbe au point d’abscisse a' },
    { type: 'note', kind: 'remarque', text: 'Si le taux d’accroissement a des limites différentes à gauche et à droite, la courbe a deux demi-tangentes : on parle de point anguleux (exemple : |x| en 0). S’il tend vers ±∞, la tangente est verticale (exemple : √x en 0).' },
    {
      type: 'example', title: 'Dérivabilité en un point', statement: 'f(x) = x√x pour x ≥ 0. f est-elle dérivable en 0 ?',
      steps: ['Taux d’accroissement : (f(h) − f(0))/h = h√h / h = √h.', 'Quand h → 0⁺, √h → 0.'],
      result: 'f est dérivable (à droite) en 0 et f′(0) = 0 : tangente horizontale.',
    },

    { type: 'section', title: 'Calcul de dérivées' },
    {
      type: 'formula', formula: '(xⁿ)′ = n xⁿ⁻¹    (√x)′ = 1/(2√x)    (1/x)′ = −1/x²\n(sin x)′ = cos x    (cos x)′ = −sin x    (tan x)′ = 1 + tan² x',
      caption: 'Dérivées usuelles',
    },
    { type: 'formula', formula: '(uv)′ = u′v + uv′    (u/v)′ = (u′v − uv′)/v²', caption: 'Produit et quotient' },
    { type: 'property', kind: 'propriete', title: 'Dérivée d’une composée', text: 'Si u est dérivable en x et g dérivable en u(x), alors g ∘ u est dérivable en x et :', formula: '(g ∘ u)′(x) = u′(x) × g′(u(x))' },
    { type: 'list', items: ['(uⁿ)′ = n u′ uⁿ⁻¹', '(√u)′ = u′ / (2√u)', '(sin u)′ = u′ cos u et (cos u)′ = −u′ sin u'] },
    {
      type: 'example', title: 'Composée', statement: 'Dérive f(x) = √(x² + 1) et g(x) = sin(3x − 1).',
      steps: ['Pour f : u = x² + 1, u′ = 2x, donc f′(x) = 2x/(2√(x² + 1)).', 'Pour g : u = 3x − 1, u′ = 3.'],
      result: 'f′(x) = x/√(x² + 1) et g′(x) = 3 cos(3x − 1).',
    },
    { type: 'property', kind: 'theoreme', title: 'Dérivée d’une bijection réciproque', text: 'Si f est dérivable et strictement monotone sur I, et si f′(x) ≠ 0, alors la réciproque f⁻¹ est dérivable en y = f(x) et :', formula: '(f⁻¹)′(y) = 1 / f′(f⁻¹(y))' },
    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'property', kind: 'theoreme', title: 'Théorème des accroissements finis', text: 'Si f est continue sur [a ; b] et dérivable sur ]a ; b[, il existe au moins un réel c de ]a ; b[ tel que :', formula: 'f(b) − f(a) = f′(c)(b − a)' },
    { type: 'note', kind: 'remarque', text: 'En au moins un point, la tangente est parallèle à la corde qui joint (a ; f(a)) et (b ; f(b)). Le théorème dit que c existe, pas où il se trouve. L’inégalité ci-dessous s’en déduit.' },
    { type: 'property', kind: 'theoreme', title: 'Inégalité des accroissements finis', text: 'Si m ≤ f′(x) ≤ M sur [a ; b], alors :', formula: 'm(b − a) ≤ f(b) − f(a) ≤ M(b − a)' },

    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'definition', term: 'Dérivées successives', text: 'Si f′ est dérivable, sa dérivée f″ est la dérivée seconde de f. De proche en proche, la dérivée n-ième est f⁽ⁿ⁾ = (f⁽ⁿ⁻¹⁾)′ (au-delà de f″, on écrit f⁽³⁾, f⁽⁴⁾…).' },
    {
      type: 'example', title: 'Dérivées qui se répètent', statement: 'Calcule les dérivées successives de f(x) = sin x et de g(x) = e²ˣ.',
      steps: ['f′(x) = cos x, f″(x) = −sin x, f⁽³⁾(x) = −cos x, f⁽⁴⁾(x) = sin x : on revient à f tous les 4 rangs.', 'g′(x) = 2e²ˣ, g″(x) = 4e²ˣ : chaque dérivation multiplie par 2.'],
      result: 'f⁽ⁿ⁾ dépend du reste de n dans la division par 4 ; g⁽ⁿ⁾(x) = 2ⁿe²ˣ.',
    },
    { type: 'note', kind: 'remarque', text: 'f″ sert à étudier la convexité : si f″ ≥ 0 sur I, f est convexe (courbe au-dessus de ses tangentes) ; si f″ s’annule en changeant de signe, la courbe a un point d’inflexion.' },

    { type: 'section', title: 'Variations et extremums' },
    { type: 'property', kind: 'theoreme', title: 'Signe de la dérivée', text: 'Sur un intervalle : si f′ > 0 (sauf en des points isolés), f est strictement croissante ; si f′ < 0, f est strictement décroissante ; si f′ = 0, f est constante.' },
    { type: 'property', kind: 'propriete', title: 'Extremum local', text: 'Si f′ s’annule en a en changeant de signe, f admet un extremum local en a : un maximum si f′ passe de + à −, un minimum si f′ passe de − à +.' },
    { type: 'definition', term: 'Point d’inflexion', text: 'Si f″ s’annule en a en changeant de signe, la courbe traverse sa tangente au point d’abscisse a : c’est un point d’inflexion. Là où f″ > 0, la courbe est convexe (au-dessus de ses tangentes).' },

    {
      type: 'method', title: 'Dresser un tableau de variation', steps: [
        'Calculer f′(x) et l’écrire sous forme factorisée, pour voir facilement son signe.',
        'Chercher les valeurs où f′ s’annule (et celles où f n’est pas définie). Les écrire dans l’ordre sur la ligne x, entre les bornes de l’ensemble de définition.',
        'Ligne f′(x) : écrire 0 sous chaque valeur où f′ s’annule, une double barre ‖ sous une valeur interdite, et le signe + ou − de f′ entre deux valeurs.',
        'Ligne f(x) : sous chaque +, une flèche qui monte ↗ ; sous chaque −, une flèche qui descend ↘.',
        'Compléter le bout des flèches : les limites aux bornes et les valeurs f(a) aux points où f′ s’annule.',
        'Lire : ↗ puis ↘, c’est un maximum ; ↘ puis ↗, c’est un minimum.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['x', '−∞', '', '−1', '', '1', '', '+∞'],
        lignes: [['f′(x)', '', '+', '0', '−', '0', '+', ''], ['f(x)', '−∞', '↗', '**3**', '↘', '**−1**', '↗', '+∞']],
        legende: 'Exemple : f(x) = x³ − 3x + 1, f′(x) = 3(x − 1)(x + 1). Maximum local 3 en −1, minimum local −1 en 1.',
      },
    },

    { type: 'section', title: 'Étude complète d’une fonction' },
    {
      type: 'method', title: 'Plan d’étude', steps: [
        'Ensemble de définition, et parité ou périodicité éventuelle pour réduire l’étude.',
        'Limites aux bornes et asymptotes.',
        'Dérivée, signe de f′, tableau de variation.',
        'Points particuliers : intersections avec les axes, tangentes, inflexion.',
        'Tracé de la courbe avec ses asymptotes et ses tangentes.',
      ],
    },
    { type: 'note', kind: 'astuce', text: 'Centre de symétrie Ω(a ; b) : vérifie que f(2a − x) + f(x) = 2b. Axe de symétrie x = a : vérifie que f(2a − x) = f(x).' },
    {
      type: 'example', title: 'Étude d’une fonction rationnelle', statement: 'Étudie f(x) = (x² + 3)/(x − 1) sur ℝ \\ {1}.',
      steps: [
        'Limites : en 1⁺, f → +∞ ; en 1⁻, f → −∞ : asymptote verticale x = 1.',
        'Division : f(x) = x + 1 + 4/(x − 1) : asymptote oblique y = x + 1 en ±∞.',
        'f′(x) = 1 − 4/(x − 1)² = (x − 3)(x + 1)/(x − 1)².',
        'f′ > 0 sur ]−∞ ; −1[ et ]3 ; +∞[, f′ < 0 sur ]−1 ; 1[ et ]1 ; 3[.',
        'f(−1) = −2 (maximum local) et f(3) = 6 (minimum local).',
      ],
      result: 'Le point Ω(1 ; 2), intersection des asymptotes, est centre de symétrie de la courbe.',
    },
    {
      type: 'table', table: {
        entetes: ['x', '−∞', '', '−1', '', '1', '', '3', '', '+∞'],
        lignes: [['f′(x)', '', '+', '0', '−', '‖', '−', '0', '+', ''], ['f(x)', '−∞', '↗', '**−2**', '↘', '−∞ ‖ +∞', '↘', '**6**', '↗', '+∞']],
        legende: 'Tableau de variation de f(x) = (x² + 3)/(x − 1). La double barre ‖ marque la valeur interdite 1.',
      },
    },

    {
      type: 'summary', items: [
        'f′(a) = limite du taux d’accroissement ; tangente : y = f′(a)(x − a) + f(a).',
        '(g ∘ u)′ = u′ × (g′ ∘ u).',
        'Signe de f′ ⇒ variations ; changement de signe de f′ ⇒ extremum.',
        'Changement de signe de f″ ⇒ point d’inflexion.',
        'Étude : domaine, limites, asymptotes, dérivée, tableau, tracé.',
      ],
    },
  ],
};
