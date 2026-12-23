import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Alcools, sous-chapitre « oxydation ménagée ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la classe d'un alcool (séance « nomenclature ») et l'oxydoréduction (première).
 */

export const SEANCE_CHIMIE_ALCOOLS_OXYDATION: Seance = {
  id: 'seance-chimie-alcools-oxydation',
  titre: 'L’oxydation ménagée des alcools',
  subjectId: 'chimie',
  objectif: 'Prévoir le produit de l’oxydation ménagée selon la classe (primaire → aldéhyde puis acide ; secondaire → cétone ; tertiaire → rien) et équilibrer l’équation avec l’ion dichromate.',
  objectifs: [
    'Savoir que l’oxydation ménagée conserve la chaîne carbonée.',
    'Prévoir le produit selon la classe de l’alcool.',
    'Savoir qu’un oxydant en excès mène un alcool primaire jusqu’à l’acide.',
    'Équilibrer l’équation avec l’ion dichromate.',
  ],
  chapterId: 'alcools',
  notions: ['alcools'],
  competencyId: 'chimie.alcools.oxydation',
  sousChapitre: 'chimie/alcools/oxydation-menagee',
  review: 'pending',
  variantes: {
    'q-classes': ['v-classes'],
    'q-tertiaire': ['v-tertiaire'],
    'q-exces': ['v-exces'],
    'q-equation': ['v-equation'],
  },
  limite: 'Tests des aldéhydes (DNPH, liqueur de Fehling, réactif de Schiff) cités ; leur mise en œuvre se fait au laboratoire.',

  deroule: [
    { kind: 'explication', id: 'e-classes' },
    { kind: 'question', id: 'q-classes' },
    { kind: 'question', id: 'q-tertiaire' },
    { kind: 'question', id: 'q-exces' },
    { kind: 'explication', id: 'e-equation' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-classes',
      titre: 'Le produit dépend de la classe',
      approches: [
        {
          titre: 'Primaire, secondaire, tertiaire',
          texte: 'Tu sais trouver la classe d’un alcool. L’oxydation ménagée modifie le groupe fonctionnel SANS casser la chaîne carbonée. Oxydants : ion permanganate MnO₄⁻ (violet) ou ion dichromate Cr₂O₇²⁻ (orange, qui devient Cr³⁺ vert), en milieu acide.\n\n• alcool PRIMAIRE → ALDÉHYDE R–CHO, puis ACIDE carboxylique R–COOH si l’oxydant est en excès ;\n• alcool SECONDAIRE → CÉTONE R–CO–R′ ;\n• alcool TERTIAIRE → pas d’oxydation ménagée (la couleur de l’oxydant reste).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Éthanol (primaire) → éthanal → acide éthanoïque.\nPropan-2-ol (secondaire) → propanone (acétone).\n2-méthylpropan-2-ol (tertiaire) → rien.',
        },
      ],
      exemple: { enonce: 'Butan-2-ol + dichromate acidifié.', etapes: ['Alcool secondaire.', 'Produit : butanone CH₃–CO–CH₂–CH₃.', 'La solution passe de l’orange au vert.'] },
    },
    {
      id: 'e-equation',
      titre: 'Équilibrer avec le dichromate',
      approches: [
        {
          titre: 'Deux demi-équations',
          texte: 'Tu sais quel produit se forme. Pour l’éthanol oxydé en éthanal :\n• alcool : CH₃–CH₂OH → CH₃–CHO + 2 H⁺ + 2 e⁻ (× 3) ;\n• oxydant : Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O.\n\nOn multiplie la première par 3 pour échanger 6 électrons, puis on additionne et on simplifie les H⁺ :\n3 CH₃–CH₂OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃–CHO + 2 Cr³⁺ + 7 H₂O.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Il faut 3 molécules d’éthanol pour un ion dichromate, car l’alcool cède 2 e⁻ et le dichromate en capte 6.\nH⁺ : 14 − 3 × 2 = 8.',
        },
      ],
      exemple: { enonce: 'Combien d’éthanol pour 0,1 mol de Cr₂O₇²⁻ ?', etapes: ['Rapport 3 pour 1.', '0,3 mol d’éthanol.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Primaire → aldéhyde → acide (oxydant en excès).\nSecondaire → cétone.\nTertiaire → pas d’oxydation ménagée.\n3 CH₃CH₂OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃CHO + 2 Cr³⁺ + 7 H₂O.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La chaîne carbonée garde le même nombre de carbones.',
        },
      ],
      exemple: { enonce: 'Propan-1-ol, oxydant en excès.', etapes: ['Acide propanoïque.'] },
    },
    {
      id: 'x-tertiaire',
      titre: 'Le tertiaire ne s’oxyde pas',
      approches: [
        {
          titre: 'Pas d’hydrogène à enlever',
          texte: 'L’oxydation ménagée enlève un atome H au carbone fonctionnel. Un alcool tertiaire n’a AUCUN H sur ce carbone (il est lié à trois carbones) : sans casser la chaîne, il ne peut pas être oxydé. L’oxydant garde sa couleur.',
        },
        {
          titre: 'Test',
          texte: 'Dichromate orange qui reste orange : alcool tertiaire (ou pas d’alcool oxydable).',
        },
      ],
      exemple: { enonce: '(CH₃)₃C–OH + MnO₄⁻.', etapes: ['Pas de réaction.', 'La solution reste violette.'] },
    },
    {
      id: 'x-classes',
      titre: 'Aldéhyde pour le primaire, cétone pour le secondaire',
      approches: [
        {
          titre: 'Lire la classe d’abord',
          texte: 'Un alcool primaire (–CH₂OH en bout de chaîne) donne un aldéhyde, dont le groupe –CHO est en bout de chaîne. Un alcool secondaire (–CH(OH)– au milieu) donne une cétone, dont le groupe C=O est au milieu. On ne peut pas obtenir une cétone à partir d’un primaire.',
        },
        {
          titre: 'Repère',
          texte: 'Bout de chaîne → bout de chaîne ; milieu → milieu.',
        },
      ],
      exemple: { enonce: 'Propan-1-ol et propan-2-ol.', etapes: ['Propanal (aldéhyde).', 'Propanone (cétone).'] },
    },
  ],

  hypotheses: [
    { id: 'tertiaire-oxyde', erreurId: 'chimie.alcools.tertiaire-oxydable', libelle: 'tu penses peut-être qu’un alcool tertiaire subit une oxydation ménagée', sondes: ['s-tertiaire'], explication: 'x-tertiaire', transferts: ['t-tertiaire'] },
    { id: 'classes-produits', erreurId: 'chimie.alcools.aldehyde-cetone-confondus', libelle: 'tu as peut-être associé l’aldéhyde à l’alcool secondaire, ou la cétone au primaire', sondes: ['s-classes'], explication: 'x-classes', transferts: ['t-classes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classes',
      accompagnement: { nouveauxCas: ['v-tertiaire', 'v-classes'] },
      enonce: 'Range chaque alcool selon le produit de son oxydation ménagée (oxydant en défaut).',
      format: {
        kind: 'classement',
        elements: ['Éthanol (primaire)', 'Propan-2-ol (secondaire)', '2-méthylpropan-2-ol (tertiaire)'],
        categories: [{ id: 'aldehyde', label: 'Aldéhyde' }, { id: 'cetone', label: 'Cétone' }, { id: 'rien', label: 'Pas de réaction' }],
        attendu: ['aldehyde', 'cetone', 'rien'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-oxydation', contexte: 'trois-classes' } },
      diagnostics: [
        { si: { element: 0, categorie: 'cetone' }, hypotheses: ['classes-produits'] },
        { si: { element: 1, categorie: 'aldehyde' }, hypotheses: ['classes-produits'] },
        { si: { element: 2, categorie: 'cetone' }, hypotheses: ['tertiaire-oxyde'] },
        { si: { element: 2, categorie: 'aldehyde' }, hypotheses: ['tertiaire-oxyde'] },
      ],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'cetone' }, texte: 'Un alcool primaire donne un aldéhyde (groupe en bout de chaîne).' },
        { si: { element: 1, categorie: 'aldehyde' }, texte: 'Un alcool secondaire donne une cétone (C=O au milieu).' },
        { si: { element: 2, categorie: 'cetone' }, texte: 'Le carbone fonctionnel d’un tertiaire n’a pas de H : pas d’oxydation ménagée.' },
        { si: { element: 2, categorie: 'aldehyde' }, texte: 'Un tertiaire ne s’oxyde pas sans casser la chaîne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Primaire → aldéhyde ; secondaire → cétone ; tertiaire → rien.',
    },
    {
      id: 'q-tertiaire',
      accompagnement: { raisonnement: 'r-tertiaire', guidage: ['g-hydrogene'], nouveauxCas: ['v-exces', 'v-tertiaire'] },
      enonce: 'On ajoute du dichromate de potassium acidifié (orange) à du 2-méthylpropan-2-ol. Qu’observe-t-on ?',
      format: { kind: 'choix', choix: ['La solution reste orange', 'La solution devient verte', 'Un dégagement de dihydrogène', 'Un précipité rouge'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire', contexte: 'dichromate' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tertiaire-oxyde'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le vert (Cr³⁺) signale une oxydation. Un alcool tertiaire n’est pas oxydé : la solution reste orange.' },
        { si: { choix: 2 }, texte: 'Le dihydrogène se dégage avec le sodium, pas avec le dichromate.' },
        { si: { choix: 3 }, texte: 'Le précipité rouge est le test de Fehling d’un aldéhyde.' },
      ],
      retourJuste: 'Oui : un tertiaire n’est pas oxydé.',
      retourFaux: 'Alcool tertiaire : pas d’oxydation ménagée, l’orange reste.',
    },
    {
      id: 'q-exces',
      accompagnement: { nouveauxCas: ['v-equation', 'v-exces'] },
      enonce: 'On oxyde de l’éthanol avec un EXCÈS de permanganate acidifié. Quel produit final obtient-on ?',
      format: { kind: 'choix', choix: ['L’acide éthanoïque CH₃–COOH', 'L’éthanal CH₃–CHO', 'La propanone', 'L’éthène'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'oxydant-exces', contexte: 'ethanol' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['classes-produits'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’éthanal se forme d’abord, mais avec un oxydant en excès il est oxydé à son tour en acide.' },
        { si: { choix: 2 }, texte: 'L’éthanol est primaire : il ne donne pas de cétone. Et la propanone a 3 carbones.' },
        { si: { choix: 3 }, texte: 'L’éthène s’obtient par déshydratation.' },
      ],
      retourJuste: 'Oui : primaire → aldéhyde → acide.',
      retourFaux: 'Oxydant en excès : l’éthanol va jusqu’à l’acide éthanoïque.',
    },
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-classes', 'v-equation'] },
      enonce: 'Dans l’équation 3 CH₃–CH₂OH + Cr₂O₇²⁻ + x H⁺ → 3 CH₃–CHO + 2 Cr³⁺ + 7 H₂O, combien vaut x ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'equilibrer', contexte: 'dichromate' } },
      indice: '14 H⁺ consommés par le dichromate, 3 × 2 = 6 H⁺ libérés par l’alcool.',
      pourquoiFaux: [
        { si: { valeur: '14' }, texte: 'Les 3 alcools libèrent 6 H⁺, qui se simplifient : 14 − 6 = 8.' },
        { si: { valeur: '6' }, texte: '6 H⁺ sont libérés par l’alcool ; il reste 14 − 6 = 8 H⁺ à gauche.' },
      ],
      retourJuste: 'Oui : 14 − 6 = 8.',
      retourFaux: 'x = 14 − 3 × 2 = 8.',
    },

    // ─── Variantes ───
    {
      id: 'v-classes',
      accompagnement: { nouveauxCas: ['v-tertiaire', 't-classes'] },
      enonce: 'L’oxydation ménagée du butan-2-ol donne :',
      format: { kind: 'choix', choix: ['la butanone (cétone)', 'le butanal (aldéhyde)', 'l’acide butanoïque', 'rien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-oxydation', contexte: 'butan-2-ol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classes-produits'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Secondaire → cétone : butanone.',
    },
    {
      id: 'v-tertiaire',
      accompagnement: { nouveauxCas: ['v-exces', 'v-equation'] },
      enonce: 'Quel alcool ne décolore pas une solution violette de permanganate acidifié ?',
      format: { kind: 'choix', choix: ['Le 2-méthylbutan-2-ol (tertiaire)', 'L’éthanol', 'Le propan-2-ol', 'Le méthanol'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire', contexte: 'permanganate' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['tertiaire-oxyde'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Seul l’alcool tertiaire n’est pas oxydé : le violet reste.',
    },
    {
      id: 'v-exces',
      accompagnement: { nouveauxCas: ['v-equation', 'v-classes'] },
      enonce: 'Le propan-1-ol est oxydé par un excès de dichromate. Produit final ?',
      format: { kind: 'choix', choix: ['L’acide propanoïque', 'Le propanal', 'La propanone', 'Le propène'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'oxydant-exces', contexte: 'propanol' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['classes-produits'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Primaire + oxydant en excès → acide propanoïque.',
    },
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-classes', 'v-tertiaire'] },
      enonce: 'Avec l’équation 3 CH₃–CH₂OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃–CHO + 2 Cr³⁺ + 7 H₂O, combien de moles d’éthanol réagissent avec 0,1 mol de Cr₂O₇²⁻ ?',
      format: { kind: 'nombre', attendu: '0.3' },
      evaluation: { niveau: 'application', situation: { capacite: 'equilibrer', contexte: 'quantite' } },
      retourJuste: 'Oui : 3 pour 1.',
      retourFaux: '3 éthanols pour 1 dichromate : 0,3 mol.',
    },

    // ─── Transferts ───
    {
      id: 't-tertiaire',
      enonce: 'Un alcootest ancien contenait du dichromate orange qui vire au vert en présence d’éthanol. Avec un alcool tertiaire à la place de l’éthanol, le test :',
      format: { kind: 'choix', choix: ['resterait orange', 'virerait au vert', 'virerait au bleu', 'exploserait'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tertiaire', contexte: 'alcootest' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tertiaire-oxyde'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un tertiaire n’est pas oxydé : pas de Cr³⁺ vert, le test reste orange.',
    },
    {
      id: 't-classes',
      enonce: 'Pour fabriquer de l’acétone (propanone CH₃–CO–CH₃) par oxydation ménagée, quel alcool faut-il utiliser ?',
      format: { kind: 'choix', choix: ['Le propan-2-ol', 'Le propan-1-ol', 'Le 2-méthylpropan-2-ol', 'L’éthanol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-oxydation', contexte: 'acetone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classes-produits'] }],
      retourJuste: 'Oui : un secondaire donne une cétone.',
      retourFaux: 'Une cétone vient d’un alcool secondaire : propan-2-ol.',
    },

    // ─── Sondes ───
    {
      id: 's-tertiaire',
      enonce: 'Un alcool tertiaire subit-il une oxydation ménagée ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'tertiaire-oxyde', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il n’en subit pas.',
      retourFaux: 'Non.',
    },
    {
      id: 's-classes',
      enonce: 'L’oxydation ménagée d’un alcool secondaire donne :',
      format: { kind: 'choix', choix: ['une cétone', 'un aldéhyde'], bonne: 0 },
      sonde: { hypothese: 'classes-produits', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une cétone.',
    },

    // ─── Appui ───
    {
      id: 'r-tertiaire',
      appui: 'raisonnement',
      enonce: 'L’oxydation ménagée enlève un H au carbone qui porte OH. Combien de H porte ce carbone dans un alcool tertiaire ?',
      format: { kind: 'choix', choix: ['Aucun', 'Un', 'Deux', 'Trois'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tertiaire-oxyde'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un H, c’est le cas d’un alcool secondaire.' },
        { si: { choix: 2 }, texte: 'Deux H, c’est un alcool primaire (–CH₂OH).' },
        { si: { choix: 3 }, texte: 'Le carbone porte déjà OH et trois carbones : il n’a plus de place pour un H.' },
      ],
      retourJuste: 'Exact : sans H, pas d’oxydation ménagée.',
      retourFaux: 'Tertiaire : trois carbones + OH, aucun H. Pas d’oxydation ménagée.',
    },
    {
      id: 'g-hydrogene',
      appui: 'guidage',
      enonce: 'Le Cr³⁺ vert n’apparaît que si l’alcool est oxydé. Un alcool sans H sur son carbone fonctionnel est-il oxydé ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tertiaire-oxyde'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Il faut un H à enlever : sans H, pas d’oxydation.' }],
      retourJuste: 'Exact : la solution reste orange.',
      retourFaux: 'Non : la solution reste orange.',
    },
  ],
};
