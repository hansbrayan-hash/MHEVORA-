import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueApplicationsNewton: Lesson = {
  id: 'physique-applications-newton',
  subjectId: 'physique',
  chapterId: 'cinematique',
  notionIds: ['projectile', 'particule-chargee', 'kepler'],
  chapter: 'Applications des lois de Newton',
  notion: 'Projectile dans le champ de pesanteur, particule chargée dans un champ électrique ou magnétique uniforme, satellites et lois de Kepler',
  title: 'Applications des lois de Newton',
  minutes: 55,
  review: 'pending',
  objectives: [
    'établir les équations horaires et l’équation de la trajectoire d’un projectile',
    'calculer la portée et la flèche',
    'étudier la déviation d’une particule chargée dans un champ électrique uniforme',
    'montrer qu’une particule chargée a un mouvement circulaire uniforme dans un champ magnétique uniforme',
    'étudier le mouvement circulaire d’un satellite et utiliser les lois de Kepler',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Ce cours prolonge celui sur le mouvement rectiligne uniformément varié (chute libre verticale). La flèche placée devant un nom indique un vecteur.' },

    { type: 'section', title: 'Projectile dans le champ de pesanteur' },
    { type: 'text', text: 'Un projectile est lancé de O avec une vitesse →v₀ faisant l’angle α avec l’horizontale. On néglige les frottements : la seule force est le poids, donc →a = →g. Avec un axe Ox horizontal et un axe Oz vertical vers le haut :' },
    { type: 'formula', formula: 'x(t) = (v₀ cos α)·t\nz(t) = −½·g·t² + (v₀ sin α)·t', caption: 'Équations horaires' },
    { type: 'formula', formula: 'z = −g·x² / (2v₀² cos² α) + x·tan α', caption: 'Équation de la trajectoire : une parabole' },
    { type: 'formula', formula: 'portée : x_P = v₀² sin(2α) / g      flèche : z_S = v₀² sin² α / (2g)', caption: 'Pour un retour au niveau du point de lancement' },
    {
      type: 'example', title: 'Tir d’un ballon', statement: 'Un ballon est frappé avec v₀ = 20 m·s⁻¹ sous un angle de 30°. Avec g = 10 m·s⁻², calcule la portée et la flèche.',
      steps: ['Portée : 20² × sin 60° / 10 = 400 × 0,866 / 10.', 'Flèche : 20² × sin² 30° / (2 × 10) = 400 × 0,25 / 20.'],
      result: 'Portée ≈ 34,6 m et flèche = 5,0 m.',
    },
    { type: 'note', kind: 'astuce', text: 'À vitesse donnée, la portée est maximale pour α = 45°.' },

    { type: 'section', title: 'Particule chargée dans un champ électrique uniforme' },
    { type: 'text', text: 'Une particule de masse m et de charge q entre en O dans un condensateur plan avec une vitesse →v₀ parallèle aux armatures. Le poids est négligeable : →a = q→E/m, constante et perpendiculaire à →v₀. La situation est la même que pour un projectile.' },
    { type: 'formula', formula: 'y = (|q|·E / (2m·v₀²))·x²', caption: 'Trajectoire parabolique entre les armatures (E = U/d)' },
    { type: 'property', kind: 'propriete', title: 'Déflexion sur un écran', text: 'À la sortie des armatures (longueur ℓ), le mouvement redevient rectiligne uniforme. Sur un écran placé à la distance D du milieu des armatures, la déviation vaut :', formula: 'Y = |q|·U·ℓ·D / (m·d·v₀²)' },
    { type: 'note', kind: 'remarque', text: 'La déviation est proportionnelle à U : c’est le principe de l’oscilloscope analogique.' },

    { type: 'section', title: 'Particule chargée dans un champ magnétique uniforme' },
    { type: 'property', kind: 'theoreme', title: 'Mouvement circulaire uniforme', text: 'Si →v₀ est perpendiculaire à →B, la force de Lorentz, perpendiculaire à la vitesse, donne un mouvement circulaire uniforme de rayon :', formula: 'R = m·v₀ / (|q|·B)' },
    {
      type: 'example', title: 'Proton dans un champ magnétique', statement: 'Un proton (m = 1,67 × 10⁻²⁷ kg, q = 1,6 × 10⁻¹⁹ C) entre avec v₀ = 1,0 × 10⁶ m·s⁻¹ perpendiculairement à un champ B = 0,10 T. Calcule le rayon de sa trajectoire.',
      steps: ['R = 1,67 × 10⁻²⁷ × 1,0 × 10⁶ / (1,6 × 10⁻¹⁹ × 0,10).', 'R = 1,67 × 10⁻²¹ / 1,6 × 10⁻²⁰.'],
      result: 'R ≈ 0,10 m, soit environ 10 cm.',
    },
    { type: 'note', kind: 'remarque', text: 'R dépend de la masse : le spectrographe de masse sépare ainsi des isotopes. Le cyclotron utilise aussi ce mouvement circulaire.' },

    { type: 'section', title: 'Satellites et planètes' },
    { type: 'text', text: 'Dans le référentiel géocentrique, un satellite de masse m sur une orbite circulaire de rayon r = R + h n’est soumis qu’à la force de gravitation. Le théorème du centre d’inertie donne un mouvement circulaire uniforme avec :' },
    { type: 'formula', formula: 'v = √(G·M / r)      T = 2π·r / v = 2π·√(r³ / (G·M))', caption: 'Vitesse et période de révolution' },
    {
      type: 'list', items: [
        'Première loi de Kepler : les planètes décrivent des ellipses dont le Soleil occupe un foyer.',
        'Deuxième loi (loi des aires) : le segment Soleil–planète balaie des aires égales en des durées égales.',
        'Troisième loi : T²/a³ est le même pour toutes les planètes du Soleil ; pour une orbite circulaire, T²/r³ = 4π²/(G·M).',
      ],
    },
    {
      type: 'example', title: 'Satellite géostationnaire', statement: 'Un satellite géostationnaire a la période de rotation de la Terre, T = 86 164 s. Avec G·M = 3,99 × 10¹⁴ SI et R = 6 370 km, calcule son altitude.',
      steps: ['r³ = G·M·T² / (4π²) = 3,99 × 10¹⁴ × (86 164)² / 39,5 ≈ 7,50 × 10²² m³.', 'r ≈ 4,22 × 10⁷ m = 42 200 km.', 'h = r − R ≈ 42 200 − 6 370.'],
      result: 'h ≈ 35 800 km, dans le plan de l’équateur.',
    },

    {
      type: 'summary', items: [
        'Projectile : →a = →g ; trajectoire parabolique ; portée v₀² sin 2α / g.',
        'Champ électrique uniforme : →a = q→E/m, trajectoire parabolique, déviation proportionnelle à U.',
        'Champ magnétique uniforme (→v ⊥ →B) : cercle de rayon R = mv/(|q|B).',
        'Satellite : v = √(GM/r) ; T²/r³ = 4π²/(GM).',
      ],
    },
  ],
};
