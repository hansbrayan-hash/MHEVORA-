import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillations électriques, sous-chapitre « régime sinusoïdal forcé ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la résonance mécanique (f ≈ f₀) et la loi d'Ohm U = R I.
 */

export const SEANCE_PHYSIQUE_OSCILLATIONS_SINUSOIDAL: Seance = {
  id: 'seance-physique-oscillations-sinusoidal',
  titre: 'Le circuit RLC en régime sinusoïdal forcé',
  subjectId: 'physique',
  objectif: 'Calculer l’impédance Z = √(R² + (Lω − 1/(Cω))²), reconnaître la résonance d’intensité (Z = R, I maximale) et calculer la fréquence de résonance et la puissance moyenne.',
  objectifs: [
    'Calculer l’impédance Z d’un RLC série et l’intensité I = U / Z.',
    'Savoir qu’à la résonance Lω = 1/(Cω), Z = R et I est maximale.',
    'Calculer la fréquence de résonance f₀ = 1 / (2π√(LC)).',
    'Calculer la puissance moyenne P = R I².',
  ],
  chapterId: 'oscillations-electriques',
  notions: ['resonance-intensite'],
  competencyId: 'physique.rlc.resonance',
  sousChapitre: 'physique/oscillations-electriques/regime-sinusoidal-force',
  review: 'pending',
  variantes: {
    'q-impedance': ['v-impedance'],
    'q-resonance': ['v-resonance'],
    'q-f0': ['v-f0'],
    'q-puissance': ['v-puissance'],
  },
  limite: 'Valeurs efficaces U et I ; la construction de Fresnel et le facteur de qualité se travaillent sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-impedance' },
    { kind: 'question', id: 'q-impedance' },
    { kind: 'explication', id: 'e-resonance' },
    { kind: 'question', id: 'q-resonance' },
    { kind: 'question', id: 'q-f0' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-impedance',
      titre: 'L’impédance, une « résistance » qui dépend de la fréquence',
      approches: [
        {
          titre: 'De la loi d’Ohm à l’impédance',
          texte: 'Tu connais la loi d’Ohm U = R I. Un générateur impose au circuit RLC série une tension sinusoïdale de pulsation ω (ω = 2π f). En valeurs efficaces, on a U = Z × I, où Z est l’impédance (en ohms) :\nZ = √( R² + (Lω − 1/(Cω))² )\n\nAttention : on ne fait pas la somme R + Lω + 1/(Cω). On fait comme un théorème de Pythagore : R d’un côté, (Lω − 1/(Cω)) de l’autre.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Exemple : R = 30 Ω et Lω − 1/(Cω) = 40 Ω.\nZ = √(30² + 40²) = √(900 + 1600) = √2500 = 50 Ω.\nAvec U = 10 V : I = 10 / 50 = 0,2 A.',
        },
      ],
      exemple: { enonce: 'R = 60 Ω, Lω − 1/(Cω) = 80 Ω, U = 5 V. Z et I ?', etapes: ['Z = √(3600 + 6400) = √10000 = 100 Ω.', 'I = 5 / 100 = 0,05 A.'] },
    },
    {
      id: 'e-resonance',
      titre: 'La résonance d’intensité',
      approches: [
        {
          titre: 'Quand les deux termes s’annulent',
          texte: 'Tu as vu la résonance mécanique : amplitude maximale quand f ≈ f₀. Ici, Z est minimale quand Lω = 1/(Cω), c’est-à-dire ω = ω₀ = 1/√(LC). Alors :\n• Z = R (minimale) ;\n• I = U / R (maximale) ;\n• tension et intensité sont en phase.\n\nFréquence de résonance : f₀ = ω₀ / (2π) = 1 / (2π√(LC)).\n\nPuissance moyenne reçue : P = R I² (seule la résistance consomme de l’énergie en moyenne).',
        },
        {
          titre: 'Plus simplement',
          texte: 'À la résonance, la bobine et le condensateur « s’annulent » : il ne reste que R.\n\nL = 0,1 H, C = 10 µF : √(LC) = 10⁻³, ω₀ = 1000 rad/s, f₀ = 1000 / (2π) ≈ 159 Hz.',
        },
      ],
      exemple: { enonce: 'À la résonance : R = 20 Ω, U = 10 V. I et P ?', etapes: ['Z = R = 20 Ω.', 'I = 10 / 20 = 0,5 A.', 'P = R I² = 20 × 0,25 = 5 W.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'Z = √(R² + (Lω − 1/(Cω))²) ; I = U / Z.\nRésonance : Lω₀ = 1/(Cω₀), ω₀ = 1/√(LC), f₀ = 1/(2π√(LC)).\nÀ la résonance : Z = R, I = U/R maximale, u et i en phase.\nP = R I² = U I cos φ.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Z est toujours supérieure ou égale à R. Si tu trouves Z < R, il y a une erreur.',
        },
      ],
      exemple: { enonce: 'R = 10 Ω, hors résonance.', etapes: ['Z > 10 Ω.'] },
    },
    {
      id: 'x-pythagore',
      titre: 'Pas une somme, un Pythagore',
      approches: [
        {
          titre: 'Les termes ne s’additionnent pas',
          texte: 'R et (Lω − 1/(Cω)) agissent « à angle droit » (déphasage de 90°). On les combine comme les côtés d’un triangle rectangle : Z = √(R² + X²). Avec R = 30 et X = 40 : Z = 50 Ω, pas 70 Ω.',
        },
        {
          titre: 'Méthode',
          texte: 'Mettre chaque terme au carré, additionner, puis prendre la racine.',
        },
      ],
      exemple: { enonce: 'R = 5, X = 12.', etapes: ['Z = √(25 + 144) = √169 = 13 Ω.'] },
    },
    {
      id: 'x-pulsation',
      titre: 'Pulsation ou fréquence ?',
      approches: [
        {
          titre: 'ω = 2π f',
          texte: 'ω₀ = 1/√(LC) est une pulsation, en rad/s. La fréquence, en hertz, est f₀ = ω₀ / (2π). Avec ω₀ = 1000 rad/s : f₀ ≈ 159 Hz, pas 1000 Hz.',
        },
        {
          titre: 'Repère',
          texte: 'Si l’énoncé demande des hertz, pense à diviser par 2π.',
        },
      ],
      exemple: { enonce: 'ω₀ = 2000 rad/s.', etapes: ['f₀ = 2000 / 6,28 ≈ 318 Hz.'] },
    },
  ],

  hypotheses: [
    { id: 'somme-z', erreurId: 'physique.oscillations.impedance-somme', libelle: 'tu as peut-être additionné R et (Lω − 1/(Cω)) au lieu d’utiliser la racine de la somme des carrés', sondes: ['s-pythagore'], explication: 'x-pythagore', transferts: ['t-impedance'] },
    { id: 'pulsation-frequence', erreurId: 'physique.oscillations.pulsation-pour-frequence', libelle: 'tu as peut-être donné la pulsation ω₀ alors que la fréquence f₀ = ω₀ / 2π était demandée', sondes: ['s-pulsation'], explication: 'x-pulsation', transferts: ['t-f0'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-impedance',
      accompagnement: { raisonnement: 'r-impedance', guidage: ['g-carres'], nouveauxCas: ['v-resonance', 'v-impedance'] },
      enonce: 'Un circuit RLC série : R = 30 Ω et Lω − 1/(Cω) = 40 Ω. Quelle est son impédance Z, en Ω ?',
      format: { kind: 'nombre', attendu: '50' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-impedance', contexte: '30-40' } },
      indice: 'Z = √(R² + (Lω − 1/(Cω))²).',
      diagnostics: [{ si: { valeur: '70' }, hypotheses: ['somme-z'] }],
      pourquoiFaux: [
        { si: { valeur: '70' }, texte: 'On n’additionne pas 30 et 40 : on fait √(30² + 40²), comme Pythagore.' },
        { si: { valeur: '2500' }, texte: '2500 = 30² + 40², mais il reste à prendre la racine.' },
      ],
      retourJuste: 'Oui : √(900 + 1600) = √2500 = 50 Ω.',
      retourFaux: 'Z = √(30² + 40²) = √2500 = 50 Ω.',
    },
    {
      id: 'q-resonance',
      accompagnement: { nouveauxCas: ['v-f0', 'v-resonance'] },
      enonce: 'À la résonance d’intensité, un circuit RLC série (R = 20 Ω) est alimenté sous U = 10 V. Quelle est l’intensité efficace, en A ?',
      format: { kind: 'nombre', attendu: '0.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'intensite-resonance', contexte: '20-10V' } },
      indice: 'À la résonance, Z = R.',
      pourquoiFaux: [
        { si: { valeur: '200' }, texte: 'Tu as multiplié U par R. I = U / R.' },
        { si: { valeur: '0' }, texte: 'À la résonance, l’intensité est au contraire maximale : I = U / R.' },
      ],
      retourJuste: 'Oui : I = 10 / 20 = 0,5 A, la valeur maximale.',
      retourFaux: 'À la résonance, Z = R : I = U / R = 10 / 20 = 0,5 A.',
    },
    {
      id: 'q-f0',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-f0'] },
      enonce: 'L = 0,1 H et C = 10 µF. Quelle est la fréquence de résonance f₀, en Hz, à 1 près ?',
      format: { kind: 'nombre', attendu: '159', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-resonance', contexte: '0.1H-10uF' } },
      indice: 'ω₀ = 1/√(LC) = 1000 rad/s, puis f₀ = ω₀ / (2π).',
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['pulsation-frequence'] }],
      pourquoiFaux: [{ si: { valeur: '1000' }, texte: '1000 rad/s est la pulsation ω₀. La fréquence est f₀ = ω₀ / (2π).' }],
      retourJuste: 'Oui : 1000 / (2π) ≈ 159 Hz.',
      retourFaux: 'ω₀ = 1/√(10⁻⁶) = 1000 rad/s ; f₀ = 1000 / (2π) ≈ 159 Hz.',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-impedance', 'v-puissance'] },
      enonce: 'À la résonance, I = 0,5 A dans un circuit où R = 20 Ω. Quelle puissance moyenne le circuit consomme-t-il, en W ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-moyenne', contexte: '20-0.5A' } },
      indice: 'P = R I².',
      pourquoiFaux: [{ si: { valeur: '10' }, texte: 'Tu as calculé R × I. La puissance est R × I² : I au carré.' }],
      retourJuste: 'Oui : 20 × 0,25 = 5 W.',
      retourFaux: 'P = R I² = 20 × 0,5² = 20 × 0,25 = 5 W.',
    },

    // ─── Variantes ───
    {
      id: 'v-impedance',
      accompagnement: { nouveauxCas: ['v-resonance', 't-impedance'] },
      enonce: 'R = 60 Ω et Lω − 1/(Cω) = 80 Ω. Impédance, en Ω ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-impedance', contexte: '60-80' } },
      diagnostics: [{ si: { valeur: '140' }, hypotheses: ['somme-z'] }],
      retourJuste: 'Oui : √10000 = 100 Ω.',
      retourFaux: 'Z = √(3600 + 6400) = √10000 = 100 Ω.',
    },
    {
      id: 'v-resonance',
      accompagnement: { nouveauxCas: ['v-f0', 'v-puissance'] },
      enonce: 'À la résonance, R = 50 Ω et U = 5 V. Intensité, en A ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'intensite-resonance', contexte: '50-5V' } },
      retourJuste: 'Oui : 5 / 50 = 0,1 A.',
      retourFaux: 'Z = R : I = 5 / 50 = 0,1 A.',
    },
    {
      id: 'v-f0',
      accompagnement: { nouveauxCas: ['v-puissance', 't-f0'] },
      enonce: 'L = 0,4 H et C = 2,5 µF. Fréquence de résonance, en Hz, à 1 près ?',
      format: { kind: 'nombre', attendu: '159', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-resonance', contexte: '0.4H-2.5uF' } },
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['pulsation-frequence'] }],
      retourJuste: 'Oui : LC = 10⁻⁶, ω₀ = 1000 rad/s, f₀ ≈ 159 Hz.',
      retourFaux: 'ω₀ = 1000 rad/s ; f₀ = 1000 / (2π) ≈ 159 Hz.',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-impedance', 'v-resonance'] },
      enonce: 'Un circuit RLC avec R = 40 Ω est traversé par I = 0,2 A. Puissance moyenne, en W ?',
      format: { kind: 'nombre', attendu: '1.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-moyenne', contexte: '40-0.2A' } },
      retourJuste: 'Oui : 40 × 0,04 = 1,6 W.',
      retourFaux: 'P = 40 × 0,2² = 40 × 0,04 = 1,6 W.',
    },

    // ─── Transferts ───
    {
      id: 't-impedance',
      enonce: 'Un haut-parleur se comporte comme un circuit avec R = 6 Ω et Lω − 1/(Cω) = 8 Ω à une certaine fréquence. Son impédance, en Ω ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-impedance', contexte: 'haut-parleur' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['somme-z'] }],
      retourJuste: 'Oui : √(36 + 64) = 10 Ω.',
      retourFaux: 'Z = √(6² + 8²) = √100 = 10 Ω.',
    },
    {
      id: 't-f0',
      enonce: 'Un circuit d’accord de radio a ω₀ = 6280 rad/s. Sur quelle fréquence est-il accordé, en Hz, à 1 près ?',
      format: { kind: 'nombre', attendu: '1000', tolerance: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'frequence-resonance', contexte: 'radio' } },
      diagnostics: [{ si: { valeur: '6280' }, hypotheses: ['pulsation-frequence'] }],
      retourJuste: 'Oui : 6280 / 6,28 = 1000 Hz.',
      retourFaux: 'f₀ = ω₀ / (2π) = 6280 / 6,28 ≈ 1000 Hz.',
    },

    // ─── Sondes ───
    {
      id: 's-pythagore',
      enonce: 'Si R = 3 Ω et Lω − 1/(Cω) = 4 Ω, l’impédance vaut :',
      format: { kind: 'choix', choix: ['5 Ω', '7 Ω'], bonne: 0 },
      sonde: { hypothese: 'somme-z', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : √(9 + 16).',
      retourFaux: 'Z = √(3² + 4²) = 5 Ω.',
    },
    {
      id: 's-pulsation',
      enonce: 'Pour passer de la pulsation ω (rad/s) à la fréquence f (Hz), on :',
      format: { kind: 'choix', choix: ['divise par 2π', 'garde le même nombre'], bonne: 0 },
      sonde: { hypothese: 'pulsation-frequence', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : f = ω / (2π).',
      retourFaux: 'f = ω / (2π).',
    },

    // ─── Appui ───
    {
      id: 'r-impedance',
      appui: 'raisonnement',
      enonce: 'Comment combiner R et X = Lω − 1/(Cω) pour obtenir Z ?',
      format: { kind: 'choix', choix: ['Z = √(R² + X²)', 'Z = R + X', 'Z = R × X', 'Z = R − X'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme-z'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'R et X sont déphasés de 90° : on ne les ajoute pas directement, on fait comme Pythagore.' },
        { si: { choix: 2 }, texte: 'Un produit d’ohms donnerait des Ω², pas des ohms.' },
        { si: { choix: 3 }, texte: 'Z ne peut pas être plus petite que R : on ne soustrait pas.' },
      ],
      retourJuste: 'Exact. Pourquoi : R et X sont « à angle droit » dans la construction de Fresnel.',
      retourFaux: 'Z = √(R² + X²), comme l’hypoténuse d’un triangle rectangle de côtés R et X.',
    },
    {
      id: 'g-carres',
      appui: 'guidage',
      enonce: 'Calcule 30² + 40².',
      format: { kind: 'nombre', attendu: '2500' },
      pourquoiFaux: [{ si: { valeur: '4900' }, texte: '4900 = 70² : on met chaque terme au carré séparément, 900 + 1600.' }],
      retourJuste: 'Exact : 2500. Donc Z = √2500 = 50 Ω.',
      retourFaux: '900 + 1600 = 2500, donc Z = √2500 = 50 Ω.',
    },
  ],
};
