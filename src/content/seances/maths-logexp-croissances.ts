import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Logarithmes et exponentielles, sous-chapitre « Croissances comparées » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Hiérarchie ln ≪ puissances ≪ exponentielle, limites de référence,
 * levée d’indéterminations, étude de x e^(−x) et x² e^(−x).
 * Erreurs suivies : « ∞/∞ = 1 » (erreur existante maths.limites.fi-infini-sur-infini, complétée) ; hiérarchie inversée.
 * Vérifications : src/tutor/logexp.test.ts.
 */

export const SEANCE_MATHS_LOGEXP_CROISSANCES: Seance = {
  id: 'seance-maths-logexp-croissances',
  titre: 'Les croissances comparées',
  subjectId: 'maths',
  objectif: 'Utiliser les croissances comparées de ln, des puissances et de l’exponentielle pour lever des indéterminations.',
  objectifs: [
    'Connaître la hiérarchie en +∞ : ln x, puis les puissances, puis eˣ.',
    'Connaître les limites de croissances comparées.',
    'Lever une indétermination en factorisant par le terme dominant.',
  ],
  chapterId: 'log-exp',
  notions: ['exp', 'ln'],
  competencyId: 'maths.logexp.equations',
  sousChapitre: 'maths/log-exp/croissances-comparees',
  review: 'pending',
  variantes: {
    'q-enonce': ['v-enonce'],
    'q-ln': ['v-ln'],
    'q-classer': ['v-classer'],
    'q-xlnx': ['v-xlnx'],
    'q-limite1': ['v-limite1'],
    'q-limite2': ['v-limite2'],
    'q-pb-limite': ['v-pb-limite'],
    'q-pb-max': ['v-pb-max'],
  },
  limite: 'Les démonstrations des croissances comparées ne sont pas demandées ici ; on les utilise.',

  deroule: [
    { kind: 'explication', id: 'e-hierarchie' },
    { kind: 'question', id: 'q-enonce' },
    { kind: 'question', id: 'q-ln' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-xlnx' },
    { kind: 'explication', id: 'e-lever' },
    { kind: 'question', id: 'q-limite1' },
    { kind: 'question', id: 'q-limite2' },
    { kind: 'question', id: 'q-pb-limite' },
    { kind: 'question', id: 'q-pb-max' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur [0 ; +∞[ par $f(x) = xe^{−x}$. On admet : $f′(x) = (1 − x)e^{−x}$.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur [0 ; +∞[ par $g(x) = x^{2}e^{−x}$. On admet : $g′(x) = x(2 − x)e^{−x}$.' },
  ],

  explications: [
    {
      id: 'e-hierarchie',
      titre: 'Qui l’emporte ?',
      approches: [
        {
          titre: 'La hiérarchie, et les limites à connaître',
          texte: 'En +∞, les trois fonctions tendent vers +∞, mais pas à la même vitesse :\nln x ≪ $x^{n}$ ≪ $e^{x}$.\nL’exponentielle l’emporte sur toute puissance ; toute puissance l’emporte sur ln.\n\nCela donne, pour n ≥ 1, en +∞ :\n$\\frac{e^{x}}{x^{n}}$ → +∞ ; $x^{n}e^{−x}$ → 0 ; $\\frac{\\ln x}{x}$ → 0.\nEt en 0⁺ : x ln x → 0.\n\nDans un quotient, c’est le plus fort qui décide : s’il est en haut, +∞ ; s’il est en bas, 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Imagine une course : ln x marche, x court, $e^{x}$ est en fusée. Pour x = 30 : ln 30 ≈ 3,4 ; 30⁵ ≈ 24 millions ; $e^{30}$ ≈ 10 000 milliards.\n\nDans une fraction, on regarde qui est le plus rapide : en haut, la fraction explose ; en bas, elle s’écrase vers 0.',
        },
      ],
      exemple: { enonce: 'Limite de $\\frac{\\ln x}{x}$ en +∞.', etapes: ['Les deux tendent vers +∞ : forme ∞/∞, indéterminée.', 'Le plus rapide est x, et il est au DÉNOMINATEUR.', 'Le dénominateur écrase le numérateur : la limite est 0.'] },
    },
    {
      id: 'e-lever',
      titre: 'Lever une indétermination',
      approches: [
        {
          titre: 'Factoriser par le terme dominant',
          texte: 'Pour une forme ∞ − ∞ comme $e^{x}$ − $x^{2}$ :\n1. On repère le terme dominant : $e^{x}$.\n2. On le met en facteur : $e^{x}(1 − \\frac{x^{2}}{e^{x}})$.\n3. Croissances comparées : $\\frac{x^{2}}{e^{x}}$ → 0, donc la parenthèse tend vers 1.\n4. Conclusion : +∞ × 1 = +∞.\n\nSi f(x) → 0 en +∞, la droite y = 0 est asymptote à la courbe. C’est le cas de $xe^{−x}$ = $\\frac{x}{e^{x}}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le plus fort impose son comportement. On le sort en facteur pour le montrer : ce qui reste dans la parenthèse tend vers un nombre simple.',
        },
      ],
      exemple: { enonce: 'Limite de x − ln x en +∞.', etapes: ['Forme ∞ − ∞ : le terme dominant est x.', 'On factorise : x(1 − $\\frac{\\ln x}{x}$).', '$\\frac{\\ln x}{x}$ → 0 : la parenthèse tend vers 1.', 'La limite est +∞ × 1 = +∞.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La hiérarchie',
          texte: 'En +∞ : ln x ≪ $x^{n}$ ≪ $e^{x}$. Dans un quotient, c’est le terme dominant qui décide.',
        },
        {
          titre: 'La méthode',
          texte: 'Repérer la forme indéterminée, factoriser par le terme dominant, puis appliquer les croissances comparées.',
        },
      ],
      exemple: { enonce: 'f(x) = $xe^{−x}$.', etapes: ['f → 0 en +∞ : asymptote y = 0.', 'Maximum en 1 : f(1) = $e^{−1}$.'] },
    },
    {
      id: 'x-quotient',
      titre: '∞/∞ ne vaut pas 1',
      approches: [
        {
          titre: 'Une forme indéterminée',
          texte: 'Un quotient de deux expressions qui tendent vers +∞ peut tendre vers 0, vers +∞ ou vers n’importe quel nombre : tout dépend de laquelle grandit le plus vite.\n\n$\\frac{x^{5}}{e^{x}}$ → 0, car l’exponentielle grandit beaucoup plus vite.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Devant ∞/∞, chercher le terme dominant : celui du numérateur l’emporte (+∞) ou celui du dénominateur l’emporte (0).',
        },
      ],
      exemple: { enonce: '$\\frac{e^{x}}{x^{2} + 1}$ en +∞.', etapes: ['∞/∞.', '$e^{x}$ domine : la limite est +∞.'] },
    },
    {
      id: 'x-hierarchie',
      titre: 'L’exponentielle gagne toujours',
      approches: [
        {
          titre: 'Même contre une grande puissance',
          texte: '$x^{100}e^{−x}$ = $\\frac{x^{100}}{e^{x}}$ → 0 en +∞. Pour x petit, $x^{100}$ est énorme, mais pour x assez grand, $e^{x}$ finit toujours par le dépasser.\n\nDe même, toute puissance de x (même $\\sqrt{x}$) l’emporte sur ln x.',
        },
        {
          titre: 'Et en 0⁺',
          texte: 'x ln x → 0 : le facteur x, qui tend vers 0, l’emporte sur ln x, qui tend vers −∞.',
        },
      ],
      exemple: { enonce: '$\\frac{\\ln x}{\\sqrt{x}}$ en +∞.', etapes: ['La puissance $\\sqrt{x}$ l’emporte sur ln x.', 'La limite est 0.'] },
    },
  ],

  hypotheses: [
    { id: 'quotient', erreurId: 'maths.limites.fi-infini-sur-infini', libelle: 'tu as peut-être pensé que l’infini divisé par l’infini fait 1, sans regarder qui grandit le plus vite', sondes: ['s-quotient'], explication: 'x-quotient', transferts: ['t-quotient'] },
    { id: 'hierarchie', erreurId: 'maths.logexp.cc-hierarchie-inversee', libelle: 'tu as peut-être cru qu’une puissance de x l’emporte sur l’exponentielle, ou ln sur une puissance', sondes: ['s-hierarchie'], explication: 'x-hierarchie', transferts: ['t-hierarchie'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-enonce',
      accompagnement: { nouveauxCas: ['v-classer', 'v-enonce'] },
      enonce: 'Pour n entier, n ≥ 1, quelle est la limite de $\\frac{e^{x}}{x^{n}}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '1', 'n'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'exp-sur-puissance' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 0 : c’est l’inverse. $e^{x}$ est en haut et c’est le plus fort, la fraction explose.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : les deux ne vont pas à la même vitesse. $e^{x}$ gagne largement.' },
        { si: { choix: 3 }, texte: 'Tu as répondu n : l’exposant n ne change rien, $e^{x}$ l’emporte sur toute puissance.' },
      ],
      retourJuste: 'Oui : l’exponentielle l’emporte.',
      retourFaux: 'L’exponentielle l’emporte sur toute puissance : la limite est +∞.',
    },
    {
      id: 'q-ln',
      accompagnement: { nouveauxCas: ['v-xlnx', 'v-ln'] },
      enonce: 'Quelle est la limite de $\\frac{\\ln x}{x}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', 'e'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'ln-sur-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : c’est vrai que ln x et x tendent tous les deux vers +∞, mais cela ne suffit pas pour connaître la limite du quotient. Ce qui compte, c’est lequel grandit le plus vite.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : ce serait le cas si ln x et x grandissaient à la même vitesse. Ce n’est pas le cas : compare par exemple ln(1000) ≈ 6,9 et 1000.' },
        { si: { choix: 3 }, texte: 'Tu as répondu e : le nombre e n’apparaît pas dans cette limite. Ce qui compte, c’est lequel de ln x ou de x grandit le plus vite.' },
      ],
      retourJuste: 'Oui : x l’emporte sur ln x.',
      retourFaux: 'La limite est 0. Pourquoi : ln x tend bien vers +∞, mais très lentement (ln(1000) ≈ 6,9 ; ln(1 000 000) ≈ 13,8), alors que x, lui, vaut 1000 puis 1 000 000.\n\nLe quotient $\\frac{\\ln x}{x}$ vaut donc environ 0,007 puis 0,000 014 : le dénominateur grandit infiniment plus vite que le numérateur, le quotient se rapproche de 0.\n\nÀ retenir : en +∞, x l’emporte sur ln x, donc $\\frac{\\ln x}{x}$ → 0.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-xlnx', 'v-classer'] },
      enonce: 'Range ces fonctions de celle qui tend le MOINS vite vers +∞ à celle qui tend le PLUS vite, quand x tend vers +∞.',
      format: { kind: 'ordre', etapes: ['ln x', '$\\sqrt{x}$', '$x^{2}$', '$e^{x}$'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hierarchie', contexte: 'quatre-fonctions' } },
      retourJuste: 'Oui : ln ≪ puissances ≪ exponentielle.',
      retourFaux: 'ln x, puis les puissances par exposant croissant ($\\sqrt{x}$ puis $x^{2}$), puis $e^{x}$.',
    },
    {
      id: 'q-xlnx',
      accompagnement: { nouveauxCas: ['v-classer', 'v-xlnx'] },
      enonce: 'Quelle est la limite de x ln x quand x tend vers 0 par valeurs positives ?',
      format: { kind: 'choix', choix: ['0', '−∞', '1', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-en-zero', contexte: 'x-ln-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu −∞ en pensant à ln x seul. Mais x → 0 l’emporte sur ln x → −∞ : le produit tend vers 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : x → 0 « écrase » ln x, le produit tend vers 0.' },
        { si: { choix: 3 }, texte: 'Tu as répondu +∞ : x ln x est négatif près de 0 (ln x < 0), et il tend vers 0.' },
      ],
      retourJuste: 'Oui : x l’emporte.',
      retourFaux: 'C’est une limite de référence : x ln x → 0 en 0⁺. Le facteur x l’emporte sur ln x.',
    },
    {
      id: 'q-limite1',
      accompagnement: { nouveauxCas: ['v-classer', 'v-limite1'] },
      enonce: 'Quelle est la limite de $e^{x} − x^{3}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '−∞', '0', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-fi', contexte: 'exp-moins-cube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu −∞ : $x^{3}$ est moins fort que $e^{x}$. En factorisant par $e^{x}$, on obtient +∞.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 0 : les deux termes ne se compensent pas, $e^{x}$ est bien plus grand.' },
        { si: { choix: 3 }, texte: 'Tu as répondu qu’on ne peut pas conclure : la factorisation par $e^{x}$ lève l’indétermination.' },
      ],
      retourJuste: 'Oui : $e^{x}(1 − \\frac{x^{3}}{e^{x}})$.',
      retourFaux: '$e^{x}$ − $x^{3}$ = $e^{x}(1 − \\frac{x^{3}}{e^{x}})$ et $\\frac{x^{3}}{e^{x}}$ → 0 : la limite est +∞.',
    },
    {
      id: 'q-limite2',
      accompagnement: { nouveauxCas: ['v-xlnx', 'v-limite2'] },
      enonce: 'Quelle est la limite de $x^{2}e^{−x}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', '−∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-fi', contexte: 'x2-exp-moins-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : $x^{2}e^{−x}$ = $\\frac{x^{2}}{e^{x}}$, et $e^{x}$ est au dénominateur. Il l’écrase : 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : $e^{x}$ va beaucoup plus vite que x², le quotient tend vers 0.' },
        { si: { choix: 3 }, texte: 'Tu as répondu −∞ : la fonction est positive, elle ne peut pas tendre vers −∞.' },
      ],
      retourJuste: 'Oui : $\\frac{x^{2}}{e^{x}}$ → 0.',
      retourFaux: '$x^{2}e^{−x}$ = $\\frac{x^{2}}{e^{x}}$ : l’exponentielle l’emporte, la limite est 0.',
    },
    {
      id: 'q-pb-limite',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-xlnx', 'v-pb-limite'] },
      enonce: 'Quelle est la limite de f en +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', '−∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-etude', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : la droite y = 0 est asymptote en +∞.',
      retourFaux: 'f(x) = $\\frac{x}{e^{x}}$ → 0 : la courbe a pour asymptote y = 0 en +∞.',
    },
    {
      id: 'q-pb-max',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-limite1', 'v-pb-max'] },
      enonce: 'f′ change de signe en 1. Donne la valeur exacte du maximum de f.',
      format: { kind: 'expression', attendu: 'exp(-1)' },
      evaluation: { niveau: 'application', situation: { capacite: 'maximum', contexte: 'f' } },
      aide: 'Écris par exemple 3exp(-2) ou 3e^(-2).',
      retourJuste: 'Oui : f(1) = $e^{−1}$.',
      retourFaux: 'f′ > 0 sur [0 ; 1[, f′ < 0 sur ]1 ; +∞[ : le maximum est f(1) = 1 × $e^{−1}$ = $e^{−1}$.',
    },

    // ─── Variantes ───
    {
      id: 'v-enonce',
      accompagnement: { nouveauxCas: ['v-classer', 't-hierarchie'] },
      enonce: 'Quelle est la limite de $\\frac{e^{x}}{x^{10}}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '1', '10'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'exp-sur-x10' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui, même avec $x^{10}$.',
      retourFaux: 'L’exponentielle l’emporte sur toute puissance, même $x^{10}$ : +∞.',
    },
    {
      id: 'v-ln',
      accompagnement: { nouveauxCas: ['v-xlnx', 't-quotient'] },
      enonce: 'Quelle est la limite de $\\frac{\\ln x}{\\sqrt{x}}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', 'e'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'ln-sur-racine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Toute puissance de x, même $\\sqrt{x}$, l’emporte sur ln x : la limite est 0.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-xlnx', 't-hierarchie'] },
      enonce: 'Range ces fonctions de celle qui tend le MOINS vite vers +∞ à celle qui tend le PLUS vite, quand x tend vers +∞.',
      format: { kind: 'ordre', etapes: ['$\\ln x$', 'x', '$x^{10}$', '$e^{x}$'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hierarchie', contexte: 'avec-x10' } },
      retourJuste: 'Oui.',
      retourFaux: 'ln x, puis x, puis $x^{10}$, puis $e^{x}$ : l’exponentielle dépasse toujours $x^{10}$ pour x assez grand.',
    },
    {
      id: 'v-xlnx',
      accompagnement: { nouveauxCas: ['v-classer', 't-quotient'] },
      enonce: 'Quelle est la limite de $x^{2}\\ln x$ quand x tend vers 0 par valeurs positives ?',
      format: { kind: 'choix', choix: ['0', '−∞', '1', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-en-zero', contexte: 'x2-ln-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }],
      retourJuste: 'Oui : x × (x ln x) → 0 × 0.',
      retourFaux: '$x^{2}\\ln x$ = x × (x ln x) → 0 × 0 = 0.',
    },
    {
      id: 'v-limite1',
      accompagnement: { nouveauxCas: ['v-classer', 't-hierarchie'] },
      enonce: 'Quelle est la limite de x − ln x quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '−∞', '0', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-fi', contexte: 'x-moins-ln' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x − ln x = x(1 − $\\frac{\\ln x}{x}$) et $\\frac{\\ln x}{x}$ → 0 : +∞.',
    },
    {
      id: 'v-limite2',
      accompagnement: { nouveauxCas: ['v-xlnx', 't-quotient'] },
      enonce: 'Quelle est la limite de $\\frac{e^{x}}{x^{2} + 1}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '1', '−∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-fi', contexte: 'exp-sur-polynome' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{e^{x}}{x^{2} + 1}$ = $\\frac{e^{x}}{x^{2}}$ × $\\frac{x^{2}}{x^{2} + 1}$ : (+∞) × 1 = +∞.',
    },
    {
      id: 'v-pb-limite',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-xlnx', 't-hierarchie'] },
      enonce: 'Quelle est la limite de g en +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', '−∞'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-etude', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }, { si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : asymptote y = 0.',
      retourFaux: 'g(x) = $\\frac{x^{2}}{e^{x}}$ → 0 : asymptote y = 0 en +∞.',
    },
    {
      id: 'v-pb-max',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-limite1', 't-quotient'] },
      enonce: 'g′ change de signe en 2. Donne la valeur exacte du maximum de g.',
      format: { kind: 'expression', attendu: '4exp(-2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'maximum', contexte: 'g' } },
      aide: 'Écris par exemple 3exp(-2) ou 3e^(-2).',
      retourJuste: 'Oui : g(2) = $4e^{−2}$.',
      retourFaux: 'Le maximum est g(2) = $2^{2}e^{−2}$ = $4e^{−2}$.',
    },

    // ─── Transferts ───
    {
      id: 't-quotient',
      enonce: 'Quelle est la limite de $\\frac{x^{5}}{e^{x}}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-quotient', contexte: 'x5-sur-exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui.',
      retourFaux: '∞/∞ n’est pas 1 : le dénominateur $e^{x}$ l’emporte, la limite est 0.',
    },
    {
      id: 't-hierarchie',
      enonce: 'Quelle est la limite de $x^{100}e^{−x}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-quotient', contexte: 'x100' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hierarchie'] }],
      retourJuste: 'Oui : même $x^{100}$ perd contre $e^{x}$.',
      retourFaux: '$x^{100}e^{−x}$ = $\\frac{x^{100}}{e^{x}}$ → 0 : l’exponentielle l’emporte toujours.',
    },

    // ─── Sondes ───
    {
      id: 's-quotient',
      enonce: '$x^{2}$ et x tendent tous deux vers +∞. Le quotient $\\frac{x^{2}}{x}$ tend-il vers 1 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'quotient', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il vaut x, qui tend vers +∞.',
      retourFaux: '$\\frac{x^{2}}{x}$ = x → +∞.',
    },
    {
      id: 's-hierarchie',
      enonce: 'Pour x = 30 : $e^{30}$ ≈ 1,1 × $10^{13}$ et $30^{5}$ ≈ 2,4 × $10^{7}$. Lequel est le plus grand ?',
      format: { kind: 'choix', choix: ['$e^{30}$', '$30^{5}$'], bonne: 0 },
      sonde: { hypothese: 'hierarchie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, et de loin.',
      retourFaux: '$e^{30}$ est environ 400 000 fois plus grand.',
    },
  ],
};
