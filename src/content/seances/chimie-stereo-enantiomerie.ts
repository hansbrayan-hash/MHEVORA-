import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « énantiomérie ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : chiralité et carbone asymétrique (séances précédentes).
 */

export const SEANCE_CHIMIE_STEREO_ENANTIOMERIE: Seance = {
  id: 'seance-chimie-stereo-enantiomerie',
  titre: 'Les énantiomères',
  subjectId: 'chimie',
  objectif: 'Définir deux énantiomères (images non superposables), savoir qu’ils ont les mêmes propriétés physiques usuelles mais des pouvoirs rotatoires opposés et souvent des effets biologiques différents, et qu’un mélange racémique est inactif sur la lumière polarisée.',
  objectifs: [
    'Définir deux énantiomères.',
    'Savoir qu’ils ont les mêmes propriétés physiques usuelles.',
    'Savoir qu’ils dévient la lumière polarisée en sens opposés.',
    'Définir un mélange racémique.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/enantiomerie',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-proprietes': ['v-proprietes'],
    'q-rotation': ['v-rotation'],
    'q-racemique': ['v-racemique'],
  },
  limite: 'Le pouvoir rotatoire est décrit qualitativement (sens et valeur d’un angle) ; la loi de Biot se voit en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-enantiomeres' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-proprietes' },
    { kind: 'explication', id: 'e-lumiere' },
    { kind: 'question', id: 'q-rotation' },
    { kind: 'question', id: 'q-racemique' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-enantiomeres',
      titre: 'Deux molécules « main droite, main gauche »',
      approches: [
        {
          titre: 'Images non superposables',
          texte: 'Tu sais qu’une molécule à un seul carbone asymétrique est chirale. Elle existe alors sous deux formes, images l’une de l’autre dans un miroir et non superposables : ce sont deux ÉNANTIOMÈRES.\n\nOn les obtient en échangeant deux groupes sur le C*.\n\nPropriétés : ils ont les MÊMES propriétés physiques usuelles (températures de fusion et d’ébullition, densité, solubilité) et les mêmes réactions avec les espèces non chirales. Mais ils agissent différemment sur la lumière polarisée et souvent sur les êtres vivants (odeur, goût, médicament).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux énantiomères = deux mains : mêmes « mesures », mais l’une est droite et l’autre gauche.\n\nLe limonène : un énantiomère sent l’orange, l’autre le citron.',
        },
      ],
      exemple: { enonce: 'Les deux énantiomères du butan-2-ol.', etapes: ['Même température d’ébullition (99,5 °C).', 'Action opposée sur la lumière polarisée.'] },
    },
    {
      id: 'e-lumiere',
      titre: 'Lumière polarisée et racémique',
      approches: [
        {
          titre: 'Des déviations opposées',
          texte: 'Tu sais que deux énantiomères ont presque tout en commun. Une différence se mesure : chacun fait tourner le plan de polarisation de la lumière d’un même angle, mais en sens OPPOSÉS. Si l’un dévie de +12°, l’autre dévie de −12°. On dit qu’ils sont optiquement actifs.\n\nUn MÉLANGE RACÉMIQUE contient les deux énantiomères en quantités ÉGALES : leurs déviations s’annulent, il ne dévie pas la lumière (0°).',
        },
        {
          titre: 'Plus simplement',
          texte: '+α et −α : même valeur, sens opposés.\nRacémique : 50 % / 50 % → déviation nulle.',
        },
      ],
      exemple: { enonce: 'Un énantiomère dévie de +5,8°.', etapes: ['L’autre dévie de −5,8°.', 'Le racémique : 0°.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Énantiomères : images l’un de l’autre, non superposables.\nMêmes propriétés physiques usuelles.\nDéviations opposées de la lumière polarisée (+α et −α).\nEffets biologiques souvent différents.\nRacémique : 50/50, déviation nulle.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Si deux isomères ont des températures d’ébullition différentes, ce ne sont pas des énantiomères.',
        },
      ],
      exemple: { enonce: 'Une molécule à un C*.', etapes: ['Deux énantiomères.'] },
    },
    {
      id: 'x-proprietes',
      titre: 'Mêmes propriétés physiques',
      approches: [
        {
          titre: 'Mêmes distances, mêmes liaisons',
          texte: 'Deux énantiomères ont exactement les mêmes atomes, les mêmes liaisons et les mêmes distances : seule l’orientation dans l’espace est inversée, comme dans un miroir. Leurs températures de fusion et d’ébullition, leur densité et leur solubilité dans l’eau sont donc identiques.',
        },
        {
          titre: 'Ce qui change',
          texte: 'Seules les interactions avec quelque chose de chiral diffèrent : lumière polarisée, récepteurs du nez, enzymes.',
        },
      ],
      exemple: { enonce: 'Deux énantiomères de l’acide lactique.', etapes: ['Même Tf.', 'Déviations opposées.'] },
    },
    {
      id: 'x-racemique',
      titre: 'Le racémique ne dévie pas',
      approches: [
        {
          titre: 'Des effets qui s’annulent',
          texte: 'Dans un racémique, il y a autant de molécules qui dévient vers la droite que vers la gauche, du même angle. Les effets s’annulent exactement : la déviation totale est 0°. Ce n’est pas la moyenne des valeurs absolues.',
        },
        {
          titre: 'Calcul',
          texte: '(+12) + (−12) = 0.',
        },
      ],
      exemple: { enonce: 'Racémique d’un énantiomère à +20°.', etapes: ['Déviation : 0°.'] },
    },
  ],

  hypotheses: [
    { id: 'proprietes-differentes', erreurId: 'chimie.stereochimie.enantiomeres-proprietes-differentes', libelle: 'tu penses peut-être que deux énantiomères ont des températures de fusion ou d’ébullition différentes', sondes: ['s-proprietes'], explication: 'x-proprietes', transferts: ['t-proprietes'] },
    { id: 'racemique-actif', erreurId: 'chimie.stereochimie.racemique-devie', libelle: 'tu penses peut-être qu’un mélange racémique dévie la lumière polarisée', sondes: ['s-racemique'], explication: 'x-racemique', transferts: ['t-racemique'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-proprietes', 'v-definition'] },
      enonce: 'Deux énantiomères sont :',
      format: { kind: 'choix', choix: ['deux molécules images l’une de l’autre dans un miroir, non superposables', 'deux conformations de la même molécule', 'deux molécules de formules brutes différentes', 'les isomères Z et E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-enantiomeres', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les conformations se transforment l’une en l’autre par rotation ; des énantiomères non.' },
        { si: { choix: 2 }, texte: 'Des énantiomères sont des isomères : même formule brute.' },
        { si: { choix: 3 }, texte: 'Z et E ne sont pas images l’un de l’autre : ce sont des diastéréoisomères.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Énantiomères : images l’un de l’autre dans un miroir, non superposables.',
    },
    {
      id: 'q-proprietes',
      accompagnement: { nouveauxCas: ['v-rotation', 'v-proprietes'] },
      enonce: 'Range chaque propriété pour deux énantiomères.',
      format: {
        kind: 'classement',
        elements: ['Température d’ébullition', 'Densité', 'Sens de déviation de la lumière polarisée', 'Odeur ou effet sur l’organisme'],
        categories: [{ id: 'meme', label: 'Identique' }, { id: 'diff', label: 'Différent' }],
        attendu: ['meme', 'meme', 'diff', 'diff'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-enantiomeres', contexte: 'quatre-proprietes' } },
      diagnostics: [{ si: { element: 0, categorie: 'diff' }, hypotheses: ['proprietes-differentes'] }, { si: { element: 1, categorie: 'diff' }, hypotheses: ['proprietes-differentes'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'diff' }, texte: 'Mêmes atomes, mêmes liaisons, mêmes distances : même température d’ébullition.' },
        { si: { element: 1, categorie: 'diff' }, texte: 'La densité ne dépend pas de l’orientation « droite ou gauche » : identique.' },
        { si: { element: 2, categorie: 'meme' }, texte: 'Ils dévient la lumière polarisée en sens opposés.' },
        { si: { element: 3, categorie: 'meme' }, texte: 'Les récepteurs du corps sont chiraux : ils distinguent souvent les deux énantiomères.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Propriétés physiques usuelles identiques ; lumière polarisée et effets biologiques différents.',
    },
    {
      id: 'q-rotation',
      accompagnement: { raisonnement: 'r-rotation', guidage: ['g-oppose'], nouveauxCas: ['v-racemique', 'v-rotation'] },
      enonce: 'Un énantiomère du butan-2-ol dévie la lumière polarisée de +13,5°. De combien dévie l’autre énantiomère, en degrés ?',
      format: { kind: 'nombre', attendu: '-13.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'pouvoir-rotatoire', contexte: 'butanol' } },
      indice: 'Même angle, sens opposé.',
      pourquoiFaux: [
        { si: { valeur: '13.5' }, texte: 'Même valeur, mais sens opposé : il faut un signe moins.' },
        { si: { valeur: '0' }, texte: '0° est la déviation du mélange racémique, pas d’un énantiomère pur.' },
      ],
      retourJuste: 'Oui : −13,5°.',
      retourFaux: 'Même angle, sens opposé : −13,5°.',
    },
    {
      id: 'q-racemique',
      accompagnement: { nouveauxCas: ['v-definition', 'v-racemique'] },
      enonce: 'On mélange des quantités égales des deux énantiomères du butan-2-ol (+13,5° et −13,5°). Quelle est la déviation du mélange, en degrés ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'racemique', contexte: 'butanol' } },
      diagnostics: [{ si: { valeur: '13.5' }, hypotheses: ['racemique-actif'] }, { si: { valeur: '27' }, hypotheses: ['racemique-actif'] }],
      pourquoiFaux: [
        { si: { valeur: '13.5' }, texte: 'Les deux déviations sont opposées : elles s’annulent.' },
        { si: { valeur: '27' }, texte: 'On ajoute +13,5 et −13,5 : le total est 0.' },
      ],
      retourJuste: 'Oui : un racémique ne dévie pas la lumière.',
      retourFaux: '(+13,5) + (−13,5) = 0 : le racémique ne dévie pas.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-proprietes', 't-proprietes'] },
      enonce: 'Combien d’énantiomères possède une molécule à un seul carbone asymétrique ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-enantiomeres', contexte: 'nombre' } },
      retourJuste: 'Oui : la molécule et son image.',
      retourFaux: 'Deux : la molécule et son image non superposable.',
    },
    {
      id: 'v-proprietes',
      accompagnement: { nouveauxCas: ['v-rotation', 'v-racemique'] },
      enonce: 'L’un des énantiomères de l’acide lactique fond à 53 °C. L’autre fond :',
      format: { kind: 'choix', choix: ['à 53 °C', 'à une température différente', 'il ne fond pas', 'à −53 °C'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-enantiomeres', contexte: 'lactique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proprietes-differentes'] }, { si: { choix: 3 }, hypotheses: ['proprietes-differentes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Énantiomères : même température de fusion, 53 °C.',
    },
    {
      id: 'v-rotation',
      accompagnement: { nouveauxCas: ['v-racemique', 'v-definition'] },
      enonce: 'Un énantiomère de l’alanine dévie la lumière de −2,8°. De combien dévie l’autre énantiomère, en degrés ?',
      format: { kind: 'nombre', attendu: '2.8' },
      evaluation: { niveau: 'application', situation: { capacite: 'pouvoir-rotatoire', contexte: 'alanine' } },
      retourJuste: 'Oui : +2,8°.',
      retourFaux: 'Sens opposé : +2,8°.',
    },
    {
      id: 'v-racemique',
      accompagnement: { nouveauxCas: ['v-definition', 'v-proprietes'] },
      enonce: 'Un mélange racémique est :',
      format: { kind: 'choix', choix: ['un mélange équimolaire de deux énantiomères, sans action sur la lumière polarisée', 'un énantiomère pur', 'un mélange qui dévie deux fois plus la lumière', 'un mélange de Z et de E'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'racemique', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['racemique-actif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Racémique : 50/50 de deux énantiomères, déviation nulle.',
    },

    // ─── Transferts ───
    {
      id: 't-proprietes',
      enonce: 'Un chimiste veut séparer deux énantiomères par distillation. Est-ce possible ?',
      format: { kind: 'choix', choix: ['Non, ils ont la même température d’ébullition', 'Oui, leurs températures d’ébullition diffèrent', 'Oui, l’un est plus lourd', 'Oui, l’un est un gaz'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-enantiomeres', contexte: 'distillation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proprietes-differentes'] }, { si: { choix: 2 }, hypotheses: ['proprietes-differentes'] }],
      retourJuste: 'Oui : il faut des méthodes « chirales ».',
      retourFaux: 'Même température d’ébullition : la distillation ne les sépare pas.',
    },
    {
      id: 't-racemique',
      enonce: 'Un médicament est vendu sous forme racémique. Placé dans un polarimètre, il donne une déviation de :',
      format: { kind: 'choix', choix: ['0°', 'la déviation d’un énantiomère', 'le double de la déviation d’un énantiomère', 'une valeur imprévisible'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'racemique', contexte: 'medicament' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['racemique-actif'] }, { si: { choix: 2 }, hypotheses: ['racemique-actif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Racémique : les déviations s’annulent, 0°.',
    },

    // ─── Sondes ───
    {
      id: 's-proprietes',
      enonce: 'Deux énantiomères ont-ils la même température d’ébullition ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'proprietes-differentes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Oui, la même.',
    },
    {
      id: 's-racemique',
      enonce: 'Un mélange racémique dévie-t-il la lumière polarisée ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'racemique-actif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il ne la dévie pas.',
      retourFaux: 'Non : déviation nulle.',
    },

    // ─── Appui ───
    {
      id: 'r-rotation',
      appui: 'raisonnement',
      enonce: 'Deux énantiomères dévient la lumière polarisée :',
      format: { kind: 'choix', choix: ['du même angle, en sens opposés', 'du même angle, dans le même sens', 'd’angles différents, dans le même sens', 'pas du tout'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ils sont images l’un de l’autre : leurs effets sont « en miroir », donc opposés.' },
        { si: { choix: 2 }, texte: 'L’angle est le même en valeur, seul le sens change.' },
        { si: { choix: 3 }, texte: 'Molécules chirales : elles sont optiquement actives.' },
      ],
      retourJuste: 'Exact : même angle, signe opposé.',
      retourFaux: 'Même angle, sens opposés : +α et −α.',
    },
    {
      id: 'g-oppose',
      appui: 'guidage',
      enonce: 'Quel est l’opposé de +13,5 ?',
      format: { kind: 'nombre', attendu: '-13.5' },
      pourquoiFaux: [{ si: { valeur: '13.5' }, texte: 'L’opposé change le signe : −13,5.' }],
      retourJuste: 'Exact : l’autre énantiomère dévie de −13,5°.',
      retourFaux: 'L’opposé de +13,5 est −13,5.',
    },
  ],
};
