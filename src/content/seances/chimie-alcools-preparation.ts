import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Alcools, sous-chapitre « préparation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : les alcènes (double liaison C=C) et la nomenclature des alcools.
 */

export const SEANCE_CHIMIE_ALCOOLS_PREPARATION: Seance = {
  id: 'seance-chimie-alcools-preparation',
  titre: 'Préparer un alcool',
  subjectId: 'chimie',
  objectif: 'Écrire l’hydratation d’un alcène (addition de H₂O en milieu acide), appliquer la règle de Markovnikov pour un alcène dissymétrique et connaître la fermentation alcoolique.',
  objectifs: [
    'Écrire l’équation de l’hydratation d’un alcène.',
    'Savoir que l’hydratation ajoute H et OH, donc toute une molécule d’eau.',
    'Prévoir le produit majoritaire avec la règle de Markovnikov.',
    'Connaître la fermentation alcoolique des sucres.',
  ],
  chapterId: 'alcools',
  notions: ['alcools'],
  competencyId: 'chimie.alcools.oxydation',
  sousChapitre: 'chimie/alcools/preparation',
  review: 'pending',
  variantes: {
    'q-ethene': ['v-ethene'],
    'q-markov': ['v-markov'],
    'q-formule': ['v-formule'],
    'q-fermentation': ['v-fermentation'],
  },
  limite: 'Le mécanisme de l’addition (carbocation) n’est pas étudié ; on retient la règle.',

  deroule: [
    { kind: 'explication', id: 'e-hydratation' },
    { kind: 'question', id: 'q-ethene' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'explication', id: 'e-markov' },
    { kind: 'question', id: 'q-markov' },
    { kind: 'question', id: 'q-fermentation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-hydratation',
      titre: 'Ajouter de l’eau sur une double liaison',
      approches: [
        {
          titre: 'L’hydratation d’un alcène',
          texte: 'Tu connais les alcènes, qui ont une double liaison C=C, et tu sais nommer les alcools. En présence d’acide sulfurique (catalyseur), un alcène FIXE une molécule d’eau : la double liaison s’ouvre, un carbone reçoit un H, l’autre reçoit un OH.\n\nCH₂=CH₂ + H₂O → CH₃–CH₂OH (éthanol)\n\nToute la molécule H₂O est ajoutée : la formule brute de l’alcool est celle de l’alcène plus H₂O. CₙH₂ₙ + H₂O → CₙH₂ₙ₊₂O.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Éthène C₂H₄ + H₂O → C₂H₆O (éthanol).\nPropène C₃H₆ + H₂O → C₃H₈O.\n\nOn ajoute 2 H et 1 O à la formule de l’alcène.',
        },
      ],
      exemple: { enonce: 'But-2-ène CH₃–CH=CH–CH₃ + H₂O.', etapes: ['Un carbone de la double liaison reçoit H, l’autre OH.', 'Produit : CH₃–CH(OH)–CH₂–CH₃, le butan-2-ol.'] },
    },
    {
      id: 'e-markov',
      titre: 'Où va le OH ?',
      approches: [
        {
          titre: 'La règle de Markovnikov',
          texte: 'Tu sais qu’un carbone reçoit H et l’autre OH. Si l’alcène est DISSYMÉTRIQUE (ses deux carbones ne portent pas le même nombre d’hydrogènes), deux alcools sont possibles. La règle de Markovnikov dit que le OH se fixe SURTOUT sur le carbone le PLUS SUBSTITUÉ (celui qui porte le moins d’hydrogènes).\n\nPropène CH₂=CH–CH₃ + H₂O → produit majoritaire : CH₃–CH(OH)–CH₃ (propan-2-ol) ; minoritaire : propan-1-ol.\n\nL’éthanol est aussi produit par FERMENTATION des sucres, sous l’action de levures (vin de palme, bière).',
        },
        {
          titre: 'Plus simplement',
          texte: '« On ne prête qu’aux riches » : le H va sur le carbone qui a déjà le plus de H ; le OH va sur l’autre.',
        },
      ],
      exemple: { enonce: '2-méthylpropène (CH₃)₂C=CH₂ + H₂O.', etapes: ['Carbone le plus substitué : (CH₃)₂C.', 'Majoritaire : (CH₃)₃C–OH, le 2-méthylpropan-2-ol.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Alcène + H₂O (acide) → alcool. CₙH₂ₙ + H₂O → CₙH₂ₙ₊₂O.\nAlcène dissymétrique : OH surtout sur le carbone le plus substitué (Markovnikov).\nFermentation : sucres + levures → éthanol (+ CO₂).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Compte les atomes : l’alcool a exactement un O et deux H de plus que l’alcène.',
        },
      ],
      exemple: { enonce: 'Éthène.', etapes: ['Éthanol.'] },
    },
    {
      id: 'x-markov',
      titre: 'Le OH sur le carbone le plus substitué',
      approches: [
        {
          titre: 'Repérer le bon carbone',
          texte: 'Dans le propène CH₂=CH–CH₃, le carbone CH₂ porte 2 H, le carbone CH porte 1 H : il est plus substitué. Le OH va majoritairement sur lui. On obtient le propan-2-ol, pas le propan-1-ol.',
        },
        {
          titre: 'Repère',
          texte: 'Le H va là où il y a déjà le plus de H.',
        },
      ],
      exemple: { enonce: 'But-1-ène CH₂=CH–CH₂–CH₃.', etapes: ['OH sur le carbone CH.', 'Butan-2-ol majoritaire.'] },
    },
    {
      id: 'x-formule',
      titre: 'Toute la molécule d’eau',
      approches: [
        {
          titre: 'H d’un côté, OH de l’autre',
          texte: 'L’hydratation n’ajoute pas seulement OH : elle ajoute H₂O, c’est-à-dire un H sur un carbone et un OH sur l’autre. La formule brute gagne donc 2 H et 1 O. Éthène C₂H₄ → éthanol C₂H₆O, et non C₂H₅O.',
        },
        {
          titre: 'Contrôle',
          texte: 'Un alcool saturé a la formule CₙH₂ₙ₊₂O.',
        },
      ],
      exemple: { enonce: 'Pentène C₅H₁₀ + H₂O.', etapes: ['C₅H₁₂O.'] },
    },
  ],

  hypotheses: [
    { id: 'markov-inverse', erreurId: 'chimie.alcools.markovnikov-inverse', libelle: 'tu as peut-être placé le OH sur le carbone le moins substitué', sondes: ['s-markov'], explication: 'x-markov', transferts: ['t-markov'] },
    { id: 'oh-seul', erreurId: 'chimie.alcools.hydratation-oh-seul', libelle: 'tu as peut-être ajouté seulement OH, en oubliant l’autre hydrogène de l’eau', sondes: ['s-formule'], explication: 'x-formule', transferts: ['t-formule'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ethene',
      accompagnement: { nouveauxCas: ['v-formule', 'v-ethene'] },
      enonce: 'Quel produit donne l’hydratation de l’éthène CH₂=CH₂ en milieu acide ?',
      format: { kind: 'choix', choix: ['L’éthanol CH₃–CH₂OH', 'Le méthanol CH₃OH', 'L’éthane CH₃–CH₃', 'L’acide éthanoïque'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'hydratation', contexte: 'ethene' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La chaîne carbonée est conservée : 2 carbones, donc éthanol.' },
        { si: { choix: 2 }, texte: 'L’éthane s’obtiendrait en ajoutant H₂, pas H₂O.' },
        { si: { choix: 3 }, texte: 'Un acide s’obtient par oxydation, pas par hydratation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'CH₂=CH₂ + H₂O → CH₃–CH₂OH (éthanol).',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-markov', 'v-formule'] },
      enonce: 'Le but-1-ène C₄H₈ est hydraté. L’alcool obtenu a pour formule C₄HₓO. Combien vaut x ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'formule-hydratation', contexte: 'butene' } },
      indice: 'On ajoute une molécule H₂O entière.',
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['oh-seul'] }],
      pourquoiFaux: [
        { si: { valeur: '9' }, texte: 'Tu as ajouté seulement OH. L’eau apporte aussi un H sur l’autre carbone : 8 + 2 = 10.' },
        { si: { valeur: '8' }, texte: 'L’eau apporte 2 H : 8 + 2 = 10.' },
      ],
      retourJuste: 'Oui : C₄H₁₀O.',
      retourFaux: 'C₄H₈ + H₂O → C₄H₁₀O.',
    },
    {
      id: 'q-markov',
      accompagnement: { raisonnement: 'r-markov', guidage: ['g-substitue'], nouveauxCas: ['v-fermentation', 'v-markov'] },
      enonce: 'On hydrate le propène CH₂=CH–CH₃. Quel est le produit majoritaire ?',
      format: { kind: 'choix', choix: ['Le propan-2-ol CH₃–CH(OH)–CH₃', 'Le propan-1-ol CH₃–CH₂–CH₂OH', 'Le propane', 'Les deux en quantités égales'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'markovnikov', contexte: 'propene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['markov-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le OH va surtout sur le carbone le plus substitué (CH, qui a moins de H) : propan-2-ol.' },
        { si: { choix: 2 }, texte: 'L’hydratation ajoute H₂O, pas H₂.' },
        { si: { choix: 3 }, texte: 'La règle de Markovnikov favorise nettement un des deux produits.' },
      ],
      retourJuste: 'Oui : règle de Markovnikov.',
      retourFaux: 'OH sur le carbone le plus substitué (CH) : propan-2-ol majoritaire.',
    },
    {
      id: 'q-fermentation',
      accompagnement: { nouveauxCas: ['v-ethene', 'v-fermentation'] },
      enonce: 'Dans la fabrication traditionnelle du vin de palme, l’éthanol provient :',
      format: { kind: 'choix', choix: ['de la fermentation des sucres par des levures', 'de l’hydratation de l’éthène', 'de l’oxydation du sucre par l’air', 'de la distillation de l’eau'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fermentation', contexte: 'vin-de-palme' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’hydratation de l’éthène est un procédé industriel, pas naturel.' },
        { si: { choix: 2 }, texte: 'La fermentation alcoolique se fait sans oxygène, par des levures.' },
        { si: { choix: 3 }, texte: 'L’eau ne contient pas de carbone : elle ne peut pas donner d’éthanol.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les levures transforment les sucres de la sève en éthanol : c’est la fermentation.',
    },

    // ─── Variantes ───
    {
      id: 'v-ethene',
      accompagnement: { nouveauxCas: ['v-formule', 'v-markov'] },
      enonce: 'Pour hydrater un alcène, on ajoute de l’eau en présence de :',
      format: { kind: 'choix', choix: ['acide sulfurique (catalyseur)', 'sodium', 'dichromate de potassium', 'lumière seulement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'hydratation', contexte: 'catalyseur' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’hydratation se fait en milieu acide (acide sulfurique).',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-markov', 't-formule'] },
      enonce: 'Le propène C₃H₆ est hydraté. Combien d’atomes d’hydrogène possède l’alcool obtenu ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'formule-hydratation', contexte: 'propene' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['oh-seul'] }],
      retourJuste: 'Oui : C₃H₈O.',
      retourFaux: '6 + 2 = 8 : C₃H₈O.',
    },
    {
      id: 'v-markov',
      accompagnement: { nouveauxCas: ['v-fermentation', 'v-ethene'] },
      enonce: 'Hydratation du 2-méthylpropène (CH₃)₂C=CH₂. Produit majoritaire ?',
      format: { kind: 'choix', choix: ['2-méthylpropan-2-ol (CH₃)₃C–OH', '2-méthylpropan-1-ol (CH₃)₂CH–CH₂OH', 'butan-1-ol', 'aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'markovnikov', contexte: 'methylpropene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['markov-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'OH sur le carbone le plus substitué (CH₃)₂C : 2-méthylpropan-2-ol.',
    },
    {
      id: 'v-fermentation',
      accompagnement: { nouveauxCas: ['v-ethene', 'v-formule'] },
      enonce: 'Quel gaz se dégage pendant la fermentation alcoolique (bulles dans le vin de palme) ?',
      format: { kind: 'choix', choix: ['Le dioxyde de carbone CO₂', 'Le dihydrogène H₂', 'Le dioxygène O₂', 'Le diazote N₂'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fermentation', contexte: 'gaz' } },
      retourJuste: 'Oui : sucre → éthanol + CO₂.',
      retourFaux: 'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ : c’est du CO₂.',
    },

    // ─── Transferts ───
    {
      id: 't-markov',
      enonce: 'Un industriel hydrate le but-1-ène CH₂=CH–CH₂–CH₃. Quel alcool obtient-il majoritairement ?',
      format: { kind: 'choix', choix: ['Le butan-2-ol', 'Le butan-1-ol', 'Le 2-méthylpropan-2-ol', 'Le butanal'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'markovnikov', contexte: 'butene-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['markov-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'OH sur le carbone CH (le plus substitué) : butan-2-ol.',
    },
    {
      id: 't-formule',
      enonce: 'L’hexène C₆H₁₂ est hydraté. Combien d’atomes d’hydrogène possède l’hexanol obtenu ?',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'application', situation: { capacite: 'formule-hydratation', contexte: 'hexene' } },
      diagnostics: [{ si: { valeur: '13' }, hypotheses: ['oh-seul'] }],
      retourJuste: 'Oui : C₆H₁₄O.',
      retourFaux: '12 + 2 = 14.',
    },

    // ─── Sondes ───
    {
      id: 's-markov',
      enonce: 'Lors de l’hydratation d’un alcène dissymétrique, le OH se fixe surtout sur le carbone :',
      format: { kind: 'choix', choix: ['le plus substitué', 'le moins substitué'], bonne: 0 },
      sonde: { hypothese: 'markov-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le plus substitué.',
    },
    {
      id: 's-formule',
      enonce: 'L’hydratation ajoute à l’alcène :',
      format: { kind: 'choix', choix: ['H et OH (une molécule d’eau)', 'seulement OH'], bonne: 0 },
      sonde: { hypothese: 'oh-seul', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une molécule d’eau entière : H et OH.',
    },

    // ─── Appui ───
    {
      id: 'r-markov',
      appui: 'raisonnement',
      enonce: 'Dans le propène CH₂=CH–CH₃, quel carbone de la double liaison est le plus substitué ?',
      format: { kind: 'choix', choix: ['Le carbone CH (lié à CH₃)', 'Le carbone CH₂', 'Ils sont pareils', 'Le carbone du CH₃'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['markov-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'CH₂ porte deux H : il est le MOINS substitué.' },
        { si: { choix: 2 }, texte: 'CH₂ porte 2 H, CH en porte 1 : ils sont différents.' },
        { si: { choix: 3 }, texte: 'Le CH₃ ne fait pas partie de la double liaison.' },
      ],
      retourJuste: 'Exact. Le OH s’y fixe : on obtient le propan-2-ol.',
      retourFaux: 'Le CH (un seul H) est le plus substitué : il reçoit le OH.',
    },
    {
      id: 'g-substitue',
      appui: 'guidage',
      enonce: 'Le OH se fixe sur le carbone CH, qui est le carbone n° 2 de la chaîne. Comment s’appelle l’alcool ?',
      format: { kind: 'choix', choix: ['Propan-2-ol', 'Propan-1-ol', 'Éthanol'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le OH est sur le carbone 2, pas en bout de chaîne.' },
        { si: { choix: 2 }, texte: 'La chaîne a 3 carbones.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'OH sur le carbone 2 d’une chaîne de 3 : propan-2-ol.',
    },
  ],
};
