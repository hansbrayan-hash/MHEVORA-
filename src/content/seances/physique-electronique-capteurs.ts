import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Électronique, sous-chapitre « capteurs ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la loi d'Ohm et les résistances en série (classe de seconde).
 */

export const SEANCE_PHYSIQUE_ELECTRONIQUE_CAPTEURS: Seance = {
  id: 'seance-physique-electronique-capteurs',
  titre: 'Les capteurs résistifs',
  subjectId: 'physique',
  objectif: 'Connaître le comportement d’une thermistance CTN et d’une photorésistance, et calculer la tension de sortie d’un pont diviseur u = E R / (R + R_c).',
  objectifs: [
    'Savoir qu’un capteur transforme une grandeur physique en grandeur électrique.',
    'Connaître le sens de variation d’une CTN et d’une photorésistance.',
    'Calculer la tension d’un pont diviseur.',
    'Prévoir comment la tension varie quand la grandeur mesurée change.',
  ],
  chapterId: 'electronique',
  notions: ['capteurs'],
  competencyId: 'physique.electronique.montage',
  sousChapitre: 'physique/electronique/capteurs',
  review: 'pending',
  variantes: {
    'q-sens': ['v-sens'],
    'q-pont': ['v-pont'],
    'q-evolution': ['v-evolution'],
    'q-role': ['v-role'],
  },
  limite: 'Capteurs résistifs en pont diviseur ; l’étalonnage complet d’un capteur se fait en travaux pratiques.',

  deroule: [
    { kind: 'explication', id: 'e-capteurs' },
    { kind: 'question', id: 'q-role' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-pont' },
    { kind: 'question', id: 'q-pont' },
    { kind: 'question', id: 'q-evolution' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-capteurs',
      titre: 'Un capteur traduit le monde en électricité',
      approches: [
        {
          titre: 'Une résistance qui change',
          texte: 'Tu connais les résistances fixes. Un capteur résistif est une résistance qui CHANGE selon une grandeur physique. Il transforme ainsi une température, un éclairement… en grandeur électrique.\n\n• Thermistance CTN (coefficient de température négatif) : sa résistance DIMINUE quand la température AUGMENTE.\n• Photorésistance (LDR) : sa résistance DIMINUE quand la lumière AUGMENTE. Grande dans le noir, faible en plein soleil.',
        },
        {
          titre: 'Plus simplement',
          texte: 'CTN : plus chaud → moins de résistance. LDR : plus de lumière → moins de résistance.\n\nUn capteur est l’entrée d’une chaîne électronique : il « sent », puis l’électronique traite et agit.',
        },
      ],
      exemple: { enonce: 'Une LDR vaut 100 kΩ dans le noir. En plein jour, sa résistance est :', etapes: ['Plus de lumière → résistance plus faible.', 'Par exemple quelques centaines d’ohms.'] },
    },
    {
      id: 'e-pont',
      titre: 'Le pont diviseur de tension',
      approches: [
        {
          titre: 'Transformer une résistance en tension',
          texte: 'Tu as vu que le capteur change de résistance R_c. Pour mesurer, on le place en série avec une résistance fixe R, sous une tension E. Le courant est I = E / (R + R_c), et la tension aux bornes de R vaut :\nu = R × I = E × R / (R + R_c)\n\nQuand R_c diminue, le dénominateur diminue, donc u AUGMENTE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'E = 10 V, R = 1 kΩ, R_c = 4 kΩ : u = 10 × 1 / (1 + 4) = 2 V.\nSi R_c tombe à 1 kΩ : u = 10 × 1 / 2 = 5 V.\n\nLes deux résistances se « partagent » la tension, proportionnellement à leur valeur.',
        },
      ],
      exemple: { enonce: 'E = 12 V, R = 2 kΩ, R_c = 4 kΩ. Tension aux bornes de R ?', etapes: ['u = 12 × 2 / (2 + 4).', 'u = 24 / 6 = 4 V.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'CTN : R diminue quand T augmente. LDR : R diminue quand l’éclairement augmente.\nPont diviseur : u = E R / (R + R_c) aux bornes de la résistance fixe.\nR_c diminue → u (aux bornes de R) augmente.',
        },
        {
          titre: 'Se vérifier',
          texte: 'u est toujours comprise entre 0 et E.',
        },
      ],
      exemple: { enonce: 'R = R_c.', etapes: ['u = E / 2.'] },
    },
    {
      id: 'x-sens',
      titre: 'CTN et LDR : la résistance diminue',
      approches: [
        {
          titre: 'Négatif veut dire « en sens inverse »',
          texte: 'CTN signifie « coefficient de température négatif » : quand la température monte, la résistance baisse. De même, une photorésistance a une résistance plus faible quand elle reçoit plus de lumière.',
        },
        {
          titre: 'Repère',
          texte: 'Plus de chaleur ou plus de lumière → les charges circulent mieux → moins de résistance.',
        },
      ],
      exemple: { enonce: 'Une CTN passe de 20 °C à 60 °C.', etapes: ['Sa résistance diminue.'] },
    },
    {
      id: 'x-pont',
      titre: 'Bien placer R au numérateur',
      approches: [
        {
          titre: 'u aux bornes de R',
          texte: 'La tension aux bornes de la résistance fixe R est u = E R / (R + R_c) : au numérateur, la résistance AUX BORNES DE LAQUELLE on mesure. Aux bornes du capteur, ce serait E R_c / (R + R_c).',
        },
        {
          titre: 'Contrôle',
          texte: 'Les deux tensions s’ajoutent pour donner E.',
        },
      ],
      exemple: { enonce: 'E = 10 V, R = 1 kΩ, R_c = 4 kΩ.', etapes: ['Aux bornes de R : 2 V.', 'Aux bornes du capteur : 8 V. Total : 10 V.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-ctn', erreurId: 'physique.electronique.sens-capteur-resistif', libelle: 'tu penses peut-être que la résistance d’une CTN ou d’une LDR augmente avec la chaleur ou la lumière', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'pont-inverse', erreurId: 'physique.electronique.pont-diviseur-numerateur', libelle: 'tu as peut-être mis la résistance du capteur au numérateur au lieu de celle aux bornes de laquelle on mesure', sondes: ['s-pont'], explication: 'x-pont', transferts: ['t-pont'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-role',
      accompagnement: { nouveauxCas: ['v-sens', 'v-role'] },
      enonce: 'Quel est le rôle d’un capteur dans une chaîne électronique ?',
      format: { kind: 'choix', choix: ['Transformer une grandeur physique (température, lumière…) en grandeur électrique', 'Amplifier une tension', 'Fournir l’énergie au circuit', 'Afficher le résultat'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-capteur', contexte: 'chaine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Amplifier, c’est le rôle de l’étage de traitement (par exemple un amplificateur opérationnel).' },
        { si: { choix: 2 }, texte: 'C’est le rôle de l’alimentation.' },
        { si: { choix: 3 }, texte: 'Afficher, c’est le rôle de l’actionneur ou de l’afficheur, en fin de chaîne.' },
      ],
      retourJuste: 'Oui : le capteur est l’entrée de la chaîne.',
      retourFaux: 'Un capteur traduit une grandeur physique en grandeur électrique : c’est l’entrée de la chaîne.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-pont', 'v-sens'] },
      enonce: 'Range chaque situation selon l’effet sur la résistance du capteur.',
      format: {
        kind: 'classement',
        elements: ['Une CTN qu’on chauffe', 'Une photorésistance qu’on éclaire', 'Une photorésistance qu’on met dans le noir'],
        categories: [{ id: 'baisse', label: 'La résistance diminue' }, { id: 'hausse', label: 'La résistance augmente' }],
        attendu: ['baisse', 'baisse', 'hausse'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens-capteur', contexte: 'ctn-ldr' } },
      diagnostics: [{ si: { element: 0, categorie: 'hausse' }, hypotheses: ['sens-ctn'] }, { si: { element: 1, categorie: 'hausse' }, hypotheses: ['sens-ctn'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'hausse' }, texte: 'CTN : coefficient NÉGATIF. Plus chaud, résistance plus faible.' },
        { si: { element: 1, categorie: 'hausse' }, texte: 'Une photorésistance conduit mieux à la lumière : sa résistance diminue.' },
        { si: { element: 2, categorie: 'baisse' }, texte: 'Dans le noir, une LDR a une grande résistance.' },
      ],
      retourJuste: 'Oui : chaleur ou lumière → résistance plus faible.',
      retourFaux: 'CTN chauffée et LDR éclairée : résistance qui diminue. LDR dans le noir : elle augmente.',
    },
    {
      id: 'q-pont',
      accompagnement: { raisonnement: 'r-pont', guidage: ['g-courant'], nouveauxCas: ['v-evolution', 'v-pont'] },
      enonce: 'Un pont diviseur : E = 10 V, résistance fixe R = 1 kΩ, capteur R_c = 4 kΩ. Quelle est la tension u aux bornes de R, en V ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'pont-diviseur', contexte: '10V-1k-4k' } },
      indice: 'u = E × R / (R + R_c).',
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['pont-inverse'] }],
      pourquoiFaux: [
        { si: { valeur: '8' }, texte: '8 V est la tension aux bornes du CAPTEUR. Aux bornes de R, on met R au numérateur.' },
        { si: { valeur: '2.5' }, texte: 'Tu as divisé par R_c seulement. Le dénominateur est la somme R + R_c.' },
      ],
      retourJuste: 'Oui : 10 × 1 / 5 = 2 V.',
      retourFaux: 'u = E R / (R + R_c) = 10 × 1 / (1 + 4) = 2 V.',
    },
    {
      id: 'q-evolution',
      accompagnement: { nouveauxCas: ['v-role', 'v-evolution'] },
      enonce: 'Dans ce pont diviseur, le capteur est une CTN. La température augmente. Comment évolue la tension u aux bornes de la résistance fixe R ?',
      format: { kind: 'choix', choix: ['Elle augmente', 'Elle diminue', 'Elle ne change pas', 'Elle devient nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'evolution-tension', contexte: 'ctn-chauffe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-ctn'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Plus chaud : R_c diminue, donc R + R_c diminue, et u = E R / (R + R_c) augmente.' },
        { si: { choix: 2 }, texte: 'R_c change avec la température, donc u change aussi.' },
        { si: { choix: 3 }, texte: 'u reste entre 0 et E ; elle augmente ici.' },
      ],
      retourJuste: 'Oui : R_c diminue, donc u augmente.',
      retourFaux: 'Température ↑ → R_c ↓ → dénominateur ↓ → u ↑.',
    },

    // ─── Variantes ───
    {
      id: 'v-role',
      accompagnement: { nouveauxCas: ['v-sens', 'v-pont'] },
      enonce: 'Dans un thermostat de four, quel élément joue le rôle de capteur ?',
      format: { kind: 'choix', choix: ['La thermistance', 'La résistance chauffante', 'Le voyant lumineux', 'L’interrupteur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-capteur', contexte: 'four' } },
      retourJuste: 'Oui : elle mesure la température.',
      retourFaux: 'La thermistance « sent » la température : c’est le capteur.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-pont', 't-sens'] },
      enonce: 'Une CTN vaut 10 kΩ à 25 °C. À 80 °C, elle vaut plutôt :',
      format: { kind: 'choix', choix: ['1 kΩ', '10 kΩ', '50 kΩ', '100 kΩ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens-capteur', contexte: 'ctn-80' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sens-ctn'] }, { si: { choix: 3 }, hypotheses: ['sens-ctn'] }],
      retourJuste: 'Oui : plus chaud, résistance plus faible.',
      retourFaux: 'CTN : la résistance diminue quand la température augmente, donc moins de 10 kΩ.',
    },
    {
      id: 'v-pont',
      accompagnement: { nouveauxCas: ['v-evolution', 't-pont'] },
      enonce: 'E = 12 V, R = 2 kΩ, R_c = 4 kΩ. Tension aux bornes de R, en V ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'pont-diviseur', contexte: '12V-2k-4k' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['pont-inverse'] }],
      retourJuste: 'Oui : 12 × 2 / 6 = 4 V.',
      retourFaux: 'u = 12 × 2 / (2 + 4) = 4 V.',
    },
    {
      id: 'v-evolution',
      accompagnement: { nouveauxCas: ['v-role', 'v-sens'] },
      enonce: 'Pont diviseur avec une photorésistance comme capteur. La nuit tombe. La tension aux bornes de la résistance fixe :',
      format: { kind: 'choix', choix: ['diminue', 'augmente', 'ne change pas', 'devient égale à E'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'evolution-tension', contexte: 'ldr-nuit' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-ctn'] }],
      retourJuste: 'Oui : dans le noir R_c augmente, donc u diminue.',
      retourFaux: 'Nuit → R_c ↑ → dénominateur ↑ → u ↓.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Un lampadaire automatique s’allume quand la résistance de sa photorésistance devient grande. Il s’allume donc :',
      format: { kind: 'choix', choix: ['quand il fait sombre', 'en plein soleil', 'quand il fait chaud', 'au hasard'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-capteur', contexte: 'lampadaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-ctn'] }],
      retourJuste: 'Oui : LDR grande dans le noir.',
      retourFaux: 'La résistance d’une LDR est grande dans l’obscurité : il s’allume quand il fait sombre.',
    },
    {
      id: 't-pont',
      enonce: 'Un pont diviseur de capteur de niveau : E = 9 V, R = 3 kΩ, R_c = 6 kΩ. Tension aux bornes de R, en V ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'pont-diviseur', contexte: 'niveau' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['pont-inverse'] }],
      retourJuste: 'Oui : 9 × 3 / 9 = 3 V.',
      retourFaux: 'u = 9 × 3 / (3 + 6) = 3 V.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Quand on éclaire une photorésistance, sa résistance :',
      format: { kind: 'choix', choix: ['diminue', 'augmente'], bonne: 0 },
      sonde: { hypothese: 'sens-ctn', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle diminue.',
    },
    {
      id: 's-pont',
      enonce: 'Dans u = E × ? / (R + R_c), pour la tension aux bornes de la résistance fixe R, on met au numérateur :',
      format: { kind: 'choix', choix: ['R', 'R_c'], bonne: 0 },
      sonde: { hypothese: 'pont-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La résistance aux bornes de laquelle on mesure : R.',
    },

    // ─── Appui ───
    {
      id: 'r-pont',
      appui: 'raisonnement',
      enonce: 'R et R_c sont en série sous E. Quel est le courant I qui les traverse ?',
      format: { kind: 'choix', choix: ['I = E / (R + R_c)', 'I = E / R', 'I = E × (R + R_c)', 'I = E / R_c'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En série, le courant traverse les deux résistances : elles s’ajoutent.' },
        { si: { choix: 2 }, texte: 'Loi d’Ohm : I = U / R, on divise, on ne multiplie pas.' },
        { si: { choix: 3 }, texte: 'Le capteur n’est pas seul : la résistance totale est R + R_c.' },
      ],
      retourJuste: 'Exact. Pourquoi c’est utile : ensuite u = R × I = E R / (R + R_c).',
      retourFaux: 'En série, R_totale = R + R_c, donc I = E / (R + R_c). Puis u = R I.',
    },
    {
      id: 'g-courant',
      appui: 'guidage',
      enonce: 'E = 10 V et R + R_c = 5 kΩ. Le courant vaut I = 2 mA. Quelle est la tension u = R × I aux bornes de R = 1 kΩ, en V ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '8' }, texte: '8 V serait aux bornes du capteur (4 kΩ × 2 mA). Aux bornes de R : 1 kΩ × 2 mA.' }],
      retourJuste: 'Exact : 1000 × 0,002 = 2 V.',
      retourFaux: 'u = 1000 Ω × 0,002 A = 2 V.',
    },
  ],
};
