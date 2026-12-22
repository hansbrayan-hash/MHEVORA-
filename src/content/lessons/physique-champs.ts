import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueChamps: Lesson = {
  id: 'physique-champs',
  subjectId: 'physique',
  chapterId: 'champs',
  notionIds: ['gravitation', 'champ-electrique', 'champ-magnetique'],
  chapter: 'Interactions fondamentales et champs',
  notion: 'Champ de gravitation, champ électrostatique (condensateur plan), champ magnétique, loi de Laplace, force de Lorentz',
  title: 'Interactions fondamentales et champs',
  minutes: 45,
  review: 'pending',
  objectives: [
    'exprimer la force de gravitation et le champ de gravitation',
    'caractériser le champ électrostatique entre les armatures d’un condensateur plan',
    'appliquer la loi de Laplace à un conducteur parcouru par un courant',
    'déterminer la force de Lorentz subie par une particule chargée',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →F est le vecteur force.' },

    { type: 'section', title: 'Champ de gravitation' },
    { type: 'property', kind: 'loi', title: 'Loi de la gravitation universelle', text: 'Deux corps ponctuels (ou à répartition sphérique) de masses m et M, distants de d, s’attirent avec des forces de même intensité :', formula: 'F = G·m·M / d²      G = 6,67 × 10⁻¹¹ N·m²·kg⁻²' },
    { type: 'definition', term: 'Champ de gravitation', text: 'Une masse M crée autour d’elle un champ de gravitation →g, dirigé vers son centre. Un corps de masse m placé en ce point subit la force →F = m·→g.' },
    { type: 'formula', formula: 'g(h) = G·M / (R + h)²      g₀ = G·M / R²', caption: 'Intensité à l’altitude h au-dessus d’un astre de rayon R ; g₀ à la surface' },
    {
      type: 'example', title: 'Champ à la surface de la Terre', statement: 'Calcule g₀ avec M = 5,97 × 10²⁴ kg et R = 6,37 × 10⁶ m.',
      steps: ['g₀ = 6,67 × 10⁻¹¹ × 5,97 × 10²⁴ / (6,37 × 10⁶)².', '(6,37 × 10⁶)² ≈ 4,06 × 10¹³.'],
      result: 'g₀ ≈ 9,8 N·kg⁻¹ : on retrouve la valeur de g.',
    },

    { type: 'section', title: 'Champ électrostatique' },
    { type: 'property', kind: 'loi', title: 'Force électrique', text: 'Une charge q placée dans un champ électrique →E subit la force :', formula: '→F = q·→E' },
    { type: 'note', kind: 'attention', text: 'Si q > 0, →F a le sens de →E ; si q < 0 (un électron par exemple), →F est de sens opposé à →E.' },
    { type: 'property', kind: 'propriete', title: 'Condensateur plan', text: 'Entre deux armatures planes parallèles distantes de d et soumises à la tension U, le champ est uniforme, perpendiculaire aux armatures, dirigé de l’armature positive vers la négative, d’intensité :', formula: 'E = U / d      (E en V·m⁻¹)' },
    {
      type: 'example', title: 'Électron dans un condensateur', statement: 'U = 200 V et d = 4,0 cm. Calcule E et la force subie par un électron (e = 1,6 × 10⁻¹⁹ C).',
      steps: ['E = 200 / 0,040 = 5,0 × 10³ V·m⁻¹.', 'F = e·E = 1,6 × 10⁻¹⁹ × 5,0 × 10³.'],
      result: 'F = 8,0 × 10⁻¹⁶ N, dirigée vers l’armature positive.',
    },
    { type: 'note', kind: 'remarque', text: 'Pour un électron ou un proton, le poids (de l’ordre de 10⁻²⁹ N) est négligeable devant la force électrique.' },

    { type: 'section', title: 'Champ magnétique et forces magnétiques' },
    { type: 'definition', term: 'Champ magnétique', text: 'Un aimant ou un courant crée un champ magnétique →B, mesuré en tesla (T) avec un teslamètre. À l’intérieur d’un long solénoïde de n spires par mètre parcouru par un courant I, le champ est uniforme : B = μ₀·n·I, avec μ₀ = 4π × 10⁻⁷ SI.' },
    { type: 'property', kind: 'loi', title: 'Loi de Laplace', text: 'Une portion rectiligne de conducteur de longueur L, parcourue par un courant I et placée dans un champ →B, subit une force perpendiculaire au conducteur et à →B :', formula: '→F = I·→L ∧ →B      F = I·L·B·|sin α|' },
    { type: 'property', kind: 'loi', title: 'Force de Lorentz', text: 'Une particule de charge q et de vitesse →v dans un champ magnétique →B subit la force :', formula: '→F = q·→v ∧ →B      F = |q|·v·B·|sin α|' },
    { type: 'note', kind: 'astuce', text: 'Règle de la main droite : le pouce suit le courant (ou →v pour q > 0), les doigts suivent →B, la paume pousse dans le sens de la force.' },
    {
      type: 'example', title: 'Rails de Laplace', statement: 'Une tige de 10 cm, parcourue par I = 5,0 A, est perpendiculaire à un champ B = 0,020 T. Calcule la force de Laplace.',
      steps: ['α = 90°, donc sin α = 1.', 'F = 5,0 × 0,10 × 0,020.'],
      result: 'F = 1,0 × 10⁻² N.',
    },
    { type: 'note', kind: 'remarque', text: 'La force de Lorentz est toujours perpendiculaire à la vitesse : elle ne travaille pas et ne change pas la valeur de la vitesse, seulement sa direction.' },

    {
      type: 'summary', items: [
        'Gravitation : F = GmM/d² ; g = GM/(R + h)².',
        'Électrique : →F = q→E ; condensateur plan : E = U/d, uniforme.',
        'Laplace : F = ILB|sin α| ; Lorentz : F = |q|vB|sin α|.',
        'La force de Lorentz ne modifie pas la valeur de la vitesse.',
      ],
    },
  ],
};
