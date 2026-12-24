import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Programmation C, sous-chapitre « entrées-sorties (scanf, printf) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : Lire et Afficher des algorithmes, et les types int, float, char (séance précédente).
 */

export const SEANCE_INFO_C_ES: Seance = {
  id: 'seance-info-c-es',
  titre: 'Entrées-sorties : printf et scanf',
  subjectId: 'informatique',
  objectif: 'Afficher avec printf et lire avec scanf, en choisissant le format adapté au type (%d, %f, %lf, %c, %s) et en plaçant le & devant la variable dans scanf.',
  objectifs: [
    'Associer chaque type à son format.',
    'Écrire un scanf avec &.',
    'Prévoir l’affichage d’un printf.',
    'Utiliser %.2f.',
  ],
  chapterId: 'programmation-c',
  notions: ['langage-c'],
  competencyId: 'info.c.traduire',
  sousChapitre: 'informatique/programmation-c/entrees-sorties',
  review: 'pending',
  variantes: {
    'q-format': ['v-format'],
    'q-scanf': ['v-scanf'],
    'q-affichage': ['v-affichage'],
    'q-decimales': ['v-decimales'],
  },
  limite: 'Saisies simples ; la lecture de chaînes avec espaces n’est pas traitée.',

  deroule: [
    { kind: 'explication', id: 'e-printf' },
    { kind: 'question', id: 'q-format' },
    { kind: 'question', id: 'q-affichage' },
    { kind: 'explication', id: 'e-scanf' },
    { kind: 'question', id: 'q-scanf' },
    { kind: 'question', id: 'q-decimales' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-printf',
      titre: 'Afficher avec printf',
      approches: [
        {
          titre: 'Texte et formats',
          texte: 'Tu connais Afficher en algorithmique. En C, printf affiche un texte entre guillemets ; chaque FORMAT (%…) y est remplacé par la valeur d’une variable, dans l’ordre :\nprintf("Tu as %d ans\\n", age);\n\nFormats : %d pour int ; %f pour float ; %lf pour double (lecture) ; %c pour char ; %s pour une chaîne. %.2f affiche deux chiffres après la virgule. \\n passe à la ligne.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Avec age = 17, printf("Tu as %d ans", age) affiche : Tu as 17 ans.',
        },
      ],
      exemple: { enonce: 'float m = 12.5; printf("%.2f", m);', etapes: ['Deux décimales.', 'Affiche 12.50.'] },
    },
    {
      id: 'e-scanf',
      titre: 'Lire avec scanf',
      approches: [
        {
          titre: 'Le & devant la variable',
          texte: 'Tu sais afficher. Pour LIRE une valeur tapée au clavier :\nscanf("%d", &age);\nLe format indique le type attendu ; le & (« adresse de ») indique OÙ ranger la valeur. Sans &, scanf ne sait pas où écrire et le programme se comporte mal.\n\nException : une chaîne (tableau de char) se lit sans & : scanf("%s", nom);',
        },
        {
          titre: 'Plus simplement',
          texte: 'printf montre une valeur ; scanf a besoin de l’adresse de la boîte où la mettre : &.',
        },
      ],
      exemple: { enonce: 'Lire une moyenne float m.', etapes: ['scanf("%f", &m);'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: '%d int ; %f float ; %lf double ; %c char ; %s chaîne.\nprintf("… %d …", x); — les formats sont remplacés dans l’ordre.\nscanf("%d", &x); — & obligatoire (sauf chaîne).\n%.2f : deux décimales ; \\n : retour à la ligne.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Autant de formats que de variables, dans le même ordre et du bon type.',
        },
      ],
      exemple: { enonce: 'Afficher nom et âge.', etapes: ['printf("%s a %d ans", nom, age);'] },
    },
    {
      id: 'x-esperluette',
      titre: 'scanf veut une adresse',
      approches: [
        {
          titre: 'Le &',
          texte: 'printf reçoit des valeurs à afficher ; scanf doit MODIFIER une variable, il lui faut donc son adresse : &age. Oublier le & dans scanf est une erreur classique ; à l’inverse, on ne met pas de & dans printf.',
        },
        {
          titre: 'Repère',
          texte: 'scanf : &x. printf : x.',
        },
      ],
      exemple: { enonce: 'Lire un entier n.', etapes: ['scanf("%d", &n);'] },
    },
    {
      id: 'x-format',
      titre: 'Le format suit le type',
      approches: [
        {
          titre: 'Un format par type',
          texte: 'Afficher un float avec %d, ou lire un int avec %f, donne des valeurs absurdes : le format dit au programme comment interpréter les octets. On vérifie le type déclaré de la variable avant de choisir %d, %f ou %c.',
        },
        {
          titre: 'Repère',
          texte: 'int ↔ %d ; float ↔ %f ; char ↔ %c.',
        },
      ],
      exemple: { enonce: 'float prix ; affichage.', etapes: ['%f (ou %.2f).'] },
    },
  ],

  hypotheses: [
    { id: 'oubli-et', erreurId: 'informatique.c.scanf-adresse', libelle: 'tu as peut-être oublié le & devant la variable dans scanf, ou mis un & dans printf', sondes: ['s-scanf'], explication: 'x-esperluette', transferts: ['t-scanf'] },
    { id: 'format-type', erreurId: 'informatique.c.format-type', libelle: 'tu as peut-être utilisé un format qui ne correspond pas au type de la variable', sondes: ['s-format'], explication: 'x-format', transferts: ['t-format'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-format',
      accompagnement: { nouveauxCas: ['v-affichage', 'v-format'] },
      enonce: 'float moyenne; Quel format pour l’afficher avec printf ?',
      format: { kind: 'choix', choix: ['%f', '%d', '%c', '%s'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'format-type', contexte: 'float' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['format-type'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '%d est pour les entiers.' },
        { si: { choix: 2 }, texte: '%c est pour un caractère.' },
        { si: { choix: 3 }, texte: '%s est pour une chaîne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'float : %f.',
    },
    {
      id: 'q-affichage',
      accompagnement: { nouveauxCas: ['v-scanf', 'v-affichage'] },
      enonce: 'int a = 3, b = 8; printf("%d + %d = %d", a, b, a + b); Qu’affiche ce code ?',
      format: { kind: 'choix', choix: ['3 + 8 = 11', 'a + b = a + b', '%d + %d = %d', '8 + 3 = 11'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-affichage', contexte: 'somme' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les formats sont remplacés par les valeurs, pas par les noms.' },
        { si: { choix: 2 }, texte: 'printf remplace chaque %d.' },
        { si: { choix: 3 }, texte: 'Les valeurs sont prises dans l’ordre : a puis b.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Dans l’ordre : 3, 8, 11.',
    },
    {
      id: 'q-scanf',
      accompagnement: { raisonnement: 'r-adresse', guidage: ['g-ou'], nouveauxCas: ['v-decimales', 'v-scanf'] },
      enonce: 'int age; Quelle instruction lit l’âge au clavier ?',
      format: { kind: 'choix', choix: ['scanf("%d", &age);', 'scanf("%d", age);', 'printf("%d", &age);', 'scanf("%f", &age);'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-scanf', contexte: 'age' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-et'] }, { si: { choix: 2 }, hypotheses: ['oubli-et'] }, { si: { choix: 3 }, hypotheses: ['format-type'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans &, scanf ne sait pas où ranger la valeur.' },
        { si: { choix: 2 }, texte: 'printf affiche ; il ne lit pas.' },
        { si: { choix: 3 }, texte: 'age est un int : format %d.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'scanf, %d, et & devant age.',
    },
    {
      id: 'q-decimales',
      accompagnement: { nouveauxCas: ['v-format', 'v-decimales'] },
      enonce: 'float m = 13.456; printf("%.2f", m); Qu’affiche ce code ?',
      format: { kind: 'choix', choix: ['13.46', '13.45', '13.456', '13'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'format-decimales', contexte: 'arrondi' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'printf arrondit : 13.456 donne 13.46.' },
        { si: { choix: 2 }, texte: '%.2f limite à deux décimales.' },
        { si: { choix: 3 }, texte: '%.2f garde deux décimales.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Deux décimales, arrondi : 13.46.',
    },

    // ─── Variantes ───
    {
      id: 'v-format',
      accompagnement: { nouveauxCas: ['v-affichage', 'v-scanf'] },
      enonce: 'char c; Quel format pour lire c avec scanf ?',
      format: { kind: 'choix', choix: ['%c', '%d', '%f', '%s'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'format-type', contexte: 'char' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['format-type'] }],
      retourJuste: 'Oui.',
      retourFaux: 'char : %c.',
    },
    {
      id: 'v-affichage',
      accompagnement: { nouveauxCas: ['v-scanf', 'v-decimales'] },
      enonce: 'int n = 4; printf("Carré : %d", n * n); Qu’affiche ce code ?',
      format: { kind: 'choix', choix: ['Carré : 16', 'Carré : n * n', 'Carré : 4', 'Carré : %d'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-affichage', contexte: 'carre' } },
      retourJuste: 'Oui.',
      retourFaux: 'n * n est calculé : 16.',
    },
    {
      id: 'v-scanf',
      accompagnement: { nouveauxCas: ['v-decimales', 'v-format'] },
      enonce: 'float p; Instruction de lecture correcte ?',
      format: { kind: 'choix', choix: ['scanf("%f", &p);', 'scanf("%f", p);', 'scanf("%d", &p);', 'scanf(&p);'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-scanf', contexte: 'prix' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-et'] }, { si: { choix: 2 }, hypotheses: ['format-type'] }],
      retourJuste: 'Oui.',
      retourFaux: 'scanf("%f", &p);',
    },
    {
      id: 'v-decimales',
      accompagnement: { nouveauxCas: ['v-format', 'v-affichage'] },
      enonce: 'Quel format affiche un float avec une seule décimale ?',
      format: { kind: 'choix', choix: ['%.1f', '%1d', '%f1', '%.1d'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'format-decimales', contexte: 'une' } },
      retourJuste: 'Oui.',
      retourFaux: '%.1f.',
    },

    // ─── Transferts ───
    {
      id: 't-scanf',
      enonce: 'Un programme de caisse lit la quantité avec scanf("%d", qte); et plante à l’exécution. Correction ?',
      format: { kind: 'choix', choix: ['scanf("%d", &qte);', 'scanf("%f", qte);', 'printf("%d", qte);', 'scanf(qte);'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-scanf', contexte: 'caisse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-et'] }, { si: { choix: 3 }, hypotheses: ['oubli-et'] }],
      retourJuste: 'Oui : il manquait le &.',
      retourFaux: 'Il manque le & : scanf("%d", &qte);',
    },
    {
      id: 't-format',
      enonce: 'Un élève affiche une moyenne float avec printf("%d", m); et obtient un nombre absurde. Pourquoi ?',
      format: { kind: 'choix', choix: ['%d ne correspond pas au type float : il faut %f', 'La moyenne est fausse', 'Il manque un &', 'printf ne sait pas afficher les réels'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'format-type', contexte: 'absurde' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['oubli-et'] }, { si: { choix: 1 }, hypotheses: ['format-type'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Format inadapté : %f.',
    },

    // ─── Sondes ───
    {
      id: 's-scanf',
      enonce: 'Dans scanf("%d", …), la variable s’écrit :',
      format: { kind: 'choix', choix: ['&x', 'x'], bonne: 0 },
      sonde: { hypothese: 'oubli-et', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '&x.',
    },
    {
      id: 's-format',
      enonce: 'Le format d’un int est :',
      format: { kind: 'choix', choix: ['%d', '%f'], bonne: 0 },
      sonde: { hypothese: 'format-type', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '%d.',
    },

    // ─── Appui ───
    {
      id: 'r-adresse',
      appui: 'raisonnement',
      enonce: 'scanf doit-il modifier la variable age ?',
      format: { kind: 'choix', choix: ['Oui : il lui faut son adresse, &age', 'Non : il lui suffit sa valeur'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-et'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Lire, c’est écrire dans la variable : il faut savoir où elle est.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui : &age.',
    },
    {
      id: 'g-ou',
      appui: 'guidage',
      enonce: 'Que signifie & devant age ?',
      format: { kind: 'choix', choix: ['L’adresse de age', 'La valeur de age'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-et'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '& donne l’emplacement, pas le contenu.' }],
      retourJuste: 'Exact : scanf("%d", &age);',
      retourFaux: 'L’adresse.',
    },
  ],
};
