import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Équations différentielles, sous-chapitre « Conditions initiales » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Existence et unicité, une condition au premier ordre et deux au second,
 * ordre des étapes, dérivation avant d'écrire y′(x₀), système en A et B.
 * Erreurs suivies : condition appliquée aux seules solutions sans second membre ; y′(x₀) écrit sans dériver
 * correctement (facteur ω ou signe oubliés).
 * Vérifications : src/tutor/equadiff.test.ts.
 */

export const SEANCE_MATHS_EQUADIFF_CONDITIONS_INITIALES: Seance = {
  id: 'seance-maths-equadiff-conditions-initiales',
  titre: 'Conditions initiales',
  subjectId: 'maths',
  objectif: 'Trouver l’unique solution d’une équation différentielle qui vérifie des conditions initiales.',
  objectifs: [
    'Trouver la solution qui vérifie une condition, au premier ordre.',
    'Utiliser deux conditions, au second ordre (y et y′).',
  ],
  chapterId: 'equa-diff',
  notions: ['equa-diff'],
  competencyId: 'maths.equadiff.resoudre',
  sousChapitre: 'maths/equa-diff/conditions-initiales',
  review: 'pending',
  variantes: {
    'q-unicite': ['v-unicite'],
    'q-nombre': ['v-nombre'],
    'q-etapes': ['v-etapes'],
    'q-derivee': ['v-derivee'],
    'q-systeme': ['v-systeme'],
    'q-oscillateur': ['v-oscillateur'],
    'q-pb-constante': ['v-pb-constante'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'Le système en A et B se résout sur papier : ici on vérifie les équations, puis la solution.',

  deroule: [
    { kind: 'explication', id: 'e-premier' },
    { kind: 'question', id: 'q-unicite' },
    { kind: 'question', id: 'q-etapes' },
    { kind: 'question', id: 'q-pb-constante' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-second' },
    { kind: 'question', id: 'q-nombre' },
    { kind: 'question', id: 'q-derivee' },
    { kind: 'question', id: 'q-systeme' },
    { kind: 'question', id: 'q-oscillateur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-p', titre: 'Un premier ordre avec condition', texte: 'y′ = −2y + 6, avec y(0) = 1. Les solutions de l’équation sont y(x) = $Ce^{−2x}$ + 3.' },
    { id: 'c-q', titre: 'Un autre premier ordre avec condition', texte: 'y′ = $\\frac{1}{2}$y + 2, avec y(0) = 0. Les solutions de l’équation sont y(x) = $Ce^{x/2}$ − 4.' },
  ],

  explications: [
    {
      id: 'e-premier',
      titre: 'Au premier ordre : une condition',
      approches: [
        {
          titre: 'Unicité, et les étapes dans l’ordre',
          texte: 'Pour tous x₀ et y₀, l’équation y′ = ay + b a UNE seule solution telle que y(x₀) = y₀. La condition fixe la constante C.\n\n1. Écrire TOUTES les solutions : $Ce^{ax} − \\frac{b}{a}$.\n2. Remplacer x par x₀ et y par y₀.\n3. Résoudre en C.\n\nLa condition s’applique à la solution complète, constante $−\\frac{b}{a}$ comprise.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La famille de solutions a un « bouton » C. La condition dit par quel point passer : on règle le bouton pour y passer.',
        },
      ],
      exemple: { enonce: 'y′ = −2y + 6, y(0) = 1.', etapes: ['Toutes les solutions : y = $Ce^{−2x}$ + 3.', 'En x = 0 : y(0) = C + 3 = 1.', 'C = −2, donc y = 3 − $2e^{−2x}$.'] },
    },
    {
      id: 'e-second',
      titre: 'Au second ordre : deux conditions',
      approches: [
        {
          titre: 'Deux constantes, deux conditions',
          texte: 'Les solutions contiennent A et B : il faut deux conditions, y(x₀) ET y′(x₀).\nIl faut donc DÉRIVER la forme générale avant d’écrire la seconde condition.\n\ny = $Ae^{x} + Be^{2x}$ et y′ = $Ae^{x} + 2Be^{2x}$.\ny(0) = 0 donne A + B = 0 ; y′(0) = 1 donne A + 2B = 1. Donc B = 1 et A = −1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux boutons, A et B : il faut deux renseignements, la position de départ y(x₀) et la vitesse de départ y′(x₀).',
        },
      ],
      exemple: { enonce: 'y″ + 4y = 0, y(0) = 1, y′(0) = 6.', etapes: ['y = A cos 2x + B sin 2x ; on dérive : y′ = −2A sin 2x + 2B cos 2x.', 'y(0) = A = 1 (cos 0 = 1, sin 0 = 0).', 'y′(0) = 2B = 6, donc B = 3.', 'y = cos 2x + 3 sin 2x.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Solution générale complète, dérivée si besoin, une équation par condition, puis résolution.',
        },
        {
          titre: 'Contrôle',
          texte: 'Vérifier que la solution trouvée satisfait l’équation ET chaque condition.',
        },
      ],
      exemple: { enonce: 'y′ = $\\frac{1}{2}$y + 2, y(0) = 0.', etapes: ['y = $Ce^{x/2}$ − 4.', 'C − 4 = 0 : C = 4.', 'y = $4e^{x/2}$ − 4.'] },
    },
    {
      id: 'x-particuliere',
      titre: 'La condition s’applique à la solution complète',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Avec y = $Ce^{−2x}$ + 3 et y(0) = 1 : C + 3 = 1, C = −2. Si l’on écrit seulement $Ce^{0}$ = 1, on trouve C = 1 et la solution 1 × $e^{−2x}$ + 3 vaut 4 en 0, pas 1.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Calculer y(x₀) avec la solution obtenue : on doit retrouver y₀.',
        },
      ],
      exemple: { enonce: 'y′ = −y + 4, y(0) = 1.', etapes: ['y = $Ce^{−x}$ + 4.', 'C + 4 = 1 : C = −3.'] },
    },
    {
      id: 'x-derivee',
      titre: 'Dériver avant d’écrire y′(x₀)',
      approches: [
        {
          titre: 'Le facteur ω',
          texte: 'y = A cos 2x + B sin 2x donne y′ = −2A sin 2x + 2B cos 2x, donc y′(0) = 2B, pas B.\n\nAvec y′(0) = 6, B = 3 (et non 6).',
        },
        {
          titre: 'Les exponentielles',
          texte: 'y = $Ae^{−x} + Be^{3x}$ donne y′ = $−Ae^{−x} + 3Be^{3x}$ : y′(0) = −A + 3B. Le signe et le facteur viennent de la dérivation.',
        },
      ],
      exemple: { enonce: 'y = A cos 5x + B sin 5x, y′(0) = 10.', etapes: ['y′(0) = 5B.', 'B = 2.'] },
    },
  ],

  hypotheses: [
    { id: 'particuliere', erreurId: 'maths.equa-diff.condition-sans-particuliere', libelle: 'tu as peut-être appliqué la condition initiale sans la solution constante', sondes: ['s-particuliere'], explication: 'x-particuliere', transferts: ['t-particuliere'] },
    { id: 'derivee', erreurId: 'maths.equa-diff.condition-derivee-mal-ecrite', libelle: 'tu as peut-être écrit la condition sur y prime sans dériver correctement', sondes: ['s-derivee'], explication: 'x-derivee', transferts: ['t-derivee'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-unicite',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-unicite'] },
      enonce: 'Combien de solutions de y′ = ay + b vérifient y(x₀) = y₀ ?',
      format: { kind: 'choix', choix: ['Exactement une', 'Aucune', 'Deux', 'Une infinité'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unicite', contexte: 'premier-ordre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il y en a une : on peut toujours régler C pour passer par le point.' },
        { si: { choix: 2 }, texte: 'La condition fixe C de façon unique : une seule solution.' },
        { si: { choix: 3 }, texte: 'Sans condition il y en a une infinité. La condition en choisit une seule.' },
      ],
      retourJuste: 'Oui : la condition fixe C.',
      retourFaux: 'Il existe une unique solution : la condition fixe la constante C.',
    },
    {
      id: 'q-etapes',
      accompagnement: { nouveauxCas: ['v-unicite', 'v-etapes'] },
      enonce: 'Remets dans l’ordre les étapes pour trouver la solution de y′ = ay + b telle que y(x₀) = y₀.',
      format: { kind: 'ordre', etapes: ['Mettre l’équation sous la forme y′ = ay + b', 'Écrire toutes les solutions $Ce^{ax} − \\frac{b}{a}$', 'Remplacer x par x₀ et y par y₀', 'Résoudre l’équation en C'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes', contexte: 'premier-ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'Forme, solutions complètes, condition, constante.',
    },
    {
      id: 'q-pb-constante',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-pb-constante'] },
      enonce: 'Quelle est la valeur de C ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'constante', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['particuliere'] }],
      retourJuste: 'Oui : C + 3 = 1.',
      retourFaux: 'y(0) = C + 3 = 1, donc C = −2.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-etapes', 't-particuliere'] },
      enonce: 'Calcule y(ln 2) pour cette solution.',
      format: { kind: 'nombre', attendu: '5/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '13/4' }, hypotheses: ['particuliere'] }],
      retourJuste: 'Oui : 3 − 2 × $\\frac{1}{4}$.',
      retourFaux: 'y = 3 − $2e^{−2x}$ ; $e^{−2\\ln 2}$ = $\\frac{1}{4}$ ; y(ln 2) = 3 − $\\frac{1}{2}$ = $\\frac{5}{2}$.',
    },
    {
      id: 'q-nombre',
      accompagnement: { nouveauxCas: ['v-unicite', 'v-nombre'] },
      enonce: 'Pour obtenir une unique solution de y″ + ay′ + by = 0, il faut connaître :',
      format: { kind: 'choix', choix: ['y(x₀) et y′(x₀)', 'y(x₀) seulement', 'y′(x₀) seulement', 'y(x₀), y′(x₀) et y″(x₀)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nombre-conditions', contexte: 'second-ordre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux constantes A et B : une seule condition ne suffit pas.' },
        { si: { choix: 2 }, texte: 'Il faut aussi y(x₀) : deux conditions pour deux constantes.' },
        { si: { choix: 3 }, texte: 'Deux conditions suffisent pour deux constantes : y″(x₀) est imposée par l’équation.' },
      ],
      retourJuste: 'Oui : deux constantes, deux conditions.',
      retourFaux: 'Deux constantes A et B : il faut deux conditions, y(x₀) et y′(x₀).',
    },
    {
      id: 'q-derivee',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-derivee'] },
      enonce: 'y(x) = A cos 2x + B sin 2x. Que vaut y′(0) ?',
      format: { kind: 'choix', choix: ['2B', 'B', '−2A', 'A'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'derivee', contexte: 'trigo' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le facteur 2 : (sin 2x)′ = 2 cos 2x.' },
        { si: { choix: 2 }, texte: '−2A sin(0) = 0 : ce terme disparaît en 0. Il reste 2B.' },
        { si: { choix: 3 }, texte: 'A est y(0), pas y′(0).' },
      ],
      retourJuste: 'Oui : y′ = −2A sin 2x + 2B cos 2x.',
      retourFaux: 'y′(x) = −2A sin 2x + 2B cos 2x, donc y′(0) = 2B.',
    },
    {
      id: 'q-systeme',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-systeme'] },
      enonce: 'y(x) = $Ae^{x} + Be^{2x}$ avec y(0) = 0 et y′(0) = 1. Quel système vérifient A et B ?',
      format: { kind: 'choix', choix: ['A + B = 0 et A + 2B = 1', 'A + B = 0 et A + B = 1', 'A + B = 1 et A + 2B = 0', 'A = 0 et B = 1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'systeme', contexte: 'un-deux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut dériver : y′(0) = A + 2B, pas A + B.' },
        { si: { choix: 2 }, texte: 'Tu as échangé les deux conditions : y(0) = 0 et y′(0) = 1.' },
        { si: { choix: 3 }, texte: 'Il faut écrire les conditions et résoudre, pas deviner.' },
      ],
      retourJuste: 'Oui : B = 1, A = −1.',
      retourFaux: 'y′ = $Ae^{x} + 2Be^{2x}$ : y′(0) = A + 2B.',
    },
    {
      id: 'q-oscillateur',
      accompagnement: { nouveauxCas: ['v-systeme', 'v-oscillateur'] },
      enonce: 'Donne la solution de y″ + 4y = 0 telle que y(0) = 1 et y′(0) = 6.',
      format: { kind: 'expression', attendu: 'cos(2x)+3sin(2x)' },
      evaluation: { niveau: 'application', situation: { capacite: 'oscillateur', contexte: 'deux' } },
      aide: 'Écris par exemple 2cos(3x)-sin(3x).',
      diagnostics: [{ si: { valeur: 'cos(2x)+6sin(2x)' }, hypotheses: ['derivee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'A = y(0) = 1 ; y′(0) = 2B = 6, donc B = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-unicite',
      accompagnement: { nouveauxCas: ['v-nombre', 't-particuliere'] },
      enonce: 'Combien de solutions de y′ = 2y vérifient y(0) = 5 ?',
      format: { kind: 'choix', choix: ['Une seule : $5e^{2x}$', 'Aucune', 'Deux', 'Une infinité'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'unicite', contexte: 'exemple' } },
      retourJuste: 'Oui.',
      retourFaux: 'y = $Ce^{2x}$ et y(0) = C = 5 : une seule.',
    },
    {
      id: 'v-etapes',
      accompagnement: { nouveauxCas: ['v-unicite', 't-derivee'] },
      enonce: 'Remets dans l’ordre les étapes pour trouver la solution de y″ + ay′ + by = 0 telle que y(0) = y₀ et y′(0) = y₁.',
      format: { kind: 'ordre', etapes: ['Résoudre l’équation caractéristique', 'Écrire y avec les constantes A et B', 'Dériver y', 'Écrire y(0) = y₀ et y′(0) = y₁', 'Résoudre le système en A et B'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes', contexte: 'second-ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'On dérive AVANT d’écrire la condition sur y′.',
    },
    {
      id: 'v-pb-constante',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-etapes', 't-particuliere'] },
      enonce: 'Quelle est la valeur de C ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'constante', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['particuliere'] }],
      retourJuste: 'Oui : C − 4 = 0.',
      retourFaux: 'y(0) = C − 4 = 0, donc C = 4.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-etapes', 't-derivee'] },
      enonce: 'Calcule y(2 ln 2) pour cette solution.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['particuliere'] }],
      retourJuste: 'Oui : 4 × 2 − 4.',
      retourFaux: 'y = $4e^{x/2}$ − 4 ; $e^{\\ln 2}$ = 2 ; y = 8 − 4 = 4.',
    },
    {
      id: 'v-nombre',
      accompagnement: { nouveauxCas: ['v-unicite', 't-derivee'] },
      enonce: 'Pour fixer A et B dans y = A cos 3x + B sin 3x, combien de conditions faut-il ?',
      format: { kind: 'choix', choix: ['Deux', 'Une', 'Trois', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nombre-conditions', contexte: 'oscillateur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Deux constantes, deux conditions.',
    },
    {
      id: 'v-derivee',
      accompagnement: { nouveauxCas: ['v-nombre', 't-particuliere'] },
      enonce: 'y(x) = (Ax + B)$e^{x}$. Que vaut y′(0) ?',
      format: { kind: 'choix', choix: ['A + B', 'B', 'A', 'AB'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'derivee', contexte: 'double' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivee'] }],
      retourJuste: 'Oui : y′ = (Ax + A + B)$e^{x}$.',
      retourFaux: 'y′ = A$e^{x}$ + (Ax + B)$e^{x}$, donc y′(0) = A + B.',
    },
    {
      id: 'v-systeme',
      accompagnement: { nouveauxCas: ['v-derivee', 't-particuliere'] },
      enonce: 'y(x) = $Ae^{−x} + Be^{3x}$ avec y(0) = 2 et y′(0) = 2. Quel système vérifient A et B ?',
      format: { kind: 'choix', choix: ['A + B = 2 et −A + 3B = 2', 'A + B = 2 et A + 3B = 2', 'A + B = 2 et A + B = 2', '−A + 3B = 2 seulement'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'systeme', contexte: 'moins-un-trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivee'] }, { si: { choix: 2 }, hypotheses: ['derivee'] }],
      retourJuste: 'Oui : A = 1, B = 1.',
      retourFaux: 'y′ = $−Ae^{−x} + 3Be^{3x}$ : y′(0) = −A + 3B.',
    },
    {
      id: 'v-oscillateur',
      accompagnement: { nouveauxCas: ['v-systeme', 't-particuliere'] },
      enonce: 'Donne la solution de y″ + 9y = 0 telle que y(0) = 2 et y′(0) = 3.',
      format: { kind: 'expression', attendu: '2cos(3x)+sin(3x)' },
      evaluation: { niveau: 'application', situation: { capacite: 'oscillateur', contexte: 'trois' } },
      aide: 'Écris par exemple 2cos(3x)-sin(3x).',
      diagnostics: [{ si: { valeur: '2cos(3x)+3sin(3x)' }, hypotheses: ['derivee'] }],
      retourJuste: 'Oui.',
      retourFaux: 'A = 2 ; y′(0) = 3B = 3, donc B = 1.',
    },

    // ─── Transferts ───
    {
      id: 't-particuliere',
      enonce: 'y′ = −y + 4 a pour solutions $Ce^{−x}$ + 4. Avec y(0) = 1, C vaut :',
      format: { kind: 'choix', choix: ['−3', '1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'constante', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['particuliere'] }],
      retourJuste: 'Oui : C + 4 = 1.',
      retourFaux: 'C + 4 = 1 donne C = −3.',
    },
    {
      id: 't-derivee',
      enonce: 'y = A cos 5x + B sin 5x avec y′(0) = 10. B vaut :',
      format: { kind: 'choix', choix: ['2', '10'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'systeme', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivee'] }],
      retourJuste: 'Oui : 5B = 10.',
      retourFaux: 'y′(0) = 5B = 10 : B = 2.',
    },

    // ─── Sondes ───
    {
      id: 's-particuliere',
      enonce: 'On applique la condition initiale à :',
      format: { kind: 'choix', choix: ['la solution complète, constante comprise', 'la partie $Ce^{ax}$ seulement'], bonne: 0 },
      sonde: { hypothese: 'particuliere', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À la solution complète $Ce^{ax} − \\frac{b}{a}$.',
    },
    {
      id: 's-derivee',
      enonce: 'La dérivée de sin 2x, en x = 0, vaut :',
      format: { kind: 'choix', choix: ['2', '1'], bonne: 0 },
      sonde: { hypothese: 'derivee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2 cos 0.',
      retourFaux: '(sin 2x)′ = 2 cos 2x, qui vaut 2 en 0.',
    },
  ],
};
