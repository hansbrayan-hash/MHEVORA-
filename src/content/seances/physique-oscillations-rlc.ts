import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Oscillations électriques, sous-chapitre « oscillations amorties d'un circuit RLC série ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le circuit LC (séance précédente) et l'amortissement mécanique (régimes pseudo-périodique et apériodique).
 */

export const SEANCE_PHYSIQUE_OSCILLATIONS_RLC: Seance = {
  id: 'seance-physique-oscillations-rlc',
  titre: 'Les oscillations amorties d’un circuit RLC',
  subjectId: 'physique',
  objectif: 'Expliquer que la résistance dissipe l’énergie par effet Joule, reconnaître les régimes pseudo-périodique et apériodique selon R, et savoir que la pseudo-période est proche de T₀.',
  objectifs: [
    'Savoir que l’énergie est dissipée dans la résistance (effet Joule).',
    'Reconnaître les régimes selon la valeur de R.',
    'Savoir que la pseudo-période est proche de T₀ = 2π√(LC).',
    'Savoir comment on entretient les oscillations.',
  ],
  chapterId: 'oscillations-electriques',
  notions: ['circuit-lc'],
  competencyId: 'physique.rlc.resonance',
  sousChapitre: 'physique/oscillations-electriques/oscillations-amorties-rlc-serie',
  review: 'pending',
  variantes: {
    'q-dissipation': ['v-dissipation'],
    'q-regimes': ['v-regimes'],
    'q-pseudo': ['v-pseudo'],
    'q-entretien': ['v-entretien'],
  },
  limite: 'Étude qualitative des régimes et calcul approché de la pseudo-période ; l’équation n’est pas résolue ici.',

  deroule: [
    { kind: 'explication', id: 'e-amorti' },
    { kind: 'question', id: 'q-dissipation' },
    { kind: 'question', id: 'q-regimes' },
    { kind: 'question', id: 'q-pseudo' },
    { kind: 'explication', id: 'e-entretien' },
    { kind: 'question', id: 'q-entretien' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-amorti',
      titre: 'La résistance « freine » les oscillations',
      approches: [
        {
          titre: 'Comme les frottements',
          texte: 'Tu connais le circuit LC idéal (l’énergie se conserve) et les oscillateurs mécaniques amortis par les frottements. Dans un vrai circuit, il y a une résistance R (fils, bobine). Elle chauffe : c’est l’effet Joule, et l’énergie du circuit diminue.\n\nL’équation devient : L q″ + R q′ + q/C = 0.\n\nSelon R :\n• R faible : régime pseudo-périodique (oscillations dont l’amplitude diminue), pseudo-période T ≈ T₀ = 2π√(LC) ;\n• R grand : régime apériodique (pas d’oscillation, retour à zéro).',
        },
        {
          titre: 'Plus simplement',
          texte: 'R joue le rôle des frottements. Petite R : ça oscille encore un moment. Grande R : ça n’oscille plus du tout.\n\nL’énergie perdue part en chaleur dans R, pas dans L ni dans C.',
        },
      ],
      exemple: { enonce: 'L = 0,1 H, C = 10 µF, R = 10 Ω (faible). Pseudo-période ?', etapes: ['R faible : régime pseudo-périodique.', 'T ≈ T₀ = 2π√(10⁻⁶) = 2π × 10⁻³ ≈ 6,3 ms.'] },
    },
    {
      id: 'e-entretien',
      titre: 'Entretenir les oscillations',
      approches: [
        {
          titre: 'Compenser les pertes',
          texte: 'Tu as vu que R fait perdre de l’énergie à chaque oscillation. Pour obtenir des oscillations qui durent (horloges à quartz, émetteurs radio), on ajoute un dispositif d’entretien (un montage électronique qui se comporte comme une « résistance négative »). Il fournit à chaque instant l’énergie perdue par effet Joule.\n\nLes oscillations sont alors sinusoïdales, de période T₀ = 2π√(LC).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme pousser une balançoire juste assez pour compenser les frottements : elle garde la même amplitude.',
        },
      ],
      exemple: { enonce: 'Un oscillateur entretenu avec L = 0,1 H, C = 10 µF.', etapes: ['Pertes compensées.', 'Oscillations sinusoïdales de période T₀ ≈ 6,3 ms.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'L q″ + R q′ + q/C = 0.\nR dissipe l’énergie par effet Joule.\nR faible : pseudo-périodique, T ≈ T₀ = 2π√(LC). R grand : apériodique.\nEntretien : un dispositif compense les pertes ; oscillations de période T₀.',
        },
        {
          titre: 'Analogie',
          texte: 'R ↔ frottements. Pseudo-périodique et apériodique : mêmes noms qu’en mécanique.',
        },
      ],
      exemple: { enonce: 'On augmente beaucoup R.', etapes: ['L’amortissement augmente.', 'On passe au régime apériodique.'] },
    },
    {
      id: 'x-joule',
      titre: 'L’énergie se perd dans R',
      approches: [
        {
          titre: 'Effet Joule',
          texte: 'Une bobine idéale et un condensateur stockent l’énergie, sans la perdre. Seule la résistance la transforme en chaleur (P = R i²). C’est pour cela que l’amplitude diminue.',
        },
        {
          titre: 'Repère',
          texte: 'Sans R (circuit LC idéal), les oscillations dureraient indéfiniment.',
        },
      ],
      exemple: { enonce: 'R = 0 (idéal).', etapes: ['Aucune perte.', 'Oscillations sans fin.'] },
    },
    {
      id: 'x-regime',
      titre: 'Plus de R, moins d’oscillations',
      approches: [
        {
          titre: 'R freine',
          texte: 'R est l’analogue des frottements. Quand R augmente, l’amortissement augmente : les oscillations disparaissent plus vite, puis plus du tout (régime apériodique). Augmenter R ne crée jamais plus d’oscillations.',
        },
        {
          titre: 'Image',
          texte: 'Un pendule dans l’air oscille longtemps ; dans le miel, il n’oscille plus.',
        },
      ],
      exemple: { enonce: 'R = 5 Ω puis R = 2000 Ω.', etapes: ['5 Ω : pseudo-périodique.', '2000 Ω : apériodique.'] },
    },
  ],

  hypotheses: [
    { id: 'perte-lc', erreurId: 'physique.oscillations.dissipation-hors-resistance', libelle: 'tu penses peut-être que l’énergie se perd dans la bobine ou le condensateur, plutôt que dans la résistance', sondes: ['s-joule'], explication: 'x-joule', transferts: ['t-dissipation'] },
    { id: 'r-oscille', erreurId: 'physique.oscillations.resistance-regime-inverse', libelle: 'tu as peut-être inversé l’effet de R : une grande résistance amortit plus, elle ne fait pas osciller davantage', sondes: ['s-regime'], explication: 'x-regime', transferts: ['t-regimes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-dissipation',
      accompagnement: { nouveauxCas: ['v-regimes', 'v-dissipation'] },
      enonce: 'Dans un circuit RLC série, l’amplitude des oscillations diminue. Où l’énergie est-elle perdue ?',
      format: { kind: 'choix', choix: ['Dans la résistance, sous forme de chaleur (effet Joule)', 'Dans le condensateur, qui se vide', 'Dans la bobine, qui l’absorbe', 'Elle disparaît sans aller nulle part'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dissipation-joule', contexte: 'rlc' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['perte-lc'] }, { si: { choix: 2 }, hypotheses: ['perte-lc'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le condensateur stocke puis rend l’énergie à chaque oscillation ; il ne la perd pas.' },
        { si: { choix: 2 }, texte: 'Une bobine idéale stocke l’énergie (½ L i²) et la rend ; c’est la résistance qui chauffe.' },
        { si: { choix: 3 }, texte: 'L’énergie se conserve toujours : elle se transforme en chaleur dans R.' },
      ],
      retourJuste: 'Oui : effet Joule dans R.',
      retourFaux: 'C et L stockent et rendent l’énergie ; R la transforme en chaleur (effet Joule).',
    },
    {
      id: 'q-regimes',
      accompagnement: { nouveauxCas: ['v-pseudo', 'v-regimes'] },
      enonce: 'Même bobine et même condensateur. Range chaque valeur de R selon le régime obtenu.',
      format: {
        kind: 'classement',
        elements: ['R = 5 Ω', 'R = 5000 Ω'],
        categories: [{ id: 'pseudo', label: 'Pseudo-périodique' }, { id: 'aperiodique', label: 'Apériodique' }],
        attendu: ['pseudo', 'aperiodique'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-selon-r', contexte: 'deux-r' } },
      diagnostics: [{ si: { element: 1, categorie: 'pseudo' }, hypotheses: ['r-oscille'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'pseudo' }, texte: 'Une grande résistance amortit beaucoup : les oscillations n’ont pas le temps d’apparaître.' },
        { si: { element: 0, categorie: 'aperiodique' }, texte: 'Une petite résistance freine peu : le circuit oscille encore.' },
      ],
      retourJuste: 'Oui : petite R → oscillations ; grande R → apériodique.',
      retourFaux: 'R faible : pseudo-périodique. R grande : apériodique.',
    },
    {
      id: 'q-pseudo',
      accompagnement: { raisonnement: 'r-pseudo', guidage: ['g-lc'], nouveauxCas: ['v-entretien', 'v-pseudo'] },
      enonce: 'Un circuit RLC faiblement amorti : L = 0,1 H, C = 10 µF. Sa pseudo-période vaut environ ? × 10⁻³ s. Donne le nombre à 0,01 près.',
      format: { kind: 'nombre', attendu: '6.28', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'pseudo-periode', contexte: '0.1H-10uF' } },
      indice: 'Faible amortissement : T ≈ T₀ = 2π√(LC).',
      retourJuste: 'Oui : T ≈ 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
      retourFaux: 'T ≈ T₀ = 2π√(LC) = 2π√(10⁻⁶) = 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
    },
    {
      id: 'q-entretien',
      accompagnement: { nouveauxCas: ['v-dissipation', 'v-entretien'] },
      enonce: 'À quoi sert le dispositif d’entretien ajouté à un circuit RLC ?',
      format: { kind: 'choix', choix: ['À fournir l’énergie perdue par effet Joule, pour garder une amplitude constante', 'À augmenter la période', 'À supprimer la bobine', 'À augmenter la résistance'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'entretien', contexte: 'role' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La période reste T₀ = 2π√(LC) ; l’entretien agit sur l’amplitude.' },
        { si: { choix: 2 }, texte: 'Sans bobine, il n’y aurait plus d’oscillations.' },
        { si: { choix: 3 }, texte: 'Augmenter R amortirait plus. L’entretien compense au contraire les pertes.' },
      ],
      retourJuste: 'Oui : il compense les pertes.',
      retourFaux: 'Le dispositif d’entretien compense l’énergie dissipée dans R : l’amplitude reste constante.',
    },

    // ─── Variantes ───
    {
      id: 'v-dissipation',
      accompagnement: { nouveauxCas: ['v-regimes', 't-dissipation'] },
      enonce: 'Dans un circuit LC parfaitement idéal (R = 0), les oscillations :',
      format: { kind: 'choix', choix: ['dureraient indéfiniment', 's’arrêteraient tout de suite', 'diminueraient lentement', 'augmenteraient'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dissipation-joule', contexte: 'ideal' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['perte-lc'] }],
      retourJuste: 'Oui : aucune perte sans résistance.',
      retourFaux: 'Sans R, aucune énergie n’est dissipée : les oscillations ne s’arrêtent pas.',
    },
    {
      id: 'v-regimes',
      accompagnement: { nouveauxCas: ['v-pseudo', 't-regimes'] },
      enonce: 'On augmente progressivement R dans un circuit RLC qui oscillait. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Les oscillations s’amortissent de plus en plus, puis disparaissent', 'Les oscillations deviennent plus grandes', 'La période diminue fortement', 'Rien ne change'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-selon-r', contexte: 'r-augmente' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['r-oscille'] }],
      retourJuste: 'Oui : plus de R, plus d’amortissement.',
      retourFaux: 'R augmente → amortissement plus fort → passage au régime apériodique.',
    },
    {
      id: 'v-pseudo',
      accompagnement: { nouveauxCas: ['v-entretien', 'v-dissipation'] },
      enonce: 'Circuit RLC faiblement amorti : L = 0,4 H, C = 2,5 µF. Pseudo-période ≈ ? × 10⁻³ s, à 0,01 près.',
      format: { kind: 'nombre', attendu: '6.28', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'pseudo-periode', contexte: '0.4H-2.5uF' } },
      retourJuste: 'Oui : LC = 10⁻⁶, T ≈ 6,28 × 10⁻³ s.',
      retourFaux: 'LC = 10⁻⁶ ; T ≈ 2π × 10⁻³ ≈ 6,28 × 10⁻³ s.',
    },
    {
      id: 'v-entretien',
      accompagnement: { nouveauxCas: ['v-dissipation', 'v-regimes'] },
      enonce: 'Un oscillateur entretenu (L = 0,1 H, C = 10 µF) produit des oscillations de quelle forme ?',
      format: { kind: 'choix', choix: ['Sinusoïdales, d’amplitude constante', 'Amorties', 'Sans oscillation', 'Croissantes sans limite'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'entretien', contexte: 'forme' } },
      retourJuste: 'Oui.',
      retourFaux: 'Pertes compensées : oscillations sinusoïdales d’amplitude constante, de période T₀.',
    },

    // ─── Transferts ───
    {
      id: 't-dissipation',
      enonce: 'Après quelques oscillations dans un circuit RLC, on constate qu’un des composants est légèrement chaud. Lequel ?',
      format: { kind: 'choix', choix: ['La résistance', 'Le condensateur idéal', 'La bobine idéale (sans résistance)', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dissipation-joule', contexte: 'chaleur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['perte-lc'] }, { si: { choix: 2 }, hypotheses: ['perte-lc'] }],
      retourJuste: 'Oui : effet Joule.',
      retourFaux: 'C’est la résistance qui chauffe : l’énergie perdue s’y transforme en chaleur.',
    },
    {
      id: 't-regimes',
      enonce: 'Pour qu’un circuit RLC revienne à zéro le plus vite possible sans osciller (comme un appareil de mesure), on choisit une résistance :',
      format: { kind: 'choix', choix: ['assez grande', 'la plus petite possible', 'nulle', 'négative'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-selon-r', contexte: 'appareil' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['r-oscille'] }],
      retourJuste: 'Oui : une R assez grande empêche les oscillations.',
      retourFaux: 'Une petite R laisse osciller ; il faut une R assez grande pour éviter les oscillations.',
    },

    // ─── Sondes ───
    {
      id: 's-joule',
      enonce: 'Quel composant transforme l’énergie électrique en chaleur ?',
      format: { kind: 'choix', choix: ['La résistance', 'Le condensateur'], bonne: 0 },
      sonde: { hypothese: 'perte-lc', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La résistance (effet Joule).',
    },
    {
      id: 's-regime',
      enonce: 'Si on augmente R, l’amortissement :',
      format: { kind: 'choix', choix: ['augmente', 'diminue'], bonne: 0 },
      sonde: { hypothese: 'r-oscille', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il augmente : R joue le rôle des frottements.',
    },

    // ─── Appui ───
    {
      id: 'r-pseudo',
      appui: 'raisonnement',
      enonce: 'Pour un faible amortissement, à quoi la pseudo-période est-elle à peu près égale ?',
      format: { kind: 'choix', choix: ['À la période propre T₀ = 2π√(LC)', 'À R × C', 'À L / R', 'À zéro'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'R C est la constante de temps d’une charge, pas la durée d’une oscillation.' },
        { si: { choix: 2 }, texte: 'L / R est la constante de temps d’un RL, pas une période d’oscillation.' },
        { si: { choix: 3 }, texte: 'Les oscillations existent : leur durée n’est pas nulle.' },
      ],
      retourJuste: 'Exact. Pourquoi : une petite R ralentit à peine les oscillations, qui gardent presque le rythme du LC.',
      retourFaux: 'Faible amortissement : T ≈ T₀ = 2π√(LC).',
    },
    {
      id: 'g-lc',
      appui: 'guidage',
      enonce: 'L = 0,1 H, C = 10 × 10⁻⁶ F. LC = 10^? Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-6' },
      pourquoiFaux: [{ si: { valeur: '-5' }, texte: '10 × 10⁻⁶ = 10⁻⁵, puis × 0,1 = 10⁻⁶.' }],
      retourJuste: 'Exact : LC = 10⁻⁶, √(LC) = 10⁻³, T ≈ 2π × 10⁻³ s.',
      retourFaux: 'LC = 0,1 × 10⁻⁵ = 10⁻⁶ ; √(LC) = 10⁻³ ; T ≈ 2π × 10⁻³ s.',
    },
  ],
};
