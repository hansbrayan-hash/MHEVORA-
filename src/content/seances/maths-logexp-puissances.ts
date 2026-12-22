import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Logarithmes et exponentielles, sous-chapitre « Fonctions puissances » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. aˣ = e^(x ln a), sens de variation selon a, dérivée (ln a)aˣ ;
 * x^α = e^(α ln x) et sa dérivée αx^(α−1) ; inéquations aⁿ < k (seuils).
 * Erreurs suivies : dériver aˣ comme une puissance de x ; diviser par ln a < 0 sans changer le sens.
 * Vérifications : src/tutor/logexp.test.ts.
 */

export const SEANCE_MATHS_LOGEXP_PUISSANCES: Seance = {
  id: 'seance-maths-logexp-puissances',
  titre: 'Exponentielles de base a et fonctions puissances',
  subjectId: 'maths',
  objectif: 'Écrire et dériver les fonctions de base a et les puissances réelles, et résoudre une inéquation de seuil.',
  chapterId: 'log-exp',
  notions: ['exp'],
  competencyId: 'maths.logexp.equations',
  sousChapitre: 'maths/log-exp/fonctions-puissances',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-alpha': ['v-alpha'],
    'q-derivee': ['v-derivee'],
    'q-calcul': ['v-calcul'],
    'q-sens': ['v-sens'],
    'q-derivee-alpha': ['v-derivee-alpha'],
    'q-pb-inegalite': ['v-pb-inegalite'],
    'q-pb-entier': ['v-pb-entier'],
  },
  limite: 'Les quotients de logarithmes sont donnés en valeur approchée dans les énoncés.',

  deroule: [
    { kind: 'explication', id: 'e-base-a' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'question', id: 'q-derivee' },
    { kind: 'explication', id: 'e-puissances' },
    { kind: 'question', id: 'q-alpha' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-derivee-alpha' },
    { kind: 'question', id: 'q-pb-inegalite' },
    { kind: 'question', id: 'q-pb-entier' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-seuil', titre: 'Élimination d’un médicament', texte: 'Après n heures, il reste $100 × 0,8^{n}$ mg d’un médicament dans le sang. On cherche à partir de quand il en reste moins de 1 mg, c’est-à-dire $0,8^{n}$ < 0,01. On donne : $\\frac{\\ln 0,01}{\\ln 0,8}$ ≈ 20,64.' },
    { id: 'c-seuil2', titre: 'Désintégration', texte: 'Après n périodes, il reste $0,5^{n}$ de la quantité initiale d’un élément radioactif. On cherche à partir de quand il en reste moins d’un millième : $0,5^{n}$ < 0,001. On donne : $\\frac{\\ln 0,001}{\\ln 0,5}$ ≈ 9,97.' },
  ],

  explications: [
    {
      id: 'e-base-a',
      titre: 'Exponentielle de base a',
      approches: [
        {
          titre: 'Définition',
          texte: 'Pour a > 0 et x réel : $a^{x}$ = $e^{x\\ln a}$. Ainsi ln($a^{x}$) = x ln a.\n\nLa variable x est dans l’EXPOSANT : ce n’est pas une puissance de x.',
        },
        {
          titre: 'Variations et dérivée',
          texte: '($a^{x}$)′ = (ln a) × $a^{x}$.\n\nSi a > 1, ln a > 0 : x ↦ $a^{x}$ est croissante. Si 0 < a < 1, ln a < 0 : elle est décroissante et tend vers 0 en +∞.',
        },
      ],
      exemple: { enonce: 'Dériver f(x) = $2^{x}$.', etapes: ['$2^{x}$ = $e^{x\\ln 2}$.', 'f′(x) = ln 2 × $e^{x\\ln 2}$ = ln 2 × $2^{x}$.'] },
    },
    {
      id: 'e-puissances',
      titre: 'Puissances réelles et seuils',
      approches: [
        {
          titre: 'Puissance réelle',
          texte: 'Pour x > 0 et α réel : $x^{α}$ = $e^{α\\ln x}$, et ($x^{α}$)′ = α$x^{α−1}$, comme pour les puissances entières.\n\nExemple : $8^{1/3}$ = 2, car $2^{3}$ = 8.',
        },
        {
          titre: 'Inéquation de seuil',
          texte: '$0,8^{n}$ < 0,01 ⇔ n ln 0,8 < ln 0,01 (ln est croissante).\n\nOr ln 0,8 < 0 : en divisant, on CHANGE le sens : n > $\\frac{\\ln 0,01}{\\ln 0,8}$ ≈ 20,64. Donc n ≥ 21.',
        },
      ],
      exemple: { enonce: 'Dériver $x^{3/2}$ sur ]0 ; +∞[.', etapes: ['α = 3/2.', '($x^{3/2}$)′ = $\\frac{3}{2}x^{1/2}$ = $\\frac{3}{2}\\sqrt{x}$.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Deux familles',
          texte: '$a^{x}$ : variable en exposant, dérivée (ln a)$a^{x}$. $x^{α}$ : variable en base, dérivée α$x^{α−1}$.',
        },
        {
          titre: 'Seuils',
          texte: 'Passer au ln, puis diviser par ln a en regardant son signe : si 0 < a < 1, le sens change.',
        },
      ],
      exemple: { enonce: '$0,5^{n}$ < 0,001.', etapes: ['n ln 0,5 < ln 0,001.', 'ln 0,5 < 0 : n > 9,97, donc n ≥ 10.'] },
    },
    {
      id: 'x-polynome',
      titre: 'a puissance x n’est pas une puissance de x',
      approches: [
        {
          titre: 'Vérifier en un point',
          texte: 'La pente de $2^{x}$ en 0 vaut environ 0,69 = ln 2. La formule « x$2^{x−1}$ » donnerait 0 en 0 : elle est fausse.\n\nLa règle α$x^{α−1}$ ne s’applique que lorsque la variable est dans la BASE.',
        },
        {
          titre: 'Revenir à l’exponentielle',
          texte: '$2^{x}$ = $e^{x\\ln 2}$ : c’est $e^{u}$ avec u = x ln 2, u′ = ln 2. D’où ($2^{x}$)′ = ln 2 × $2^{x}$.',
        },
      ],
      exemple: { enonce: '($10^{x}$)′ ?', etapes: ['$10^{x}$ = $e^{x\\ln 10}$.', '($10^{x}$)′ = ln 10 × $10^{x}$.'] },
    },
    {
      id: 'x-sens',
      titre: 'Diviser par un logarithme négatif',
      approches: [
        {
          titre: 'Le signe de ln a',
          texte: 'ln a < 0 lorsque 0 < a < 1 (ln 0,8 ≈ −0,22). Diviser une inégalité par un nombre négatif change son sens.\n\nn ln 0,8 < ln 0,01 donne n > $\\frac{\\ln 0,01}{\\ln 0,8}$, et non n <.',
        },
        {
          titre: 'Vérifier le sens',
          texte: '$0,8^{n}$ diminue quand n augmente : il devient petit pour n GRAND. La réponse doit donc être « n assez grand », de la forme n > …',
        },
      ],
      exemple: { enonce: '$0,9^{n}$ < 0,5.', etapes: ['n ln 0,9 < ln 0,5.', 'ln 0,9 < 0 : n > $\\frac{\\ln 0,5}{\\ln 0,9}$ ≈ 6,58.'] },
    },
  ],

  hypotheses: [
    { id: 'polynome', erreurId: 'maths.logexp.puissance-derivee-polynome', libelle: 'tu as peut-être dérivé une exponentielle de base a comme une puissance de x', sondes: ['s-polynome'], explication: 'x-polynome', transferts: ['t-polynome'] },
    { id: 'sens', erreurId: 'maths.logexp.inegalite-ln-negatif', libelle: 'tu as peut-être divisé par un logarithme négatif sans changer le sens de l’inégalité', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-alpha', 'v-def'] },
      enonce: 'Pour a > 0 et x réel, $a^{x}$ est défini par :',
      format: { kind: 'choix', choix: ['$e^{x\\ln a}$', '$e^{a\\ln x}$', 'x ln a', '$ae^{x}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-base-a', contexte: 'formule' } },
      retourJuste: 'Oui.',
      retourFaux: '$a^{x}$ = $e^{x\\ln a}$ : on écrit a = $e^{\\ln a}$, puis on élève à la puissance x.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-def', 'v-sens'] },
      enonce: 'Si 0 < a < 1, la fonction x ↦ $a^{x}$ est sur ℝ :',
      format: { kind: 'choix', choix: ['strictement décroissante', 'strictement croissante', 'constante', 'ni croissante ni décroissante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'variations-base-a', contexte: 'a-inferieur-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : ln a < 0.',
      retourFaux: 'Sa dérivée (ln a)$a^{x}$ est négative, car ln a < 0 : la fonction est décroissante.',
    },
    {
      id: 'q-derivee',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-derivee'] },
      enonce: 'Dérive f(x) = $2^{x}$.',
      format: { kind: 'expression', attendu: 'ln(2)*2^x' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-base-a', contexte: 'base-2' } },
      aide: 'Écris par exemple ln(5)*5^x.',
      diagnostics: [{ si: { valeur: 'x*2^(x-1)' }, hypotheses: ['polynome'] }],
      retourJuste: 'Oui : (ln 2)$2^{x}$.',
      retourFaux: '$2^{x}$ = $e^{x\\ln 2}$, donc f′(x) = ln 2 × $2^{x}$. La formule x$2^{x−1}$ est celle d’une puissance de x.',
    },
    {
      id: 'q-alpha',
      accompagnement: { nouveauxCas: ['v-def', 'v-alpha'] },
      enonce: 'Pour α réel, la dérivée de x ↦ $x^{α}$ sur ]0 ; +∞[ est :',
      format: { kind: 'choix', choix: ['$αx^{α−1}$', '$x^{α−1}$', '(ln α)$x^{α}$', '$αx^{α}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'derivee-puissance', contexte: 'formule' } },
      retourJuste: 'Oui.',
      retourFaux: '($x^{α}$)′ = α$x^{α−1}$, comme pour une puissance entière.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-calcul'] },
      enonce: 'Calcule $4^{3/2}$.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-puissance', contexte: '4' } },
      retourJuste: 'Oui : $(\\sqrt{4})^{3}$.',
      retourFaux: '$4^{3/2}$ = $(4^{1/2})^{3}$ = $2^{3}$ = 8.',
    },
    {
      id: 'q-derivee-alpha',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-derivee-alpha'] },
      enonce: 'Dérive f(x) = $x^{3/2}$ sur ]0 ; +∞[.',
      format: { kind: 'expression', attendu: '(3/2)x^(1/2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-puissance', contexte: '3-demis' } },
      aide: 'Écris par exemple (5/2)x^(3/2) ou 2.5sqrt(x).',
      retourJuste: 'Oui : $\\frac{3}{2}\\sqrt{x}$.',
      retourFaux: 'α = 3/2 : f′(x) = $\\frac{3}{2}x^{1/2}$ = $\\frac{3}{2}\\sqrt{x}$.',
    },
    {
      id: 'q-pb-inegalite',
      contexte: 'c-seuil',
      accompagnement: { nouveauxCas: ['v-derivee-alpha', 'v-pb-inegalite'] },
      enonce: 'En passant au logarithme, $0,8^{n}$ < 0,01 équivaut à :',
      format: { kind: 'choix', choix: ['n > $\\frac{\\ln 0,01}{\\ln 0,8}$', 'n < $\\frac{\\ln 0,01}{\\ln 0,8}$', 'n > $\\frac{0,01}{0,8}$', 'n < ln 0,01 − ln 0,8'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-seuil', contexte: 'medicament' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : ln 0,8 < 0.',
      retourFaux: 'n ln 0,8 < ln 0,01, puis on divise par ln 0,8 < 0 : le sens change, n > $\\frac{\\ln 0,01}{\\ln 0,8}$.',
    },
    {
      id: 'q-pb-entier',
      contexte: 'c-seuil',
      accompagnement: { nouveauxCas: ['v-derivee-alpha', 't-sens'] },
      enonce: 'À partir de quel nombre entier d’heures n reste-t-il moins de 1 mg ?',
      format: { kind: 'nombre', attendu: '21' },
      evaluation: { niveau: 'application', situation: { capacite: 'seuil-entier', contexte: 'medicament' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : n > 20,64.',
      retourFaux: 'n > 20,64, donc le premier entier est 21. (20 ne convient pas : $0,8^{20}$ ≈ 0,0115 > 0,01.)',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-alpha', 't-sens'] },
      enonce: 'Pour a > 0 et x réel, ln($a^{x}$) est égal à :',
      format: { kind: 'choix', choix: ['x ln a', 'a ln x', 'ln a + x', '$(\\ln a)^{x}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-base-a', contexte: 'logarithme' } },
      retourJuste: 'Oui.',
      retourFaux: 'ln($a^{x}$) = ln($e^{x\\ln a}$) = x ln a.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-def', 't-polynome'] },
      enonce: 'Quelle est la limite de $(\\frac{1}{3})^{x}$ quand x tend vers +∞ ?',
      format: { kind: 'choix', choix: ['0', '+∞', '1', '1/3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'variations-base-a', contexte: 'limite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : ln(1/3) < 0.',
      retourFaux: '$(\\frac{1}{3})^{x}$ = $e^{x\\ln(1/3)}$ avec ln(1/3) < 0 : l’exposant tend vers −∞, la limite est 0.',
    },
    {
      id: 'v-derivee',
      accompagnement: { nouveauxCas: ['v-calcul', 't-polynome'] },
      enonce: 'Dérive f(x) = $3^{x}$.',
      format: { kind: 'expression', attendu: 'ln(3)*3^x' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-base-a', contexte: 'base-3' } },
      aide: 'Écris par exemple ln(5)*5^x.',
      diagnostics: [{ si: { valeur: 'x*3^(x-1)' }, hypotheses: ['polynome'] }],
      retourJuste: 'Oui.',
      retourFaux: '($3^{x}$)′ = ln 3 × $3^{x}$.',
    },
    {
      id: 'v-alpha',
      accompagnement: { nouveauxCas: ['v-def', 't-polynome'] },
      enonce: 'Sur ]0 ; +∞[, la dérivée de x ↦ $x^{−2}$ est :',
      format: { kind: 'choix', choix: ['$−2x^{−3}$', '$−2x^{−1}$', '$−x^{−3}$', '$2x^{−3}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'derivee-puissance', contexte: 'moins-2' } },
      retourJuste: 'Oui.',
      retourFaux: 'α = −2 : α$x^{α−1}$ = $−2x^{−3}$.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-derivee', 't-sens'] },
      enonce: 'Calcule $27^{2/3}$.',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-puissance', contexte: '27' } },
      retourJuste: 'Oui.',
      retourFaux: '$27^{1/3}$ = 3, puis $3^{2}$ = 9.',
    },
    {
      id: 'v-derivee-alpha',
      accompagnement: { nouveauxCas: ['v-derivee', 't-polynome'] },
      enonce: 'Dérive f(x) = $x^{−1/2}$ sur ]0 ; +∞[.',
      format: { kind: 'expression', attendu: '-(1/2)x^(-3/2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-puissance', contexte: 'moins-1-demi' } },
      aide: 'Écris par exemple (5/2)x^(3/2).',
      retourJuste: 'Oui.',
      retourFaux: 'α = −1/2 : f′(x) = $−\\frac{1}{2}x^{−3/2}$.',
    },
    {
      id: 'v-pb-inegalite',
      contexte: 'c-seuil2',
      accompagnement: { nouveauxCas: ['v-derivee-alpha', 't-polynome'] },
      enonce: 'En passant au logarithme, $0,5^{n}$ < 0,001 équivaut à :',
      format: { kind: 'choix', choix: ['n > $\\frac{\\ln 0,001}{\\ln 0,5}$', 'n < $\\frac{\\ln 0,001}{\\ln 0,5}$', 'n > $\\frac{0,001}{0,5}$', 'n < ln 0,001 − ln 0,5'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-seuil', contexte: 'radioactivite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ln 0,5 < 0 : en divisant, le sens change.',
    },
    {
      id: 'v-pb-entier',
      contexte: 'c-seuil2',
      accompagnement: { nouveauxCas: ['v-derivee-alpha', 't-sens'] },
      enonce: 'À partir de combien de périodes n reste-t-il moins d’un millième ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'seuil-entier', contexte: 'radioactivite' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : n > 9,97.',
      retourFaux: 'n > 9,97, donc n = 10. ($0,5^{10}$ ≈ 0,00098 < 0,001.)',
    },

    // ─── Transferts ───
    {
      id: 't-polynome',
      enonce: 'La dérivée de x ↦ $10^{x}$ est :',
      format: { kind: 'choix', choix: ['$\\ln 10 × 10^{x}$', '$x × 10^{x−1}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-base-a', contexte: 'base-10' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['polynome'] }],
      retourJuste: 'Oui.',
      retourFaux: '$10^{x}$ = $e^{x\\ln 10}$ : sa dérivée est ln 10 × $10^{x}$.',
    },
    {
      id: 't-sens',
      enonce: '$0,9^{n}$ < 0,5 équivaut à :',
      format: { kind: 'choix', choix: ['n > $\\frac{\\ln 0,5}{\\ln 0,9}$', 'n < $\\frac{\\ln 0,5}{\\ln 0,9}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inequation-seuil', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : ln 0,9 < 0.',
      retourFaux: 'ln 0,9 < 0 : diviser change le sens.',
    },

    // ─── Sondes ───
    {
      id: 's-polynome',
      enonce: 'La pente de la courbe de $2^{x}$ en 0 vaut environ 0,69. Quelle formule donne cette valeur en 0 ?',
      format: { kind: 'choix', choix: ['$\\ln 2 × 2^{x}$', '$x × 2^{x−1}$'], bonne: 0 },
      sonde: { hypothese: 'polynome', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : ln 2 ≈ 0,69.',
      retourFaux: 'x × $2^{x−1}$ vaut 0 en 0 ; ln 2 × $2^{0}$ = ln 2 ≈ 0,69.',
    },
    {
      id: 's-sens',
      enonce: 'ln 0,8 est-il positif ou négatif ?',
      format: { kind: 'choix', choix: ['Négatif', 'Positif'], bonne: 0 },
      sonde: { hypothese: 'sens', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 0,8 < 1.',
      retourFaux: 'Négatif, car 0,8 < 1.',
    },
  ],
};
