import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Logarithmes et exponentielles, sous-chapitre « Logarithme népérien » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Ensemble de définition, valeurs et signe, propriétés algébriques,
 * dérivée de ln u, équations et inéquations avec l’ensemble de validité.
 * Erreurs suivies : oubli de l’ensemble de validité (erreur existante maths.log.ensemble-validite-oublie, complétée) ;
 * ln d’une somme pris pour une somme de ln.
 * Vérifications : src/tutor/logexp.test.ts.
 */

export const SEANCE_MATHS_LOGEXP_LN: Seance = {
  id: 'seance-maths-logexp-ln',
  titre: 'Le logarithme népérien',
  subjectId: 'maths',
  objectif: 'Utiliser les propriétés de ln et résoudre équations et inéquations en tenant compte de l’ensemble de validité.',
  objectifs: [
    'Connaître la fonction ln : où elle existe, son signe.',
    'Utiliser ses propriétés (produit, quotient, puissance) et sa dérivée.',
    'Résoudre une équation ou une inéquation avec ln, sans oublier l’ensemble de validité.',
  ],
  chapterId: 'log-exp',
  notions: ['ln'],
  competencyId: 'maths.logexp.equations',
  sousChapitre: 'maths/log-exp/logarithme-neperien',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-prop': ['v-prop'],
    'q-simplifier': ['v-simplifier'],
    'q-signe': ['v-signe'],
    'q-derivee': ['v-derivee'],
    'q-inequation': ['v-inequation'],
    'q-pb-validite': ['v-pb-validite'],
    'q-pb-nombre': ['v-pb-nombre'],
  },
  limite: 'La rédaction complète d’une résolution se fait sur papier : ici on vérifie chaque étape.',

  deroule: [
    { kind: 'explication', id: 'e-ln' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'explication', id: 'e-proprietes' },
    { kind: 'question', id: 'q-prop' },
    { kind: 'question', id: 'q-simplifier' },
    { kind: 'question', id: 'q-derivee' },
    { kind: 'explication', id: 'e-equations' },
    { kind: 'question', id: 'q-inequation' },
    { kind: 'question', id: 'q-pb-validite' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-eq', titre: 'Une équation', texte: 'On veut résoudre dans ℝ l’équation ln(x − 2) + ln(x) = ln 3.' },
    { id: 'c-eq2', titre: 'Une autre équation', texte: 'On veut résoudre dans ℝ l’équation ln(x) + ln(x + 3) = ln 4.' },
  ],

  explications: [
    {
      id: 'e-ln',
      titre: 'La fonction ln',
      approches: [
        {
          titre: 'Où elle existe, et son signe',
          texte: 'ln est définie, continue et strictement croissante sur ]0 ; +∞[ : ln de 0 ou d’un nombre négatif n’existe pas.\n\nDeux valeurs à connaître : ln 1 = 0 et ln e = 1 (e ≈ 2,718).\n\nComme ln est croissante et vaut 0 en 1 :\nln x < 0 sur ]0 ; 1[ et ln x > 0 sur ]1 ; +∞[.',
        },
        {
          titre: 'Plus simplement',
          texte: 'ln ne prend que des nombres strictement positifs. Il répond à la question « à quelle puissance faut-il élever e pour obtenir x ? ». Pour x = 1, c’est 0 ; pour x entre 0 et 1, c’est une puissance négative.',
        },
      ],
      exemple: { enonce: 'Signe de ln 0,5 et de ln 3.', etapes: ['0,5 est entre 0 et 1 : ln 0,5 < 0.', '3 est plus grand que 1 : ln 3 > 0.', 'On n’a pas besoin de calculatrice : seule la position par rapport à 1 compte.'] },
    },
    {
      id: 'e-proprietes',
      titre: 'Les propriétés de ln',
      approches: [
        {
          titre: 'Produit, quotient, puissance, dérivée',
          texte: 'Pour a > 0 et b > 0 :\nln(ab) = ln a + ln b ;\nln(a/b) = ln a − ln b ;\nln($a^{n}$) = n ln a.\n\nln transforme un PRODUIT en somme. Il n’y a AUCUNE formule pour ln(a + b).\n\nDérivée : (ln x)′ = 1/x, et (ln u)′ = $\\frac{u′}{u}$ si u > 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'ln « descend d’un étage » les opérations : un produit devient une somme, une puissance devient une multiplication.',
        },
      ],
      exemple: { enonce: 'Écris ln 12 − ln 3 + ln 2 sous la forme ln k.', etapes: ['ln 12 − ln 3 = ln(12/3) = ln 4 : le quotient devient une différence.', 'ln 4 + ln 2 = ln(4 × 2) = ln 8 : la somme redevient un produit.', 'Donc ln 12 − ln 3 + ln 2 = ln 8.'] },
    },
    {
      id: 'e-equations',
      titre: 'Équations et inéquations',
      approches: [
        {
          titre: 'La méthode en 3 étapes',
          texte: '1. Ensemble de validité : chaque argument de ln doit être strictement positif.\n2. Transformer avec les propriétés, puis utiliser ln a = ln b ⇔ a = b (ou ln a < ln b ⇔ a < b, car ln est croissante).\n3. Ne garder que les solutions qui sont dans l’ensemble de validité.\n\nPourquoi l’étape 1 : ln(x − 1) + ln(x + 1) = ln 3 donne x² − 1 = 3, donc x = 2 ou x = −2. Mais ln(−2 − 1) n’existe pas : −2 est rejeté.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On vérifie d’abord où l’équation a un sens. On calcule. Puis on jette les solutions qui tombent là où ln n’existe pas.',
        },
      ],
      exemple: { enonce: 'Résous ln(2x − 1) < 0.', etapes: ['Validité : 2x − 1 > 0, donc x > 1/2.', '0 = ln 1, donc ln(2x − 1) < ln 1. ln est croissante : 2x − 1 < 1, soit x < 1.', 'On croise avec la validité : S = ]1/2 ; 1[.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les propriétés',
          texte: 'Produit → somme, quotient → différence, puissance → multiplication. Pas de règle pour une somme.',
        },
        {
          titre: 'Les résolutions',
          texte: 'Toujours commencer par l’ensemble de validité, et conclure en s’y référant.',
        },
      ],
      exemple: { enonce: 'ln(x − 2) + ln x = ln 3.', etapes: ['Validité : x > 2.', 'x(x − 2) = 3 donne x = 3 ou x = −1.', 'S = {3}.'] },
    },
    {
      id: 'x-validite',
      titre: 'L’ensemble de validité d’abord',
      approches: [
        {
          titre: 'Ce qui se passe',
          texte: 'Les transformations (ln a + ln b = ln(ab), ln a = ln b ⇔ a = b) ne sont valables que si chaque ln existe. En les appliquant sans précaution, on fabrique des solutions qui n’en sont pas.\n\nPour ln(x − 2) + ln x = ln 3 : x = −1 vérifie x(x − 2) = 3, mais ln(−1 − 2) n’existe pas.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Écrire « Validité : … » en première ligne, et vérifier chaque solution trouvée à la fin.',
        },
      ],
      exemple: { enonce: 'ln(x − 1) ≤ 0.', etapes: ['Validité : x > 1.', 'x − 1 ≤ 1 ⇔ x ≤ 2.', 'S = ]1 ; 2], et non ]−∞ ; 2].'] },
    },
    {
      id: 'x-somme',
      titre: 'ln d’une somme',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: 'ln 1 + ln 1 = 0 + 0 = 0, mais ln(1 + 1) = ln 2 ≈ 0,69. Donc ln(a + b) ≠ ln a + ln b en général.\n\nC’est ln(a × b) qui vaut ln a + ln b.',
        },
        {
          titre: 'Simplifier correctement',
          texte: 'ln 12 − ln 3 + ln 2 = ln(12 ÷ 3 × 2) = ln 8 : on multiplie et on divise les arguments, on ne les additionne pas.',
        },
      ],
      exemple: { enonce: 'ln(e + e) ?', etapes: ['e + e = 2e.', 'ln(2e) = ln 2 + ln e = ln 2 + 1.'] },
    },
  ],

  hypotheses: [
    { id: 'validite', erreurId: 'maths.log.ensemble-validite-oublie', libelle: 'tu as peut-être oublié de déterminer l’ensemble de validité avant de résoudre', sondes: ['s-validite'], explication: 'x-validite', transferts: ['t-validite'] },
    { id: 'somme', erreurId: 'maths.logexp.ln-somme', libelle: 'tu as peut-être cru que le logarithme d’une somme est la somme des logarithmes', sondes: ['s-somme'], explication: 'x-somme', transferts: ['t-somme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-prop', 'v-def'] },
      enonce: 'Sur quel ensemble la fonction ln est-elle définie ?',
      format: { kind: 'choix', choix: [']0 ; +∞[', '[0 ; +∞[', 'ℝ', ']1 ; +∞['], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-ln', contexte: 'ensemble' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inclus 0 : ln 0 n’existe pas (ln tend vers −∞ quand x tend vers 0).' },
        { si: { choix: 2 }, texte: 'Tu as choisi ℝ : ln d’un nombre négatif n’existe pas.' },
        { si: { choix: 3 }, texte: 'Tu as commencé à 1 : ln existe aussi entre 0 et 1, il y est négatif.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'ln est définie sur ]0 ; +∞[ : ln 0 et ln d’un négatif n’existent pas.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-def', 'v-signe'] },
      enonce: 'Pour quels réels x a-t-on ln x < 0 ?',
      format: { kind: 'choix', choix: ['x ∈ ]0 ; 1[', 'x < 0', 'x ∈ ]0 ; e[', 'x < 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe-ln', contexte: 'negatif' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['validite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi x < 0 : ln n’existe pas pour x négatif.' },
        { si: { choix: 2 }, texte: 'Tu as choisi ]0 ; e[ : ln e = 1, mais ln change de signe en 1, où il vaut 0. Par exemple ln 2 > 0.' },
        { si: { choix: 3 }, texte: 'Tu as choisi x < 1 : il faut aussi x > 0, sinon ln n’existe pas.' },
      ],
      retourJuste: 'Oui : ln est croissante et ln 1 = 0.',
      retourFaux: 'ln est croissante et ln 1 = 0 : ln x < 0 pour 0 < x < 1. Pour x ≤ 0, ln x n’existe pas.',
    },
    {
      id: 'q-prop',
      accompagnement: { nouveauxCas: ['v-signe', 'v-prop'] },
      enonce: 'Pour a > 0 et b > 0, laquelle de ces égalités est toujours vraie ?',
      format: { kind: 'choix', choix: ['ln(ab) = ln a + ln b', 'ln(a + b) = ln a + ln b', 'ln(ab) = ln a × ln b', 'ln(a/b) = ln a / ln b'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'proprietes-ln', contexte: 'produit' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi ln(a + b) : il n’y a aucune règle pour une somme. ln(1 + 1) = ln 2, alors que ln 1 + ln 1 = 0.' },
        { si: { choix: 2 }, texte: 'Tu as choisi ln a × ln b : un produit devient une SOMME, pas un produit de ln.' },
        { si: { choix: 3 }, texte: 'Tu as choisi ln a / ln b : un quotient devient une DIFFÉRENCE, ln a − ln b.' },
      ],
      retourJuste: 'Oui : ln transforme un produit en somme.',
      retourFaux: 'ln(ab) = ln a + ln b. Il n’existe aucune formule pour ln(a + b).',
    },
    {
      id: 'q-simplifier',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-simplifier'] },
      enonce: 'Écris ln 12 − ln 3 + ln 2 sous la forme ln k.',
      format: { kind: 'expression', attendu: 'ln(8)' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier', contexte: 'ln8' } },
      aide: 'Écris par exemple ln(5).',
      diagnostics: [{ si: { valeur: 'ln(11)' }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : ln(12 ÷ 3 × 2).',
      retourFaux: 'ln 12 − ln 3 + ln 2 = ln(12 ÷ 3 × 2) = ln 8. On n’additionne pas les arguments.',
    },
    {
      id: 'q-derivee',
      accompagnement: { nouveauxCas: ['v-simplifier', 'v-derivee'] },
      enonce: 'Dérive $f(x) = \\ln(x^{2} + 1)$.',
      format: { kind: 'expression', attendu: '2x/(x^2+1)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-ln-u', contexte: 'x2-plus-1' } },
      retourJuste: 'Oui : u′/u.',
      retourFaux: '(ln u)′ = $\\frac{u′}{u}$ avec u = $x^{2}$ + 1 : f′(x) = $\\frac{2x}{x^{2} + 1}$.',
    },
    {
      id: 'q-inequation',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-inequation'] },
      enonce: 'Résous ln(2x − 1) < 0.',
      format: { kind: 'choix', choix: [']1/2 ; 1[', ']−∞ ; 1[', ']1 ; +∞[', ']0 ; 1['], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-ln', contexte: '2x-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['validite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié la validité : il faut 2x − 1 > 0, donc x > 1/2.' },
        { si: { choix: 2 }, texte: 'Tu as renversé le sens : ln est croissante, ln(2x − 1) < ln 1 donne 2x − 1 < 1.' },
        { si: { choix: 3 }, texte: 'Tu as pris x > 0 comme validité : c’est 2x − 1 qui doit être positif, donc x > 1/2.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Validité : x > 1/2. Puis 2x − 1 < 1 ⇔ x < 1. S = ]1/2 ; 1[.',
    },
    {
      id: 'q-pb-validite',
      contexte: 'c-eq',
      accompagnement: { nouveauxCas: ['v-derivee', 'v-pb-validite'] },
      enonce: 'Quel est l’ensemble de validité de l’équation ?',
      format: { kind: 'choix', choix: [']2 ; +∞[', ']0 ; +∞[', 'ℝ', ']0 ; 2['], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ensemble-validite', contexte: 'eq' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['validite'] }],
      retourJuste: 'Oui : x − 2 > 0 et x > 0.',
      retourFaux: 'Il faut x − 2 > 0 ET x > 0, donc x > 2.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-eq',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-validite'] },
      enonce: 'L’équation devient x(x − 2) = 3. Combien a-t-elle de solutions dans ℝ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-equation', contexte: 'eq' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['validite'] }],
      retourJuste: 'Oui : S = {3}.',
      retourFaux: '$x^{2}$ − 2x − 3 = 0 donne x = 3 ou x = −1. Seul 3 est dans ]2 ; +∞[ : une seule solution.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-prop', 't-validite'] },
      enonce: 'Que valent ln 1 et ln e ?',
      format: { kind: 'choix', choix: ['ln 1 = 0 et ln e = 1', 'ln 1 = 1 et ln e = 0', 'ln 1 = 0 et ln e = e', 'ln 1 = 1 et ln e = e'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-ln', contexte: 'valeurs' } },
      retourJuste: 'Oui.',
      retourFaux: 'ln 1 = 0 et ln e = 1 (e ≈ 2,718).',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-def', 't-somme'] },
      enonce: 'Pour quels réels x a-t-on ln x > 1 ?',
      format: { kind: 'choix', choix: ['x > e', 'x > 1', 'x > 0', 'x > 10'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe-ln', contexte: 'superieur-1' } },
      retourJuste: 'Oui : ln x > ln e.',
      retourFaux: 'ln x > 1 = ln e ⇔ x > e, car ln est strictement croissante.',
    },
    {
      id: 'v-prop',
      accompagnement: { nouveauxCas: ['v-signe', 't-somme'] },
      enonce: 'Pour a > 0 et n entier, ln($a^{n}$) est égal à :',
      format: { kind: 'choix', choix: ['n ln a', '$(\\ln a)^{n}$', 'ln a + n', 'ln(na)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'proprietes-ln', contexte: 'puissance' } },
      retourJuste: 'Oui.',
      retourFaux: 'ln($a^{n}$) = n ln a : un produit de n facteurs a donne une somme de n termes ln a.',
    },
    {
      id: 'v-simplifier',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'Écris 2 ln 3 − ln 6 + ln 4 sous la forme ln k.',
      format: { kind: 'expression', attendu: 'ln(6)' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier', contexte: 'ln6' } },
      aide: 'Écris par exemple ln(5).',
      diagnostics: [{ si: { valeur: 'ln(7)' }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : ln(9 ÷ 6 × 4).',
      retourFaux: '2 ln 3 = ln 9, puis ln(9 ÷ 6 × 4) = ln 6.',
    },
    {
      id: 'v-derivee',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-validite'] },
      enonce: 'Dérive f(x) = ln(3x − 2) sur ]2/3 ; +∞[.',
      format: { kind: 'expression', attendu: '3/(3x-2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver-ln-u', contexte: '3x-2' } },
      retourJuste: 'Oui.',
      retourFaux: 'u = 3x − 2, u′ = 3 : f′(x) = $\\frac{3}{3x − 2}$.',
    },
    {
      id: 'v-inequation',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'Résous ln(x − 1) ≤ 0.',
      format: { kind: 'choix', choix: [']1 ; 2]', ']−∞ ; 2]', '[2 ; +∞[', ']1 ; +∞['], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inequation-ln', contexte: 'x-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['validite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Validité : x > 1. Puis x − 1 ≤ 1 ⇔ x ≤ 2. S = ]1 ; 2].',
    },
    {
      id: 'v-pb-validite',
      contexte: 'c-eq2',
      accompagnement: { nouveauxCas: ['v-derivee', 't-somme'] },
      enonce: 'Quel est l’ensemble de validité de l’équation ?',
      format: { kind: 'choix', choix: [']0 ; +∞[', ']−3 ; +∞[', 'ℝ', ']−3 ; 0['], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ensemble-validite', contexte: 'eq2' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['validite'] }],
      retourJuste: 'Oui : x > 0 et x + 3 > 0.',
      retourFaux: 'Il faut x > 0 ET x + 3 > 0, donc x > 0.',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-eq2',
      accompagnement: { nouveauxCas: ['v-simplifier', 't-validite'] },
      enonce: 'L’équation devient x(x + 3) = 4. Combien a-t-elle de solutions dans ℝ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-equation', contexte: 'eq2' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['validite'] }],
      retourJuste: 'Oui : S = {1}.',
      retourFaux: '$x^{2}$ + 3x − 4 = 0 donne x = 1 ou x = −4. Seul 1 est dans ]0 ; +∞[.',
    },

    // ─── Transferts ───
    {
      id: 't-validite',
      enonce: 'ln(x) + ln(x − 1) = ln 2 conduit à $x^{2}$ − x − 2 = 0, de racines 2 et −1. Combien l’équation a-t-elle de solutions ?',
      format: { kind: 'choix', choix: ['1', '2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'resoudre-equation', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['validite'] }],
      retourJuste: 'Oui : validité x > 1.',
      retourFaux: 'Validité : x > 1. Seul 2 convient.',
    },
    {
      id: 't-somme',
      enonce: 'ln(e + e) est égal à :',
      format: { kind: 'choix', choix: ['ln 2 + 1', '2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'simplifier', contexte: 'somme-e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : ln(2e).',
      retourFaux: 'e + e = 2e et ln(2e) = ln 2 + ln e = ln 2 + 1. Le 2 vient de ln e + ln e, qui est ln($e^{2}$).',
    },

    // ─── Sondes ───
    {
      id: 's-validite',
      enonce: 'ln(−1) existe-t-il ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'validite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : ln n’est défini que sur ]0 ; +∞[.',
    },
    {
      id: 's-somme',
      enonce: 'ln 1 + ln 1 = 0. ln(1 + 1) = ln 2 vaut-il 0 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'somme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : ln 2 ≈ 0,69.',
      retourFaux: 'ln 2 ≈ 0,69, pas 0.',
    },
  ],
};
