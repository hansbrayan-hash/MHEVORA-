import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueLoisNewton: Lesson = {
  id: 'physique-lois-newton',
  subjectId: 'physique',
  chapterId: 'newton',
  notionIds: ['referentiels', 'pfd', 'energie-cinetique'],
  chapter: 'Cinématique et lois de Newton',
  notion: 'Référentiels, repères cartésien et de Frenet, vitesse et accélération, trois lois de Newton, théorème du centre d’inertie, théorème de l’énergie cinétique',
  title: 'Cinématique et lois de Newton',
  minutes: 50,
  review: 'pending',
  objectives: [
    'choisir un référentiel et un repère adaptés',
    'exprimer la vitesse et l’accélération en repère cartésien et dans le repère de Frenet',
    'énoncer et appliquer les trois lois de Newton',
    'appliquer le théorème de l’énergie cinétique',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →v est le vecteur vitesse.' },

    { type: 'section', title: 'Repérer un mouvement' },
    { type: 'definition', term: 'Référentiel', text: 'C’est l’objet de référence par rapport auquel on décrit le mouvement, muni d’une horloge. Le référentiel terrestre convient aux mouvements courts sur Terre ; le référentiel géocentrique aux satellites ; le référentiel héliocentrique aux planètes. Un référentiel galiléen est un référentiel dans lequel le principe de l’inertie est vérifié.' },
    { type: 'formula', formula: '→v = d→OM/dt      →a = d→v/dt', caption: 'Vitesse et accélération : dérivées successives du vecteur position' },
    { type: 'definition', term: 'Repère de Frenet', text: 'Pour un mouvement curviligne, on utilise un repère mobile lié au point M : →τ tangent à la trajectoire dans le sens du mouvement, →n perpendiculaire, dirigé vers le centre de courbure.' },
    { type: 'formula', formula: '→a = (dv/dt)·→τ + (v²/R)·→n', caption: 'Accélération tangentielle et accélération normale (R : rayon de courbure)' },
    { type: 'note', kind: 'astuce', text: 'Mouvement circulaire uniforme : v est constante, donc dv/dt = 0 et l’accélération, normale, vaut v²/R, dirigée vers le centre.' },

    { type: 'section', title: 'Les trois lois de Newton' },
    { type: 'property', kind: 'loi', title: 'Première loi : principe de l’inertie', text: 'Dans un référentiel galiléen, si la somme des forces extérieures appliquées à un solide est nulle, son centre d’inertie est au repos ou en mouvement rectiligne uniforme, et réciproquement.' },
    { type: 'property', kind: 'loi', title: 'Deuxième loi : théorème du centre d’inertie', text: 'Dans un référentiel galiléen, pour un solide de masse m constante :', formula: 'Σ→F_ext = m·→a_G' },
    { type: 'property', kind: 'loi', title: 'Troisième loi : actions réciproques', text: 'Si A exerce sur B la force →F_A/B, alors B exerce sur A la force →F_B/A = −→F_A/B, de même droite d’action.' },
    {
      type: 'method', title: 'Appliquer le théorème du centre d’inertie', steps: [
        'Définir le système et le référentiel (supposé galiléen).',
        'Faire le bilan des forces extérieures et les représenter.',
        'Écrire Σ→F = m→a, puis projeter sur des axes bien choisis.',
        'En déduire l’accélération, puis par intégration la vitesse et la position (équations horaires).',
      ],
    },

    { type: 'section', title: 'Théorème de l’énergie cinétique' },
    { type: 'formula', formula: 'Ec = ½·m·v²      W(→F) = F·AB·cos α', caption: 'Énergie cinétique (J) et travail d’une force constante sur un déplacement AB' },
    { type: 'property', kind: 'theoreme', title: 'Théorème de l’énergie cinétique', text: 'Dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide entre deux instants est égale à la somme des travaux des forces extérieures :', formula: 'Ec(B) − Ec(A) = Σ W_AB(→F_ext)' },
    { type: 'note', kind: 'remarque', text: 'Le travail du poids ne dépend que de la différence d’altitude : W(→P) = m·g·(z_A − z_B). Une force perpendiculaire au déplacement (réaction d’un support sans frottement) ne travaille pas.' },
    {
      type: 'example', title: 'Deux méthodes, un résultat', statement: 'Un chariot de 2,0 kg, initialement immobile sur un plan horizontal sans frottement, est poussé par une force horizontale constante de 10 N sur 5,0 m. Calcule sa vitesse finale.',
      steps: [
        'TEC : le poids et la réaction ne travaillent pas ; W(→F) = 10 × 5,0 = 50 J.',
        '½ × 2,0 × v² − 0 = 50, donc v² = 50.',
        'Contrôle par Newton : a = F/m = 5,0 m·s⁻² ; v² = 2·a·d = 2 × 5,0 × 5,0 = 50.',
      ],
      result: 'v = √50 ≈ 7,1 m·s⁻¹.',
    },

    {
      type: 'summary', items: [
        'Toujours préciser le référentiel ; les lois de Newton valent dans un référentiel galiléen.',
        'Frenet : a_t = dv/dt et a_n = v²/R.',
        'Σ→F = m→a_G, puis projection et intégration.',
        'TEC : ΔEc = somme des travaux des forces extérieures.',
      ],
    },
  ],
};
