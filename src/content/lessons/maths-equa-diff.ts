import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsEquaDiff: Lesson = {
  id: 'maths-equa-diff',
  subjectId: 'maths',
  chapterId: 'equa-diff',
  notionIds: ['equa-diff'],
  chapter: 'Équations différentielles',
  notion: 'Équations y′ = ay + b, équations linéaires du second ordre à coefficients constants, conditions initiales',
  title: 'Équations différentielles',
  minutes: 45,
  review: 'pending',
  objectives: [
    'résoudre une équation y′ = ay et y′ = ay + b',
    'résoudre une équation y″ + ay′ + by = 0 grâce à l’équation caractéristique',
    'trouver la solution qui vérifie des conditions initiales',
    'résoudre une équation avec second membre à l’aide d’une solution particulière',
  ],
  blocks: [
    { type: 'section', title: 'Généralités' },
    { type: 'definition', term: 'Équation différentielle', text: 'C’est une équation dont l’inconnue est une fonction y, et qui relie y à ses dérivées y′, y″. Résoudre l’équation, c’est trouver toutes les fonctions dérivables qui la vérifient.' },
    { type: 'note', kind: 'remarque', text: 'En physique, ces équations décrivent la décharge d’un condensateur, la désintégration radioactive ou les oscillations d’un ressort.' },

    { type: 'section', title: 'Premier ordre : y′ = ay + b' },
    { type: 'property', kind: 'theoreme', title: 'Équation y′ = ay', text: 'Les solutions sur ℝ de y′ = ay (a réel) sont les fonctions :', formula: 'y(x) = C eᵃˣ, avec C réel' },
    { type: 'property', kind: 'theoreme', title: 'Équation y′ = ay + b (a ≠ 0)', text: 'La fonction constante −b/a est une solution particulière. Les solutions sont :', formula: 'y(x) = C eᵃˣ − b/a, avec C réel' },
    { type: 'property', kind: 'propriete', title: 'Condition initiale', text: 'Pour tous réels x₀ et y₀, il existe une unique solution qui vérifie y(x₀) = y₀.' },
    {
      type: 'example', title: 'Avec une condition initiale', statement: 'Résous y′ + 2y = 6, puis trouve la solution telle que y(0) = 1.',
      steps: ['L’équation s’écrit y′ = −2y + 6 : a = −2 et b = 6.', 'Solution particulière : −b/a = 3.', 'Solutions : y(x) = C e⁻²ˣ + 3.', 'y(0) = C + 3 = 1 donne C = −2.'],
      result: 'y(x) = 3 − 2e⁻²ˣ.',
    },

    { type: 'section', title: 'Second ordre : y″ + ay′ + by = 0' },
    { type: 'text', text: 'On associe à l’équation son équation caractéristique r² + ar + b = 0, de discriminant Δ = a² − 4b. La forme des solutions dépend du signe de Δ.' },
    {
      type: 'list', items: [
        'Δ > 0 : deux racines réelles r₁ et r₂ ; y(x) = A e^(r₁x) + B e^(r₂x).',
        'Δ = 0 : une racine double r ; y(x) = (Ax + B) e^(rx).',
        'Δ < 0 : deux racines complexes α ± iβ ; y(x) = e^(αx) (A cos βx + B sin βx).',
      ],
    },
    { type: 'formula', formula: 'y″ + ω²y = 0  ⇔  y(x) = A cos ωx + B sin ωx', caption: 'Cas particulier très utilisé en physique (oscillateur harmonique)' },
    { type: 'property', kind: 'propriete', title: 'Conditions initiales', text: 'Pour tous réels x₀, y₀ et y₁, il existe une unique solution qui vérifie y(x₀) = y₀ et y′(x₀) = y₁.' },
    {
      type: 'example', title: 'Racines réelles distinctes', statement: 'Résous y″ − 3y′ + 2y = 0 avec y(0) = 0 et y′(0) = 1.',
      steps: ['r² − 3r + 2 = 0 a pour racines r = 1 et r = 2.', 'y(x) = A eˣ + B e²ˣ, donc y′(x) = A eˣ + 2B e²ˣ.', 'y(0) = A + B = 0 et y′(0) = A + 2B = 1.', 'B = 1 et A = −1.'],
      result: 'y(x) = e²ˣ − eˣ.',
    },
    {
      type: 'example', title: 'Racines complexes', statement: 'Résous y″ + 2y′ + 5y = 0.',
      steps: ['r² + 2r + 5 = 0 : Δ = 4 − 20 = −16.', 'Racines : r = −1 ± 2i, donc α = −1 et β = 2.'],
      result: 'y(x) = e⁻ˣ (A cos 2x + B sin 2x), avec A et B réels.',
    },

    { type: 'section', title: 'Équations avec second membre' },
    { type: 'property', kind: 'theoreme', title: 'Structure des solutions', text: 'Les solutions de y″ + ay′ + by = g(x) s’obtiennent en ajoutant à une solution particulière y₀ toutes les solutions de l’équation sans second membre y″ + ay′ + by = 0.' },
    {
      type: 'example', title: 'Second membre polynomial', statement: 'Résous y″ + y = 2x.',
      steps: ['On cherche y₀(x) = mx + p : y₀″ = 0, donc mx + p = 2x.', 'm = 2 et p = 0 : y₀(x) = 2x.', 'Équation sans second membre : y″ + y = 0, solutions A cos x + B sin x.'],
      result: 'y(x) = A cos x + B sin x + 2x.',
    },
    { type: 'note', kind: 'attention', text: 'Dans un exercice, l’énoncé indique en général la forme de la solution particulière à chercher : suis cette indication.' },

    {
      type: 'summary', items: [
        'y′ = ay : y = Ceᵃˣ ; y′ = ay + b : y = Ceᵃˣ − b/a.',
        'y″ + ay′ + by = 0 : étudier r² + ar + b = 0 selon le signe de Δ.',
        'y″ + ω²y = 0 : y = A cos ωx + B sin ωx.',
        'Avec second membre : solution particulière + solutions sans second membre.',
        'Les conditions initiales fixent les constantes.',
      ],
    },
  ],
};
