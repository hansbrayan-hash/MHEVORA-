import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Logarithmes et exponentielles, sous-chapitre « Fonction exponentielle » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. exp réciproque de ln, positivité, propriétés algébriques, dérivée de e^u,
 * équations (dont changement de variable X = e^x) et inéquations.
 * Erreurs suivies : oublier que e^x > 0 ; exponentielle d’une somme prise pour une somme d’exponentielles.
 * Vérifications : src/tutor/logexp.test.ts.
 */

export const SEANCE_MATHS_LOGEXP_EXP: Seance = {
  id: 'seance-maths-logexp-exp',
  titre: 'La fonction exponentielle',
  subjectId: 'maths',
  objectif: 'Utiliser les propriétés de l’exponentielle, sa positivité et sa dérivée pour résoudre équations et inéquations.',
  objectifs: [
    'Connaître l’exponentielle : toujours positive, réciproque de ln.',
    'Utiliser ses propriétés et sa dérivée.',
    'Résoudre équations et inéquations, y compris avec un changement de variable.',
  ],
  chapterId: 'log-exp',
  notions: ['exp'],
  competencyId: 'maths.logexp.equations',
  sousChapitre: 'maths/log-exp/fonction-exponentielle',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-prop': ['v-prop'],
    'q-simplifier': ['v-simplifier'],
    'q-equation': ['v-equation'],
    'q-derivee': ['v-derivee'],
    'q-inequation': ['v-inequation'],
    'q-pb-poser': ['v-pb-poser'],
    'q-pb-nombre': ['v-pb-nombre'],
  },
  limite: 'La rédaction complète d’une résolution se fait sur papier : ici on vérifie chaque étape.',

  deroule: [
    { kind: 'explication', id: 'e-exp' },
    { kind: 'question', id: 'q-def' },
    { kind: 'explication', id: 'e-proprietes' },
    { kind: 'question', id: 'q-prop' },
    { kind: 'question', id: 'q-simplifier' },
    { kind: 'question', id: 'q-derivee' },
    { kind: 'explication', id: 'e-equations' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'question', id: 'q-inequation' },
    { kind: 'question', id: 'q-pb-poser' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-eq', titre: 'Une équation exponentielle', texte: 'On veut résoudre dans ℝ l’équation $e^{2x} − e^{x} − 6 = 0$.' },
    { id: 'c-eq2', titre: 'Une autre équation exponentielle', texte: 'On veut résoudre dans ℝ l’équation $e^{2x} + e^{x} − 2 = 0$.' },
  ],

  explications: [
    {
      id: 'e-exp',
      titre: 'La fonction exponentielle',
      approches: [
        {
          titre: 'Définition et positivité',
          texte: 'exp est la réciproque de ln : elle va de ℝ dans ]0 ; +∞[. On note exp(x) = $e^{x}$.\nPour y > 0 : y = $e^{x}$ ⇔ x = ln y.\n\nPour TOUT réel x, $e^{x}$ > 0 : l’exponentielle ne vaut jamais 0 et n’est jamais négative.\n\nLimites : 0 en −∞, +∞ en +∞. Et $e^{0}$ = 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'ln et exp se défont l’une l’autre, comme « carré » et « racine ». Et $e^{x}$ est toujours positif : même $e^{−100}$ est un tout petit nombre positif.',
        },
      ],
      exemple: { enonce: 'Que vaut $e^{\\ln 5}$ ? et ln($e^{3}$) ?', etapes: ['exp et ln se défont : $e^{\\ln 5}$ = 5.', 'Dans l’autre sens : ln($e^{3}$) = 3.', 'C’est ainsi qu’on résout $e^{x}$ = 5 : x = ln 5.'] },
    },
    {
      id: 'e-proprietes',
      titre: 'Les propriétés de l’exponentielle',
      approches: [
        {
          titre: 'Somme, opposé, quotient, dérivée',
          texte: '$e^{a+b}$ = $e^{a}e^{b}$ ; $e^{−a}$ = $\\frac{1}{e^{a}}$ ; $e^{a−b}$ = $\\frac{e^{a}}{e^{b}}$ ; $(e^{a})^{n}$ = $e^{na}$.\n\nL’exponentielle transforme une SOMME en produit : $e^{a+b}$ n’est pas $e^{a} + e^{b}$.\n\nDérivée : ($e^{x}$)′ = $e^{x}$, et ($e^{u}$)′ = u′$e^{u}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Ce sont les règles des puissances que tu connais : $2^{3}$ × $2^{4}$ = $2^{7}$. Avec e, c’est pareil : on ajoute les exposants.',
        },
      ],
      exemple: { enonce: 'Simplifie $\\frac{e^{3x} × e^{x}}{e^{2x}}$.', etapes: ['Au numérateur, on ajoute les exposants : $e^{3x+x}$ = $e^{4x}$.', 'Pour le quotient, on soustrait : $e^{4x−2x}$.', 'Résultat : $e^{2x}$.'] },
    },
    {
      id: 'e-equations',
      titre: 'Équations et inéquations',
      approches: [
        {
          titre: 'Les règles, et le changement de variable',
          texte: '$e^{a}$ = $e^{b}$ ⇔ a = b ; $e^{a}$ < $e^{b}$ ⇔ a < b (exp est croissante). Astuce : 1 = $e^{0}$.\n\n$e^{x}$ = k a une solution, x = ln k, seulement si k > 0. Si k ≤ 0 : aucune solution.\n\nChangement de variable : dans $e^{2x}$ − $e^{x}$ − 6 = 0, on pose X = $e^{x}$. Comme $e^{2x}$ = ($e^{x}$)², on obtient X² − X − 6 = 0. On le résout, puis on revient à x en ne gardant que les X > 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On compare les exposants, et on se souvient qu’une exponentielle ne peut pas valoir 0 ou un nombre négatif. Pour un « $e^{2x}$ », on le voit comme un carré.',
        },
      ],
      exemple: { enonce: 'Résous $e^{2x}$ − $e^{x}$ − 6 = 0.', etapes: ['On pose X = $e^{x}$ > 0 : X² − X − 6 = 0.', 'Δ = 1 + 24 = 25 : X = 3 ou X = −2.', '$e^{x}$ = −2 est impossible (une exponentielle est positive).', '$e^{x}$ = 3 donne x = ln 3 : une seule solution.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Positivité',
          texte: '$e^{x}$ > 0 toujours : une équation $e^{x}$ = k avec k ≤ 0 n’a pas de solution, et après un changement de variable on écarte les X ≤ 0.',
        },
        {
          titre: 'Propriétés',
          texte: 'Somme dans l’exposant → produit. Croissance de exp → on compare les exposants.',
        },
      ],
      exemple: { enonce: '$e^{2x−1}$ > 1.', etapes: ['1 = $e^{0}$.', '2x − 1 > 0 ⇔ x > 1/2.'] },
    },
    {
      id: 'x-positive',
      titre: 'e^x est toujours positif',
      approches: [
        {
          titre: 'Ce que dit la courbe',
          texte: 'La courbe de exp est entièrement au-dessus de l’axe des abscisses. Elle s’approche de 0 en −∞ sans l’atteindre.\n\nDonc $e^{x}$ = −2 n’a aucune solution, et « x = ln(−2) » n’a pas de sens.',
        },
        {
          titre: 'Après un changement de variable',
          texte: 'Si X = $e^{x}$, toute racine X ≤ 0 est à rejeter. $X^{2}$ − X − 6 = 0 a deux racines, mais l’équation en x n’a qu’une solution.',
        },
      ],
      exemple: { enonce: '$e^{2x}$ − 4$e^{x}$ − 5 = 0.', etapes: ['X = 5 ou X = −1.', 'Seul X = 5 convient : x = ln 5.'] },
    },
    {
      id: 'x-somme',
      titre: 'Exponentielle d’une somme',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: '$e^{1+1}$ = $e^{2}$ ≈ 7,39, alors que e + e ≈ 5,44. Donc $e^{a+b}$ ≠ $e^{a}$ + $e^{b}$.\n\nLa bonne règle : $e^{a+b}$ = $e^{a}$ × $e^{b}$.',
        },
        {
          titre: 'Dans l’autre sens',
          texte: 'Une différence dans l’exposant donne un quotient : $e^{a−b}$ = $\\frac{e^{a}}{e^{b}}$, et non $e^{a}$ − $e^{b}$.',
        },
      ],
      exemple: { enonce: '$e^{x + \\ln 2}$ ?', etapes: ['= $e^{x}$ × $e^{\\ln 2}$.', '= 2$e^{x}$.'] },
    },
  ],

  hypotheses: [
    { id: 'positive', erreurId: 'maths.logexp.exp-signe', libelle: 'tu as peut-être oublié que l’exponentielle est toujours strictement positive', sondes: ['s-positive'], explication: 'x-positive', transferts: ['t-positive'] },
    { id: 'somme', erreurId: 'maths.logexp.exp-somme', libelle: 'tu as peut-être cru que l’exponentielle d’une somme est la somme des exponentielles', sondes: ['s-somme'], explication: 'x-somme', transferts: ['t-somme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-prop', 'v-def'] },
      enonce: 'Pour tout réel x, le nombre $e^{x}$ est :',
      format: { kind: 'choix', choix: ['strictement positif', 'positif ou nul', 'de signe variable selon x', 'supérieur ou égal à 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-exp', contexte: 'signe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['positive'] }, { si: { choix: 2 }, hypotheses: ['positive'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « positif ou nul » : $e^{x}$ ne vaut jamais 0, il s’en approche seulement en −∞.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « de signe variable » : $e^{x}$ est toujours positif, même pour x négatif.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « ≥ 1 » : c’est vrai seulement pour x ≥ 0. Par exemple $e^{−1}$ ≈ 0,37.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'exp va de ℝ dans ]0 ; +∞[ : $e^{x}$ > 0 pour tout x.',
    },
    {
      id: 'q-prop',
      accompagnement: { nouveauxCas: ['v-def', 'v-prop'] },
      enonce: 'Pour tous réels a et b, laquelle de ces égalités est vraie ?',
      format: { kind: 'choix', choix: ['$e^{a+b} = e^{a}e^{b}$', '$e^{a+b} = e^{a} + e^{b}$', '$e^{ab} = e^{a}e^{b}$', '$(e^{a})^{b} = e^{a+b}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'proprietes-exp', contexte: 'somme' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi $e^{a} + e^{b}$ : une somme dans l’exposant donne un PRODUIT. $e^{1+1}$ = $e^{2}$ ≈ 7,4, alors que e + e ≈ 5,4.' },
        { si: { choix: 2 }, texte: 'Tu as choisi $e^{ab}$ : c’est la SOMME des exposants qui donne $e^{a}e^{b}$, pas leur produit.' },
        { si: { choix: 3 }, texte: 'Tu as choisi $(e^{a})^{b} = e^{a+b}$ : une puissance de puissance multiplie les exposants : $e^{ab}$.' },
      ],
      retourJuste: 'Oui : une somme devient un produit.',
      retourFaux: '$e^{a+b}$ = $e^{a}$ × $e^{b}$.',
    },
    {
      id: 'q-simplifier',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-simplifier'] },
      enonce: 'Simplifie $\\frac{e^{3x} × e^{x}}{e^{2x}}$.',
      format: { kind: 'expression', attendu: 'exp(2x)' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier-exp', contexte: 'quotient' } },
      aide: 'Écris par exemple e^(5x) ou exp(5x).',
      retourJuste: 'Oui : $e^{4x−2x}$.',
      retourFaux: '$e^{3x}$ × $e^{x}$ = $e^{4x}$, puis $\\frac{e^{4x}}{e^{2x}}$ = $e^{2x}$.',
    },
    {
      id: 'q-derivee',
      accompagnement: { nouveauxCas: ['v-simplifier', 'v-derivee'] },
      enonce: 'Dérive $f(x) = e^{x^{2} − 1}$.',
      format: { kind: 'expression', attendu: '2xexp(x^2-1)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-exp-u', contexte: 'x2-1' } },
      aide: 'Écris par exemple 3x*exp(x^2).',
      retourJuste: 'Oui : u′$e^{u}$.',
      retourFaux: '($e^{u}$)′ = u′$e^{u}$ avec u′ = 2x : f′(x) = $2xe^{x^{2} − 1}$.',
    },
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-equation'] },
      enonce: 'Résous l’équation $e^{x}$ = −2.',
      format: { kind: 'choix', choix: ['Aucune solution', 'x = ln(−2)', 'x = −ln 2', 'x = −$e^{2}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equation-exp', contexte: 'negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['positive'] }, { si: { choix: 2 }, hypotheses: ['positive'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit ln(−2) : ln d’un nombre négatif n’existe pas. C’est le signe que l’équation n’a pas de solution.' },
        { si: { choix: 2 }, texte: 'Tu as répondu −ln 2 : $e^{−\\ln 2}$ = 1/2, pas −2. Une exponentielle est toujours positive.' },
        { si: { choix: 3 }, texte: 'Tu as répondu −$e^{2}$ : $e^{x}$ est positif pour tout x, il ne peut pas valoir −2.' },
      ],
      retourJuste: 'Oui : $e^{x}$ > 0.',
      retourFaux: '$e^{x}$ est toujours strictement positif : il ne vaut jamais −2. ln(−2) n’existe pas.',
    },
    {
      id: 'q-inequation',
      accompagnement: { nouveauxCas: ['v-simplifier', 'v-inequation'] },
      enonce: 'Résous $e^{2x − 1}$ > 1.',
      format: { kind: 'choix', choix: ['x > 1/2', 'x > 1', 'x > 0', 'x < 1/2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-exp', contexte: '2x-1' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu x > 1 : 1 = $e^{0}$, donc on veut 2x − 1 > 0, soit x > 1/2.' },
        { si: { choix: 2 }, texte: 'Tu as répondu x > 0 : n’oublie pas le −1. 2x − 1 > 0 donne x > 1/2.' },
        { si: { choix: 3 }, texte: 'Tu as renversé le sens : exp est croissante, le sens reste le même.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '1 = $e^{0}$ et exp est croissante : 2x − 1 > 0 ⇔ x > 1/2.',
    },
    {
      id: 'q-pb-poser',
      contexte: 'c-eq',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-pb-poser'] },
      enonce: 'On pose X = $e^{x}$. Quelle équation obtient-on ?',
      format: { kind: 'choix', choix: ['$X^{2} − X − 6 = 0$', '2X − X − 6 = 0', '$X^{2} − 2X − 6 = 0$', 'X − 6 = 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'changement-variable', contexte: 'eq' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as remplacé $e^{2x}$ par 2X : $e^{2x}$ = ($e^{x}$)² = X², pas 2X.' },
        { si: { choix: 2 }, texte: 'Vérifie le terme du milieu : −$e^{x}$ devient −X, pas −2X.' },
        { si: { choix: 3 }, texte: 'Tu as perdu le terme $e^{2x}$ : il devient X².' },
      ],
      retourJuste: 'Oui : $e^{2x}$ = $(e^{x})^{2}$ = $X^{2}$.',
      retourFaux: '$e^{2x}$ = $(e^{x})^{2}$ = $X^{2}$ (et non 2X) : $X^{2}$ − X − 6 = 0.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-eq',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-positive'] },
      enonce: '$X^{2}$ − X − 6 = 0 a pour racines 3 et −2. Combien l’équation en x a-t-elle de solutions ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-equation', contexte: 'eq' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['positive'] }],
      retourJuste: 'Oui : x = ln 3.',
      retourFaux: '$e^{x}$ = 3 donne x = ln 3 ; $e^{x}$ = −2 est impossible. Une seule solution.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-prop', 't-positive'] },
      enonce: 'Quelle est la limite de $e^{x}$ quand x tend vers −∞ ?',
      format: { kind: 'choix', choix: ['0', '−∞', '1', '+∞'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-exp', contexte: 'limite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['positive'] }],
      retourJuste: 'Oui : la courbe s’approche de l’axe des abscisses.',
      retourFaux: '$e^{x}$ tend vers 0 en −∞, en restant positif.',
    },
    {
      id: 'v-prop',
      accompagnement: { nouveauxCas: ['v-def', 't-somme'] },
      enonce: 'Pour tous réels a et b, $e^{a−b}$ est égal à :',
      format: { kind: 'choix', choix: ['$\\frac{e^{a}}{e^{b}}$', '$e^{a} − e^{b}$', '$e^{a} × e^{b}$', '$\\frac{e^{a}}{b}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'proprietes-exp', contexte: 'difference' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Une différence dans l’exposant donne un quotient : $e^{a−b}$ = $\\frac{e^{a}}{e^{b}}$.',
    },
    {
      id: 'v-simplifier',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'Simplifie $e^{2x+1} × e^{−x}$.',
      format: { kind: 'expression', attendu: 'exp(x+1)' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier-exp', contexte: 'produit' } },
      aide: 'Écris par exemple e^(5x) ou exp(5x).',
      retourJuste: 'Oui.',
      retourFaux: 'On additionne les exposants : 2x + 1 − x = x + 1, donc $e^{x+1}$.',
    },
    {
      id: 'v-derivee',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-positive'] },
      enonce: 'Dérive $f(x) = e^{−3x}$.',
      format: { kind: 'expression', attendu: '-3exp(-3x)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-exp-u', contexte: 'moins-3x' } },
      aide: 'Écris par exemple 3x*exp(x^2).',
      retourJuste: 'Oui.',
      retourFaux: 'u = −3x, u′ = −3 : f′(x) = $−3e^{−3x}$.',
    },
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'Résous l’équation $e^{x}$ + 3 = 0.',
      format: { kind: 'choix', choix: ['Aucune solution', 'x = ln(−3)', 'x = ln 3', 'x = −ln 3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equation-exp', contexte: 'plus-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['positive'] }, { si: { choix: 3 }, hypotheses: ['positive'] }],
      retourJuste: 'Oui.',
      retourFaux: '$e^{x}$ = −3 est impossible, car $e^{x}$ > 0.',
    },
    {
      id: 'v-inequation',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-positive'] },
      enonce: 'Résous $e^{x + 2}$ ≤ e.',
      format: { kind: 'choix', choix: ['x ≤ −1', 'x ≤ 1', 'x ≤ e − 2', 'x ≥ −1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-exp', contexte: 'x+2' } },
      retourJuste: 'Oui.',
      retourFaux: 'e = $e^{1}$ : x + 2 ≤ 1 ⇔ x ≤ −1.',
    },
    {
      id: 'v-pb-poser',
      contexte: 'c-eq2',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'On pose X = $e^{x}$. Quelle équation obtient-on ?',
      format: { kind: 'choix', choix: ['$X^{2} + X − 2 = 0$', '2X + X − 2 = 0', '$X^{2} + 2X − 2 = 0$', 'X − 2 = 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'changement-variable', contexte: 'eq2' } },
      retourJuste: 'Oui.',
      retourFaux: '$e^{2x}$ = $X^{2}$ : $X^{2}$ + X − 2 = 0.',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-eq2',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-positive'] },
      enonce: '$X^{2}$ + X − 2 = 0 a pour racines 1 et −2. Combien l’équation en x a-t-elle de solutions ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-equation', contexte: 'eq2' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['positive'] }],
      retourJuste: 'Oui : x = 0.',
      retourFaux: '$e^{x}$ = 1 donne x = 0 ; $e^{x}$ = −2 est impossible.',
    },

    // ─── Transferts ───
    {
      id: 't-positive',
      enonce: '$e^{2x}$ − 4$e^{x}$ − 5 = 0 conduit à X = 5 ou X = −1 (avec X = $e^{x}$). Combien de solutions en x ?',
      format: { kind: 'choix', choix: ['1', '2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'resoudre-equation', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['positive'] }],
      retourJuste: 'Oui : x = ln 5.',
      retourFaux: 'X = −1 est impossible : seule x = ln 5 convient.',
    },
    {
      id: 't-somme',
      enonce: '$e^{x + \\ln 2}$ est égal à :',
      format: { kind: 'choix', choix: ['$2e^{x}$', '$e^{x} + 2$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier-exp', contexte: 'ln2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : $e^{x}$ × $e^{\\ln 2}$.',
      retourFaux: '$e^{x + \\ln 2}$ = $e^{x}$ × $e^{\\ln 2}$ = 2$e^{x}$.',
    },

    // ─── Sondes ───
    {
      id: 's-positive',
      enonce: '$e^{x}$ peut-il valoir −2 pour un réel x ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'positive', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : $e^{x}$ > 0 pour tout x.',
    },
    {
      id: 's-somme',
      enonce: '$e^{2}$ ≈ 7,39 et e + e ≈ 5,44. $e^{1+1}$ est-il égal à e + e ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'somme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : $e^{1+1}$ = e × e.',
      retourFaux: '$e^{1+1}$ = e × e ≈ 7,39.',
    },
  ],
};
