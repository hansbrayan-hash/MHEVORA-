import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsIsometriesEspace: Lesson = {
  id: 'maths-isometries-espace',
  subjectId: 'maths',
  chapterId: 'isometries-espace',
  notionIds: ['isometries-espace'],
  chapter: 'Isométries de l’espace',
  notion: 'Translations, réflexions, symétries centrales, demi-tours, rotations de l’espace, composition, expressions analytiques',
  title: 'Isométries de l’espace',
  minutes: 45,
  review: 'pending',
  objectives: [
    'reconnaître les isométries usuelles de l’espace et leurs points invariants',
    'écrire l’expression analytique d’une translation, d’une symétrie, d’une réflexion',
    'composer deux réflexions et deux demi-tours',
    'calculer l’image d’un point par une réflexion par rapport à un plan',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →u est le vecteur u. L’espace est muni d’un repère orthonormé direct.' },

    { type: 'section', title: 'Les isométries usuelles' },
    { type: 'definition', term: 'Isométrie de l’espace', text: 'Une isométrie de l’espace est une transformation qui conserve les distances. Elle conserve aussi l’alignement, le parallélisme, l’orthogonalité, les angles géométriques et les volumes.' },
    {
      type: 'list', items: [
        'Translation de vecteur →u : aucun point invariant si →u ≠ →0.',
        'Symétrie centrale de centre Ω : seul Ω est invariant.',
        'Réflexion de plan P (symétrie orthogonale par rapport à P) : les points invariants sont ceux de P.',
        'Rotation d’axe Δ (orienté) et d’angle θ : les points invariants sont ceux de Δ (si θ n’est pas un multiple de 2π).',
        'Demi-tour d’axe Δ (symétrie orthogonale par rapport à la droite Δ) : c’est la rotation d’axe Δ et d’angle π.',
      ],
    },
    { type: 'note', kind: 'astuce', text: 'Pour identifier une isométrie, cherche d’abord ses points invariants : aucun, un seul, une droite ou un plan.' },

    { type: 'section', title: 'Expressions analytiques' },
    {
      type: 'list', items: [
        'Translation de vecteur →u(a ; b ; c) : x′ = x + a, y′ = y + b, z′ = z + c.',
        'Symétrie centrale de centre Ω(a ; b ; c) : x′ = 2a − x, y′ = 2b − y, z′ = 2c − z.',
        'Réflexion de plan (xOy) : x′ = x, y′ = y, z′ = −z.',
        'Demi-tour d’axe (Oz) : x′ = −x, y′ = −y, z′ = z.',
        'Rotation d’axe (Oz) et d’angle θ : x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ, z′ = z.',
      ],
    },
    { type: 'property', kind: 'propriete', title: 'Image par une réflexion', text: 'M′ est l’image de M par la réflexion de plan P de normale →n si le milieu de [MM′] est dans P et si →MM′ est colinéaire à →n. Pour P : ax + by + cz + d = 0 et M(x₀ ; y₀ ; z₀) :', formula: '→MM′ = −2 × (ax₀ + by₀ + cz₀ + d)/(a² + b² + c²) × →n' },
    {
      type: 'example', title: 'Image de l’origine', statement: 'Détermine l’image de O par la réflexion de plan P : x + y + z − 3 = 0.',
      steps: ['→n(1 ; 1 ; 1) et ax₀ + by₀ + cz₀ + d = −3 pour O.', '→OO′ = −2 × (−3)/3 × →n = 2→n = (2 ; 2 ; 2).', 'Vérification : le milieu (1 ; 1 ; 1) vérifie 1 + 1 + 1 − 3 = 0.'],
      result: 'O′(2 ; 2 ; 2).',
    },

    { type: 'section', title: 'Composition' },
    { type: 'property', kind: 'theoreme', title: 'Composée de deux réflexions', text: 'Si les plans P et P′ sont parallèles, la composée des réflexions est une translation de vecteur perpendiculaire aux plans, de longueur le double de la distance entre P et P′. Si P et P′ se coupent selon une droite Δ avec un angle θ, la composée est une rotation d’axe Δ et d’angle 2θ.' },
    { type: 'property', kind: 'propriete', title: 'Cas particuliers', text: 'Deux plans perpendiculaires : la composée est le demi-tour autour de leur droite d’intersection. Trois plans deux à deux perpendiculaires passant par Ω : la composée des trois réflexions est la symétrie centrale de centre Ω.' },
    { type: 'property', kind: 'propriete', title: 'Composée de deux demi-tours', text: 'Si les axes sont parallèles, la composée est une translation ; s’ils sont sécants et perpendiculaires, c’est le demi-tour autour de la droite perpendiculaire aux deux axes en leur point commun.' },
    {
      type: 'example', title: 'Vérifier une composition', statement: 'Compose la réflexion de plan (xOz), soit (x ; y ; z) ↦ (x ; −y ; z), avec la réflexion de plan (yOz), soit (x ; y ; z) ↦ (−x ; y ; z).',
      steps: ['On applique la première puis la seconde : (x ; y ; z) ↦ (x ; −y ; z) ↦ (−x ; −y ; z).', 'C’est l’expression du demi-tour d’axe (Oz).'],
      result: 'Les deux plans sont perpendiculaires et se coupent selon (Oz) : on obtient bien le demi-tour d’axe (Oz).',
    },

    {
      type: 'summary', items: [
        'Isométries usuelles : translation, symétrie centrale, réflexion, rotation, demi-tour.',
        'Points invariants : aucun, un point, une droite (axe), un plan.',
        'Réflexion de plan P : le milieu de [MM′] est dans P et →MM′ est normal à P.',
        'Deux réflexions : plans parallèles ⇒ translation ; plans sécants ⇒ rotation d’angle 2θ.',
        'Trois réflexions de plans perpendiculaires en Ω ⇒ symétrie centrale de centre Ω.',
      ],
    },
  ],
};
