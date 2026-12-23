import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Électronique, sous-chapitre « amplificateur opérationnel ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la loi d'Ohm et la loi des nœuds.
 */

export const SEANCE_PHYSIQUE_ELECTRONIQUE_AO: Seance = {
  id: 'seance-physique-electronique-ao',
  titre: 'L’amplificateur opérationnel',
  subjectId: 'physique',
  objectif: 'Connaître les propriétés de l’AO idéal, distinguer régime linéaire (V⁺ = V⁻) et régime saturé (±Vsat), et calculer la sortie des montages inverseur, non inverseur et comparateur.',
  objectifs: [
    'Connaître l’AO idéal : courants d’entrée nuls, sortie limitée à ±Vsat.',
    'Savoir qu’en régime linéaire V⁺ = V⁻.',
    'Calculer la sortie d’un inverseur u_s = −(R₂/R₁) u_e et d’un non-inverseur.',
    'Prévoir la sortie d’un comparateur (régime saturé).',
  ],
  chapterId: 'electronique',
  notions: ['ampli-op'],
  competencyId: 'physique.electronique.montage',
  sousChapitre: 'physique/electronique/amplificateur-operationnel',
  review: 'pending',
  variantes: {
    'q-inverseur': ['v-inverseur'],
    'q-non-inverseur': ['v-non-inverseur'],
    'q-comparateur': ['v-comparateur'],
    'q-saturation': ['v-saturation'],
  },
  limite: 'AO idéal ; la démonstration des relations par la loi des nœuds se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-ao' },
    { kind: 'question', id: 'q-inverseur' },
    { kind: 'question', id: 'q-non-inverseur' },
    { kind: 'question', id: 'q-saturation' },
    { kind: 'explication', id: 'e-comparateur' },
    { kind: 'question', id: 'q-comparateur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-ao',
      titre: 'L’AO idéal et le régime linéaire',
      approches: [
        {
          titre: 'Deux entrées, une sortie',
          texte: 'L’amplificateur opérationnel (AO) a deux entrées, E⁺ (non inverseuse) et E⁻ (inverseuse), et une sortie. AO idéal :\n• les courants d’entrée sont nuls ;\n• la sortie ne peut pas dépasser ±Vsat (environ la tension d’alimentation).\n\nAvec une résistance reliant la sortie à E⁻ (réaction sur E⁻), il est en régime LINÉAIRE : V⁺ = V⁻.\n\nMontages :\n• inverseur : u_s = −(R₂/R₁) u_e ;\n• non inverseur : u_s = (1 + R₂/R₁) u_e ;\n• suiveur : u_s = u_e.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Inverseur avec R₁ = 1 kΩ, R₂ = 10 kΩ, u_e = 0,5 V : u_s = −10 × 0,5 = −5 V. Le signe − : la sortie est « retournée ».\n\nMais attention : si le calcul dépasse ±Vsat, la sortie reste bloquée à ±Vsat.',
        },
      ],
      exemple: { enonce: 'Non inverseur : R₁ = 2 kΩ, R₂ = 8 kΩ, u_e = 1 V. u_s ?', etapes: ['R₂/R₁ = 4.', 'u_s = (1 + 4) × 1 = 5 V.'] },
    },
    {
      id: 'e-comparateur',
      titre: 'Le comparateur : régime saturé',
      approches: [
        {
          titre: 'Sans réaction sur E⁻',
          texte: 'Tu as vu le régime linéaire (V⁺ = V⁻). Sans résistance de réaction (ou avec une réaction sur E⁺), l’AO est en régime SATURÉ. Il compare ses deux entrées :\n• si V⁺ > V⁻ : u_s = +Vsat ;\n• si V⁺ < V⁻ : u_s = −Vsat.\n\nC’est un comparateur : la sortie ne prend que deux valeurs. Utile pour un thermostat ou un détecteur de seuil.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le comparateur répond « oui » (+Vsat) ou « non » (−Vsat) à la question : V⁺ est-il plus grand que V⁻ ?',
        },
      ],
      exemple: { enonce: 'Vsat = 12 V, V⁺ = 3 V, V⁻ = 5 V (comparateur). u_s ?', etapes: ['V⁺ < V⁻.', 'u_s = −Vsat = −12 V.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les montages',
          texte: 'AO idéal : i⁺ = i⁻ = 0 ; −Vsat ≤ u_s ≤ +Vsat.\nRéaction sur E⁻ : linéaire, V⁺ = V⁻.\nInverseur : u_s = −(R₂/R₁) u_e. Non inverseur : u_s = (1 + R₂/R₁) u_e. Suiveur : u_s = u_e.\nComparateur : u_s = +Vsat si V⁺ > V⁻, −Vsat sinon.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un résultat au-delà de ±Vsat est impossible : la sortie sature.',
        },
      ],
      exemple: { enonce: 'Inverseur ×10, u_e = 2 V, Vsat = 12 V.', etapes: ['Calcul : −20 V.', 'Impossible : u_s = −12 V (saturation).'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe moins de l’inverseur',
      approches: [
        {
          titre: 'u_s = −(R₂/R₁) u_e',
          texte: 'Dans le montage inverseur, l’entrée arrive sur E⁻ : la sortie est de signe opposé à l’entrée. Avec u_e = 0,5 V et R₂/R₁ = 10, u_s = −5 V, pas +5 V. Le non-inverseur, lui, garde le signe et ajoute 1 au rapport.',
        },
        {
          titre: 'Repère',
          texte: 'Inverseur : « moins R₂ sur R₁ ». Non inverseur : « un plus R₂ sur R₁ ».',
        },
      ],
      exemple: { enonce: 'Inverseur, R₂/R₁ = 3, u_e = 2 V.', etapes: ['u_s = −6 V.'] },
    },
    {
      id: 'x-saturation',
      titre: 'La sortie ne dépasse pas Vsat',
      approches: [
        {
          titre: 'Une limite physique',
          texte: 'L’AO est alimenté, par exemple en ±15 V : sa sortie ne peut pas dépasser environ ±Vsat. Si la formule donne −20 V avec Vsat = 12 V, la sortie vaut en réalité −12 V : l’AO est saturé.',
        },
        {
          titre: 'Méthode',
          texte: 'Calculer avec la formule, puis comparer à ±Vsat.',
        },
      ],
      exemple: { enonce: 'Non-inverseur ×5, u_e = 4 V, Vsat = 14 V.', etapes: ['Calcul : 20 V.', 'u_s = +14 V.'] },
    },
  ],

  hypotheses: [
    { id: 'oubli-signe', erreurId: 'physique.electronique.inverseur-sans-signe', libelle: 'tu as peut-être oublié le signe moins du montage inverseur', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-inverseur'] },
    { id: 'depasse-vsat', erreurId: 'physique.electronique.sortie-au-dela-vsat', libelle: 'tu as peut-être donné une tension de sortie qui dépasse la tension de saturation', sondes: ['s-saturation'], explication: 'x-saturation', transferts: ['t-saturation'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-inverseur',
      accompagnement: { raisonnement: 'r-inverseur', guidage: ['g-rapport'], nouveauxCas: ['v-non-inverseur', 'v-inverseur'] },
      enonce: 'Montage inverseur : R₁ = 1 kΩ, R₂ = 10 kΩ, u_e = 0,5 V (Vsat = 15 V). Quelle est la tension de sortie u_s, en V ?',
      format: { kind: 'nombre', attendu: '-5' },
      evaluation: { niveau: 'application', situation: { capacite: 'montage-inverseur', contexte: 'gain10' } },
      indice: 'u_s = −(R₂/R₁) × u_e.',
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['oubli-signe'] }],
      pourquoiFaux: [
        { si: { valeur: '5' }, texte: 'La bonne valeur, mais il manque le signe : l’inverseur donne une sortie de signe opposé.' },
        { si: { valeur: '-0.05' }, texte: 'Tu as pris R₁/R₂. Le rapport est R₂/R₁ = 10.' },
      ],
      retourJuste: 'Oui : −10 × 0,5 = −5 V.',
      retourFaux: 'u_s = −(10/1) × 0,5 = −5 V.',
    },
    {
      id: 'q-non-inverseur',
      accompagnement: { nouveauxCas: ['v-saturation', 'v-non-inverseur'] },
      enonce: 'Montage non inverseur : R₁ = 2 kΩ, R₂ = 8 kΩ, u_e = 1 V (Vsat = 15 V). u_s, en V ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'montage-non-inverseur', contexte: 'gain5' } },
      indice: 'u_s = (1 + R₂/R₁) × u_e.',
      pourquoiFaux: [
        { si: { valeur: '4' }, texte: 'Il manque le « 1 + » : pour le non-inverseur, u_s = (1 + R₂/R₁) u_e.' },
        { si: { valeur: '-4' }, texte: 'C’est la formule de l’inverseur. Le non-inverseur garde le signe et ajoute 1.' },
      ],
      retourJuste: 'Oui : (1 + 4) × 1 = 5 V.',
      retourFaux: 'u_s = (1 + 8/2) × 1 = 5 V.',
    },
    {
      id: 'q-saturation',
      accompagnement: { nouveauxCas: ['v-comparateur', 'v-saturation'] },
      enonce: 'Montage inverseur de rapport R₂/R₁ = 10, avec u_e = 2 V. L’AO sature à ±12 V. Quelle est la tension de sortie réelle, en V ?',
      format: { kind: 'nombre', attendu: '-12' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'saturation', contexte: 'inverseur-sature' } },
      indice: 'Calcule −10 × 2, puis compare à −12 V.',
      diagnostics: [{ si: { valeur: '-20' }, hypotheses: ['depasse-vsat'] }, { si: { valeur: '20' }, hypotheses: ['depasse-vsat', 'oubli-signe'] }],
      pourquoiFaux: [
        { si: { valeur: '-20' }, texte: 'La formule donne −20 V, mais la sortie ne peut pas descendre sous −Vsat = −12 V.' },
        { si: { valeur: '12' }, texte: 'Le signe : l’inverseur donne une sortie négative pour une entrée positive, donc −12 V.' },
      ],
      retourJuste: 'Oui : −20 V est impossible, la sortie sature à −12 V.',
      retourFaux: 'Calcul : −20 V. Mais |u_s| ≤ 12 V : u_s = −12 V (saturation).',
    },
    {
      id: 'q-comparateur',
      accompagnement: { nouveauxCas: ['v-inverseur', 'v-comparateur'] },
      enonce: 'Un AO monté en comparateur (Vsat = 12 V) reçoit V⁺ = 3 V et V⁻ = 5 V. Quelle est sa tension de sortie, en V ?',
      format: { kind: 'nombre', attendu: '-12' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparateur', contexte: '3-5' } },
      indice: 'V⁺ > V⁻ → +Vsat ; V⁺ < V⁻ → −Vsat.',
      pourquoiFaux: [
        { si: { valeur: '12' }, texte: 'V⁺ = 3 V est plus petit que V⁻ = 5 V : la sortie vaut −Vsat.' },
        { si: { valeur: '-2' }, texte: 'Un comparateur ne calcule pas la différence : il sort +Vsat ou −Vsat.' },
      ],
      retourJuste: 'Oui : V⁺ < V⁻, donc −12 V.',
      retourFaux: 'V⁺ < V⁻ : u_s = −Vsat = −12 V.',
    },

    // ─── Variantes ───
    {
      id: 'v-inverseur',
      accompagnement: { nouveauxCas: ['v-non-inverseur', 't-inverseur'] },
      enonce: 'Inverseur : R₁ = 2 kΩ, R₂ = 6 kΩ, u_e = 2 V (Vsat = 15 V). u_s, en V ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'montage-inverseur', contexte: 'gain3' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['oubli-signe'] }],
      retourJuste: 'Oui : −3 × 2 = −6 V.',
      retourFaux: 'u_s = −(6/2) × 2 = −6 V.',
    },
    {
      id: 'v-non-inverseur',
      accompagnement: { nouveauxCas: ['v-saturation', 'v-comparateur'] },
      enonce: 'Non inverseur : R₁ = 1 kΩ, R₂ = 2 kΩ, u_e = 2 V (Vsat = 15 V). u_s, en V ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'montage-non-inverseur', contexte: 'gain3' } },
      retourJuste: 'Oui : (1 + 2) × 2 = 6 V.',
      retourFaux: 'u_s = (1 + 2/1) × 2 = 6 V.',
    },
    {
      id: 'v-saturation',
      accompagnement: { nouveauxCas: ['v-comparateur', 't-saturation'] },
      enonce: 'Non inverseur de gain 5, u_e = 4 V, Vsat = 14 V. Sortie réelle, en V ?',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'saturation', contexte: 'non-inverseur-sature' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['depasse-vsat'] }],
      retourJuste: 'Oui : 20 V est impossible, sortie à +14 V.',
      retourFaux: 'Calcul : 20 V > 14 V : la sortie sature à +14 V.',
    },
    {
      id: 'v-comparateur',
      accompagnement: { nouveauxCas: ['v-inverseur', 'v-non-inverseur'] },
      enonce: 'Comparateur (Vsat = 15 V) : V⁺ = 4 V, V⁻ = 2,5 V. Sortie, en V ?',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparateur', contexte: '4-2.5' } },
      retourJuste: 'Oui : V⁺ > V⁻.',
      retourFaux: 'V⁺ > V⁻ : u_s = +Vsat = 15 V.',
    },

    // ─── Transferts ───
    {
      id: 't-inverseur',
      enonce: 'Un micro donne u_e = 0,1 V à un inverseur de rapport R₂/R₁ = 20 (Vsat = 15 V). Tension de sortie, en V ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'montage-inverseur', contexte: 'micro' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['oubli-signe'] }],
      retourJuste: 'Oui : −20 × 0,1 = −2 V.',
      retourFaux: 'u_s = −20 × 0,1 = −2 V.',
    },
    {
      id: 't-saturation',
      enonce: 'Un amplificateur non inverseur de gain 10 reçoit 3 V ; il est alimenté pour saturer à ±13 V. Tension de sortie, en V ?',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'saturation', contexte: 'alimentation' } },
      diagnostics: [{ si: { valeur: '30' }, hypotheses: ['depasse-vsat'] }],
      retourJuste: 'Oui : saturation à +13 V.',
      retourFaux: '30 V dépasserait Vsat : la sortie vaut +13 V.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'Dans un montage inverseur, une entrée positive donne une sortie :',
      format: { kind: 'choix', choix: ['négative', 'positive'], bonne: 0 },
      sonde: { hypothese: 'oubli-signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Négative : u_s = −(R₂/R₁) u_e.',
    },
    {
      id: 's-saturation',
      enonce: 'La sortie d’un AO saturant à ±12 V peut-elle valoir 20 V ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'depasse-vsat', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle est limitée à ±12 V.',
      retourFaux: 'Non : |u_s| ≤ Vsat.',
    },

    // ─── Appui ───
    {
      id: 'r-inverseur',
      appui: 'raisonnement',
      enonce: 'Quelle formule donne la sortie d’un montage inverseur en régime linéaire ?',
      format: { kind: 'choix', choix: ['u_s = −(R₂/R₁) u_e', 'u_s = (R₂/R₁) u_e', 'u_s = (1 + R₂/R₁) u_e', 'u_s = −(R₁/R₂) u_e'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signal arrive sur l’entrée inverseuse : il faut un signe −.' },
        { si: { choix: 2 }, texte: 'C’est la formule du non-inverseur.' },
        { si: { choix: 3 }, texte: 'C’est R₂ (réaction) sur R₁ (entrée), pas l’inverse.' },
      ],
      retourJuste: 'Exact. Pourquoi : V⁻ = V⁺ = 0 et le même courant traverse R₁ et R₂ (courant d’entrée nul).',
      retourFaux: 'Inverseur : u_s = −(R₂/R₁) u_e.',
    },
    {
      id: 'g-rapport',
      appui: 'guidage',
      enonce: 'R₂ = 10 kΩ, R₁ = 1 kΩ. Combien vaut R₂/R₁ ?',
      format: { kind: 'nombre', attendu: '10' },
      pourquoiFaux: [{ si: { valeur: '0.1' }, texte: 'C’est R₁/R₂. On divise R₂ par R₁.' }],
      retourJuste: 'Exact : 10. Donc u_s = −10 × 0,5 = −5 V.',
      retourFaux: '10 / 1 = 10. Donc u_s = −10 × 0,5 = −5 V.',
    },
  ],
};
