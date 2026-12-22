import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Intégrale sur [a, b] » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Définition par une primitive, crochet [F(x)]ₐᵇ, bornes égales, signe (bornes
 * dans l'ordre ou non), fonction intégrale x ↦ ∫ₐˣ f(t) dt.
 * Erreurs suivies : crochet calculé à l'envers F(a) − F(b) ; crochet calculé avec f au lieu d'une primitive.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_CALCUL: Seance = {
  id: 'seance-maths-integrales-calcul',
  titre: 'Calculer une intégrale',
  subjectId: 'maths',
  objectif: 'Calculer une intégrale avec une primitive et interpréter son signe et la fonction intégrale.',
  objectifs: [
    'Calculer une intégrale avec une primitive.',
    'Connaître les cas simples : bornes égales, bornes inversées.',
    'Dériver une fonction intégrale sans la calculer.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/integrale-sur-a-b',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-bornes-egales': ['v-bornes-egales'],
    'q-signe': ['v-signe'],
    'q-fonction': ['v-fonction'],
    'q-calcul': ['v-calcul'],
    'q-calcul-2': ['v-calcul-2'],
    'q-pb-primitive': ['v-pb-primitive'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'Le calcul se rédige sur papier avec le crochet : ici on vérifie la primitive puis la valeur.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-bornes-egales' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-calcul-2' },
    { kind: 'question', id: 'q-pb-primitive' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-signe' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'question', id: 'q-fonction' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-i', titre: 'Une intégrale à calculer', texte: 'I = $\\int_{1}^{3} (2x + 1)\\,dx$.' },
    { id: 'c-j', titre: 'Une autre intégrale', texte: 'J = $\\int_{0}^{2} (3x^{2} − 1)\\,dx$.' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'L’intégrale par une primitive',
      approches: [
        {
          titre: 'La définition, et pourquoi la constante ne gêne pas',
          texte: 'Si f est continue sur I et F une primitive de f, pour a et b dans I :\n$\\int_{a}^{b} f(x)\\,dx$ = $F(b) − F(a)$, noté $[F(x)]_{a}^{b}$.\n\nOn évalue la PRIMITIVE : borne du haut moins borne du bas.\n\nLa constante ne gêne pas : (F(b) + c) − (F(a) + c) = F(b) − F(a).\nEt si les deux bornes sont égales, F(a) − F(a) = 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Trois gestes : trouver une primitive, la calculer en haut, la calculer en bas, puis soustraire.',
        },
      ],
      exemple: { enonce: 'Calcule $\\int_{0}^{\\pi} \\sin x\\,dx$.', etapes: ['Primitive de sin : −cos x.', 'En haut : −cos π = 1. En bas : −cos 0 = −1.', 'Résultat : 1 − (−1) = 2.'] },
    },
    {
      id: 'e-signe',
      titre: 'Signe et fonction intégrale',
      approches: [
        {
          titre: 'Le signe, puis la fonction intégrale',
          texte: 'Si a ≤ b et f ≥ 0 sur [a ; b], l’intégrale est positive.\nSi les bornes sont dans l’ordre inverse, le signe change : $\\int_{b}^{a} f$ = $−\\int_{a}^{b} f$.\n\nFonction intégrale : F(x) = $\\int_{a}^{x} f(t)\\,dt$ est la primitive de f qui s’annule en a.\nDonc F′(x) = f(x) : on n’a même pas besoin de calculer l’intégrale.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Intégrer « à l’envers » (de droite à gauche) change le signe. Et si la borne du haut est x, dériver redonne simplement la fonction sous l’intégrale.',
        },
      ],
      exemple: { enonce: 'F(x) = $\\int_{0}^{x} e^{−t^{2}}\\,dt$ : sens de variation.', etapes: ['F est une fonction intégrale : F′(x) = $e^{−x^{2}}$ (on remplace t par x).', 'Une exponentielle est toujours positive : F′(x) > 0.', 'F est croissante, sans avoir calculé l’intégrale.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'Trouver une primitive F, puis F(borne du haut) − F(borne du bas).',
        },
        {
          titre: 'Les propriétés',
          texte: 'Bornes égales : 0. Bornes inversées : signe opposé. f ≥ 0 et a ≤ b : intégrale positive. $(\\int_{a}^{x} f)′$ = f(x).',
        },
      ],
      exemple: { enonce: 'I = $\\int_{1}^{3} (2x + 1)\\,dx$.', etapes: ['F(x) = $x^{2} + x$.', 'F(3) − F(1) = 12 − 2 = 10.'] },
    },
    {
      id: 'x-inverse',
      titre: 'Haut moins bas',
      approches: [
        {
          titre: 'L’ordre du crochet',
          texte: '$[F(x)]_{a}^{b}$ = F(b) − F(a) : la borne du HAUT d’abord. F(a) − F(b) donne l’opposé.\n\n$\\int_{2}^{4} x\\,dx$ = $[\\frac{x^{2}}{2}]_{2}^{4}$ = 8 − 2 = 6, et non −6.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Si f ≥ 0 et a < b, le résultat doit être positif. Un résultat négatif signale souvent un crochet à l’envers.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{\\pi} \\sin x\\,dx$.', etapes: ['F(π) − F(0) = 1 − (−1) = 2.', 'Positif, comme sin sur [0 ; π].'] },
    },
    {
      id: 'x-avec-f',
      titre: 'On évalue une primitive, pas f',
      approches: [
        {
          titre: 'Le piège',
          texte: '$\\int_{0}^{1} 3x^{2}\\,dx$ : f(1) − f(0) = 3, mais la bonne réponse est $[x^{3}]_{0}^{1}$ = 1.\n\nf(b) − f(a) mesure la variation de f, pas l’aire sous sa courbe.',
        },
        {
          titre: 'La méthode',
          texte: 'Toujours commencer par écrire une primitive F, et la contrôler en la dérivant. Ensuite seulement, remplacer x par les bornes.',
        },
      ],
      exemple: { enonce: '$\\int_{1}^{2} \\frac{1}{x^{2}}\\,dx$.', etapes: ['F(x) = $−\\frac{1}{x}$.', 'F(2) − F(1) = $−\\frac{1}{2}$ + 1 = $\\frac{1}{2}$.'] },
    },
  ],

  hypotheses: [
    { id: 'inverse', erreurId: 'maths.integrales.crochet-inverse', libelle: 'tu as peut-être calculé le crochet à l’envers, borne du bas moins borne du haut', sondes: ['s-inverse'], explication: 'x-inverse', transferts: ['t-inverse'] },
    { id: 'avec-f', erreurId: 'maths.integrales.crochet-avec-f', libelle: 'tu as peut-être remplacé x par les bornes dans f au lieu de le faire dans une primitive', sondes: ['s-avec-f'], explication: 'x-avec-f', transferts: ['t-avec-f'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-bornes-egales', 'v-def'] },
      enonce: 'F est une primitive de f sur [a ; b]. Alors $\\int_{a}^{b} f(x)\\,dx$ vaut :',
      format: { kind: 'choix', choix: ['F(b) − F(a)', 'F(a) − F(b)', 'f(b) − f(a)', 'F(b) + F(a)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'crochet' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }, { si: { choix: 2 }, hypotheses: ['avec-f'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé l’ordre : c’est borne du HAUT moins borne du bas.' },
        { si: { choix: 2 }, texte: 'Tu as évalué f : on évalue la PRIMITIVE F.' },
        { si: { choix: 3 }, texte: 'Tu as additionné : on soustrait F(a) à F(b).' },
      ],
      retourJuste: 'Oui : borne du haut moins borne du bas, dans la primitive.',
      retourFaux: '$\\int_{a}^{b} f$ = F(b) − F(a).',
    },
    {
      id: 'q-bornes-egales',
      accompagnement: { nouveauxCas: ['v-def', 'v-bornes-egales'] },
      enonce: 'Que vaut $\\int_{2}^{2} (x^{3} + e^{x})\\,dx$ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes-egales', contexte: 'egales' } },
      retourJuste: 'Oui : F(2) − F(2) = 0.',
      retourFaux: 'Les bornes sont égales : F(2) − F(2) = 0.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-def', 'v-calcul'] },
      enonce: 'Calcule $\\int_{0}^{\\pi} \\sin x\\,dx$.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'sin' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['inverse'] }, { si: { valeur: '0' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Primitive −cos x : (−cos π) − (−cos 0) = 1 + 1 = 2.',
    },
    {
      id: 'q-calcul-2',
      accompagnement: { nouveauxCas: ['v-bornes-egales', 'v-calcul-2'] },
      enonce: 'Calcule $\\int_{1}^{2} \\frac{1}{x^{2}}\\,dx$.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'inverse-carre' } },
      diagnostics: [{ si: { valeur: '-1/2' }, hypotheses: ['inverse'] }, { si: { valeur: '-3/4' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Primitive $−\\frac{1}{x}$ : $−\\frac{1}{2}$ − (−1) = $\\frac{1}{2}$.',
    },
    {
      id: 'q-pb-primitive',
      contexte: 'c-i',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-primitive'] },
      enonce: 'Donne une primitive de 2x + 1.',
      format: { kind: 'expression', attendu: 'x^2+x', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive', contexte: 'i' } },
      aide: 'Écris par exemple x^3+2x.',
      retourJuste: 'Oui.',
      retourFaux: 'Une primitive est $x^{2} + x$.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-i',
      accompagnement: { nouveauxCas: ['v-calcul-2', 'v-pb-valeur'] },
      enonce: 'Calcule I.',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'i' } },
      diagnostics: [{ si: { valeur: '-10' }, hypotheses: ['inverse'] }, { si: { valeur: '4' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui : 12 − 2.',
      retourFaux: 'F(3) − F(1) = (9 + 3) − (1 + 1) = 10.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-signe'] },
      enonce: 'Sans calcul, $\\int_{1}^{0} (x^{2} + 1)\\,dx$ est :',
      format: { kind: 'choix', choix: ['négative', 'positive', 'nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'bornes-inversees' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'x² + 1 est positive, mais les bornes vont de 1 à 0, à l’envers : le signe change.' },
        { si: { choix: 2 }, texte: 'Elle n’est pas nulle : les bornes sont différentes et la fonction ne s’annule pas.' },
      ],
      retourJuste: 'Oui : c’est $−\\int_{0}^{1} (x^{2} + 1)\\,dx$, et cette intégrale est positive.',
      retourFaux: 'La fonction est positive, mais les bornes sont inversées : le résultat est l’opposé d’une intégrale positive.',
    },
    {
      id: 'q-fonction',
      accompagnement: { nouveauxCas: ['v-calcul-2', 'v-fonction'] },
      enonce: 'F(x) = $\\int_{1}^{x} \\ln t\\,dt$ pour x > 0. Que vaut F′(x) ?',
      format: { kind: 'choix', choix: ['ln x', 'x ln x − x', '$\\frac{1}{x}$', 'ln x − ln 1 − 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'fonction-integrale', contexte: 'ln' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as donné une primitive de ln : c’est F elle-même (à une constante près). On demande F′.' },
        { si: { choix: 2 }, texte: 'Tu as dérivé ln : F′ est la fonction SOUS l’intégrale, ln x, pas sa dérivée.' },
        { si: { choix: 3 }, texte: 'Inutile de calculer : F′(x) = ln x directement.' },
      ],
      retourJuste: 'Oui : F est la primitive de ln qui s’annule en 1.',
      retourFaux: 'F est une primitive de ln : F′(x) = ln x, sans rien calculer.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-bornes-egales', 't-inverse'] },
      enonce: 'La notation $[F(x)]_{a}^{b}$ désigne :',
      format: { kind: 'choix', choix: ['F(b) − F(a)', 'F(a) − F(b)', 'f(b) − f(a)', 'F(b) × F(a)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'notation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }, { si: { choix: 2 }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui.',
      retourFaux: '$[F(x)]_{a}^{b}$ = F(b) − F(a).',
    },
    {
      id: 'v-bornes-egales',
      accompagnement: { nouveauxCas: ['v-def', 't-avec-f'] },
      enonce: 'Que vaut $\\int_{-1}^{-1} \\frac{1}{x^{2} + 1}\\,dx$ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes-egales', contexte: 'moins-un' } },
      retourJuste: 'Oui.',
      retourFaux: 'Bornes égales : l’intégrale est nulle.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-def', 't-inverse'] },
      enonce: 'Calcule $\\int_{1}^{e} \\frac{1}{x}\\,dx$.',
      format: { kind: 'expression', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'un-sur-x' } },
      aide: 'Écris un nombre, ou par exemple e-2.',
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['inverse'] }, { si: { valeur: '1/e-1' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui : ln e − ln 1.',
      retourFaux: 'Primitive ln x : ln e − ln 1 = 1.',
    },
    {
      id: 'v-calcul-2',
      accompagnement: { nouveauxCas: ['v-bornes-egales', 't-avec-f'] },
      enonce: 'Calcule $\\int_{0}^{1} (4x^{3} + 1)\\,dx$.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'polynome' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['inverse'] }, { si: { valeur: '4' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Primitive $x^{4} + x$ : 2 − 0 = 2.',
    },
    {
      id: 'v-pb-primitive',
      contexte: 'c-j',
      accompagnement: { nouveauxCas: ['v-calcul', 't-inverse'] },
      enonce: 'Donne une primitive de $3x^{2} − 1$.',
      format: { kind: 'expression', attendu: 'x^3-x', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive', contexte: 'j' } },
      aide: 'Écris par exemple x^3+2x.',
      retourJuste: 'Oui.',
      retourFaux: 'Une primitive est $x^{3} − x$.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-j',
      accompagnement: { nouveauxCas: ['v-calcul-2', 't-avec-f'] },
      enonce: 'Calcule J.',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'j' } },
      diagnostics: [{ si: { valeur: '-6' }, hypotheses: ['inverse'] }, { si: { valeur: '12' }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui : 6 − 0.',
      retourFaux: 'F(2) − F(0) = (8 − 2) − 0 = 6.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-calcul', 't-avec-f'] },
      enonce: 'Sans calcul, $\\int_{0}^{2} (x − 3)\\,dx$ est :',
      format: { kind: 'choix', choix: ['négative', 'positive', 'nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'fonction-negative' } },
      retourJuste: 'Oui : x − 3 < 0 sur [0 ; 2] et 0 < 2.',
      retourFaux: 'Sur [0 ; 2], x − 3 < 0 et les bornes sont dans l’ordre : l’intégrale est négative.',
    },
    {
      id: 'v-fonction',
      accompagnement: { nouveauxCas: ['v-calcul-2', 't-inverse'] },
      enonce: 'G(x) = $\\int_{0}^{x} e^{−t^{2}}\\,dt$. Que vaut G′(x) ?',
      format: { kind: 'choix', choix: ['$e^{−x^{2}}$', '$−2xe^{−x^{2}}$', '$e^{−x^{2}} − 1$', 'On ne peut pas savoir sans primitive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'fonction-integrale', contexte: 'gauss' } },
      retourJuste: 'Oui : même sans formule pour la primitive.',
      retourFaux: 'G est la primitive de $e^{−t^{2}}$ qui s’annule en 0 : G′(x) = $e^{−x^{2}}$.',
    },

    // ─── Transferts ───
    {
      id: 't-inverse',
      enonce: 'Calcule $\\int_{2}^{4} x\\,dx$.',
      format: { kind: 'choix', choix: ['6', '−6'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'transfert-ordre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 8 − 2.',
      retourFaux: '$[\\frac{x^{2}}{2}]_{2}^{4}$ = 8 − 2 = 6.',
    },
    {
      id: 't-avec-f',
      enonce: 'Calcule $\\int_{0}^{1} 3x^{2}\\,dx$.',
      format: { kind: 'choix', choix: ['1', '3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'transfert-primitive' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['avec-f'] }],
      retourJuste: 'Oui : $[x^{3}]_{0}^{1}$.',
      retourFaux: '$[x^{3}]_{0}^{1}$ = 1. (3 = f(1) − f(0).)',
    },

    // ─── Sondes ───
    {
      id: 's-inverse',
      enonce: 'Dans $[F(x)]_{a}^{b}$, on commence par :',
      format: { kind: 'choix', choix: ['F(b), la borne du haut', 'F(a), la borne du bas'], bonne: 0 },
      sonde: { hypothese: 'inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On commence par F(b) : F(b) − F(a).',
    },
    {
      id: 's-avec-f',
      enonce: 'Pour calculer $\\int_{a}^{b} f(x)\\,dx$, on remplace x par a et b dans :',
      format: { kind: 'choix', choix: ['une primitive de f', 'f elle-même'], bonne: 0 },
      sonde: { hypothese: 'avec-f', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Dans une primitive F de f.',
    },
  ],
};
