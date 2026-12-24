import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Programmation C, sous-chapitre « structures de contrôle et tableaux en C ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : Si, Pour, TantQue, Répéter et les tableaux T[1..n] du chapitre Algorithmique.
 */

export const SEANCE_INFO_C_CONTROLE: Seance = {
  id: 'seance-info-c-controle',
  titre: 'Structures de contrôle et tableaux en C',
  subjectId: 'informatique',
  objectif: 'Traduire en C les structures algorithmiques : if/else, for, while, do…while, distinguer = (affectation) et == (comparaison), et parcourir un tableau int t[n] dont les indices vont de 0 à n − 1.',
  objectifs: [
    'Traduire Si … Sinon en if / else.',
    'Traduire Pour en for.',
    'Distinguer = et ==.',
    'Utiliser les indices de 0 à n − 1.',
  ],
  chapterId: 'programmation-c',
  notions: ['langage-c'],
  competencyId: 'info.c.traduire',
  sousChapitre: 'informatique/programmation-c/implementation-structures-controle-tableaux',
  review: 'pending',
  variantes: {
    'q-for': ['v-for'],
    'q-egal': ['v-egal'],
    'q-indices': ['v-indices'],
    'q-traduire': ['v-traduire'],
  },
  limite: 'Opérateurs logiques && (et), || (ou), ! (non) ; tableaux à une dimension.',

  deroule: [
    { kind: 'explication', id: 'e-controle' },
    { kind: 'question', id: 'q-traduire' },
    { kind: 'question', id: 'q-egal' },
    { kind: 'explication', id: 'e-tableaux' },
    { kind: 'question', id: 'q-for' },
    { kind: 'question', id: 'q-indices' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-controle',
      titre: 'Les structures en C',
      approches: [
        {
          titre: 'Traduction mot à mot',
          texte: 'Tu connais Si, Pour, TantQue, Répéter. En C :\n• if (condition) { … } else { … }\n• for (i = 1; i <= 10; i++) { … } — départ ; condition ; pas (i++ ajoute 1)\n• while (condition) { … }\n• do { … } while (condition); (au moins un tour)\n\nComparaisons : == (égal), != (différent), <, >, <=, >=. Logique : && (et), || (ou), ! (non).\nAttention : = AFFECTE, == COMPARE. if (x = 0) est une erreur classique.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si note ≥ 10 Alors … devient if (note >= 10) { … }.',
        },
      ],
      exemple: { enonce: 'TantQue n > 0 Faire n ← n div 10.', etapes: ['while (n > 0) { n = n / 10; }'] },
    },
    {
      id: 'e-tableaux',
      titre: 'Tableaux : on commence à 0',
      approches: [
        {
          titre: 'Indices de 0 à n − 1',
          texte: 'Tu as utilisé T[1..n] en algorithmique. En C, int t[5]; déclare 5 cases d’indices 0, 1, 2, 3, 4 : la première case est t[0], la dernière t[4]. t[5] n’existe pas !\n\nParcours :\nfor (i = 0; i < 5; i++) { s = s + t[i]; }\nOn part de 0 et on s’arrête AVANT 5 (i < 5, et non i <= 5).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Taille n ⇒ indices 0 à n − 1 ⇒ for (i = 0; i < n; i++).',
        },
      ],
      exemple: { enonce: 'int t[3] = {4, 7, 2}; t[1] ?', etapes: ['t[0] = 4, t[1] = 7.', 't[1] vaut 7.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'if/else ; for (début; condition; pas) ; while ; do … while.\n= affecte ; == compare ; && et ; || ou ; ! non.\nint t[n] : indices 0 à n − 1 ; parcours for (i = 0; i < n; i++).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans un if ou un while, cherche un == et non un =.',
        },
      ],
      exemple: { enonce: 'Afficher les 10 cases de t.', etapes: ['for (i = 0; i < 10; i++) printf("%d\\n", t[i]);'] },
    },
    {
      id: 'x-egal',
      titre: 'Affecter ou comparer',
      approches: [
        {
          titre: '= ne teste rien',
          texte: 'x = 0 RANGE 0 dans x ; x == 0 DEMANDE si x vaut 0. Dans if (x = 0), on écrase x et la condition vaut toujours faux (0). Pour tester une égalité, il faut toujours ==.',
        },
        {
          titre: 'Repère',
          texte: 'Dans une condition : ==.',
        },
      ],
      exemple: { enonce: 'Tester si n vaut 5.', etapes: ['if (n == 5).'] },
    },
    {
      id: 'x-indices',
      titre: 'De 0 à n − 1',
      approches: [
        {
          titre: 'Ne pas dépasser',
          texte: 'Un tableau de n cases en C a pour dernier indice n − 1. Écrire for (i = 1; i <= n; i++) saute t[0] et lit t[n], une case qui n’existe pas : résultat faux, voire plantage. On recopie le pseudo-code T[1..n] en décalant tous les indices de 1.',
        },
        {
          titre: 'Repère',
          texte: 'for (i = 0; i < n; i++).',
        },
      ],
      exemple: { enonce: 'Dernière case de int t[40].', etapes: ['t[39].'] },
    },
  ],

  hypotheses: [
    { id: 'egal-affectation', erreurId: 'informatique.c.egal-double', libelle: 'tu as peut-être utilisé = (affectation) au lieu de == (comparaison)', sondes: ['s-egal'], explication: 'x-egal', transferts: ['t-egal'] },
    { id: 'indice-un', erreurId: 'informatique.c.indices-zero', libelle: 'tu as peut-être fait commencer les indices du tableau à 1 au lieu de 0', sondes: ['s-indices'], explication: 'x-indices', transferts: ['t-indices'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-traduire',
      accompagnement: { nouveauxCas: ['v-egal', 'v-traduire'] },
      enonce: 'Traduire en C : « Si note ≥ 10 Alors Afficher Admis Sinon Afficher Ajourné ».',
      format: { kind: 'choix', choix: ['if (note >= 10) { printf("Admis"); } else { printf("Ajourné"); }', 'if note >= 10 then printf("Admis");', 'while (note >= 10) { printf("Admis"); }', 'for (note >= 10) { printf("Admis"); }'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traduire-structure', contexte: 'si' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En C : parenthèses autour de la condition, pas de then.' },
        { si: { choix: 2 }, texte: 'while répète ; ici on choisit une seule fois.' },
        { si: { choix: 3 }, texte: 'for sert aux boucles comptées.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Si … Sinon → if (…) { … } else { … }.',
    },
    {
      id: 'q-egal',
      accompagnement: { nouveauxCas: ['v-for', 'v-egal'] },
      enonce: 'Quelle condition teste si n vaut 0 ?',
      format: { kind: 'choix', choix: ['if (n == 0)', 'if (n = 0)', 'if (n := 0)', 'if (n =< 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'egalite', contexte: 'zero' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['egal-affectation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'n = 0 range 0 dans n : ce n’est pas un test.' },
        { si: { choix: 2 }, texte: ':= n’existe pas en C.' },
        { si: { choix: 3 }, texte: '« inférieur ou égal » s’écrit <= et ne teste pas l’égalité seule.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Comparer : ==.',
    },
    {
      id: 'q-for',
      accompagnement: { nouveauxCas: ['v-indices', 'v-for'] },
      enonce: 'int s = 0, i; for (i = 1; i <= 4; i++) { s = s + i; } Valeur finale de s ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-for', contexte: 'somme' } },
      pourquoiFaux: [{ si: { valeur: '6' }, texte: 'i <= 4 inclut le tour i = 4.' }, { si: { valeur: '4' }, texte: 's accumule 1 + 2 + 3 + 4.' }],
      retourJuste: 'Oui.',
      retourFaux: '1 + 2 + 3 + 4 = 10.',
    },
    {
      id: 'q-indices',
      accompagnement: { raisonnement: 'r-premier', guidage: ['g-dernier'], nouveauxCas: ['v-traduire', 'v-indices'] },
      enonce: 'On déclare float t[5]. Quelle boucle parcourt exactement toutes les cases ?',
      format: { kind: 'choix', choix: ['for (i = 0; i < 5; i++)', 'for (i = 1; i <= 5; i++)', 'for (i = 0; i <= 5; i++)', 'for (i = 1; i < 5; i++)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'parcourir-tableau-c', contexte: 'cinq' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indice-un'] }, { si: { choix: 2 }, hypotheses: ['indice-un'] }, { si: { choix: 3 }, hypotheses: ['indice-un'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Elle saute t[0] et lit t[5], qui n’existe pas.' },
        { si: { choix: 2 }, texte: 'i = 5 lit t[5], hors du tableau.' },
        { si: { choix: 3 }, texte: 'Elle oublie t[0].' },
      ],
      retourJuste: 'Oui : indices 0 à 4.',
      retourFaux: 'De 0 à 4 : for (i = 0; i < 5; i++).',
    },

    // ─── Variantes ───
    {
      id: 'v-traduire',
      accompagnement: { nouveauxCas: ['v-egal', 'v-for'] },
      enonce: 'Traduire « Répéter Lire n Jusqu’à n ≥ 0 » en C :',
      format: { kind: 'choix', choix: ['do { scanf("%d", &n); } while (n < 0);', 'while (n >= 0) { scanf("%d", &n); }', 'for (n = 0; n >= 0; n++)', 'if (n >= 0) scanf("%d", &n);'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traduire-structure', contexte: 'repeter' } },
      retourJuste: 'Oui : on recommence tant que n < 0.',
      retourFaux: 'do … while (n < 0) : la condition est inversée.',
    },
    {
      id: 'v-egal',
      accompagnement: { nouveauxCas: ['v-for', 'v-indices'] },
      enonce: 'Que fait l’instruction x = 7; ?',
      format: { kind: 'choix', choix: ['Elle range 7 dans x', 'Elle teste si x vaut 7', 'Elle affiche 7', 'Elle compare x et 7'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'egalite', contexte: 'affectation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['egal-affectation'] }, { si: { choix: 3 }, hypotheses: ['egal-affectation'] }],
      retourJuste: 'Oui.',
      retourFaux: '= affecte.',
    },
    {
      id: 'v-for',
      accompagnement: { nouveauxCas: ['v-indices', 'v-traduire'] },
      enonce: 'Combien de fois s’exécute le corps de for (i = 0; i < 10; i++) ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-for', contexte: 'tours' } },
      retourJuste: 'Oui : i de 0 à 9.',
      retourFaux: '0 à 9 : 10 tours.',
    },
    {
      id: 'v-indices',
      accompagnement: { nouveauxCas: ['v-traduire', 'v-egal'] },
      enonce: 'int t[4] = {5, 8, 1, 6}; Que vaut t[2] ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'parcourir-tableau-c', contexte: 'lecture' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['indice-un'] }],
      retourJuste: 'Oui : t[0] = 5, t[1] = 8, t[2] = 1.',
      retourFaux: 'Indices depuis 0 : t[2] = 1.',
    },

    // ─── Transferts ───
    {
      id: 't-egal',
      enonce: 'Un programme de vote affiche toujours « Égalité » à tort : if (voixA = voixB) printf("Égalité");. Correction ?',
      format: { kind: 'choix', choix: ['if (voixA == voixB)', 'if (voixA := voixB)', 'if (voixA != voixB)', 'Rien à corriger'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'egalite', contexte: 'vote' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['egal-affectation'] }],
      retourJuste: 'Oui : = écrasait voixA.',
      retourFaux: 'Comparer avec ==.',
    },
    {
      id: 't-indices',
      enonce: 'Les 12 températures mensuelles sont dans float temp[12]. Indice de décembre ?',
      format: { kind: 'nombre', attendu: '11' },
      evaluation: { niveau: 'application', situation: { capacite: 'parcourir-tableau-c', contexte: 'mois' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['indice-un'] }],
      retourJuste: 'Oui : janvier est temp[0].',
      retourFaux: '12 cases : indices 0 à 11.',
    },

    // ─── Sondes ───
    {
      id: 's-egal',
      enonce: 'Pour tester une égalité en C, on écrit :',
      format: { kind: 'choix', choix: ['==', '='], bonne: 0 },
      sonde: { hypothese: 'egal-affectation', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '==.',
    },
    {
      id: 's-indices',
      enonce: 'La première case de int t[10] est :',
      format: { kind: 'choix', choix: ['t[0]', 't[1]'], bonne: 0 },
      sonde: { hypothese: 'indice-un', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 't[0].',
    },

    // ─── Appui ───
    {
      id: 'r-premier',
      appui: 'raisonnement',
      enonce: 'Quel est l’indice de la première case d’un tableau C ?',
      format: { kind: 'nombre', attendu: '0' },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['indice-un'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'En C, les indices commencent à 0, contrairement au pseudo-code T[1..n].' }],
      retourJuste: 'Exact : la boucle commence à i = 0.',
      retourFaux: '0.',
    },
    {
      id: 'g-dernier',
      appui: 'guidage',
      enonce: 'Quel est le dernier indice de float t[5] ?',
      format: { kind: 'nombre', attendu: '4' },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['indice-un'] }],
      pourquoiFaux: [{ si: { valeur: '5' }, texte: '5 cases : 0, 1, 2, 3, 4.' }],
      retourJuste: 'Exact : condition i < 5.',
      retourFaux: '4 : on s’arrête avant 5.',
    },
  ],
};
