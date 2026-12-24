import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides α-aminés, sous-chapitre « chiralité ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le carbone asymétrique et la projection de Fischer (chapitre Stéréochimie).
 */

export const SEANCE_CHIMIE_AA_CHIRALITE: Seance = {
  id: 'seance-chimie-aa-chiralite',
  titre: 'Chiralité des acides α-aminés',
  subjectId: 'chimie',
  objectif: 'Montrer que le carbone α est asymétrique (sauf pour la glycine) et attribuer la configuration D ou L en projection de Fischer (COOH en haut, R en bas, NH₂ à gauche → L).',
  objectifs: [
    'Reconnaître le carbone α comme carbone asymétrique.',
    'Savoir que la glycine est achirale.',
    'Placer un acide aminé en projection de Fischer.',
    'Attribuer la configuration D ou L.',
  ],
  chapterId: 'acides-amines',
  notions: ['acides-amines'],
  competencyId: 'chimie.amines.peptide',
  sousChapitre: 'chimie/acides-amines/chiralite',
  review: 'pending',
  variantes: {
    'q-asymetrique': ['v-asymetrique'],
    'q-glycine': ['v-glycine'],
    'q-dl': ['v-dl'],
    'q-naturels': ['v-naturels'],
  },
  limite: 'Nomenclature D/L uniquement ; la nomenclature R/S n’est pas au programme.',

  deroule: [
    { kind: 'explication', id: 'e-asymetrique' },
    { kind: 'question', id: 'q-asymetrique' },
    { kind: 'question', id: 'q-glycine' },
    { kind: 'explication', id: 'e-dl' },
    { kind: 'question', id: 'q-dl' },
    { kind: 'question', id: 'q-naturels' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-asymetrique',
      titre: 'Un carbone asymétrique',
      approches: [
        {
          titre: 'Quatre groupes différents',
          texte: 'Tu sais qu’un carbone asymétrique C* porte quatre groupes tous différents, et qu’il rend la molécule chirale. Le carbone α d’un acide aminé porte H, NH₂, COOH et R. Si R est différent de H, les quatre groupes sont différents : le carbone α est asymétrique et l’acide aminé existe sous forme de DEUX énantiomères.\n\nException : la GLYCINE (R = H) porte deux H : son carbone α n’est pas asymétrique, elle est achirale.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Alanine : H, NH₂, COOH, CH₃ → 4 différents → chirale.\nGlycine : H, H, NH₂, COOH → deux H → achirale.',
        },
      ],
      exemple: { enonce: 'Valine, R = CH(CH₃)₂.', etapes: ['R ≠ H.', 'Carbone α asymétrique : deux énantiomères.'] },
    },
    {
      id: 'e-dl',
      titre: 'Configurations D et L',
      approches: [
        {
          titre: 'La règle de Fischer',
          texte: 'Tu connais la projection de Fischer (verticales vers l’arrière, horizontales vers l’avant). Pour un acide aminé, on place :\n• le groupe –COOH EN HAUT ;\n• la chaîne R EN BAS ;\n• NH₂ et H sur les horizontales.\n\nSi NH₂ est à GAUCHE : énantiomère L. Si NH₂ est à DROITE : énantiomère D.\nLes acides aminés des protéines naturelles sont de la série L.',
        },
        {
          titre: 'Plus simplement',
          texte: '« L comme Left » : NH₂ à gauche → L.\nD et L sont des énantiomères (images l’un de l’autre).',
        },
      ],
      exemple: { enonce: 'Fischer de l’alanine : COOH en haut, CH₃ en bas, NH₂ à gauche, H à droite.', etapes: ['NH₂ à gauche.', 'L-alanine.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Carbone α : asymétrique si R ≠ H ; glycine achirale.\nFischer : COOH en haut, R en bas ; NH₂ à gauche → L, à droite → D.\nAcides aminés naturels : série L.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Avant de lire D ou L, vérifie que COOH est bien en haut.',
        },
      ],
      exemple: { enonce: 'NH₂ à droite.', etapes: ['Série D.'] },
    },
    {
      id: 'x-dl',
      titre: 'NH₂ à gauche : L',
      approches: [
        {
          titre: 'Lire la bonne horizontale',
          texte: 'Une fois COOH en haut et R en bas, on regarde seulement de quel côté est NH₂. À gauche (Left) : L. À droite : D. Ce n’est pas le côté du H qu’on lit, ni celui du COOH.',
        },
        {
          titre: 'Repère',
          texte: 'L = Left = gauche.',
        },
      ],
      exemple: { enonce: 'H à gauche, NH₂ à droite.', etapes: ['NH₂ à droite : D.'] },
    },
    {
      id: 'x-glycine',
      titre: 'La glycine n’a pas de C*',
      approches: [
        {
          titre: 'Deux groupes identiques',
          texte: 'Pour la glycine, R = H. Le carbone α porte donc deux atomes H, NH₂ et COOH : deux groupes sont identiques. Ce n’est pas un carbone asymétrique ; la glycine est superposable à son image dans un miroir. Elle n’a ni forme D ni forme L.',
        },
        {
          titre: 'Repère',
          texte: 'Glycine : le seul acide α-aminé achiral.',
        },
      ],
      exemple: { enonce: 'H₂N–CH₂–COOH.', etapes: ['CH₂ : deux H.', 'Achirale.'] },
    },
  ],

  hypotheses: [
    { id: 'dl-inverse', erreurId: 'chimie.acides-amines.d-l-inverses', libelle: 'tu as peut-être inversé D et L (NH₂ à gauche correspond à L)', sondes: ['s-dl'], explication: 'x-dl', transferts: ['t-dl'] },
    { id: 'glycine-chirale', erreurId: 'chimie.acides-amines.glycine-chirale', libelle: 'tu penses peut-être que la glycine est chirale comme les autres acides aminés', sondes: ['s-glycine'], explication: 'x-glycine', transferts: ['t-glycine'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-asymetrique',
      accompagnement: { nouveauxCas: ['v-glycine', 'v-asymetrique'] },
      enonce: 'Pourquoi le carbone α de l’alanine CH₃–CH(NH₂)–COOH est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Il porte quatre groupes différents : H, NH₂, COOH, CH₃', 'Il porte deux groupes NH₂', 'Il est lié à un oxygène', 'Il est au milieu de la chaîne'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'carbone-asymetrique', contexte: 'alanine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il n’y a qu’un seul NH₂.' },
        { si: { choix: 2 }, texte: 'Le carbone α n’est pas lié directement à un oxygène ; c’est le C du COOH qui l’est.' },
        { si: { choix: 3 }, texte: 'La position ne suffit pas : il faut quatre groupes différents.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'H, NH₂, COOH et CH₃ sont tous différents.',
    },
    {
      id: 'q-glycine',
      accompagnement: { nouveauxCas: ['v-dl', 'v-glycine'] },
      enonce: 'La glycine H₂N–CH₂–COOH est-elle chirale ?',
      format: { kind: 'choix', choix: ['Non : son carbone α porte deux H', 'Oui : comme tous les acides aminés', 'Oui : elle a un groupe NH₂', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'glycine', contexte: 'chiralite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['glycine-chirale'] }, { si: { choix: 2 }, hypotheses: ['glycine-chirale'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La glycine est l’exception : son carbone α porte deux H, donc pas de C*.' },
        { si: { choix: 2 }, texte: 'Avoir NH₂ ne suffit pas : il faut quatre groupes différents.' },
        { si: { choix: 3 }, texte: 'On le sait : CH₂ porte deux H identiques.' },
      ],
      retourJuste: 'Oui : achirale.',
      retourFaux: 'Deux H sur le carbone α : la glycine est achirale.',
    },
    {
      id: 'q-dl',
      accompagnement: { raisonnement: 'r-dl', guidage: ['g-cote'], nouveauxCas: ['v-naturels', 'v-dl'] },
      enonce: 'En projection de Fischer d’un acide aminé (COOH en haut, R en bas), NH₂ est à droite et H à gauche. Quelle configuration ?',
      format: { kind: 'choix', choix: ['D', 'L', 'Ni D ni L', 'Les deux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'configuration-dl', contexte: 'nh2-droite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dl-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L correspond à NH₂ à GAUCHE. Ici NH₂ est à droite : D.' },
        { si: { choix: 2 }, texte: 'La molécule a un C* : elle est soit D soit L.' },
        { si: { choix: 3 }, texte: 'Une molécule donnée a une seule configuration.' },
      ],
      retourJuste: 'Oui : D.',
      retourFaux: 'NH₂ à droite : D.',
    },
    {
      id: 'q-naturels',
      accompagnement: { nouveauxCas: ['v-asymetrique', 'v-naturels'] },
      enonce: 'Les acides aminés qui forment les protéines des êtres vivants appartiennent à la série :',
      format: { kind: 'choix', choix: ['L', 'D', 'D et L à parts égales', 'aucune'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'serie-naturelle', contexte: 'proteines' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les acides aminés D existent mais sont rares dans le vivant.' },
        { si: { choix: 2 }, texte: 'Le vivant choisit un seul énantiomère : la série L.' },
        { si: { choix: 3 }, texte: 'Ils sont chiraux (sauf la glycine), donc D ou L.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Série L.',
    },

    // ─── Variantes ───
    {
      id: 'v-asymetrique',
      accompagnement: { nouveauxCas: ['v-glycine', 'v-dl'] },
      enonce: 'Combien d’énantiomères possède la valine (R = CH(CH₃)₂) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'carbone-asymetrique', contexte: 'valine' } },
      retourJuste: 'Oui : D et L.',
      retourFaux: 'Un C* : 2 énantiomères.',
    },
    {
      id: 'v-glycine',
      accompagnement: { nouveauxCas: ['v-dl', 't-glycine'] },
      enonce: 'Parmi ces acides aminés, lequel n’a pas de carbone asymétrique ?',
      format: { kind: 'choix', choix: ['La glycine', 'L’alanine', 'La valine', 'La leucine'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'glycine', contexte: 'liste' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['glycine-chirale'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Glycine : R = H.',
    },
    {
      id: 'v-dl',
      accompagnement: { nouveauxCas: ['v-naturels', 'v-asymetrique'] },
      enonce: 'Fischer : COOH en haut, CH₃ en bas, NH₂ à gauche. Quel énantiomère de l’alanine ?',
      format: { kind: 'choix', choix: ['L-alanine', 'D-alanine', 'Glycine', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'configuration-dl', contexte: 'alanine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dl-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'NH₂ à gauche : L.',
    },
    {
      id: 'v-naturels',
      accompagnement: { nouveauxCas: ['v-asymetrique', 'v-glycine'] },
      enonce: 'La D-alanine et la L-alanine sont :',
      format: { kind: 'choix', choix: ['des énantiomères', 'des diastéréoisomères', 'la même molécule', 'des isomères Z/E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'serie-naturelle', contexte: 'relation' } },
      retourJuste: 'Oui.',
      retourFaux: 'Images non superposables : énantiomères.',
    },

    // ─── Transferts ───
    {
      id: 't-dl',
      enonce: 'Un manuel montre la projection de Fischer de la sérine : COOH en haut, CH₂OH en bas, H à droite et NH₂ à gauche. Ce composé est-il naturel ?',
      format: { kind: 'choix', choix: ['Oui : c’est la L-sérine', 'Non : c’est la D-sérine', 'Non : il est achiral', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'configuration-dl', contexte: 'serine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dl-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'NH₂ à gauche : L, la forme naturelle.',
    },
    {
      id: 't-glycine',
      enonce: 'Un polarimètre mesure une déviation de la lumière. On y place une solution de glycine pure. Que mesure-t-on ?',
      format: { kind: 'choix', choix: ['Aucune déviation', 'Une déviation vers la droite', 'Une déviation vers la gauche', 'Cela dépend de la série D ou L'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'glycine', contexte: 'polarimetre' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['glycine-chirale'] }, { si: { choix: 1 }, hypotheses: ['glycine-chirale'] }],
      retourJuste: 'Oui : molécule achirale.',
      retourFaux: 'La glycine est achirale : pas de déviation.',
    },

    // ─── Sondes ───
    {
      id: 's-dl',
      enonce: 'NH₂ à gauche en projection de Fischer correspond à :',
      format: { kind: 'choix', choix: ['L', 'D'], bonne: 0 },
      sonde: { hypothese: 'dl-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L.',
    },
    {
      id: 's-glycine',
      enonce: 'La glycine est :',
      format: { kind: 'choix', choix: ['achirale', 'chirale'], bonne: 0 },
      sonde: { hypothese: 'glycine-chirale', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Achirale.',
    },

    // ─── Appui ───
    {
      id: 'r-dl',
      appui: 'raisonnement',
      enonce: 'Pour attribuer D ou L à un acide aminé en projection de Fischer (COOH en haut), on regarde le côté du groupe :',
      format: { kind: 'choix', choix: ['NH₂', 'H', 'COOH', 'R'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le H est toujours du côté opposé : on lit NH₂.' },
        { si: { choix: 2 }, texte: 'COOH est en haut par convention.' },
        { si: { choix: 3 }, texte: 'R est en bas par convention.' },
      ],
      retourJuste: 'Exact : NH₂ à gauche → L, à droite → D.',
      retourFaux: 'On lit le côté de NH₂.',
    },
    {
      id: 'g-cote',
      appui: 'guidage',
      enonce: 'L vient de « left », gauche. NH₂ est à droite : la configuration est donc :',
      format: { kind: 'choix', choix: ['D', 'L'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['dl-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L = gauche ; ici NH₂ est à droite.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Droite : D.',
    },
  ],
};
