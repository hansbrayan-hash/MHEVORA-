import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueOscillationsElectriques: Lesson = {
  id: 'physique-oscillations-electriques',
  subjectId: 'physique',
  chapterId: 'oscillations-electriques',
  notionIds: ['circuit-lc', 'resonance-intensite'],
  chapter: 'Oscillations électriques (circuits LC et RLC)',
  notion: 'Oscillations libres LC, oscillations amorties RLC, régime sinusoïdal forcé, impédance, résonance d’intensité, facteur de qualité, puissance',
  title: 'Oscillations électriques : circuits LC et RLC',
  minutes: 50,
  review: 'pending',
  objectives: [
    'établir l’équation différentielle d’un circuit LC et donner sa période propre',
    'décrire les échanges d’énergie entre condensateur et bobine',
    'calculer l’impédance d’un circuit RLC série en régime sinusoïdal forcé',
    'exploiter la résonance d’intensité, la bande passante et le facteur de qualité',
    'calculer la puissance moyenne et le facteur de puissance',
  ],
  blocks: [
    { type: 'section', title: 'Oscillations libres d’un circuit LC' },
    { type: 'text', text: 'Un condensateur chargé est relié à une bobine de résistance négligeable. La somme des tensions est nulle : L·di/dt + q/C = 0, avec i = dq/dt.' },
    { type: 'formula', formula: 'q″ + q/(LC) = 0      q(t) = Qm·cos(ω₀t + φ)', caption: 'Équation différentielle et solution' },
    { type: 'formula', formula: 'ω₀ = 1/√(LC)      T₀ = 2π·√(LC)', caption: 'Pulsation et période propres (formule de Thomson)' },
    { type: 'property', kind: 'propriete', title: 'Énergie', text: 'L’énergie totale se conserve et passe alternativement du condensateur à la bobine :', formula: 'E = q²/(2C) + ½·L·i² = Qm²/(2C)' },
    { type: 'note', kind: 'remarque', text: 'L’analogie avec le pendule élastique est complète : q ↔ x, L ↔ m, 1/C ↔ k.' },

    { type: 'section', title: 'Oscillations amorties d’un circuit RLC' },
    { type: 'text', text: 'Avec une résistance R en série, l’équation devient L·q″ + R·q′ + q/C = 0. L’énergie est dissipée par effet Joule : faible R, régime pseudo-périodique ; grande R, régime apériodique (pas d’oscillation).' },
    { type: 'note', kind: 'astuce', text: 'Pour entretenir les oscillations, un dispositif électronique doit compenser à chaque instant l’énergie perdue dans la résistance.' },

    { type: 'section', title: 'Régime sinusoïdal forcé' },
    { type: 'text', text: 'Un générateur impose une tension u = U√2·cos(ωt). Le circuit RLC série est parcouru par un courant de même pulsation ω, d’intensité efficace I = U/Z, déphasé de φ par rapport à la tension.' },
    { type: 'formula', formula: 'Z = √(R² + (Lω − 1/(Cω))²)      tan φ = (Lω − 1/(Cω)) / R', caption: 'Impédance (Ω) et déphasage' },
    { type: 'property', kind: 'propriete', title: 'Résonance d’intensité', text: 'L’intensité est maximale quand Lω = 1/(Cω), c’est-à-dire pour ω = ω₀ = 1/√(LC). Alors Z = R, I₀ = U/R et la tension et l’intensité sont en phase.' },
    { type: 'formula', formula: 'Δω = R/L      Q = ω₀/Δω = L·ω₀/R', caption: 'Bande passante à −3 dB (où I ≥ I₀/√2) et facteur de qualité' },
    { type: 'property', kind: 'propriete', title: 'Puissance moyenne', text: 'Seule la résistance consomme de la puissance en moyenne :', formula: 'P = U·I·cos φ = R·I²      cos φ = R/Z (facteur de puissance)' },
    {
      type: 'example', title: 'Circuit à la résonance', statement: 'L = 0,10 H, C = 10 μF, R = 20 Ω, tension efficace U = 10 V. Calcule f₀, Q, I₀ et la puissance à la résonance.',
      steps: ['ω₀ = 1/√(0,10 × 10 × 10⁻⁶) = 1/√(10⁻⁶) = 1 000 rad·s⁻¹ ; f₀ = ω₀/(2π) ≈ 159 Hz.', 'Q = 0,10 × 1 000 / 20 = 5.', 'I₀ = U/R = 10/20 = 0,50 A.', 'P = R·I₀² = 20 × 0,25.'],
      result: 'f₀ ≈ 159 Hz ; Q = 5 ; I₀ = 0,50 A ; P = 5,0 W.',
    },
    { type: 'note', kind: 'attention', text: 'À la résonance, les tensions aux bornes de la bobine et du condensateur valent Q·U : elles peuvent dépasser largement la tension du générateur (surtension).' },

    {
      type: 'summary', items: [
        'LC : q″ + q/(LC) = 0 ; T₀ = 2π√(LC) ; l’énergie passe du condensateur à la bobine.',
        'RLC libre : amortissement par effet Joule (pseudo-périodique ou apériodique).',
        'Forcé : I = U/Z, Z = √(R² + (Lω − 1/(Cω))²).',
        'Résonance pour ω₀ = 1/√(LC) : Z = R ; Q = Lω₀/R = ω₀/Δω.',
        'P = UI cos φ = RI².',
      ],
    },
  ],
};
