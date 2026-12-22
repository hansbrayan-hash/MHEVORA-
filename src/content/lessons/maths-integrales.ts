import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsIntegrales: Lesson = {
  id: 'maths-integrales',
  subjectId: 'maths',
  chapterId: 'integrales',
  notionIds: ['primitives', 'integrale'],
  chapter: 'Primitives et calcul intégral',
  notion: 'Primitives, intégrale d’une fonction continue, propriétés, intégration par parties, aires, valeur moyenne, volumes',
  title: 'Primitives et calcul intégral',
  minutes: 55,
  review: 'pending',
  objectives: [
    'déterminer une primitive avec le tableau des primitives usuelles',
    'calculer une intégrale et utiliser ses propriétés',
    'intégrer par parties',
    'calculer une aire et une valeur moyenne',
    'calculer le volume d’un solide de révolution',
  ],
  blocks: [
    { type: 'section', title: 'Primitives' },
    { type: 'definition', term: 'Primitive', text: 'F est une primitive de f sur l’intervalle I si F est dérivable sur I et F′ = f. Toute fonction continue sur I admet des primitives ; deux primitives diffèrent d’une constante. Il existe une seule primitive prenant une valeur donnée en un point donné.' },
    {
      type: 'formula', formula: 'xⁿ → xⁿ⁺¹/(n + 1) (n ≠ −1)    1/x → ln|x|    eˣ → eˣ\ncos x → sin x    sin x → −cos x    1/√x → 2√x',
      caption: 'Primitives usuelles (à une constante près)',
    },
    {
      type: 'formula', formula: 'u′uⁿ → uⁿ⁺¹/(n + 1)    u′/u → ln|u|    u′eᵘ → eᵘ\nu′/√u → 2√u    u′cos u → sin u    u′sin u → −cos u',
      caption: 'Formes composées à reconnaître',
    },
    {
      type: 'example', title: 'Reconnaître une forme', statement: 'Trouve une primitive de f(x) = x/(x² + 1) et de g(x) = x e^(x²).',
      steps: ['f = ½ × 2x/(x² + 1) : forme u′/u avec u = x² + 1 > 0.', 'g = ½ × 2x e^(x²) : forme u′eᵘ avec u = x².'],
      result: 'F(x) = ½ ln(x² + 1) et G(x) = ½ e^(x²).',
    },

    { type: 'section', title: 'Intégrale d’une fonction continue' },
    { type: 'definition', term: 'Intégrale', text: 'Si f est continue sur I et F une primitive de f, pour a et b dans I :' },
    { type: 'formula', formula: '∫ₐᵇ f(x) dx = F(b) − F(a) = [F(x)]ₐᵇ' },
    {
      type: 'list', items: [
        'Relation de Chasles : l’intégrale de a à c est la somme de l’intégrale de a à b et de l’intégrale de b à c, que b soit entre a et c ou non.',
        'Linéarité : ∫(αf + βg) = α∫f + β∫g.',
        'Positivité : si a ≤ b et f ≥ 0 sur [a ; b], alors ∫ₐᵇ f ≥ 0.',
        'Comparaison : si a ≤ b et f ≤ g, alors ∫ₐᵇ f ≤ ∫ₐᵇ g.',
      ],
    },
    { type: 'property', kind: 'theoreme', title: 'Fonction intégrale', text: 'Si f est continue sur I et a ∈ I, la fonction F(x) = ∫ₐˣ f(t) dt est l’unique primitive de f sur I qui s’annule en a.' },
    { type: 'property', kind: 'propriete', title: 'Valeur moyenne', text: 'La valeur moyenne de f sur [a ; b] (a < b) est :', formula: 'μ = (1/(b − a)) ∫ₐᵇ f(x) dx' },
    { type: 'property', kind: 'propriete', title: 'Inégalité de la moyenne', text: 'Si m ≤ f ≤ M sur [a ; b] avec a ≤ b :', formula: 'm(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a)' },

    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'property', kind: 'propriete', title: 'Changement de variable affine', text: 'Si f est continue et α ≠ 0, on pose u = αx + β : du = α dx, et les bornes a et b deviennent αa + β et αb + β.', formula: '∫ₐᵇ f(αx + β) dx = (1/α) × ∫ f(u) du,\nde u = αa + β à u = αb + β' },
    {
      type: 'example', title: 'Changer de variable', statement: 'Calcule I = ∫₀¹ (2x + 1)³ dx.',
      steps: ['On pose u = 2x + 1 : du = 2 dx, donc dx = du/2.', 'Bornes : x = 0 donne u = 1 ; x = 1 donne u = 3.', 'I = (1/2) ∫₁³ u³ du = (1/2) [u⁴/4]₁³ = (1/2) × (81 − 1)/4.'],
      result: 'I = 10.',
    },
    { type: 'note', kind: 'attention', text: 'Change aussi les bornes, et n’oublie pas le facteur 1/α : dx n’est pas égal à du.' },

    { type: 'section', title: 'Intégration par parties' },
    { type: 'property', kind: 'theoreme', title: 'Formule d’intégration par parties', text: 'Si u et v sont dérivables à dérivées continues sur [a ; b] :', formula: '∫ₐᵇ u(x)v′(x) dx = [u(x)v(x)]ₐᵇ − ∫ₐᵇ u′(x)v(x) dx' },
    { type: 'note', kind: 'astuce', text: 'Choisis pour u la fonction qui se simplifie en la dérivant (un polynôme, ou ln x), et pour v′ celle dont tu connais une primitive.' },
    {
      type: 'example', title: 'Deux intégrations par parties classiques', statement: 'Calcule I = ∫₀¹ x eˣ dx et J = ∫₁ᵉ ln x dx.',
      steps: [
        'Pour I : u = x, v′ = eˣ, donc u′ = 1 et v = eˣ.',
        'I = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1.',
        'Pour J : u = ln x, v′ = 1, donc u′ = 1/x et v = x.',
        'J = [x ln x]₁ᵉ − ∫₁ᵉ 1 dx = e − (e − 1) = 1.',
      ],
      result: 'I = 1 et J = 1.',
    },

    { type: 'section', title: 'Aires et volumes' },
    { type: 'property', kind: 'propriete', title: 'Aire entre deux courbes', text: 'Si f ≥ g sur [a ; b], l’aire du domaine compris entre les deux courbes et les droites x = a et x = b est, en unités d’aire (u.a.) :', formula: 'A = ∫ₐᵇ (f(x) − g(x)) dx' },
    { type: 'note', kind: 'attention', text: 'Une intégrale peut être négative, une aire jamais. Si f ≤ 0, l’aire entre la courbe et l’axe des abscisses vaut −∫ₐᵇ f(x) dx. Pense à convertir les unités d’aire en cm² si le repère le demande.' },
    {
      type: 'example', title: 'Aire entre une parabole et une droite', statement: 'Calcule l’aire du domaine compris entre y = x et y = x² pour x entre 0 et 1.',
      steps: ['Sur [0 ; 1], x ≥ x².', 'A = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹.'],
      result: 'A = 1/2 − 1/3 = 1/6 u.a.',
    },
    { type: 'property', kind: 'propriete', title: 'Volume d’un solide de révolution', text: 'Le solide engendré par la rotation de la courbe de f (sur [a ; b]) autour de l’axe des abscisses a pour volume, en unités de volume :', formula: 'V = π ∫ₐᵇ f(x)² dx' },
    {
      type: 'example', title: 'Volume d’un cône', statement: 'Retrouve le volume d’un cône de rayon R et de hauteur h en faisant tourner y = (R/h)x, x ∈ [0 ; h].',
      steps: ['V = π ∫₀ʰ (R²/h²) x² dx = π (R²/h²) [x³/3]₀ʰ.', 'V = π (R²/h²)(h³/3).'],
      result: 'V = πR²h/3 : on retrouve la formule connue.',
    },

    {
      type: 'summary', items: [
        'F′ = f ; deux primitives diffèrent d’une constante.',
        '∫ₐᵇ f = F(b) − F(a) ; Chasles, linéarité, positivité.',
        'Par parties : ∫uv′ = [uv] − ∫u′v.',
        'Aire = ∫(haut − bas), toujours positive ; valeur moyenne = intégrale / longueur.',
        'Volume de révolution : V = π∫ f².',
      ],
    },
  ],
};
