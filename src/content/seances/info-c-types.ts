import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Programmation C, sous-chapitre « types de données ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les types Entier, Réel, Caractère des algorithmes, et la division euclidienne (maths).
 */

export const SEANCE_INFO_C_TYPES: Seance = {
  id: 'seance-info-c-types',
  titre: 'Types de données et opérateurs en C',
  subjectId: 'informatique',
  objectif: 'Déclarer des variables avec le bon type (int, float, double, char), utiliser les opérateurs arithmétiques dont / et %, et prévoir le résultat de la division entière (7 / 2 vaut 3).',
  objectifs: [
    'Choisir le type d’une variable.',
    'Écrire une déclaration.',
    'Calculer avec % (reste).',
    'Prévoir la division entière.',
  ],
  chapterId: 'programmation-c',
  notions: ['langage-c'],
  competencyId: 'info.c.traduire',
  sousChapitre: 'informatique/programmation-c/types-donnees',
  review: 'pending',
  variantes: {
    'q-type': ['v-type'],
    'q-declaration': ['v-declaration'],
    'q-modulo': ['v-modulo'],
    'q-division': ['v-division'],
  },
  limite: 'Types de base ; les pointeurs et les types long ou unsigned ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-types' },
    { kind: 'question', id: 'q-type' },
    { kind: 'question', id: 'q-declaration' },
    { kind: 'explication', id: 'e-operateurs' },
    { kind: 'question', id: 'q-modulo' },
    { kind: 'question', id: 'q-division' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-types',
      titre: 'Chaque variable a un type',
      approches: [
        {
          titre: 'Les types de base',
          texte: 'Tu connais Entier, Réel, Caractère en algorithmique. En C, on DÉCLARE chaque variable avec son type avant de l’utiliser :\n• int : entier (âge, nombre d’élèves) ;\n• float ou double : réel (moyenne, prix avec centimes) — double est plus précis ;\n• char : un caractère (une lettre, entre apostrophes : \'A\').\n\nDéclaration : int age; float moyenne; char mention;\nEn C, la virgule décimale s’écrit avec un POINT : 12.5.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Compter → int. Mesurer avec des décimales → float/double. Une lettre → char.',
        },
      ],
      exemple: { enonce: 'Variable pour une température de 36,8 °C.', etapes: ['Décimale : float.', 'float t = 36.8;'] },
    },
    {
      id: 'e-operateurs',
      titre: 'Opérateurs et division entière',
      approches: [
        {
          titre: '/ et %',
          texte: 'Tu sais faire une division euclidienne : 7 = 2 × 3 + 1. En C :\n• +, −, * (multiplication), / (division) ;\n• % donne le RESTE de la division entière : 7 % 2 vaut 1.\n\nPiège : entre deux ENTIERS, / donne le QUOTIENT entier : 7 / 2 vaut 3 (la partie décimale est perdue). Pour obtenir 3.5, il faut au moins un réel : 7.0 / 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'int / int → int. Si un des deux est réel → résultat réel.',
        },
      ],
      exemple: { enonce: '17 / 5 et 17 % 5.', etapes: ['17 = 5 × 3 + 2.', '17 / 5 vaut 3 ; 17 % 5 vaut 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'int : entier ; float, double : réel (point décimal) ; char : caractère.\nDéclarer avant d’utiliser : type nom;\n% : reste. Entre entiers, / donne le quotient entier ; 7.0 / 2 donne 3.5.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Regarde les types des deux opérandes avant de calculer une division.',
        },
      ],
      exemple: { enonce: 'n est pair ?', etapes: ['n % 2 == 0.'] },
    },
    {
      id: 'x-division',
      titre: 'int / int reste entier',
      approches: [
        {
          titre: 'La partie décimale disparaît',
          texte: 'Quand les deux nombres sont des int, le C calcule le quotient de la division euclidienne : 7 / 2 donne 3, pas 3.5. Même si le résultat est rangé ensuite dans un float, le calcul a déjà été fait en entiers. Pour une moyenne, on écrit somme / 5.0 ou l’on déclare somme en float.',
        },
        {
          titre: 'Repère',
          texte: 'Au moins un réel dans la division ⇒ résultat réel.',
        },
      ],
      exemple: { enonce: 'int s = 47; s / 5 ?', etapes: ['9 (et non 9.4).'] },
    },
    {
      id: 'x-type',
      titre: 'Le type suit la donnée',
      approches: [
        {
          titre: 'Peut-il y avoir des décimales ?',
          texte: 'Si une valeur peut avoir des décimales (moyenne, prix en euros, taille en mètres), un int la tronquerait : 12.75 deviendrait 12. On choisit float ou double. Pour un compte (nombre d’élèves, âge en années), int convient.',
        },
        {
          titre: 'Repère',
          texte: 'Décimales possibles ⇒ float / double.',
        },
      ],
      exemple: { enonce: 'Moyenne d’un élève.', etapes: ['float.'] },
    },
  ],

  hypotheses: [
    { id: 'division-reelle', erreurId: 'informatique.c.division-entiere', libelle: 'tu penses peut-être que la division de deux entiers donne un résultat décimal', sondes: ['s-division'], explication: 'x-division', transferts: ['t-division'] },
    { id: 'type-entier', erreurId: 'informatique.c.choix-type', libelle: 'tu as peut-être choisi int pour une valeur qui peut avoir des décimales', sondes: ['s-type'], explication: 'x-type', transferts: ['t-type'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-declaration', 'v-type'] },
      enonce: 'Associe chaque donnée au type C adapté.',
      format: {
        kind: 'classement',
        elements: ['Nombre d’élèves d’une classe', 'Moyenne d’un élève', 'Initiale du prénom', 'Âge en années'],
        categories: [{ id: 'int', label: 'int' }, { id: 'float', label: 'float' }, { id: 'char', label: 'char' }],
        attendu: ['int', 'float', 'char', 'int'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-type', contexte: 'eleve' } },
      diagnostics: [{ si: { element: 1, categorie: 'int' }, hypotheses: ['type-entier'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'int' }, texte: 'Une moyenne peut valoir 12.75 : un int perdrait les décimales.' },
        { si: { element: 0, categorie: 'float' }, texte: 'On compte des élèves : pas de décimales.' },
        { si: { element: 2, categorie: 'int' }, texte: 'Une lettre est un caractère : char.' },
        { si: { element: 3, categorie: 'float' }, texte: 'Un âge en années est un entier.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Compter : int ; décimales : float ; lettre : char.',
    },
    {
      id: 'q-declaration',
      accompagnement: { nouveauxCas: ['v-modulo', 'v-declaration'] },
      enonce: 'Quelle déclaration est correcte en C ?',
      format: { kind: 'choix', choix: ['float prix = 12.5;', 'float prix = 12,5;', 'prix float = 12.5;', 'float = prix 12.5;'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'declarer', contexte: 'prix' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En C, la virgule décimale s’écrit avec un point.' },
        { si: { choix: 2 }, texte: 'Le type vient avant le nom.' },
        { si: { choix: 3 }, texte: 'Forme : type nom = valeur;' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'type nom = valeur; avec un point décimal.',
    },
    {
      id: 'q-modulo',
      accompagnement: { nouveauxCas: ['v-division', 'v-modulo'] },
      enonce: 'Que vaut 23 % 5 en C ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'modulo', contexte: '23' } },
      pourquoiFaux: [{ si: { valeur: '4' }, texte: '4 est le quotient (23 / 5) ; % donne le reste.' }, { si: { valeur: '4.6' }, texte: '% donne un reste entier, pas une division décimale.' }],
      retourJuste: 'Oui : 23 = 5 × 4 + 3.',
      retourFaux: '23 = 5 × 4 + 3 : reste 3.',
    },
    {
      id: 'q-division',
      accompagnement: { raisonnement: 'r-entiers', guidage: ['g-quotient'], nouveauxCas: ['v-type', 'v-division'] },
      enonce: 'int a = 7, b = 2; Que vaut a / b ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'division-entiere', contexte: 'sept' } },
      indice: 'a et b sont tous deux des int.',
      diagnostics: [{ si: { valeur: '3.5' }, hypotheses: ['division-reelle'] }],
      pourquoiFaux: [{ si: { valeur: '3.5' }, texte: 'Entre deux int, / donne le quotient entier : la partie décimale est perdue.' }, { si: { valeur: '1' }, texte: '1 est le reste (7 % 2).' }],
      retourJuste: 'Oui.',
      retourFaux: 'int / int : quotient entier 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-declaration', 'v-modulo'] },
      enonce: 'Pour stocker la taille d’un élève en mètres (1,72), quel type ?',
      format: { kind: 'choix', choix: ['float', 'int', 'char', 'aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-type', contexte: 'taille' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['type-entier'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Décimales : float.',
    },
    {
      id: 'v-declaration',
      accompagnement: { nouveauxCas: ['v-modulo', 'v-division'] },
      enonce: 'Quelle déclaration range la lettre A dans c ?',
      format: { kind: 'choix', choix: ["char c = 'A';", 'char c = A;', 'int c = "A";', "c char = 'A';"], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'declarer', contexte: 'caractere' } },
      retourJuste: 'Oui.',
      retourFaux: "Un caractère entre apostrophes : 'A'.",
    },
    {
      id: 'v-modulo',
      accompagnement: { nouveauxCas: ['v-division', 'v-type'] },
      enonce: 'Quelle condition teste si n est pair ?',
      format: { kind: 'choix', choix: ['n % 2 == 0', 'n / 2 == 0', 'n % 2 == 1', 'n * 2 == 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'modulo', contexte: 'pair' } },
      retourJuste: 'Oui.',
      retourFaux: 'Reste 0 dans la division par 2.',
    },
    {
      id: 'v-division',
      accompagnement: { nouveauxCas: ['v-type', 'v-declaration'] },
      enonce: 'Que vaut 7.0 / 2 en C ?',
      format: { kind: 'nombre', attendu: '3.5' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'division-entiere', contexte: 'reel' } },
      retourJuste: 'Oui : 7.0 est un réel.',
      retourFaux: 'Un réel dans la division : 3.5.',
    },

    // ─── Transferts ───
    {
      id: 't-division',
      enonce: 'Un programme calcule la moyenne de 5 notes entières : int s = 47; float m = s / 5;. Quelle valeur contient m ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'division-entiere', contexte: 'moyenne' } },
      diagnostics: [{ si: { valeur: '9.4' }, hypotheses: ['division-reelle'] }],
      retourJuste: 'Oui : le calcul est fait en entiers avant d’être rangé ; il fallait s / 5.0.',
      retourFaux: '47 / 5 en entiers : 9.',
    },
    {
      id: 't-type',
      enonce: 'Une boutique déclare int prix; pour des articles à 1 250,50 F. Problème ?',
      format: { kind: 'choix', choix: ['Oui : les centimes sont perdus, il faut float ou double', 'Non : int accepte les décimales', 'Non : il faut char', 'Oui : il faut un tableau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-type', contexte: 'boutique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['type-entier'] }],
      retourJuste: 'Oui.',
      retourFaux: 'int tronque : float ou double.',
    },

    // ─── Sondes ───
    {
      id: 's-division',
      enonce: 'Entre deux int, 9 / 2 vaut :',
      format: { kind: 'choix', choix: ['4', '4.5'], bonne: 0 },
      sonde: { hypothese: 'division-reelle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '4.',
    },
    {
      id: 's-type',
      enonce: 'Une moyenne se stocke dans :',
      format: { kind: 'choix', choix: ['un float', 'un int'], bonne: 0 },
      sonde: { hypothese: 'type-entier', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un float.',
    },

    // ─── Appui ───
    {
      id: 'r-entiers',
      appui: 'raisonnement',
      enonce: 'Quand les deux opérandes de / sont des int, le résultat est :',
      format: { kind: 'choix', choix: ['un int (quotient entier)', 'un float'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division-reelle'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le C calcule en entiers : la partie décimale est perdue.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Un int.',
    },
    {
      id: 'g-quotient',
      appui: 'guidage',
      enonce: 'Division euclidienne : 7 = 2 × ? + 1. Quel est le quotient ?',
      format: { kind: 'nombre', attendu: '3' },
      diagnostics: [{ si: { valeur: '3.5' }, hypotheses: ['division-reelle'] }],
      pourquoiFaux: [{ si: { valeur: '3.5' }, texte: 'Le quotient d’une division euclidienne est entier.' }],
      retourJuste: 'Exact : 7 / 2 vaut 3.',
      retourFaux: '3.',
    },
  ],
};
