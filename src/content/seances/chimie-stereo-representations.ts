import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « représentations de Cram, Newman et Fischer ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la formule développée plane et le carbone tétraédrique (classes précédentes).
 */

export const SEANCE_CHIMIE_STEREO_REPRESENTATIONS: Seance = {
  id: 'seance-chimie-stereo-representations',
  titre: 'Représenter une molécule dans l’espace',
  subjectId: 'chimie',
  objectif: 'Lire et utiliser les représentations de Cram (traits, coins pleins, coins hachurés), de Newman (vue dans l’axe d’une liaison) et de Fischer (horizontales vers l’avant).',
  objectifs: [
    'Lire une représentation de Cram : plan, avant, arrière.',
    'Savoir ce que montre une projection de Newman.',
    'Lire une projection de Fischer : horizontales vers l’avant, verticales vers l’arrière.',
    'Repérer l’atome le plus proche de l’observateur.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/representations-cram-newman-fischer',
  review: 'pending',
  variantes: {
    'q-cram': ['v-cram'],
    'q-avant': ['v-avant'],
    'q-newman': ['v-newman'],
    'q-fischer': ['v-fischer'],
  },
  limite: 'Le passage d’une représentation à une autre se travaille sur papier, avec un modèle moléculaire si possible.',

  deroule: [
    { kind: 'explication', id: 'e-cram' },
    { kind: 'question', id: 'q-cram' },
    { kind: 'question', id: 'q-avant' },
    { kind: 'explication', id: 'e-newman-fischer' },
    { kind: 'question', id: 'q-newman' },
    { kind: 'question', id: 'q-fischer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-cram',
      titre: 'La représentation de Cram',
      approches: [
        {
          titre: 'Trois sortes de traits',
          texte: 'Tu connais la formule développée plane, où tout est dessiné à plat. Mais un carbone lié à quatre atomes est en réalité au centre d’un tétraèdre : ses liaisons pointent dans l’espace. La représentation de Cram le montre :\n• trait simple : liaison dans le plan de la feuille ;\n• coin PLEIN (triangle noirci) : liaison vers l’AVANT, vers toi ;\n• coin HACHURÉ : liaison vers l’ARRIÈRE, derrière la feuille.\n\nEn général : deux traits simples, un coin plein, un coin hachuré.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plein = « je sors de la feuille ». Hachuré = « je m’enfonce dans la feuille ».\n\nCHFClBr avec F en coin plein : F est l’atome le plus proche de toi.',
        },
      ],
      exemple: { enonce: 'Carbone central : H en coin hachuré, OH en coin plein, CH₃ et C₂H₅ en traits simples.', etapes: ['OH pointe vers l’observateur.', 'H est derrière la feuille.', 'CH₃ et C₂H₅ sont dans le plan.'] },
    },
    {
      id: 'e-newman-fischer',
      titre: 'Newman et Fischer',
      approches: [
        {
          titre: 'Deux autres façons de voir',
          texte: 'Tu sais lire Cram. Deux autres façons existent :\n• NEWMAN : on regarde la molécule dans l’axe d’une liaison C–C. Le carbone de devant est un POINT où se rejoignent ses trois liaisons ; le carbone de derrière est un CERCLE.\n• FISCHER : la chaîne carbonée est verticale. Au niveau de chaque carbone, les liaisons HORIZONTALES pointent vers l’AVANT, les liaisons VERTICALES vers l’ARRIÈRE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Newman : point = devant, cercle = derrière.\nFischer : horizontal = vers moi (« les bras qui t’embrassent »), vertical = vers l’arrière.',
        },
      ],
      exemple: { enonce: 'Projection de Fischer : OH à droite, H à gauche, chaîne verticale.', etapes: ['OH et H sont horizontaux : ils pointent vers l’avant.', 'Les carbones haut et bas pointent vers l’arrière.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Cram : trait = plan ; coin plein = avant ; coin hachuré = arrière.\nNewman : vue dans l’axe C–C ; point = carbone avant, cercle = carbone arrière.\nFischer : chaîne verticale ; horizontales vers l’avant, verticales vers l’arrière.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une même molécule peut être dessinée des trois façons : seul le point de vue change.',
        },
      ],
      exemple: { enonce: 'Coin plein en Cram.', etapes: ['Liaison vers l’observateur.'] },
    },
    {
      id: 'x-coins',
      titre: 'Plein devant, hachuré derrière',
      approches: [
        {
          titre: 'Comme une perspective',
          texte: 'Le coin PLEIN s’élargit vers toi : il sort de la feuille, l’atome est devant. Le coin HACHURÉ représente une liaison qu’on voit « à travers » la feuille : l’atome est derrière. Ne pas les inverser, sinon on dessine l’image de la molécule dans un miroir.',
        },
        {
          titre: 'Repère',
          texte: 'Plein = plus proche ; hachuré = caché derrière.',
        },
      ],
      exemple: { enonce: 'H en coin hachuré.', etapes: ['H est derrière la feuille.'] },
    },
    {
      id: 'x-fischer',
      titre: 'Fischer : l’horizontale vient vers toi',
      approches: [
        {
          titre: 'Une règle fixe',
          texte: 'En projection de Fischer, chaque croisement est un carbone. Les liaisons horizontales pointent vers l’avant, les liaisons verticales vers l’arrière. C’est l’inverse de ce qu’on imagine souvent : ce sont les traits horizontaux qui sortent de la feuille.',
        },
        {
          titre: 'Image',
          texte: 'Un bonhomme qui ouvre les bras pour t’embrasser : ses bras (horizontaux) viennent vers toi.',
        },
      ],
      exemple: { enonce: 'NH₂ à gauche sur une projection de Fischer.', etapes: ['Horizontale : NH₂ pointe vers l’avant.'] },
    },
  ],

  hypotheses: [
    { id: 'coins-inverses', erreurId: 'chimie.stereochimie.cram-coins-inverses', libelle: 'tu as peut-être inversé coin plein (avant) et coin hachuré (arrière)', sondes: ['s-cram'], explication: 'x-coins', transferts: ['t-cram'] },
    { id: 'fischer-inverse', erreurId: 'chimie.stereochimie.fischer-horizontales-arriere', libelle: 'tu penses peut-être que les liaisons horizontales de Fischer pointent vers l’arrière', sondes: ['s-fischer'], explication: 'x-fischer', transferts: ['t-fischer'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-cram',
      accompagnement: { nouveauxCas: ['v-newman', 'v-cram'] },
      enonce: 'En représentation de Cram, range chaque type de trait selon la direction de la liaison.',
      format: {
        kind: 'classement',
        elements: ['Trait simple', 'Coin plein', 'Coin hachuré'],
        categories: [{ id: 'plan', label: 'Dans le plan' }, { id: 'avant', label: 'Vers l’avant' }, { id: 'arriere', label: 'Vers l’arrière' }],
        attendu: ['plan', 'avant', 'arriere'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-cram', contexte: 'conventions' } },
      diagnostics: [{ si: { element: 1, categorie: 'arriere' }, hypotheses: ['coins-inverses'] }, { si: { element: 2, categorie: 'avant' }, hypotheses: ['coins-inverses'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'arriere' }, texte: 'Le coin plein s’élargit vers toi : la liaison sort de la feuille, vers l’avant.' },
        { si: { element: 2, categorie: 'avant' }, texte: 'Le coin hachuré s’enfonce derrière la feuille : vers l’arrière.' },
        { si: { element: 0, categorie: 'avant' }, texte: 'Un trait simple reste dans le plan de la feuille.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Trait : plan ; coin plein : avant ; coin hachuré : arrière.',
    },
    {
      id: 'q-avant',
      accompagnement: { raisonnement: 'r-avant', guidage: ['g-plein'], nouveauxCas: ['v-newman', 'v-avant'] },
      enonce: 'CHFClBr en Cram : H en coin hachuré, F en coin plein, Cl et Br en traits simples. Quel atome est le plus proche de l’observateur ?',
      format: { kind: 'choix', choix: ['F', 'H', 'Cl', 'Br'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-cram', contexte: 'chfclbr' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coins-inverses'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'H est en coin hachuré : il est derrière la feuille, le plus loin de toi.' },
        { si: { choix: 2 }, texte: 'Cl est en trait simple : dans le plan, ni devant ni derrière.' },
        { si: { choix: 3 }, texte: 'Br est en trait simple : dans le plan.' },
      ],
      retourJuste: 'Oui : le coin plein pointe vers toi.',
      retourFaux: 'Le coin plein (F) pointe vers l’observateur.',
    },
    {
      id: 'q-newman',
      accompagnement: { nouveauxCas: ['v-fischer', 'v-newman'] },
      enonce: 'Dans une projection de Newman, comment est représenté le carbone de DEVANT ?',
      format: { kind: 'choix', choix: ['Par un point où se rejoignent ses liaisons', 'Par un cercle', 'Par un coin hachuré', 'Il n’est pas représenté'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-newman', contexte: 'carbone-avant' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le cercle représente le carbone de derrière, caché par celui de devant.' },
        { si: { choix: 2 }, texte: 'Les coins sont utilisés en Cram, pas en Newman.' },
        { si: { choix: 3 }, texte: 'Les deux carbones de la liaison sont représentés : un point et un cercle.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Newman : point = carbone de devant ; cercle = carbone de derrière.',
    },
    {
      id: 'q-fischer',
      accompagnement: { nouveauxCas: ['v-cram', 'v-fischer'] },
      enonce: 'Dans une projection de Fischer, les liaisons horizontales pointent :',
      format: { kind: 'choix', choix: ['vers l’avant (vers l’observateur)', 'vers l’arrière', 'dans le plan', 'vers le bas'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-fischer', contexte: 'horizontales' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['fischer-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est l’inverse : les verticales vont vers l’arrière, les horizontales vers l’avant.' },
        { si: { choix: 2 }, texte: 'Fischer est une projection : chaque liaison pointe soit vers l’avant, soit vers l’arrière.' },
        { si: { choix: 3 }, texte: 'Le haut et le bas désignent la chaîne verticale, qui part vers l’arrière.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Fischer : horizontales vers l’avant, verticales vers l’arrière.',
    },

    // ─── Variantes ───
    {
      id: 'v-cram',
      accompagnement: { nouveauxCas: ['v-newman', 't-cram'] },
      enonce: 'En Cram, un atome relié au carbone par un coin hachuré se trouve :',
      format: { kind: 'choix', choix: ['derrière la feuille', 'devant la feuille', 'dans le plan', 'au-dessus du carbone'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-cram', contexte: 'hachure' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coins-inverses'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Coin hachuré : derrière la feuille.',
    },
    {
      id: 'v-avant',
      accompagnement: { nouveauxCas: ['v-newman', 'v-fischer'] },
      enonce: 'Butan-2-ol en Cram : OH en coin hachuré, H en coin plein, CH₃ et C₂H₅ en traits simples. Quel groupe est le plus éloigné de l’observateur ?',
      format: { kind: 'choix', choix: ['OH', 'H', 'CH₃', 'C₂H₅'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-cram', contexte: 'butanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coins-inverses'] }],
      retourJuste: 'Oui : coin hachuré.',
      retourFaux: 'Le coin hachuré (OH) est derrière la feuille.',
    },
    {
      id: 'v-newman',
      accompagnement: { nouveauxCas: ['v-fischer', 'v-cram'] },
      enonce: 'Une projection de Newman montre la molécule :',
      format: { kind: 'choix', choix: ['vue dans l’axe d’une liaison carbone–carbone', 'vue de dessus, à plat', 'avec la chaîne verticale', 'sans ses atomes d’hydrogène'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-newman', contexte: 'principe' } },
      retourJuste: 'Oui.',
      retourFaux: 'Newman : on regarde dans l’axe d’une liaison C–C.',
    },
    {
      id: 'v-fischer',
      accompagnement: { nouveauxCas: ['v-cram', 'v-avant'] },
      enonce: 'Projection de Fischer d’un acide aminé : NH₂ à gauche, H à droite, COOH en haut, CH₃ en bas. Quels groupes pointent vers l’arrière ?',
      format: { kind: 'choix', choix: ['COOH et CH₃', 'NH₂ et H', 'NH₂ et COOH', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-fischer', contexte: 'acide-amine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['fischer-inverse'] }],
      retourJuste: 'Oui : les verticales.',
      retourFaux: 'Les verticales (COOH, CH₃) vont vers l’arrière ; les horizontales (NH₂, H) vers l’avant.',
    },

    // ─── Transferts ───
    {
      id: 't-cram',
      enonce: 'Un élève dessine en Cram : OH en coin plein, H en coin hachuré. Son voisin dessine la même molécule avec OH en coin hachuré et H en coin plein, le reste identique. Ont-ils dessiné exactement la même vue ?',
      format: { kind: 'choix', choix: ['Non, OH et H ont échangé avant et arrière', 'Oui, plein et hachuré veulent dire la même chose', 'Oui, seuls les traits simples comptent', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-cram', contexte: 'deux-dessins' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coins-inverses'] }],
      retourJuste: 'Oui : échanger plein et hachuré change la disposition dans l’espace.',
      retourFaux: 'Plein = avant, hachuré = arrière : les deux dessins ne montrent pas la même disposition.',
    },
    {
      id: 't-fischer',
      enonce: 'Un élève construit un modèle moléculaire à partir d’une projection de Fischer. Il place OH (à droite sur la projection) derrière le carbone. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non, OH horizontal doit pointer vers lui', 'Oui, tout ce qui est à droite va derrière', 'Oui, les horizontales vont vers l’arrière', 'Peu importe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-fischer', contexte: 'modele' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['fischer-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'En Fischer, une liaison horizontale pointe vers l’observateur : OH doit être devant.',
    },

    // ─── Sondes ───
    {
      id: 's-cram',
      enonce: 'En Cram, le coin plein représente une liaison :',
      format: { kind: 'choix', choix: ['vers l’avant', 'vers l’arrière'], bonne: 0 },
      sonde: { hypothese: 'coins-inverses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Vers l’avant.',
    },
    {
      id: 's-fischer',
      enonce: 'En Fischer, les liaisons horizontales pointent :',
      format: { kind: 'choix', choix: ['vers l’avant', 'vers l’arrière'], bonne: 0 },
      sonde: { hypothese: 'fischer-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Vers l’avant.',
    },

    // ─── Appui ───
    {
      id: 'r-avant',
      appui: 'raisonnement',
      enonce: 'Pour savoir quel atome est le plus proche de toi en Cram, que faut-il chercher ?',
      format: { kind: 'choix', choix: ['L’atome relié par un coin plein', 'L’atome relié par un coin hachuré', 'L’atome le plus lourd', 'L’atome écrit en premier'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coins-inverses'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le coin hachuré part derrière la feuille : c’est le plus éloigné.' },
        { si: { choix: 2 }, texte: 'La masse ne dit rien de la position dans l’espace.' },
        { si: { choix: 3 }, texte: 'L’ordre d’écriture ne dit rien ; seule la forme du trait compte.' },
      ],
      retourJuste: 'Exact. Pourquoi : le coin plein s’élargit vers toi, comme une perspective.',
      retourFaux: 'Le coin plein indique une liaison qui sort de la feuille vers toi.',
    },
    {
      id: 'g-plein',
      appui: 'guidage',
      enonce: 'Dans CHFClBr, quel atome est relié par un coin plein ?',
      format: { kind: 'choix', choix: ['F', 'H', 'Cl'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'H est en coin hachuré.' },
        { si: { choix: 2 }, texte: 'Cl est en trait simple.' },
      ],
      retourJuste: 'Exact : F, donc F est le plus proche.',
      retourFaux: 'F est en coin plein : c’est lui le plus proche.',
    },
  ],
};
