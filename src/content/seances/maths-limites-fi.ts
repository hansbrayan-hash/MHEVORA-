import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Formes indéterminées » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Lever une forme indéterminée : terme de plus haut degré (polynômes et
 * fractions rationnelles en ±∞), factorisation par (x − a) pour 0/0, expression conjuguée pour les racines.
 * Erreurs suivies : « ∞ − ∞ = 0 » ; « ∞/∞ = 1 » (ou quotient des coefficients sans regarder les degrés).
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_FI: Seance = {
  id: 'seance-maths-limites-fi',
  titre: 'Lever une forme indéterminée',
  subjectId: 'maths',
  objectif: 'Reconnaître une forme indéterminée et la lever : terme de plus haut degré, factorisation, expression conjuguée.',
  chapterId: 'limites',
  notions: ['limites'],
  competencyId: 'maths.limites.calcul',
  sousChapitre: 'maths/limites/formes-indeterminees',
  review: 'pending',
  variantes: {
    'q-reconnaitre': ['v-reconnaitre'],
    'q-methode': ['v-methode'],
    'q-moins': ['v-moins'],
    'q-rationnelle': ['v-rationnelle'],
    'q-zero': ['v-zero'],
    'q-degres': ['v-degres'],
    'q-pb-methode': ['v-pb-methode'],
    'q-pb-lim': ['v-pb-lim'],
  },
  limite: 'Les croissances comparées (exponentielle, logarithme) sont traitées dans le chapitre « Logarithme et exponentielle ».',

  deroule: [
    { kind: 'explication', id: 'e-degre' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-moins' },
    { kind: 'question', id: 'q-rationnelle' },
    { kind: 'question', id: 'q-degres' },
    { kind: 'explication', id: 'e-factoriser' },
    { kind: 'question', id: 'q-zero' },
    { kind: 'question', id: 'q-pb-methode' },
    { kind: 'question', id: 'q-pb-lim' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-r', titre: 'La fonction r', texte: 'r est définie sur [0 ; +∞[ par $r(x) = \\sqrt{x^{2} + 4x} − x$. On cherche sa limite en +∞.' },
    { id: 'c-s', titre: 'La fonction s', texte: 's est définie sur [0 ; +∞[ par $s(x) = \\sqrt{x^{2} + 6x} − x$. On cherche sa limite en +∞.' },
  ],

  explications: [
    {
      id: 'e-degre',
      titre: 'En ±∞ : le terme qui domine',
      approches: [
        {
          titre: 'Polynômes',
          texte: '$x^{2} − x$ en +∞ donne ∞ − ∞ : forme indéterminée. On factorise le terme de plus haut degré : $x^{2}(1 − \\frac{1}{x})$, qui tend vers (+∞) × 1 = +∞.\n\nUn polynôme a la limite de son terme de plus haut degré.',
        },
        {
          titre: 'Fractions rationnelles',
          texte: 'En ±∞, une fraction rationnelle a la limite du quotient de ses termes de plus haut degré.\n\n$\\frac{3x^{2} + 1}{2x^{2} − x}$ se comporte comme $\\frac{3x^{2}}{2x^{2}}$ = 3/2 ; $\\frac{5x + 2}{x^{2} + 1}$ comme 5/x, qui tend vers 0.',
        },
      ],
      exemple: { enonce: 'Limite de $x^{3} − 5x^{2}$ quand x → +∞ ?', etapes: ['Forme ∞ − ∞.', '$x^{3}(1 − \\frac{5}{x})$ : $x^{3}$ → +∞ et 1 − 5/x → 1.', 'La limite est +∞.'] },
    },
    {
      id: 'e-factoriser',
      titre: 'Forme 0/0 et racines',
      approches: [
        {
          titre: 'Factoriser par (x − a)',
          texte: 'Si numérateur et dénominateur s’annulent en a, ils sont tous deux factorisables par (x − a).\n\n$\\frac{x^{2} − 9}{x − 3}$ = $\\frac{(x − 3)(x + 3)}{x − 3}$ = x + 3 pour x ≠ 3 : la limite en 3 est 6.',
        },
        {
          titre: 'L’expression conjuguée',
          texte: 'Pour $\\sqrt{A} − B$ en forme ∞ − ∞, on multiplie et on divise par $\\sqrt{A} + B$ : le numérateur devient A − $B^{2}$, sans racine.',
        },
      ],
      exemple: { enonce: 'Limite de $\\sqrt{x^{2} + 4x} − x$ en +∞ ?', etapes: ['Conjuguée : $\\frac{x^{2} + 4x − x^{2}}{\\sqrt{x^{2} + 4x} + x}$ = $\\frac{4x}{\\sqrt{x^{2} + 4x} + x}$.', 'On factorise x : $\\frac{4}{\\sqrt{1 + 4/x} + 1}$.', 'Limite : 4/2 = 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Quelle méthode ?',
          texte: 'Polynôme ou fraction rationnelle en ±∞ : termes de plus haut degré. 0/0 en a : factoriser par (x − a). Racine dans ∞ − ∞ : expression conjuguée.',
        },
        {
          titre: 'Ce qui est faux',
          texte: 'Une forme indéterminée n’a pas de valeur toute faite : ∞ − ∞ n’est pas 0, ∞/∞ n’est pas 1.',
        },
      ],
      exemple: { enonce: '$\\frac{x^{2} + x − 2}{x − 1}$ en 1 ?', etapes: ['Forme 0/0.', '$x^{2}$ + x − 2 = (x − 1)(x + 2).', 'Limite : 1 + 2 = 3.'] },
    },
    {
      id: 'x-moins',
      titre: '∞ − ∞ n’est pas 0',
      approches: [
        {
          titre: 'Des contre-exemples',
          texte: '(x + 1) − x tend vers 1 ; $x^{2}$ − x tend vers +∞ ; x − $x^{2}$ tend vers −∞. Trois formes ∞ − ∞, trois limites différentes.\n\nC’est pour cela qu’on dit « indéterminée ».',
        },
        {
          titre: 'Comparer les vitesses',
          texte: 'En factorisant $x^{2}$, on voit que $x^{2}$ « gagne » contre x : $x^{2}(1 − 1/x)$ → +∞.',
        },
      ],
      exemple: { enonce: '$2x^{2} − 3x^{3}$ en +∞ ?', etapes: ['$x^{3}(\\frac{2}{x} − 3)$.', '(+∞) × (−3) = −∞.'] },
    },
    {
      id: 'x-quotient',
      titre: '∞/∞ n’est pas 1',
      approches: [
        {
          titre: 'Regarder les degrés',
          texte: '$\\frac{3x^{2} + 1}{2x^{2} − x}$ → 3/2 (mêmes degrés : quotient des coefficients). $\\frac{5x + 2}{x^{2} + 1}$ → 0 (degré du bas plus grand). $\\frac{x^{2}}{x + 1}$ → +∞ (degré du haut plus grand).',
        },
        {
          titre: 'Simplifier',
          texte: 'On écrit le quotient des termes de plus haut degré et on SIMPLIFIE : $\\frac{5x}{x^{2}}$ = 5/x → 0.',
        },
      ],
      exemple: { enonce: '$\\frac{4x^{3} − x}{2x^{3} + 5}$ en −∞ ?', etapes: ['$\\frac{4x^{3}}{2x^{3}}$ = 2.', 'Limite : 2.'] },
    },
  ],

  hypotheses: [
    { id: 'moins', erreurId: 'maths.limites.fi-infini-moins-infini-nul', libelle: 'tu as peut-être pensé que l’infini moins l’infini fait 0', sondes: ['s-moins'], explication: 'x-moins', transferts: ['t-moins'] },
    { id: 'quotient', erreurId: 'maths.limites.fi-infini-sur-infini', libelle: 'tu as peut-être pensé que l’infini divisé par l’infini fait 1, sans regarder les degrés', sondes: ['s-quotient'], explication: 'x-quotient', transferts: ['t-quotient'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-methode', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces formes est indéterminée ?',
      format: { kind: 'choix', choix: ['(+∞) − (+∞)', '(+∞) + (+∞)', '(−∞) × (−∞)', '1/(+∞)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-fi', contexte: 'moins' } },
      retourJuste: 'Oui.',
      retourFaux: '(+∞) + (+∞) = +∞, (−∞) × (−∞) = +∞, 1/(+∞) = 0. Seule ∞ − ∞ est indéterminée.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-moins', 'v-methode'] },
      enonce: 'En +∞, un polynôme a la même limite que :',
      format: { kind: 'choix', choix: ['son terme de plus haut degré', 'son terme constant', 'la somme de ses coefficients', 'son terme de plus bas degré'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'methode-fi', contexte: 'polynome' } },
      retourJuste: 'Oui : on le factorise par ce terme.',
      retourFaux: 'Le terme de plus haut degré domine : $x^{2}$ − x = $x^{2}$(1 − 1/x) se comporte comme $x^{2}$.',
    },
    {
      id: 'q-moins',
      accompagnement: { nouveauxCas: ['v-rationnelle', 'v-moins'] },
      enonce: 'Quelle est la limite de $x^{2} − x$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '−∞', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lever-moins', contexte: 'x2-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moins'] }],
      retourJuste: 'Oui : $x^{2}(1 − \\frac{1}{x})$ → +∞.',
      retourFaux: '∞ − ∞ n’est pas 0. $x^{2}$ − x = $x^{2}(1 − \\frac{1}{x})$ : (+∞) × 1 = +∞.',
    },
    {
      id: 'q-rationnelle',
      accompagnement: { nouveauxCas: ['v-zero', 'v-rationnelle'] },
      enonce: 'Quelle est la limite de $\\frac{3x^{2} + 1}{2x^{2} − x}$ quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '3/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-quotient', contexte: 'memes-degres' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : $\\frac{3x^{2}}{2x^{2}}$ = 3/2.',
      retourFaux: 'Quotient des termes de plus haut degré : $\\frac{3x^{2}}{2x^{2}}$ = 3/2. (∞/∞ n’est pas 1.)',
    },
    {
      id: 'q-degres',
      accompagnement: { nouveauxCas: ['v-zero', 'v-degres'] },
      enonce: 'Quelle est la limite de $\\frac{5x + 2}{x^{2} + 1}$ quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-quotient', contexte: 'degres-differents' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['quotient'] }, { si: { valeur: '1' }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : $\\frac{5x}{x^{2}}$ = 5/x → 0.',
      retourFaux: 'Termes de plus haut degré : $\\frac{5x}{x^{2}}$ = 5/x, qui tend vers 0. Il faut simplifier avant de conclure.',
    },
    {
      id: 'q-zero',
      accompagnement: { nouveauxCas: ['v-degres', 'v-zero'] },
      enonce: 'Quelle est la limite de $\\frac{x^{2} − 9}{x − 3}$ quand x → 3 ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-zero', contexte: 'x2-9' } },
      retourJuste: 'Oui : (x − 3)(x + 3)/(x − 3) = x + 3.',
      retourFaux: '$x^{2}$ − 9 = (x − 3)(x + 3) ; pour x ≠ 3 la fraction vaut x + 3, qui tend vers 6.',
    },
    {
      id: 'q-pb-methode',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-rationnelle', 'v-pb-methode'] },
      enonce: 'r(x) est une forme ∞ − ∞ en +∞. Quelle méthode convient ?',
      format: { kind: 'choix', choix: ['Multiplier et diviser par $\\sqrt{x^{2} + 4x} + x$', 'Conclure que la limite est 0', 'Factoriser par (x − 4)', 'Remplacer x par +∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'r' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moins'] }],
      retourJuste: 'Oui : l’expression conjuguée fait disparaître la racine du numérateur.',
      retourFaux: 'Avec une racine dans ∞ − ∞, on utilise l’expression conjuguée $\\sqrt{x^{2} + 4x} + x$.',
    },
    {
      id: 'q-pb-lim',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-zero', 't-moins'] },
      enonce: 'Quelle est la limite de r(x) quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-conjuguee', contexte: 'r' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['moins'] }],
      retourJuste: 'Oui : $\\frac{4}{\\sqrt{1 + 4/x} + 1}$ → 4/2.',
      retourFaux: 'r(x) = $\\frac{4x}{\\sqrt{x^{2} + 4x} + x}$ = $\\frac{4}{\\sqrt{1 + 4/x} + 1}$ → 4/2 = 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-methode', 't-quotient'] },
      enonce: 'Laquelle de ces formes est indéterminée ?',
      format: { kind: 'choix', choix: ['0/0', '1/(+∞)', '0 × 5', '(+∞) × (+∞)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-fi', contexte: 'zero-sur-zero' } },
      retourJuste: 'Oui.',
      retourFaux: '1/(+∞) = 0, 0 × 5 = 0, (+∞) × (+∞) = +∞. Seule 0/0 est indéterminée.',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-moins', 't-quotient'] },
      enonce: 'Pour lever une forme 0/0 en a avec deux polynômes, on :',
      format: { kind: 'choix', choix: ['factorise numérateur et dénominateur par (x − a)', 'remplace x par a', 'conclut que la limite est 1', 'prend les termes de plus haut degré'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'methode-fi', contexte: 'zero-sur-zero' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : tous deux s’annulent en a.',
      retourFaux: 'Si les deux polynômes s’annulent en a, ils sont divisibles par (x − a) : on factorise et on simplifie.',
    },
    {
      id: 'v-moins',
      accompagnement: { nouveauxCas: ['v-rationnelle', 't-moins'] },
      enonce: 'Quelle est la limite de $x^{3} − 5x^{2}$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '0', '−∞', '−5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lever-moins', contexte: 'x3-5x2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moins'] }],
      retourJuste: 'Oui.',
      retourFaux: '$x^{3}(1 − \\frac{5}{x})$ : (+∞) × 1 = +∞.',
    },
    {
      id: 'v-rationnelle',
      accompagnement: { nouveauxCas: ['v-zero', 't-moins'] },
      enonce: 'Quelle est la limite de $\\frac{4x^{3} − x}{2x^{3} + 5}$ quand x → −∞ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-quotient', contexte: 'memes-degres-bis' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : $\\frac{4x^{3}}{2x^{3}}$ = 2.',
      retourFaux: '$\\frac{4x^{3}}{2x^{3}}$ = 2 : la limite est 2.',
    },
    {
      id: 'v-degres',
      accompagnement: { nouveauxCas: ['v-zero', 't-moins'] },
      enonce: 'Quelle est la limite de $\\frac{3x − 1}{x^{2} + 2x}$ quand x → −∞ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-quotient', contexte: 'degres-differents-bis' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['quotient'] }, { si: { valeur: '1' }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : 3x/$x^{2}$ = 3/x → 0.',
      retourFaux: '$\\frac{3x}{x^{2}}$ = 3/x, qui tend vers 0.',
    },
    {
      id: 'v-zero',
      accompagnement: { nouveauxCas: ['v-degres', 't-quotient'] },
      enonce: 'Quelle est la limite de $\\frac{x^{2} + x − 2}{x − 1}$ quand x → 1 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-zero', contexte: 'x2+x-2' } },
      retourJuste: 'Oui : (x − 1)(x + 2)/(x − 1) = x + 2.',
      retourFaux: '$x^{2}$ + x − 2 = (x − 1)(x + 2) : la fraction vaut x + 2, qui tend vers 3.',
    },
    {
      id: 'v-pb-methode',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-rationnelle', 't-moins'] },
      enonce: 's(x) est une forme ∞ − ∞ en +∞. Par quoi multiplie-t-on numérateur et dénominateur ?',
      format: { kind: 'choix', choix: ['$\\sqrt{x^{2} + 6x} + x$', '$\\sqrt{x^{2} + 6x} − x$', 'x', '$x^{2}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 's' } },
      retourJuste: 'Oui : l’expression conjuguée.',
      retourFaux: 'On multiplie par l’expression conjuguée $\\sqrt{x^{2} + 6x} + x$ : le numérateur devient 6x.',
    },
    {
      id: 'v-pb-lim',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-zero', 't-quotient'] },
      enonce: 'Quelle est la limite de s(x) quand x → +∞ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lever-conjuguee', contexte: 's' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['moins'] }],
      retourJuste: 'Oui : 6/2.',
      retourFaux: 's(x) = $\\frac{6x}{\\sqrt{x^{2} + 6x} + x}$ = $\\frac{6}{\\sqrt{1 + 6/x} + 1}$ → 6/2 = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-moins',
      enonce: 'Quelle est la limite de $2x^{2} − 3x^{3}$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['−∞', '0', '+∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lever-moins', contexte: '2x2-3x3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moins'] }],
      retourJuste: 'Oui.',
      retourFaux: '$x^{3}(\\frac{2}{x} − 3)$ : (+∞) × (−3) = −∞.',
    },
    {
      id: 't-quotient',
      enonce: 'Quelle est la limite de $\\frac{x^{2}}{x + 1}$ quand x → +∞ ?',
      format: { kind: 'choix', choix: ['+∞', '1', '0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lever-quotient', contexte: 'degre-haut' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quotient'] }],
      retourJuste: 'Oui : $x^{2}$/x = x → +∞.',
      retourFaux: '$\\frac{x^{2}}{x}$ = x, qui tend vers +∞ : le degré du numérateur est plus grand.',
    },

    // ─── Sondes ───
    {
      id: 's-moins',
      enonce: 'Que vaut (x + 1) − x, pour tout x ? Et donc sa limite en +∞ ?',
      format: { kind: 'nombre', attendu: '1' },
      sonde: { hypothese: 'moins', pour: [{ valeur: '0' }] },
      retourJuste: 'Oui : une forme ∞ − ∞ qui tend vers 1, pas vers 0.',
      retourFaux: '(x + 1) − x = 1 : cette forme ∞ − ∞ tend vers 1.',
    },
    {
      id: 's-quotient',
      enonce: 'Que vaut $\\frac{2x}{x}$ pour x ≠ 0 ? Et donc sa limite en +∞ ?',
      format: { kind: 'nombre', attendu: '2' },
      sonde: { hypothese: 'quotient', pour: [{ valeur: '1' }] },
      retourJuste: 'Oui : une forme ∞/∞ qui tend vers 2, pas vers 1.',
      retourFaux: '2x/x = 2 : cette forme ∞/∞ tend vers 2.',
    },
  ],
};
