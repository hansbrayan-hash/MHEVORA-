import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueMruv: Lesson = {
  id: 'physique-mruv',
  subjectId: 'physique',
  chapterId: 'cinematique',
  notionIds: ['mruv'],
  chapter: 'Cinématique du point',
  notion: 'Mouvement rectiligne uniformément varié',
  title: 'Le mouvement rectiligne uniformément varié',
  minutes: 30,
  review: 'pending',
  objectives: [
    'définir la vitesse et l’accélération d’un point',
    'reconnaître un mouvement rectiligne uniformément varié',
    'écrire et exploiter les équations horaires',
    'utiliser la relation indépendante du temps',
  ],
  blocks: [
    { type: 'section', title: 'Repérer un mouvement' },
    { type: 'text', text: 'Un mouvement n’a de sens que par rapport à un référentiel, c’est-à-dire un objet de référence muni d’un repère d’espace et d’une horloge. Pour un mouvement rectiligne, on choisit un axe (O, i) porté par la trajectoire : la position du mobile M est alors repérée par une seule coordonnée, son abscisse x(t).' },
    { type: 'definition', term: 'Vitesse', text: 'La vitesse instantanée est la dérivée de l’abscisse par rapport au temps : v(t) = dx/dt. Elle s’exprime en mètres par seconde (m/s). Son signe indique le sens du mouvement sur l’axe.' },
    { type: 'definition', term: 'Accélération', text: 'L’accélération est la dérivée de la vitesse par rapport au temps : a(t) = dv/dt. Elle s’exprime en m/s² et mesure la variation de la vitesse.' },

    { type: 'section', title: 'Définition du MRUV' },
    { type: 'definition', term: 'Mouvement rectiligne uniformément varié', text: 'Un mouvement est rectiligne uniformément varié (MRUV) si sa trajectoire est une droite et si son accélération a est constante et non nulle.' },
    { type: 'list', items: ['Si a = 0, le mouvement est rectiligne uniforme : la vitesse est constante.', 'Une chute libre verticale sans frottement est un MRUV d’accélération g ≈ 9,8 m/s².', 'Une voiture qui freine régulièrement est un MRUV d’accélération négative (dans le sens du mouvement).'] },

    { type: 'section', title: 'Les équations horaires' },
    { type: 'text', text: 'Comme a est constante, on obtient la vitesse en cherchant une primitive de a, puis la position en cherchant une primitive de v. Les constantes sont fixées par les conditions initiales : à t = 0, le mobile est en x₀ avec la vitesse v₀.' },
    { type: 'property', kind: 'loi', title: 'Équations horaires du MRUV', formula: 'a = constante\nv(t) = a·t + v₀\nx(t) = ½·a·t² + v₀·t + x₀' },
    { type: 'formula', formula: 'v² − v₀² = 2a(x − x₀)', caption: 'Relation indépendante du temps : obtenue en éliminant t entre v(t) et x(t).', legend: [['x₀, v₀', 'position et vitesse à t = 0'], ['a', 'accélération (m/s²)'], ['x, v', 'position (m) et vitesse (m/s) à l’instant t']] },
    { type: 'note', kind: 'astuce', text: 'Utilise la relation indépendante du temps quand l’énoncé ne donne pas de durée et n’en demande pas : elle relie directement vitesses et distance.' },
    { type: 'figure', figure: 'mruv-vitesse', caption: 'Pour un MRUV, le graphe v(t) est une droite de pente a. L’aire colorée sous la droite entre 0 et t est égale à la distance parcourue.' },

    { type: 'section', title: 'Accéléré ou retardé ?' },
    { type: 'property', kind: 'propriete', title: 'Signe du produit a·v', text: 'Le mouvement est accéléré quand a·v > 0 (la valeur de la vitesse augmente) et retardé quand a·v < 0 (la valeur de la vitesse diminue).' },
    { type: 'note', kind: 'attention', text: 'Une accélération négative ne signifie pas toujours que le mobile ralentit : tout dépend du signe de la vitesse. C’est le signe du produit a·v qui compte.' },

    { type: 'section', title: 'Exemples' },
    {
      type: 'example', title: 'Distance de freinage',
      statement: 'Une voiture roule à 20 m/s (72 km/h). Le conducteur freine : l’accélération vaut a = −4 m/s². Quelle durée et quelle distance faut-il pour s’arrêter ?',
      steps: [
        'Origine des temps et des positions au début du freinage : x₀ = 0, v₀ = 20 m/s.',
        'Durée : v(t) = −4t + 20 = 0 donne t = 5 s.',
        'Distance : x(5) = ½ × (−4) × 5² + 20 × 5 = −50 + 100 = 50 m.',
        'Vérification avec la relation indépendante du temps : 0² − 20² = 2 × (−4) × d, d’où d = 400 / 8 = 50 m.',
      ],
      result: 't = 5 s et d = 50 m',
    },
    {
      type: 'example', title: 'Chute libre',
      statement: 'On lâche une pierre sans vitesse initiale du haut d’un pont, 20 m au-dessus de l’eau. On néglige les frottements et on prend g = 9,8 m/s². Calcule la durée de la chute et la vitesse à l’arrivée.',
      steps: [
        'Axe vertical orienté vers le bas, origine au point de lâcher : a = g, v₀ = 0, x₀ = 0.',
        'x(t) = ½·g·t². L’eau est atteinte quand x = 20 m : t² = 2 × 20 / 9,8 ≈ 4,08, donc t ≈ 2,0 s.',
        'Vitesse : v² = 2·g·h = 2 × 9,8 × 20 = 392, donc v ≈ 19,8 m/s.',
      ],
      result: 't ≈ 2,0 s et v ≈ 19,8 m/s',
    },

    { type: 'method', title: 'Résoudre un exercice de cinématique', steps: [
      'Précise le référentiel, l’axe et son orientation, l’origine des positions et des temps.',
      'Écris les conditions initiales x₀ et v₀ avec leur signe.',
      'Identifie le mouvement : la valeur de a est-elle constante ?',
      'Écris les équations horaires, puis traduis la question en équation (v = 0, x = d…).',
      'Vérifie l’unité et l’ordre de grandeur du résultat.',
    ] },

    { type: 'summary', items: [
      'v = dx/dt et a = dv/dt.',
      'MRUV : trajectoire droite et accélération constante non nulle.',
      'v(t) = a·t + v₀ et x(t) = ½·a·t² + v₀·t + x₀.',
      'Sans le temps : v² − v₀² = 2a(x − x₀).',
      'Accéléré si a·v > 0, retardé si a·v < 0.',
    ] },
  ],
};
