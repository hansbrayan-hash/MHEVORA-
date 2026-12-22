import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Limites à l’infini et en un point » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Le sens d’une limite (finie, infinie, en un point, à gauche et à droite),
 * les limites des fonctions de référence, et leur lecture sur des fonctions simples.
 * Erreurs suivies : ne pas distinguer la gauche et la droite d’un point interdit ; confondre les limites de
 * référence (exponentielle en −∞, logarithme en 0).
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_REFERENCE: Seance = {
  id: 'seance-maths-limites-reference',
  titre: 'Limites à l’infini et en un point',
  subjectId: 'maths',
  objectif: 'Comprendre ce que signifie une limite, connaître les limites des fonctions de référence et distinguer limite à gauche et limite à droite.',
  objectifs: [
    'Comprendre ce que veut dire « f(x) tend vers… ».',
    'Connaître les limites des fonctions de référence, et savoir pourquoi.',
    'Près d’une valeur interdite, regarder à gauche et à droite.',
  ],
  chapterId: 'limites',
  notions: ['limites'],
  competencyId: 'maths.limites.calcul',
  sousChapitre: 'maths/limites/limites-infini-point',
  review: 'pending',
  variantes: {
    'q-inverse': ['v-inverse'],
    'q-exp': ['v-exp'],
    'q-cote': ['v-cote'],
    'q-classer': ['v-classer'],
    'q-somme': ['v-somme'],
    'q-point': ['v-point'],
    'q-pb-droite': ['v-pb-droite'],
    'q-pb-infini': ['v-pb-infini'],
  },
  limite: 'La définition formelle (avec ε) n’est pas au programme de la séance ; on travaille sur le sens et sur les fonctions de référence.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'explication', id: 'e-references' },
    { kind: 'question', id: 'q-inverse' },
    { kind: 'question', id: 'q-exp' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-cote' },
    { kind: 'question', id: 'q-cote' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'explication', id: 'e-point' },
    { kind: 'question', id: 'q-point' },
    { kind: 'question', id: 'q-pb-droite' },
    { kind: 'question', id: 'q-pb-infini' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur ℝ ∖ {2} par f(x) = 3/(x − 2).' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ ∖ {0} par $g(x) = 1 − \\frac{1}{x^{2}}$.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Ce que dit une limite',
      approches: [
        {
          titre: 'Avec des valeurs',
          texte: 'Prends f(x) = 2 + 1/x et donne à x des valeurs de plus en plus grandes :\nx = 10 : f(x) = 2,1\nx = 100 : f(x) = 2,01\nx = 1000 : f(x) = 2,001\n\nf(x) se rapproche de 2 autant qu’on veut. On dit : « f(x) tend vers 2 quand x tend vers +∞ ».\n\nSi au contraire f(x) devient plus grand que n’importe quel nombre (comme x² : 100, 10 000, 1 000 000…), on dit que f(x) tend vers +∞.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La limite, c’est « vers quoi va f(x) » quand x va quelque part.\n\nOn ne calcule pas f(+∞) : +∞ n’est pas un nombre. On regarde ce que deviennent les valeurs de f(x) quand x devient très grand.',
        },
      ],
      exemple: { enonce: 'Limite de 2 + 3/x quand x → +∞ ?', etapes: ['On regarde chaque morceau : 2 ne bouge pas.', '3/x : on divise 3 par un nombre de plus en plus grand (3/1000 = 0,003), donc 3/x tend vers 0.', 'Donc 2 + 3/x tend vers 2 + 0 = 2.'] },
    },
    {
      id: 'e-references',
      titre: 'Les limites à connaître',
      approches: [
        {
          titre: 'Le tableau, avec le pourquoi',
          texte: 'Quand x → +∞ :\n• x², √x, eˣ et ln x tendent vers +∞ (ln x très lentement : ln 1000 ≈ 6,9) ;\n• 1/x tend vers 0 (1 divisé par un très grand nombre) ;\n• $e^{−x}$ = 1/eˣ tend vers 0 (1 divisé par un très grand nombre).\n\nQuand x → −∞ : eˣ tend vers 0, en restant positif ($e^{−10}$ ≈ 0,000 05).\n\nQuand x → 0 par la droite : ln x tend vers −∞ (ln 0,001 ≈ −6,9).',
        },
        {
          titre: 'Une astuce pour s’en souvenir',
          texte: 'Pense aux courbes : celle de eˣ colle à l’axe des abscisses à gauche (vers 0) et monte très vite à droite.\n\nCelle de ln x plonge vers le bas près de 0 et monte très lentement à droite.\n\nQuand tu doutes, calcule une valeur : eˣ pour x = −10, ln x pour x = 0,001.',
        },
      ],
      exemple: { enonce: 'Limite de $e^{−x}$ quand x → +∞ ?', etapes: ['On réécrit : $e^{−x}$ = 1/eˣ.', 'Quand x → +∞, eˣ devient très grand.', '1 divisé par un très grand nombre : la limite est 0.'] },
    },
    {
      id: 'e-cote',
      titre: 'À gauche, à droite',
      approches: [
        {
          titre: 'Près d’une valeur interdite',
          texte: 'En 0, 1/x n’existe pas. On regarde séparément les deux côtés, avec des valeurs :\n• à droite (x > 0) : 1/0,01 = 100, 1/0,001 = 1000 → +∞ ;\n• à gauche (x < 0) : 1/(−0,01) = −100, 1/(−0,001) = −1000 → −∞.\n\nRègle : un nombre non nul divisé par une quantité qui tend vers 0 donne ±∞. Le signe vient du numérateur et du signe du dénominateur, côté par côté.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Diviser par un tout petit nombre donne un nombre immense. Il reste à savoir s’il est positif ou négatif : on regarde le signe de ce qu’on divise et de ce par quoi on divise.',
        },
      ],
      exemple: { enonce: 'Limite de 1/(x − 3) quand x → 3 avec x < 3 ?', etapes: ['Pour x < 3, x − 3 est négatif et tend vers 0 (par exemple −0,001).', '1 divisé par un petit nombre négatif : 1/(−0,001) = −1000.', 'La limite est −∞.'] },
    },
    {
      id: 'e-point',
      titre: 'En un point où f est définie',
      approches: [
        {
          titre: 'On remplace',
          texte: 'Quand f est une fonction usuelle (polynôme, fraction, racine…) définie en a, sa limite en a est simplement f(a) : on remplace x par a.\n\nExemple : x² + 3x quand x → 1 : 1² + 3 × 1 = 4.\n\nLes calculs de limites ne sont délicats qu’aux valeurs interdites et en ±∞.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si rien n’explose et rien n’est interdit en a, la courbe passe tranquillement par le point d’abscisse a : on lit sa hauteur f(a).',
        },
      ],
      exemple: { enonce: 'Limite de 2x − 5 quand x → 4 ?', etapes: ['2x − 5 est un polynôme, défini en 4.', 'On remplace : 2 × 4 − 5 = 3.', 'La limite est 3.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les réflexes',
          texte: 'Connaître les limites de référence. En un point où f est définie par une formule usuelle, la limite est souvent f(a). Près d’une valeur interdite, étudier le signe à gauche et à droite.',
        },
        {
          titre: 'Écrire',
          texte: 'On note : quand x → 2 avec x > 2, f(x) → +∞. On précise toujours le côté quand il compte.',
        },
      ],
      exemple: { enonce: 'f(x) = 3/(x − 2) en 2.', etapes: ['À droite : 3/(petit positif) → +∞.', 'À gauche : 3/(petit négatif) → −∞.'] },
    },
    {
      id: 'x-cote',
      titre: 'Les deux côtés d’un point',
      approches: [
        {
          titre: 'Tester un nombre',
          texte: 'Prends x = −0,001 : 1/x = −1000. Pour x un peu inférieur à 0, 1/x est très grand mais NÉGATIF.\n\nLa limite à gauche de 0 est −∞, pas +∞.',
        },
        {
          titre: 'La règle',
          texte: 'Un nombre non nul divisé par une quantité qui tend vers 0 donne ±∞ ; le signe vient des signes du numérateur et du dénominateur, côté par côté.',
        },
      ],
      exemple: { enonce: '2/(x + 1) quand x → −1, x > −1 ?', etapes: ['x + 1 tend vers 0 en restant positif.', '2 / (petit positif) : +∞.'] },
    },
    {
      id: 'x-reference',
      titre: 'Exponentielle et logarithme',
      approches: [
        {
          titre: 'L’exponentielle',
          texte: '$e^{x}$ est toujours strictement positif. En −∞, $e^{x}$ s’approche de 0 (par exemple $e^{−10}$ ≈ 0,000045) : sa limite est 0, pas −∞.',
        },
        {
          titre: 'Le logarithme',
          texte: 'ln 1 = 0 et ln x est négatif pour 0 < x < 1. Quand x s’approche de 0 par la droite, ln x devient très négatif : la limite est −∞, pas 0.',
        },
      ],
      exemple: { enonce: '$e^{−x}$ quand x → +∞ ?', etapes: ['−x tend vers −∞.', '$e^{X}$ tend vers 0 quand X → −∞.', 'La limite est 0.'] },
    },
  ],

  hypotheses: [
    { id: 'cote', erreurId: 'maths.limites.cote-oublie', libelle: 'tu as peut-être oublié de regarder de quel côté de la valeur interdite on se place', sondes: ['s-cote'], explication: 'x-cote', transferts: ['t-cote'] },
    { id: 'reference', erreurId: 'maths.limites.reference-confondue', libelle: 'tu as peut-être confondu les limites de l’exponentielle ou du logarithme', sondes: ['s-reference'], explication: 'x-reference', transferts: ['t-reference'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-inverse',
      accompagnement: { nouveauxCas: ['v-classer', 'v-inverse'] },
      enonce: 'Quelle est la limite de 1/x quand x → +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', '−∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'inverse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : x devient immense, mais on DIVISE 1 par x. 1/1000 = 0,001 : le résultat devient tout petit.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : 1/x ne vaut 1 qu’en x = 1. Pour x = 1000, 1/x = 0,001.' },
        { si: { choix: 3 }, texte: 'Tu as répondu −∞ : pour x positif, 1/x est positif, et de plus en plus petit.' },
      ],
      retourJuste: 'Oui : 1/x devient aussi petit qu’on veut.',
      retourFaux: '1/1000 = 0,001, 1/1000000 = 0,000001 : 1/x tend vers 0.',
    },
    {
      id: 'q-exp',
      accompagnement: { nouveauxCas: ['v-classer', 'v-exp'] },
      enonce: 'Quelle est la limite de $e^{x}$ quand x → −∞ ?',
      format: { kind: 'choix', choix: ['0', '−∞', '1', '+∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reference'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu −∞ : eˣ est toujours positif, il ne peut pas devenir négatif. $e^{−10}$ ≈ 0,000 05 : il s’écrase vers 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : e⁰ = 1, c’est la valeur en x = 0, pas en −∞.' },
        { si: { choix: 3 }, texte: 'Tu as répondu +∞ : c’est en +∞ que eˣ explose. En −∞, il s’écrase vers 0.' },
      ],
      retourJuste: 'Oui : $e^{x}$ reste positif et s’approche de 0.',
      retourFaux: '$e^{x}$ est toujours positif : il ne peut pas tendre vers −∞. En −∞, il tend vers 0.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-cote', 'v-classer'] },
      enonce: 'Range chaque fonction selon sa limite quand x → +∞.',
      format: {
        kind: 'classement',
        elements: ['$x^{2}$', '$\\sqrt{x}$', '1/x', '$e^{−x}$', 'ln x'],
        categories: [{ id: 'plus-infini', label: '+∞' }, { id: 'zero', label: '0' }],
        attendu: ['plus-infini', 'plus-infini', 'zero', 'zero', 'plus-infini'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-limites', contexte: 'plus-infini' } },
      diagnostics: [{ si: { element: 3, categorie: 'plus-infini' }, hypotheses: ['reference'] }],
      pourquoiFaux: [
        { si: { element: 4, categorie: 'zero' }, texte: 'Pour ln x : il monte très lentement (ln 1000 ≈ 6,9 ; ln 1 000 000 ≈ 13,8), mais il ne s’arrête jamais de monter. Il dépasse n’importe quel nombre : sa limite est +∞, pas 0.' },
        { si: { element: 3, categorie: 'plus-infini' }, texte: 'Pour $e^{−x}$ : ce n’est pas eˣ. $e^{−x}$ = 1/eˣ, et 1 divisé par un très grand nombre devient tout petit.' },
        { si: { element: 2, categorie: 'plus-infini' }, texte: 'Pour 1/x : on divise 1 par un nombre de plus en plus grand (1/1000 = 0,001). Le résultat devient tout petit.' },
        { si: { element: 1, categorie: 'zero' }, texte: 'Pour √x : √100 = 10, √10 000 = 100. Il monte lentement, mais sans limite.' },
      ],
      retourJuste: 'Oui : x², √x et ln x montent sans limite ; 1/x et $e^{−x}$ s’écrasent vers 0.',
      retourFaux: '$x^{2}$, $\\sqrt{x}$ et ln x tendent vers +∞ (ln x lentement, mais sans jamais s’arrêter) ; 1/x et $e^{−x}$ = 1/eˣ tendent vers 0, car on divise 1 par un nombre de plus en plus grand.',
    },
    {
      id: 'q-cote',
      accompagnement: { nouveauxCas: ['v-somme', 'v-cote'] },
      enonce: 'Quelle est la limite de 1/x quand x → 0 avec x < 0 ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '0', 'Elle n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-cote', contexte: 'inverse-gauche' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu +∞ : regarde le signe. Pour x < 0, 1/x est négatif : 1/(−0,001) = −1000.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 0 : on divise 1 par un nombre tout petit, le résultat devient immense, pas petit.' },
        { si: { choix: 3 }, texte: 'Tu as répondu qu’elle n’existe pas : de chaque côté séparément, elle existe. C’est −∞ à gauche.' },
      ],
      retourJuste: 'Oui : 1 divisé par un petit nombre négatif.',
      retourFaux: 'Pour x = −0,001, 1/x = −1000 : à gauche de 0, 1/x tend vers −∞.',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-classer', 'v-somme'] },
      enonce: 'Quelle est la limite de 2 + 3/x quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-limite', contexte: 'plus-infini' } },
      retourJuste: 'Oui : 3/x tend vers 0.',
      retourFaux: '3/x tend vers 0, donc 2 + 3/x tend vers 2.',
    },
    {
      id: 'q-point',
      accompagnement: { nouveauxCas: ['v-cote', 'v-point'] },
      enonce: 'Quelle est la limite de $x^{2} + 3x$ quand x → 1 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-point', contexte: 'polynome' } },
      retourJuste: 'Oui : un polynôme tend vers sa valeur en 1.',
      retourFaux: 'Un polynôme est défini en 1 et sa limite y vaut sa valeur : 1 + 3 = 4.',
    },
    {
      id: 'q-pb-droite',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-somme', 'v-pb-droite'] },
      enonce: 'Quelle est la limite de f(x) quand x → 2 avec x > 2 ?',
      format: { kind: 'choix', choix: ['+∞', '−∞', '0', '3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-cote', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu −∞ : pour x > 2, x − 2 est positif, et 3 aussi. Le quotient est positif.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 0 : on divise 3 par un nombre qui tend vers 0, le résultat devient immense.' },
        { si: { choix: 3 }, texte: 'Tu as répondu 3 : le numérateur vaut 3, mais le dénominateur tend vers 0, pas vers 1.' },
      ],
      retourJuste: 'Oui : 3 divisé par un petit nombre positif.',
      retourFaux: 'Pour x > 2, x − 2 est un petit nombre POSITIF : 3/(x − 2) tend vers +∞.',
    },
    {
      id: 'q-pb-infini',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-point', 'v-pb-infini'] },
      enonce: 'Quelle est la limite de f(x) quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-limite', contexte: 'f' } },
      retourJuste: 'Oui : le dénominateur devient très grand.',
      retourFaux: 'x − 2 tend vers +∞, donc 3/(x − 2) tend vers 0.',
    },

    // ─── Variantes ───
    {
      id: 'v-inverse',
      accompagnement: { nouveauxCas: ['v-classer', 't-cote'] },
      enonce: 'Quelle est la limite de $\\sqrt{x}$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '1', 'Elle n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'racine' } },
      retourJuste: 'Oui : lentement, mais sans limite finie.',
      retourFaux: '$\\sqrt{10000}$ = 100, $\\sqrt{1000000}$ = 1000 : la racine tend vers +∞.',
    },
    {
      id: 'v-exp',
      accompagnement: { nouveauxCas: ['v-classer', 't-reference'] },
      enonce: 'Quelle est la limite de ln x quand x → 0 avec x > 0 ?',
      format: { kind: 'choix', choix: ['−∞', '0', '+∞', '1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'ln' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reference'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ln 0,001 ≈ −6,9 et ln 0,000001 ≈ −13,8 : ln x tend vers −∞ quand x → 0 par la droite.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-cote', 't-reference'] },
      enonce: 'Range chaque fonction selon sa limite quand x → 0 avec x > 0.',
      format: {
        kind: 'classement',
        elements: ['1/x', '$x^{2}$', 'ln x', '$\\sqrt{x}$', '$e^{x}$'],
        categories: [{ id: 'plus-infini', label: '+∞' }, { id: 'moins-infini', label: '−∞' }, { id: 'zero', label: '0' }, { id: 'un', label: '1' }],
        attendu: ['plus-infini', 'zero', 'moins-infini', 'zero', 'un'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-limites', contexte: 'zero-droite' } },
      diagnostics: [{ si: { element: 2, categorie: 'zero' }, hypotheses: ['reference'] }],
      retourJuste: 'Oui.',
      retourFaux: '1/x → +∞ ; $x^{2}$ et $\\sqrt{x}$ → 0 ; ln x → −∞ ; $e^{x}$ → $e^{0}$ = 1.',
    },
    {
      id: 'v-cote',
      accompagnement: { nouveauxCas: ['v-somme', 't-reference'] },
      enonce: 'Quelle est la limite de 1/(x − 3) quand x → 3 avec x < 3 ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '0', '3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-cote', contexte: 'gauche-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      retourJuste: 'Oui : x − 3 est négatif.',
      retourFaux: 'Pour x < 3, x − 3 est un petit nombre négatif : 1/(x − 3) tend vers −∞.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-classer', 't-cote'] },
      enonce: 'Quelle est la limite de $5 − \\frac{1}{x^{2}}$ quand x → −∞ ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-limite', contexte: 'moins-infini' } },
      retourJuste: 'Oui.',
      retourFaux: '$x^{2}$ tend vers +∞, donc $\\frac{1}{x^{2}}$ tend vers 0 et l’expression vers 5.',
    },
    {
      id: 'v-point',
      accompagnement: { nouveauxCas: ['v-cote', 't-reference'] },
      enonce: 'Quelle est la limite de $x^{3} + 1$ quand x → −2 ?',
      format: { kind: 'nombre', attendu: '-7' },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-point', contexte: 'polynome-bis' } },
      retourJuste: 'Oui : −8 + 1.',
      retourFaux: 'La limite d’un polynôme en −2 est sa valeur : $(−2)^{3}$ + 1 = −8 + 1 = −7.',
    },
    {
      id: 'v-pb-droite',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-somme', 't-cote'] },
      enonce: 'Quelle est la limite de g(x) quand x → 0 ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '1', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'limite-cote', contexte: 'g' } },
      retourJuste: 'Oui : des deux côtés, car $x^{2}$ est positif.',
      retourFaux: '$x^{2}$ tend vers 0 en restant positif (des deux côtés) : $\\frac{1}{x^{2}}$ → +∞, donc g(x) → −∞.',
    },
    {
      id: 'v-pb-infini',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-point', 't-reference'] },
      enonce: 'Quelle est la limite de g(x) quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-limite', contexte: 'g' } },
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{1}{x^{2}}$ tend vers 0, donc g(x) tend vers 1.',
    },

    // ─── Transferts ───
    {
      id: 't-cote',
      enonce: 'Quelle est la limite de 2/(x + 1) quand x → −1 avec x > −1 ?',
      format: { kind: 'choix', choix: ['+∞', '−∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-cote', contexte: 'droite-moins-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pour x > −1, x + 1 est un petit nombre positif : 2/(x + 1) tend vers +∞.',
    },
    {
      id: 't-reference',
      enonce: 'Quelle est la limite de $e^{−x}$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['0', '−∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'limite-reference', contexte: 'exp-moins' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reference'] }],
      retourJuste: 'Oui.',
      retourFaux: '−x tend vers −∞ et $e^{X}$ tend vers 0 en −∞ : la limite est 0 (une exponentielle reste positive).',
    },

    // ─── Sondes ───
    {
      id: 's-cote',
      enonce: 'Pour x = −0,001, le nombre 1/x est-il positif ou négatif ?',
      format: { kind: 'choix', choix: ['Négatif', 'Positif'], bonne: 0 },
      sonde: { hypothese: 'cote', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 1/(−0,001) = −1000.',
      retourFaux: '1/(−0,001) = −1000 : négatif.',
    },
    {
      id: 's-reference',
      enonce: 'Le nombre $e^{x}$ peut-il être négatif ?',
      format: { kind: 'choix', choix: ['Non, jamais', 'Oui, pour x très négatif'], bonne: 0 },
      sonde: { hypothese: 'reference', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : $e^{x}$ > 0 pour tout x.',
      retourFaux: '$e^{x}$ est strictement positif pour tout réel x.',
    },
  ],
};
