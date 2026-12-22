import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueOndes: Lesson = {
  id: 'physique-ondes',
  subjectId: 'physique',
  chapterId: 'ondes',
  notionIds: ['ondes', 'doppler'],
  chapter: 'Ondes mécaniques et électromagnétiques',
  notion: 'Ondes progressives, célérité, longueur d’onde, diffraction, interférences mécaniques, ondes stationnaires, effet Doppler',
  title: 'Ondes mécaniques et électromagnétiques',
  minutes: 50,
  review: 'pending',
  objectives: [
    'relier célérité, longueur d’onde, période et fréquence',
    'calculer un retard et comparer l’état vibratoire de deux points',
    'décrire la diffraction et les interférences de deux ondes',
    'exploiter les conditions d’ondes stationnaires sur une corde',
    'appliquer l’effet Doppler',
  ],
  blocks: [
    { type: 'section', title: 'Ondes progressives' },
    { type: 'definition', term: 'Onde progressive', text: 'C’est la propagation d’une perturbation de proche en proche, sans transport de matière mais avec transport d’énergie. Une onde mécanique a besoin d’un milieu matériel (corde, eau, air) ; une onde électromagnétique (lumière, ondes radio) se propage aussi dans le vide, à c = 3,00 × 10⁸ m·s⁻¹.' },
    { type: 'list', items: ['Onde transversale : la perturbation est perpendiculaire à la direction de propagation (corde).', 'Onde longitudinale : la perturbation est parallèle à la direction de propagation (son, ressort).'] },
    { type: 'formula', formula: 'λ = v·T = v / f      τ = d / v', caption: 'Longueur d’onde (période spatiale) et retard d’un point situé à la distance d de la source' },
    { type: 'property', kind: 'propriete', title: 'Comparer deux points', text: 'Deux points distants de d vibrent en phase si d = k·λ, et en opposition de phase si d = (2k + 1)·λ/2, avec k entier.' },

    { type: 'section', title: 'Diffraction et interférences' },
    { type: 'definition', term: 'Diffraction', text: 'Une onde qui rencontre une ouverture ou un obstacle de dimension a proche de λ (ou plus petite) s’étale au-delà. Elle est d’autant plus marquée que a est petit devant λ.' },
    { type: 'property', kind: 'propriete', title: 'Interférences de deux sources synchrones', text: 'En un point M situé aux distances d₁ et d₂ de deux sources cohérentes en phase, la différence de marche est δ = d₂ − d₁.', formula: 'δ = k·λ : amplitude maximale      δ = (2k + 1)·λ/2 : amplitude nulle' },
    { type: 'note', kind: 'remarque', text: 'À la surface de l’eau, on observe des franges d’interférence en forme d’hyperboles : les lignes d’amplitude maximale alternent avec les lignes immobiles.' },

    { type: 'section', title: 'Ondes stationnaires' },
    { type: 'text', text: 'Sur une corde fixée à ses deux extrémités, l’onde incidente et l’onde réfléchie se superposent. Certains points restent immobiles (nœuds), d’autres vibrent avec une amplitude maximale (ventres) : la corde vibre en fuseaux.' },
    { type: 'property', kind: 'propriete', title: 'Condition d’ondes stationnaires', text: 'Deux nœuds consécutifs sont distants de λ/2. Une corde de longueur ℓ vibre en n fuseaux si :', formula: 'ℓ = n·λ/2      soit  fₙ = n·v / (2ℓ)' },
    {
      type: 'example', title: 'Corde de Melde', statement: 'Une corde de 1,20 m est excitée à 50 Hz ; la célérité des ondes y vaut 20 m·s⁻¹. Calcule λ et le nombre de fuseaux.',
      steps: ['λ = v/f = 20/50 = 0,40 m.', 'Distance entre deux nœuds : λ/2 = 0,20 m.', 'n = ℓ / (λ/2) = 1,20 / 0,20 = 6.'],
      result: 'λ = 0,40 m ; la corde vibre en 6 fuseaux.',
    },

    { type: 'section', title: 'L’effet Doppler' },
    { type: 'definition', term: 'Effet Doppler', text: 'Quand une source et un récepteur se rapprochent, la fréquence reçue est plus grande que la fréquence émise ; quand ils s’éloignent, elle est plus petite.' },
    { type: 'formula', formula: 'f′ = f·v / (v − vₛ)  (source qui s’approche)      f′ = f·v / (v + vₛ)  (source qui s’éloigne)', caption: 'Source de vitesse vₛ, récepteur immobile, ondes de célérité v' },
    {
      type: 'example', title: 'Sirène d’ambulance', statement: 'Une sirène émet à 680 Hz et roule à 20 m·s⁻¹. Le son se propage à 340 m·s⁻¹. Quelle fréquence entend un piéton immobile ?',
      steps: ['Approche : f′ = 680 × 340 / 320.', 'Éloignement : f′ = 680 × 340 / 360.'],
      result: 'Environ 723 Hz quand l’ambulance arrive, 642 Hz quand elle s’éloigne.',
    },
    { type: 'note', kind: 'remarque', text: 'Applications : radars de vitesse, échographie Doppler (vitesse du sang), astronomie (vitesse d’éloignement des galaxies).' },

    {
      type: 'summary', items: [
        'λ = vT = v/f ; retard τ = d/v.',
        'En phase si d = kλ ; en opposition si d = (2k + 1)λ/2.',
        'Interférences : δ = kλ (maximum), δ = (2k + 1)λ/2 (minimum).',
        'Ondes stationnaires : nœuds espacés de λ/2 ; ℓ = nλ/2.',
        'Doppler : fréquence plus haute quand la source s’approche.',
      ],
    },
  ],
};
