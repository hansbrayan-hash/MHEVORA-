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
    { kind: 'question', id: 'q-inverse' },
    { kind: 'question', id: 'q-exp' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-cote' },
    { kind: 'question', id: 'q-cote' },
    { kind: 'question', id: 'q-somme' },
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
          titre: 'Limite finie, limite infinie',
          texte: '« f(x) tend vers 2 quand x tend vers +∞ » : f(x) devient aussi proche de 2 qu’on veut, dès que x est assez grand.\n\n« f(x) tend vers +∞ » : f(x) dépasse n’importe quel nombre, dès que x est assez grand (ou assez proche du point étudié).',
        },
        {
          titre: 'Les références',
          texte: 'En +∞ : $x^{2}$, $\\sqrt{x}$, $e^{x}$ et ln x tendent vers +∞ ; 1/x et $e^{−x}$ tendent vers 0.\n\nEn −∞ : $e^{x}$ tend vers 0 (il reste positif). En 0, à droite : ln x tend vers −∞.',
        },
      ],
      exemple: { enonce: 'Limite de 2 + 3/x quand x → +∞ ?', etapes: ['3/x tend vers 0.', '2 + 3/x tend vers 2 + 0 = 2.'] },
    },
    {
      id: 'e-cote',
      titre: 'À gauche, à droite',
      approches: [
        {
          titre: 'Près d’une valeur interdite',
          texte: 'Pour x proche de 0 : si x > 0, 1/x est un grand nombre POSITIF ; si x < 0, un grand nombre NÉGATIF.\n\nÀ droite de 0, 1/x tend vers +∞ ; à gauche, vers −∞. Il faut étudier les deux côtés séparément.',
        },
        {
          titre: 'Le signe du dénominateur',
          texte: 'Pour 3/(x − 2) près de 2 : le numérateur vaut 3 ; x − 2 tend vers 0, positif si x > 2, négatif si x < 2. Le signe du quotient décide entre +∞ et −∞.',
        },
      ],
      exemple: { enonce: 'Limite de 1/(x − 3) quand x → 3 avec x < 3 ?', etapes: ['x − 3 tend vers 0 en restant négatif.', '1 divisé par un petit nombre négatif : grand nombre négatif.', 'La limite est −∞.'] },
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
      retourJuste: 'Oui.',
      retourFaux: '$x^{2}$, $\\sqrt{x}$ et ln x tendent vers +∞ (ln x lentement) ; 1/x et $e^{−x}$ tendent vers 0.',
    },
    {
      id: 'q-cote',
      accompagnement: { nouveauxCas: ['v-somme', 'v-cote'] },
      enonce: 'Quelle est la limite de 1/x quand x → 0 avec x < 0 ?',
      format: { kind: 'choix', choix: ['−∞', '+∞', '0', 'Elle n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-cote', contexte: 'inverse-gauche' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cote'] }],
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
