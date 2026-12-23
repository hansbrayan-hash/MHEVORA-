import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Amines, sous-chapitre « classes et nomenclature ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la structure des amines (séance précédente) et la nomenclature des alcanes.
 */

export const SEANCE_CHIMIE_AMINES_CLASSES: Seance = {
  id: 'seance-chimie-amines-classes',
  titre: 'Classes et noms des amines',
  subjectId: 'chimie',
  objectif: 'Déterminer la classe d’une amine (primaire, secondaire, tertiaire) en comptant les groupes carbonés liés à l’AZOTE, et la nommer (alcane → « -amine », groupes secondaires précédés de « N- »).',
  objectifs: [
    'Déterminer la classe d’une amine par l’azote.',
    'Nommer une amine primaire.',
    'Nommer une amine secondaire ou tertiaire avec « N- ».',
    'Distinguer la classe d’une amine de celle d’un alcool.',
  ],
  chapterId: 'amines',
  notions: ['amines'],
  competencyId: 'chimie.amines.reactivite',
  sousChapitre: 'chimie/amines/classes-nomenclature',
  review: 'pending',
  variantes: {
    'q-classes': ['v-classes'],
    'q-nom-primaire': ['v-nom-primaire'],
    'q-nom-n': ['v-nom-n'],
    'q-tertiaire': ['v-tertiaire'],
  },
  limite: 'Amines à chaînes simples ; les ions ammonium quaternaires sont cités avec la réaction d’Hofmann.',

  deroule: [
    { kind: 'explication', id: 'e-classes' },
    { kind: 'question', id: 'q-classes' },
    { kind: 'question', id: 'q-tertiaire' },
    { kind: 'explication', id: 'e-noms' },
    { kind: 'question', id: 'q-nom-primaire' },
    { kind: 'question', id: 'q-nom-n' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-classes',
      titre: 'La classe se lit sur l’azote',
      approches: [
        {
          titre: 'Compter les groupes carbonés liés à N',
          texte: 'Tu sais qu’une amine est un ammoniac dont des H ont été remplacés. Sa CLASSE est le nombre de groupes carbonés liés à l’AZOTE :\n• 1 groupe : amine PRIMAIRE (R–NH₂) ;\n• 2 groupes : amine SECONDAIRE (R–NH–R′) ;\n• 3 groupes : amine TERTIAIRE (R–N(R′)–R″).\n\nAttention : pour un alcool, on regardait le CARBONE fonctionnel ; pour une amine, on regarde l’AZOTE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'CH₃–NH₂ : 1 groupe → primaire.\n(CH₃)₂NH : 2 → secondaire.\n(CH₃)₃N : 3 → tertiaire.\n\n(CH₃)₃C–NH₂ est PRIMAIRE : l’azote ne porte qu’un groupe carboné.',
        },
      ],
      exemple: { enonce: 'CH₃–CH₂–NH–CH₃.', etapes: ['Groupes sur N : éthyle et méthyle.', '2 groupes : amine secondaire.'] },
    },
    {
      id: 'e-noms',
      titre: 'Nommer une amine',
      approches: [
        {
          titre: 'Alcane + « amine »',
          texte: 'Tu sais trouver la classe. Pour une amine PRIMAIRE : nom de l’alcane, « e » remplacé par « -amine », avec l’indice du carbone lié à N si besoin.\nCH₃–NH₂ : méthanamine ; CH₃–CH₂–NH₂ : éthanamine ; CH₃–CH(NH₂)–CH₃ : propan-2-amine.\n\nPour une amine SECONDAIRE ou TERTIAIRE : la chaîne la plus longue liée à N donne le nom ; les autres groupes sont précédés de « N- ».\nCH₃–CH₂–NH–CH₃ : N-méthyléthanamine.',
        },
        {
          titre: 'Plus simplement',
          texte: '(CH₃)₂N–CH₂–CH₃ : chaîne la plus longue = éthyle → éthanamine ; deux méthyles sur N → N,N-diméthyléthanamine.',
        },
      ],
      exemple: { enonce: 'Nommer CH₃–CH₂–CH₂–NH–CH₃.', etapes: ['Chaîne la plus longue sur N : propyle.', 'Méthyle sur N.', 'N-méthylpropan-1-amine.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Classe = nombre de groupes carbonés sur l’AZOTE (1, 2, 3).\nPrimaire : alcane → « -amine ».\nSecondaire / tertiaire : chaîne la plus longue + « N- » pour les autres groupes.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ne compte pas les carbones voisins d’un carbone : compte ceux attachés à N.',
        },
      ],
      exemple: { enonce: '(CH₃)₃N.', etapes: ['Tertiaire.', 'N,N-diméthylméthanamine.'] },
    },
    {
      id: 'x-azote',
      titre: 'Regarder l’azote, pas le carbone',
      approches: [
        {
          titre: 'Une différence avec les alcools',
          texte: 'Pour un alcool, la classe dépend du carbone qui porte OH. Pour une amine, elle dépend de l’AZOTE : combien de groupes carbonés lui sont attachés ? (CH₃)₃C–NH₂ porte un seul groupe carboné sur N (le groupe tertiobutyle) : c’est une amine primaire, même si son carbone est très ramifié.',
        },
        {
          titre: 'Repère',
          texte: 'NH₂ au bout → primaire, quelle que soit la chaîne.',
        },
      ],
      exemple: { enonce: 'CH₃–CH(NH₂)–CH₃.', etapes: ['Un seul groupe sur N.', 'Primaire.'] },
    },
    {
      id: 'x-nom-n',
      titre: 'Le préfixe N-',
      approches: [
        {
          titre: 'Indiquer que le groupe est sur l’azote',
          texte: 'Dans CH₃–CH₂–NH–CH₃, le méthyle est attaché à l’AZOTE, pas à un carbone de la chaîne. On l’écrit donc « N-méthyl ». Sans le « N- », « méthyléthanamine » laisserait croire que le méthyle est sur un carbone. Et c’est la chaîne la plus longue (éthyle) qui donne le nom de base.',
        },
        {
          titre: 'Repère',
          texte: 'Plus longue chaîne → nom ; les autres → « N-… ».',
        },
      ],
      exemple: { enonce: 'CH₃–NH–CH₂–CH₂–CH₃.', etapes: ['N-méthylpropan-1-amine.'] },
    },
  ],

  hypotheses: [
    { id: 'classe-carbone', erreurId: 'chimie.amines.classe-par-carbone', libelle: 'tu as peut-être déterminé la classe sur le carbone, comme pour un alcool, au lieu de l’azote', sondes: ['s-classe'], explication: 'x-azote', transferts: ['t-classe'] },
    { id: 'sans-n', erreurId: 'chimie.amines.prefixe-n-oublie', libelle: 'tu as peut-être mal placé les groupes portés par l’azote dans le nom (préfixe N-)', sondes: ['s-nom'], explication: 'x-nom-n', transferts: ['t-nom'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classes',
      accompagnement: { raisonnement: 'r-classe', guidage: ['g-compter'], nouveauxCas: ['v-tertiaire', 'v-classes'] },
      enonce: 'Range chaque amine selon sa classe.',
      format: {
        kind: 'classement',
        elements: ['CH₃–CH₂–NH₂', '(CH₃)₂NH', '(CH₃)₃N', '(CH₃)₃C–NH₂'],
        categories: [{ id: 'p', label: 'Primaire' }, { id: 's', label: 'Secondaire' }, { id: 't', label: 'Tertiaire' }],
        attendu: ['p', 's', 't', 'p'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-amine', contexte: 'quatre-amines' } },
      diagnostics: [{ si: { element: 3, categorie: 't' }, hypotheses: ['classe-carbone'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 's' }, texte: 'L’azote ne porte qu’un groupe (éthyle) : primaire.' },
        { si: { element: 1, categorie: 'p' }, texte: 'Deux CH₃ sur l’azote : secondaire.' },
        { si: { element: 2, categorie: 's' }, texte: 'Trois CH₃ sur l’azote : tertiaire.' },
        { si: { element: 3, categorie: 't' }, texte: 'C’est le carbone qui porte trois CH₃ ; l’azote ne porte qu’un groupe : primaire.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On compte les groupes carbonés liés à l’azote.',
    },
    {
      id: 'q-tertiaire',
      accompagnement: { nouveauxCas: ['v-nom-primaire', 'v-tertiaire'] },
      enonce: 'Une amine tertiaire porte combien d’atomes d’hydrogène sur son azote ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire', contexte: 'hydrogenes' } },
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'Un H sur N : amine secondaire. Tertiaire : les trois liaisons vont à des groupes carbonés.' }, { si: { valeur: '3' }, texte: '3 H sur N : c’est l’ammoniac.' }],
      retourJuste: 'Oui.',
      retourFaux: 'Tertiaire : 3 groupes carbonés, 0 H sur l’azote.',
    },
    {
      id: 'q-nom-primaire',
      accompagnement: { nouveauxCas: ['v-nom-n', 'v-nom-primaire'] },
      enonce: 'Quel est le nom de CH₃–CH₂–CH₂–NH₂ ?',
      format: { kind: 'choix', choix: ['Propan-1-amine', 'Propanamide', 'Éthanamine', 'Propan-1-ol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-primaire', contexte: 'propanamine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un amide aurait un C=O ; ici, c’est une amine.' },
        { si: { choix: 2 }, texte: 'La chaîne a 3 carbones.' },
        { si: { choix: 3 }, texte: '–NH₂ et non –OH : amine.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 carbones, NH₂ sur le carbone 1 : propan-1-amine.',
    },
    {
      id: 'q-nom-n',
      accompagnement: { nouveauxCas: ['v-classes', 'v-nom-n'] },
      enonce: 'Quel est le nom de CH₃–CH₂–NH–CH₃ ?',
      format: { kind: 'choix', choix: ['N-méthyléthanamine', 'N-éthylméthanamine', 'Propan-1-amine', '2-méthyléthanamine'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-n', contexte: 'n-methylethanamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-n'] }, { si: { choix: 3 }, hypotheses: ['sans-n'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est la chaîne la plus longue (éthyle) qui donne le nom de base.' },
        { si: { choix: 2 }, texte: 'Les carbones ne forment pas une chaîne continue : le N est au milieu.' },
        { si: { choix: 3 }, texte: 'Le méthyle est sur l’azote, d’où « N- » et non un numéro.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Chaîne la plus longue : éthyle ; méthyle sur N : N-méthyléthanamine.',
    },

    // ─── Variantes ───
    {
      id: 'v-classes',
      accompagnement: { nouveauxCas: ['v-tertiaire', 'v-nom-primaire'] },
      enonce: 'La propan-2-amine CH₃–CH(NH₂)–CH₃ est une amine :',
      format: { kind: 'choix', choix: ['primaire', 'secondaire', 'tertiaire', 'quaternaire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-amine', contexte: 'propan-2-amine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-carbone'] }],
      retourJuste: 'Oui : un seul groupe sur N.',
      retourFaux: 'L’azote porte un seul groupe : primaire.',
    },
    {
      id: 'v-tertiaire',
      accompagnement: { nouveauxCas: ['v-nom-primaire', 'v-nom-n'] },
      enonce: 'Laquelle est une amine tertiaire ?',
      format: { kind: 'choix', choix: ['(C₂H₅)₃N', '(C₂H₅)₂NH', 'C₂H₅NH₂', 'NH₃'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire', contexte: 'triethylamine' } },
      retourJuste: 'Oui.',
      retourFaux: 'Trois groupes sur N : (C₂H₅)₃N.',
    },
    {
      id: 'v-nom-primaire',
      accompagnement: { nouveauxCas: ['v-nom-n', 'v-classes'] },
      enonce: 'Quelle est la formule de la méthanamine ?',
      format: { kind: 'choix', choix: ['CH₃–NH₂', 'CH₃–CO–NH₂', 'NH₃', '(CH₃)₂NH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-primaire', contexte: 'methanamine' } },
      retourJuste: 'Oui.',
      retourFaux: '1 carbone + NH₂ : CH₃–NH₂.',
    },
    {
      id: 'v-nom-n',
      accompagnement: { nouveauxCas: ['v-classes', 't-nom'] },
      enonce: 'Quel est le nom de (CH₃)₂N–CH₂–CH₃ ?',
      format: { kind: 'choix', choix: ['N,N-diméthyléthanamine', 'N-éthyldiméthylamine', 'Butan-1-amine', '2,2-diméthyléthanamine'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-n', contexte: 'dimethylethanamine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-n'] }, { si: { choix: 3 }, hypotheses: ['sans-n'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Éthyle = chaîne la plus longue ; deux méthyles sur N : N,N-diméthyléthanamine.',
    },

    // ─── Transferts ───
    {
      id: 't-classe',
      enonce: 'L’amphétamine contient le groupe –CH(CH₃)–NH₂. Un élève dit que c’est une amine secondaire car le carbone porte deux groupes. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : l’azote ne porte qu’un groupe, amine primaire', 'Oui : le carbone porte deux groupes', 'Non : c’est une amine tertiaire', 'Oui : toute amine ramifiée est secondaire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-amine', contexte: 'medicament' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-carbone'] }, { si: { choix: 3 }, hypotheses: ['classe-carbone'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La classe se lit sur l’azote : NH₂, un seul groupe, primaire.',
    },
    {
      id: 't-nom',
      enonce: 'Une étiquette indique « N-éthylpropan-1-amine ». Quelle formule correspond ?',
      format: { kind: 'choix', choix: ['CH₃–CH₂–CH₂–NH–CH₂–CH₃', 'CH₃–CH(C₂H₅)–CH₂–NH₂', 'CH₃–CH₂–CH₂–CH₂–CH₂–NH₂', '(C₂H₅)₂N–CH₃'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-n', contexte: 'etiquette' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-n'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Propyle sur N (nom de base) et éthyle sur N (N-éthyl).',
    },

    // ─── Sondes ───
    {
      id: 's-classe',
      enonce: 'La classe d’une amine se détermine en comptant les groupes carbonés liés :',
      format: { kind: 'choix', choix: ['à l’azote', 'au carbone qui porte l’azote'], bonne: 0 },
      sonde: { hypothese: 'classe-carbone', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À l’azote.',
    },
    {
      id: 's-nom',
      enonce: 'Dans le nom d’une amine secondaire, « N- » signifie que le groupe est lié :',
      format: { kind: 'choix', choix: ['à l’azote', 'au premier carbone'], bonne: 0 },
      sonde: { hypothese: 'sans-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À l’azote.',
    },

    // ─── Appui ───
    {
      id: 'r-classe',
      appui: 'raisonnement',
      enonce: 'Pour trouver la classe d’une amine, on regarde :',
      format: { kind: 'choix', choix: ['combien de groupes carbonés sont liés à l’azote', 'combien de carbones voisins a le carbone lié à N', 'combien de carbones a la molécule', 'combien de H a la molécule'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-carbone'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est la méthode des alcools. Pour une amine, on regarde l’azote.' },
        { si: { choix: 2 }, texte: 'La taille de la molécule ne change pas la classe.' },
        { si: { choix: 3 }, texte: 'On ne compte pas les H de la chaîne.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'On compte les groupes carbonés liés à l’azote.',
    },
    {
      id: 'g-compter',
      appui: 'guidage',
      enonce: 'Dans (CH₃)₃C–NH₂, combien de groupes carbonés sont liés directement à l’azote ?',
      format: { kind: 'nombre', attendu: '1' },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['classe-carbone'] }],
      pourquoiFaux: [{ si: { valeur: '3' }, texte: 'Les trois CH₃ sont sur le carbone, pas sur l’azote. L’azote ne porte que le groupe (CH₃)₃C.' }],
      retourJuste: 'Exact : amine primaire.',
      retourFaux: 'Un seul groupe sur N : primaire.',
    },
  ],
};
