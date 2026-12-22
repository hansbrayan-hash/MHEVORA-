import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueOscillateurs: Lesson = {
  id: 'physique-oscillateurs',
  subjectId: 'physique',
  chapterId: 'oscillateurs',
  notionIds: ['pendule', 'resonance-mecanique'],
  chapter: 'Oscillateurs mécaniques',
  notion: 'Pendule élastique horizontal et vertical, pendule simple, pendule pesant, énergie, amortissement, oscillations forcées et résonance',
  title: 'Oscillateurs mécaniques',
  minutes: 50,
  review: 'pending',
  objectives: [
    'établir l’équation différentielle d’un pendule élastique',
    'donner la période propre d’un pendule élastique, simple ou pesant',
    'faire le bilan énergétique d’un oscillateur',
    'décrire l’amortissement et le phénomène de résonance',
  ],
  blocks: [
    { type: 'section', title: 'Le pendule élastique' },
    { type: 'text', text: 'Un solide de masse m est accroché à un ressort de raideur k et glisse sans frottement sur un plan horizontal. On repère sa position par l’allongement x du ressort. La force de rappel vaut −k·x.' },
    { type: 'property', kind: 'theoreme', title: 'Équation différentielle', text: 'Le théorème du centre d’inertie, projeté sur l’axe horizontal, donne m·x″ = −k·x, soit :', formula: 'x″ + (k/m)·x = 0' },
    { type: 'formula', formula: 'x(t) = Xm·cos(ω₀t + φ)      ω₀ = √(k/m)      T₀ = 2π·√(m/k)', caption: 'Solution : oscillations sinusoïdales d’amplitude Xm et de période propre T₀' },
    { type: 'note', kind: 'remarque', text: 'Pour un pendule élastique vertical, on repère la position à partir de la position d’équilibre (où le poids compense la tension du ressort) : on obtient la même équation et la même période.' },
    { type: 'note', kind: 'astuce', text: 'Xm et φ se déterminent avec les conditions initiales x(0) et v(0). La période ne dépend pas de l’amplitude.' },

    { type: 'section', title: 'Pendules simple et pesant' },
    { type: 'property', kind: 'propriete', title: 'Pendule simple', text: 'Une petite masse suspendue à un fil inextensible de longueur ℓ, pour de petites oscillations (θ inférieur à environ 15°), vérifie θ″ + (g/ℓ)·θ = 0, d’où :', formula: 'T₀ = 2π·√(ℓ / g)' },
    { type: 'property', kind: 'propriete', title: 'Pendule pesant', text: 'Un solide de masse m oscillant autour d’un axe fixe, de moment d’inertie J par rapport à cet axe, dont le centre d’inertie est à la distance a de l’axe :', formula: 'T₀ = 2π·√(J / (m·g·a))' },

    { type: 'section', title: 'Bilan énergétique' },
    { type: 'formula', formula: 'Em = ½·m·v² + ½·k·x² = ½·k·Xm²', caption: 'Énergie mécanique du pendule élastique sans frottement : elle se conserve' },
    { type: 'text', text: 'Au cours d’une oscillation, l’énergie passe de la forme potentielle élastique (maximale aux extrémités, où v = 0) à la forme cinétique (maximale au passage par l’équilibre, où x = 0).' },
    {
      type: 'example', title: 'Période et vitesse maximale', statement: 'Un solide de 200 g est fixé à un ressort de raideur 20 N·m⁻¹. On l’écarte de 5,0 cm puis on le lâche. Calcule T₀, Em et la vitesse maximale.',
      steps: ['ω₀ = √(20 / 0,200) = 10 rad·s⁻¹ ; T₀ = 2π/10 ≈ 0,63 s.', 'Em = ½ × 20 × (0,050)² = 2,5 × 10⁻² J.', 'Au passage par l’équilibre, ½·m·v² = Em, donc v = Xm·ω₀ = 0,050 × 10.'],
      result: 'T₀ ≈ 0,63 s ; Em = 0,025 J ; v_max = 0,50 m·s⁻¹.',
    },

    { type: 'section', title: 'Amortissement et résonance' },
    { type: 'definition', term: 'Oscillations amorties', text: 'Avec des frottements, l’énergie mécanique diminue et l’amplitude décroît. Pour un faible amortissement, le régime est pseudo-périodique (pseudo-période proche de T₀) ; pour un fort amortissement, le régime est apériodique : le système revient à l’équilibre sans osciller.' },
    { type: 'definition', term: 'Oscillations forcées', text: 'Un excitateur impose à l’oscillateur (le résonateur) des oscillations à sa propre fréquence f. Après un régime transitoire, le résonateur oscille à la fréquence f de l’excitateur.' },
    { type: 'property', kind: 'propriete', title: 'Résonance', text: 'L’amplitude des oscillations forcées est maximale quand la fréquence de l’excitateur est proche de la fréquence propre f₀ = 1/T₀. Plus l’amortissement est faible, plus la résonance est aiguë.' },
    { type: 'note', kind: 'attention', text: 'La résonance peut être destructrice (pont soumis au vent, machine mal équilibrée) ; les amortisseurs des véhicules la limitent.' },

    {
      type: 'summary', items: [
        'Pendule élastique : x″ + (k/m)x = 0 ; T₀ = 2π√(m/k).',
        'Pendule simple (petites oscillations) : T₀ = 2π√(ℓ/g) ; pendule pesant : T₀ = 2π√(J/(mga)).',
        'Sans frottement : Em = ½kXm² se conserve.',
        'Résonance : amplitude maximale pour f ≈ f₀, d’autant plus aiguë que l’amortissement est faible.',
      ],
    },
  ],
};
