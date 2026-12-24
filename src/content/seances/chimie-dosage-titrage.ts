import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Dosages acido-basiques, sous-chapitre « titrage pH-métrique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la réaction H₃O⁺ + HO⁻ → 2 H₂O (chapitre pH et eau).
 */

export const SEANCE_CHIMIE_DOSAGE_TITRAGE: Seance = {
  id: 'seance-chimie-dosage-titrage',
  titre: 'Le titrage pH-métrique',
  subjectId: 'chimie',
  objectif: 'Décrire un titrage pH-métrique (solution titrée dans le bécher, solution titrante dans la burette, réaction support totale), lire correctement la burette et décrire l’allure de la courbe pH = f(Vb).',
  objectifs: [
    'Distinguer solution titrée et solution titrante.',
    'Choisir la verrerie : pipette jaugée, burette graduée, bécher.',
    'Lire un volume à la burette sans erreur de parallaxe.',
    'Décrire l’allure de la courbe pH = f(Vb) et son saut de pH.',
  ],
  chapterId: 'acide-base',
  notions: ['dosage'],
  competencyId: 'pct.dosage.lecture',
  sousChapitre: 'chimie/acide-base/titrage-ph-metrique',
  review: 'pending',
  variantes: {
    'q-role': ['v-role'],
    'q-verrerie': ['v-verrerie'],
    'q-courbe': ['v-courbe'],
    'q-reaction': ['v-reaction'],
  },
  limite: 'Titrage d’un acide par une base forte (et l’inverse) ; l’étalonnage du pH-mètre est seulement cité.',

  deroule: [
    { kind: 'explication', id: 'e-principe' },
    { kind: 'question', id: 'q-role' },
    { kind: 'question', id: 'q-verrerie' },
    { kind: 'explication', id: 'e-courbe' },
    { kind: 'question', id: 'q-reaction' },
    { kind: 'question', id: 'q-courbe' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-principe',
      titre: 'Doser, c’est trouver une concentration',
      approches: [
        {
          titre: 'Le montage',
          texte: 'Tu connais la réaction H₃O⁺ + HO⁻ → 2 H₂O, rapide et totale. On l’utilise pour DOSER (ou titrer) : trouver la concentration inconnue d’une solution.\n• Solution TITRÉE : celle dont on cherche la concentration. On en prélève un volume précis Va à la PIPETTE JAUGÉE, dans un BÉCHER.\n• Solution TITRANTE : de concentration connue Cb, placée dans la BURETTE GRADUÉE et versée peu à peu.\n\nUne sonde de pH-mètre (étalonné) plonge dans le bécher, agité par un agitateur magnétique.',
        },
        {
          titre: 'La lecture de la burette',
          texte: 'On lit le volume versé Vb avec l’œil à hauteur du BAS du ménisque. Regarder d’en haut ou d’en bas donne une erreur de parallaxe.',
        },
      ],
      exemple: { enonce: 'Doser du vinaigre par la soude.', etapes: ['Vinaigre (titré) : pipette → bécher.', 'Soude (titrante, Cb connue) : burette.'] },
    },
    {
      id: 'e-courbe',
      titre: 'La courbe pH = f(Vb)',
      approches: [
        {
          titre: 'Trois parties',
          texte: 'Tu sais que la base versée consomme l’acide du bécher. On note le pH après chaque ajout et on trace pH = f(Vb) :\n1. au début, le pH monte lentement (il reste de l’acide) ;\n2. puis il monte brusquement : c’est le SAUT DE PH, autour de l’équivalence ;\n3. ensuite il monte à nouveau lentement (la base est en excès).\n\nPrès du saut, on verse goutte à goutte pour avoir assez de points.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plat, puis saut vertical, puis plat : le saut indique l’équivalence.',
        },
      ],
      exemple: { enonce: 'HCl dosé par la soude.', etapes: ['pH ≈ 2 au début.', 'Saut vers pH 7.', 'pH ≈ 12 à la fin.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Titrée : pipette jaugée + bécher. Titrante : burette.\nRéaction support rapide et totale.\nCourbe : montée lente, saut de pH (équivalence), montée lente.\nLecture : œil au bas du ménisque.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La concentration CONNUE est toujours dans la burette.',
        },
      ],
      exemple: { enonce: 'Où mettre la soude à 0,10 mol/L ?', etapes: ['Dans la burette (concentration connue).'] },
    },
    {
      id: 'x-role',
      titre: 'Connue dans la burette',
      approches: [
        {
          titre: 'Qui est inconnue ?',
          texte: 'La solution dont on cherche la concentration est la solution TITRÉE : on en prélève un volume précis au bécher. La solution de concentration CONNUE est la TITRANTE : on mesure le volume versé à la burette. Inverser les rôles empêche le calcul de la concentration inconnue.',
        },
        {
          titre: 'Repère',
          texte: 'Burette = je connais C, je mesure V.',
        },
      ],
      exemple: { enonce: 'Acide de concentration inconnue, soude à 0,10 mol/L.', etapes: ['Acide : titré (bécher).', 'Soude : titrante (burette).'] },
    },
    {
      id: 'x-courbe',
      titre: 'Le saut, c’est l’équivalence',
      approches: [
        {
          titre: 'Variation brusque',
          texte: 'Le pH ne monte pas régulièrement. Tant qu’il reste de l’acide, chaque ajout de base est consommé : le pH monte peu. Quand l’acide est épuisé, quelques gouttes de base en excès font bondir le pH : c’est le saut, signe de l’équivalence.',
        },
        {
          titre: 'Repère',
          texte: 'Pas une droite : un « S » allongé.',
        },
      ],
      exemple: { enonce: 'Où est l’équivalence ?', etapes: ['Au milieu du saut de pH.'] },
    },
  ],

  hypotheses: [
    { id: 'role-inverse', erreurId: 'chimie.acide-base.titree-titrante-inversees', libelle: 'tu as peut-être inversé la solution titrée et la solution titrante', sondes: ['s-role'], explication: 'x-role', transferts: ['t-role'] },
    { id: 'courbe-lineaire', erreurId: 'chimie.acide-base.courbe-sans-saut', libelle: 'tu penses peut-être que le pH augmente régulièrement, sans saut', sondes: ['s-courbe'], explication: 'x-courbe', transferts: ['t-courbe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-role',
      accompagnement: { raisonnement: 'r-role', guidage: ['g-connue'], nouveauxCas: ['v-verrerie', 'v-role'] },
      enonce: 'On veut connaître la concentration d’une solution d’acide chlorhydrique avec de la soude à 0,10 mol/L. Range chaque élément au bon endroit.',
      format: {
        kind: 'classement',
        elements: ['Acide chlorhydrique', 'Soude à 0,10 mol/L', 'Volume prélevé à la pipette', 'Volume lu à la burette'],
        categories: [{ id: 'becher', label: 'Bécher (titrée)' }, { id: 'burette', label: 'Burette (titrante)' }],
        attendu: ['becher', 'burette', 'becher', 'burette'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'roles-solutions', contexte: 'hcl-soude' } },
      diagnostics: [{ si: { element: 0, categorie: 'burette' }, hypotheses: ['role-inverse'] }, { si: { element: 1, categorie: 'becher' }, hypotheses: ['role-inverse'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'burette' }, texte: 'L’acide est de concentration inconnue : il est titré, dans le bécher.' },
        { si: { element: 1, categorie: 'becher' }, texte: 'La soude a une concentration connue : elle va dans la burette.' },
        { si: { element: 2, categorie: 'burette' }, texte: 'La pipette sert à prélever la solution titrée, placée dans le bécher.' },
        { si: { element: 3, categorie: 'becher' }, texte: 'On lit à la burette le volume de titrante versé.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Inconnue : bécher ; connue : burette.',
    },
    {
      id: 'q-verrerie',
      accompagnement: { nouveauxCas: ['v-reaction', 'v-verrerie'] },
      enonce: 'Pour lire le volume versé à la burette, l’œil doit être placé :',
      format: { kind: 'choix', choix: ['à hauteur du bas du ménisque', 'au-dessus du ménisque', 'au-dessous du ménisque', 'n’importe où'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture-burette', contexte: 'menisque' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Regarder d’en haut fausse la lecture (parallaxe).' },
        { si: { choix: 2 }, texte: 'Regarder d’en bas fausse aussi la lecture.' },
        { si: { choix: 3 }, texte: 'La position de l’œil change la graduation lue.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Œil à hauteur du bas du ménisque.',
    },
    {
      id: 'q-reaction',
      accompagnement: { nouveauxCas: ['v-courbe', 'v-reaction'] },
      enonce: 'La réaction support d’un titrage doit être :',
      format: { kind: 'choix', choix: ['rapide et totale', 'lente et totale', 'rapide et partielle', 'lente et partielle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reaction-support', contexte: 'conditions' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Lente, il faudrait attendre après chaque ajout.' },
        { si: { choix: 2 }, texte: 'Partielle, la quantité versée ne correspondrait pas à la quantité dosée.' },
        { si: { choix: 3 }, texte: 'Il faut à la fois rapide et totale.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rapide et totale.',
    },
    {
      id: 'q-courbe',
      accompagnement: { nouveauxCas: ['v-role', 'v-courbe'] },
      enonce: 'Lors du titrage d’un acide par la soude, comment évolue le pH autour de l’équivalence ?',
      format: { kind: 'choix', choix: ['Il varie brusquement (saut de pH)', 'Il augmente régulièrement', 'Il diminue', 'Il reste constant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'allure-courbe', contexte: 'acide-par-soude' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['courbe-lineaire'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Quand l’acide est épuisé, quelques gouttes de base font bondir le pH.' },
        { si: { choix: 2 }, texte: 'On ajoute une base : le pH augmente.' },
        { si: { choix: 3 }, texte: 'Le pH change à chaque ajout de base.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Saut de pH à l’équivalence.',
    },

    // ─── Variantes ───
    {
      id: 'v-role',
      accompagnement: { nouveauxCas: ['v-verrerie', 'v-courbe'] },
      enonce: 'Dans un titrage, la solution titrante est celle :',
      format: { kind: 'choix', choix: ['de concentration connue, dans la burette', 'de concentration inconnue, dans le bécher', 'que l’on prélève à la pipette', 'qui sert à étalonner le pH-mètre'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'roles-solutions', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['role-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Titrante : connue, burette.',
    },
    {
      id: 'v-verrerie',
      accompagnement: { nouveauxCas: ['v-reaction', 'v-courbe'] },
      enonce: 'Pour prélever précisément Va = 20,0 mL de solution titrée, on utilise :',
      format: { kind: 'choix', choix: ['une pipette jaugée', 'un bécher gradué', 'une éprouvette', 'la burette'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture-burette', contexte: 'pipette' } },
      retourJuste: 'Oui.',
      retourFaux: 'Pipette jaugée : la plus précise pour un volume fixé.',
    },
    {
      id: 'v-reaction',
      accompagnement: { nouveauxCas: ['v-courbe', 'v-role'] },
      enonce: 'Pour le titrage d’un acide fort par une base forte, la réaction support est :',
      format: { kind: 'choix', choix: ['H₃O⁺ + HO⁻ → 2 H₂O', 'H₂O + H₂O → H₃O⁺ + HO⁻', 'Na⁺ + Cl⁻ → NaCl', 'H₃O⁺ → H⁺ + H₂O'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reaction-support', contexte: 'fort-fort' } },
      retourJuste: 'Oui.',
      retourFaux: 'H₃O⁺ + HO⁻ → 2 H₂O.',
    },
    {
      id: 'v-courbe',
      accompagnement: { nouveauxCas: ['v-role', 't-courbe'] },
      enonce: 'Pourquoi verse-t-on goutte à goutte près du saut de pH ?',
      format: { kind: 'choix', choix: ['Pour avoir assez de points là où le pH varie vite', 'Pour ralentir la réaction', 'Pour éviter que la burette se vide', 'Pour refroidir la solution'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'allure-courbe', contexte: 'goutte-a-goutte' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['courbe-lineaire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le pH varie brusquement : il faut des points serrés.',
    },

    // ─── Transferts ───
    {
      id: 't-role',
      enonce: 'Une usine veut contrôler la concentration d’un détartrant acide. Elle dispose de soude à 0,050 mol/L. Que met-on dans la burette ?',
      format: { kind: 'choix', choix: ['La soude', 'Le détartrant', 'De l’eau distillée', 'L’indicateur coloré'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'roles-solutions', contexte: 'detartrant' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['role-inverse'] }],
      retourJuste: 'Oui : concentration connue.',
      retourFaux: 'La soude (connue) va dans la burette.',
    },
    {
      id: 't-courbe',
      enonce: 'Un élève relève pH = 3,0 ; 3,2 ; 3,5 ; 4,0 ; 9,5 ; 11,0 pour des ajouts réguliers de soude. Entre 4,0 et 9,5, il se produit :',
      format: { kind: 'choix', choix: ['le saut de pH : l’équivalence', 'une erreur de mesure', 'une montée régulière', 'la demi-équivalence'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'allure-courbe', contexte: 'releves' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['courbe-lineaire'] }, { si: { choix: 2 }, hypotheses: ['courbe-lineaire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le bond du pH est le saut de l’équivalence.',
    },

    // ─── Sondes ───
    {
      id: 's-role',
      enonce: 'La solution de concentration connue se place :',
      format: { kind: 'choix', choix: ['dans la burette', 'dans le bécher'], bonne: 0 },
      sonde: { hypothese: 'role-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Dans la burette.',
    },
    {
      id: 's-courbe',
      enonce: 'La courbe pH = f(Vb) d’un titrage présente :',
      format: { kind: 'choix', choix: ['un saut de pH', 'une droite'], bonne: 0 },
      sonde: { hypothese: 'courbe-lineaire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un saut de pH.',
    },

    // ─── Appui ───
    {
      id: 'r-role',
      appui: 'raisonnement',
      enonce: 'Avec la burette, on mesure le volume versé. Pour en déduire une quantité de matière (n = C × V), il faut connaître :',
      format: { kind: 'choix', choix: ['la concentration de la solution de la burette', 'la concentration de la solution du bécher', 'la masse du bécher'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['role-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est justement celle qu’on cherche.' },
        { si: { choix: 2 }, texte: 'La masse ne donne pas la quantité versée.' },
      ],
      retourJuste: 'Exact : la solution connue va donc dans la burette.',
      retourFaux: 'Il faut connaître C de la burette.',
    },
    {
      id: 'g-connue',
      appui: 'guidage',
      enonce: 'Laquelle des deux solutions a une concentration connue ?',
      format: { kind: 'choix', choix: ['La soude à 0,10 mol/L', 'L’acide chlorhydrique'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['role-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’énoncé cherche la concentration de l’acide.' }],
      retourJuste: 'Exact : la soude va dans la burette.',
      retourFaux: 'La soude : burette.',
    },
  ],
};
