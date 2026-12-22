import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Dérivation, sous-chapitre « Dérivée d’une fonction composée et réciproque » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. (g ∘ u)′ = u′ × g′ ∘ u et ses cas usuels (uⁿ, √u, sin u, cos u, e^u) ;
 * dérivée de la réciproque : (f⁻¹)′(y) = 1 / f′(f⁻¹(y)).
 * Erreurs suivies : oublier le facteur u′ ; prendre f′ au mauvais point dans la formule de la réciproque.
 * Vérifications : src/tutor/derivation.test.ts.
 */

export const SEANCE_MATHS_DERIVATION_COMPOSEE: Seance = {
  id: 'seance-maths-derivation-composee',
  titre: 'Dériver une composée et une réciproque',
  subjectId: 'maths',
  objectif: 'Dériver une fonction composée en n’oubliant pas u′, et calculer le nombre dérivé d’une fonction réciproque.',
  objectifs: [
    'Dériver une fonction composée sans oublier u′.',
    'Connaître les cas usuels : uⁿ, √u, sin u, cos u, eᵘ.',
    'Calculer le nombre dérivé d’une fonction réciproque.',
  ],
  chapterId: 'derivation',
  notions: ['derivee'],
  competencyId: 'maths.derivation.calcul',
  sousChapitre: 'maths/derivation/derivee-fonction-composee-reciproque',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-usuelle': ['v-usuelle'],
    'q-trigo': ['v-trigo'],
    'q-reciproque': ['v-reciproque'],
    'q-puissance': ['v-puissance'],
    'q-racine': ['v-racine'],
    'q-pb-antecedent': ['v-pb-antecedent'],
    'q-pb-derivee': ['v-pb-derivee'],
  },
  limite: 'Les expressions sont saisies sans les simplifier forcément : la réponse est vérifiée par ses valeurs.',

  deroule: [
    { kind: 'explication', id: 'e-composee' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-usuelle' },
    { kind: 'question', id: 'q-trigo' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'question', id: 'q-racine' },
    { kind: 'explication', id: 'e-reciproque' },
    { kind: 'question', id: 'q-reciproque' },
    { kind: 'question', id: 'q-pb-antecedent' },
    { kind: 'question', id: 'q-pb-derivee' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur ℝ par $f(x) = x^{3} + x$. Elle est dérivable et strictement croissante : elle admet une réciproque $f^{−1}$, dérivable car f′ ne s’annule pas.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ par $g(x) = x^{5} + 2x + 1$. Elle est dérivable et strictement croissante : elle admet une réciproque $g^{−1}$, dérivable car g′ ne s’annule pas.' },
  ],

  explications: [
    {
      id: 'e-composee',
      titre: 'Dériver une fonction composée',
      approches: [
        {
          titre: 'La formule, et les cas usuels',
          texte: '(g ∘ u)′(x) = u′(x) × g′(u(x)).\nOn dérive la fonction « extérieure » en gardant l’intérieur, puis on MULTIPLIE par la dérivée de l’intérieur.\n\nCas usuels :\n$(u^{n})′$ = $nu′u^{n−1}$ ; ($\\sqrt{u}$)′ = $\\frac{u′}{2\\sqrt{u}}$ ;\n(sin u)′ = u′ cos u ; (cos u)′ = −u′ sin u ; ($e^{u}$)′ = u′$e^{u}$.\n\nPourquoi u′ : sin(3x) oscille 3 fois plus vite que sin x, sa pente est 3 fois plus forte. D’où (sin 3x)′ = 3 cos 3x.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme des poupées russes : on dérive la grande poupée sans l’ouvrir, puis on multiplie par la dérivée de la poupée cachée dedans.',
        },
      ],
      exemple: { enonce: 'Dérive $f(x) = (2x + 1)^{5}$.', etapes: ['Intérieur : u = 2x + 1, donc u′ = 2.', 'Extérieur : la puissance 5, qui se dérive en 5u⁴.', 'f′(x) = 5 × 2 × $(2x + 1)^{4}$ = $10(2x + 1)^{4}$.'] },
    },
    {
      id: 'e-reciproque',
      titre: 'Dérivée de la réciproque',
      approches: [
        {
          titre: 'La formule, et où évaluer',
          texte: 'Si f est dérivable, strictement monotone, et f′(x) ≠ 0, alors $f^{−1}$ est dérivable en y = f(x) et :\n($f^{−1}$)′(y) = $\\frac{1}{f′(f^{−1}(y))}$.\n\nOn évalue f′ en l’ANTÉCÉDENT x = $f^{−1}$(y), pas en y.\n\nPourquoi l’inverse : les courbes de f et $f^{−1}$ sont symétriques par rapport à y = x. Une tangente de pente m devient une tangente de pente 1/m.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On remonte d’abord à l’antécédent, on y calcule la pente de f, et on la retourne (1 sur cette pente).',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ + x. Calcule ($f^{−1}$)′(2).', etapes: ['Antécédent : f(1) = 1 + 1 = 2, donc $f^{−1}$(2) = 1.', 'Pente de f en 1 : f′(x) = 3x² + 1, f′(1) = 4.', 'On retourne : ($f^{−1}$)′(2) = 1/4.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Composée',
          texte: 'Dériver l’extérieur, garder l’intérieur, multiplier par u′. Le facteur u′ est la source d’erreur la plus fréquente.',
        },
        {
          titre: 'Réciproque',
          texte: '1. Trouver l’antécédent x = $f^{−1}$(y). 2. Calculer f′(x). 3. Prendre l’inverse.',
        },
      ],
      exemple: { enonce: 'Dériver $\\sqrt{x^{2} + 1}$.', etapes: ['u = $x^{2}$ + 1, u′ = 2x.', '$\\frac{2x}{2\\sqrt{x^{2} + 1}}$ = $\\frac{x}{\\sqrt{x^{2} + 1}}$.'] },
    },
    {
      id: 'x-u-prime',
      titre: 'Ne pas oublier u′',
      approches: [
        {
          titre: 'Vérifier sur un nombre',
          texte: 'f(x) = sin(3x) : la pente en 0 vaut environ (sin 0,03 − sin(−0,03))/0,02 ≈ 3. Or cos(0) = 1 : la réponse « cos 3x » est fausse ; 3 cos(3 × 0) = 3 est juste.',
        },
        {
          titre: 'La méthode',
          texte: 'Écrire u et u′ AVANT d’appliquer la formule, puis multiplier par u′. Si u = ax + b, u′ = a : le facteur a apparaît.',
        },
      ],
      exemple: { enonce: '$(1 − 3x)^{4}$ ?', etapes: ['u = 1 − 3x, u′ = −3.', '4 × (−3) × $(1 − 3x)^{3}$ = $−12(1 − 3x)^{3}$.'] },
    },
    {
      id: 'x-point',
      titre: 'f′ en l’antécédent',
      approches: [
        {
          titre: 'Le bon point',
          texte: 'Pour ($f^{−1}$)′(2) avec f(x) = $x^{3}$ + x : l’antécédent de 2 est 1. La pente de f en 1 vaut f′(1) = 4, donc celle de $f^{−1}$ en 2 vaut 1/4.\n\n1/f′(2) = 1/13 calcule la pente de f au mauvais endroit.',
        },
        {
          titre: 'Se repérer',
          texte: 'Le point (1 ; 2) est sur la courbe de f, le point (2 ; 1) sur celle de $f^{−1}$. Les deux pentes sont inverses en ces DEUX points associés.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ sur ]0 ; +∞[. ($f^{−1}$)′(8) ?', etapes: ['$f^{−1}$(8) = 2.', 'f′(2) = 12.', '($f^{−1}$)′(8) = 1/12.'] },
    },
  ],

  hypotheses: [
    { id: 'u-prime', erreurId: 'maths.derivation.composee-sans-u-prime', libelle: 'tu as peut-être oublié de multiplier par la dérivée de la fonction intérieure', sondes: ['s-u-prime'], explication: 'x-u-prime', transferts: ['t-u-prime'] },
    { id: 'point', erreurId: 'maths.derivation.reciproque-mauvais-point', libelle: 'tu as peut-être calculé f′ en y au lieu de l’antécédent de y', sondes: ['s-point'], explication: 'x-point', transferts: ['t-point'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-usuelle', 'v-formule'] },
      enonce: 'Si u est dérivable en x et g dérivable en u(x), alors (g ∘ u)′(x) vaut :',
      format: { kind: 'choix', choix: ['u′(x) × g′(u(x))', 'g′(u(x))', 'g′(x) × u′(x)', 'g′(u′(x))'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-composee', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié u′(x) : c’est l’erreur la plus fréquente. (sin 3x)′ = 3 cos 3x, pas cos 3x.' },
        { si: { choix: 2 }, texte: 'Tu as calculé g′ en x : il faut l’évaluer en u(x), sans ouvrir l’intérieur.' },
        { si: { choix: 3 }, texte: 'Tu as mis u′ dans g′ : on évalue g′ en u(x), puis on MULTIPLIE par u′(x).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '(g ∘ u)′ = u′ × (g′ ∘ u) : on n’oublie pas le facteur u′.',
    },
    {
      id: 'q-usuelle',
      accompagnement: { nouveauxCas: ['v-trigo', 'v-usuelle'] },
      enonce: 'Quelle est la dérivée de $\\sqrt{u}$ (avec u > 0) ?',
      format: { kind: 'choix', choix: ['$\\frac{u′}{2\\sqrt{u}}$', '$\\frac{1}{2\\sqrt{u}}$', '$2u′\\sqrt{u}$', '$\\frac{u′}{\\sqrt{u}}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formules-usuelles', contexte: 'racine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié u′ au numérateur.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié par √u : la racine est au DÉNOMINATEUR.' },
        { si: { choix: 3 }, texte: 'Tu as oublié le 2 : (√x)′ = 1/(2√x).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '($\\sqrt{u}$)′ = $\\frac{u′}{2\\sqrt{u}}$ : la dérivée de √ en u, multipliée par u′.',
    },
    {
      id: 'q-trigo',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-trigo'] },
      enonce: 'Quelle est la dérivée de sin(3x − 1) ?',
      format: { kind: 'choix', choix: ['3 cos(3x − 1)', 'cos(3x − 1)', '−3 cos(3x − 1)', '3 sin(3x − 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-composee', contexte: 'sin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié u′ = 3.' },
        { si: { choix: 2 }, texte: 'Tu as mis un signe moins : c’est la dérivée de cos qui en a un. (sin u)′ = u′ cos u.' },
        { si: { choix: 3 }, texte: 'Tu as gardé sin : la dérivée de sin est cos.' },
      ],
      retourJuste: 'Oui : u′ = 3.',
      retourFaux: 'u = 3x − 1, u′ = 3 : (sin u)′ = u′ cos u = 3 cos(3x − 1).',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-reciproque', 'v-puissance'] },
      enonce: 'Dérive $f(x) = (2x + 1)^{5}$.',
      format: { kind: 'expression', attendu: '10(2x+1)^4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-composee', contexte: 'puissance' } },
      diagnostics: [{ si: { valeur: '5(2x+1)^4' }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui : 5 × 2 × $(2x + 1)^{4}$.',
      retourFaux: '$(u^{5})′$ = $5u′u^{4}$ avec u′ = 2 : f′(x) = $10(2x + 1)^{4}$.',
    },
    {
      id: 'q-racine',
      accompagnement: { nouveauxCas: ['v-reciproque', 'v-racine'] },
      enonce: 'Dérive $f(x) = \\sqrt{x^{2} + 1}$.',
      format: { kind: 'expression', attendu: 'x/sqrt(x^2+1)' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-composee', contexte: 'racine' } },
      aide: 'Tu peux écrire sqrt(…) ou √(…).',
      diagnostics: [{ si: { valeur: '1/(2sqrt(x^2+1))' }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui : $\\frac{2x}{2\\sqrt{x^{2} + 1}}$.',
      retourFaux: 'u = $x^{2}$ + 1, u′ = 2x : f′(x) = $\\frac{2x}{2\\sqrt{x^{2} + 1}}$ = $\\frac{x}{\\sqrt{x^{2} + 1}}$.',
    },
    {
      id: 'q-reciproque',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-reciproque'] },
      enonce: 'f est dérivable, strictement monotone, et f′(x) ≠ 0. Pour y = f(x), ($f^{−1}$)′(y) vaut :',
      format: { kind: 'choix', choix: ['$\\frac{1}{f′(f^{−1}(y))}$', '$\\frac{1}{f′(y)}$', '−f′(y)', '$\\frac{1}{f(y)}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'formule-reciproque', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['point'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as évalué f′ en y : il faut l’évaluer en l’antécédent $f^{−1}$(y).' },
        { si: { choix: 2 }, texte: 'Tu as écrit −f′(y) : la réciproque inverse la pente (1 sur), elle ne change pas son signe.' },
        { si: { choix: 3 }, texte: 'Tu as utilisé f au lieu de f′ : il s’agit de pentes.' },
      ],
      retourJuste: 'Oui : f′ est prise en l’antécédent.',
      retourFaux: '($f^{−1}$)′(y) = $\\frac{1}{f′(f^{−1}(y))}$ : on prend f′ en x = $f^{−1}$(y), pas en y.',
    },
    {
      id: 'q-pb-antecedent',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-pb-antecedent'] },
      enonce: 'Calcule $f^{−1}$(2).',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'antecedent', contexte: 'f' } },
      retourJuste: 'Oui : f(1) = 1 + 1 = 2.',
      retourFaux: 'On cherche x tel que $x^{3}$ + x = 2 : x = 1 convient (et il est unique, f étant strictement croissante).',
    },
    {
      id: 'q-pb-derivee',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-racine', 't-point'] },
      enonce: 'Calcule ($f^{−1}$)′(2).',
      format: { kind: 'nombre', attendu: '1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'derivee-reciproque', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '1/13' }, hypotheses: ['point'] }],
      retourJuste: 'Oui : 1/f′(1) = 1/4.',
      retourFaux: 'f′(x) = $3x^{2}$ + 1. L’antécédent de 2 est 1, f′(1) = 4 : ($f^{−1}$)′(2) = 1/4. (1/f′(2) = 1/13 prend f′ au mauvais point.)',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-usuelle', 't-u-prime'] },
      enonce: 'Quelle est la dérivée de $u^{n}$ (n entier) ?',
      format: { kind: 'choix', choix: ['$nu′u^{n−1}$', '$nu^{n−1}$', '$u′u^{n−1}$', '$nu′^{n−1}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-composee', contexte: 'puissance' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: '$(u^{n})′$ = $nu′u^{n−1}$ : c’est la formule de la composée avec g(X) = $X^{n}$.',
    },
    {
      id: 'v-usuelle',
      accompagnement: { nouveauxCas: ['v-trigo', 't-point'] },
      enonce: 'Quelle est la dérivée de cos u ?',
      format: { kind: 'choix', choix: ['−u′ sin u', '−sin u', 'u′ sin u', 'u′ cos u'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formules-usuelles', contexte: 'cos' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: '(cos u)′ = u′ × (−sin u) = −u′ sin u.',
    },
    {
      id: 'v-trigo',
      accompagnement: { nouveauxCas: ['v-puissance', 't-point'] },
      enonce: 'Quelle est la dérivée de $\\cos(x^{2})$ ?',
      format: { kind: 'choix', choix: ['$−2x\\sin(x^{2})$', '$−\\sin(x^{2})$', '$2x\\cos(x^{2})$', '$−\\sin(2x)$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-composee', contexte: 'cos' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: 'u = $x^{2}$, u′ = 2x : (cos u)′ = −u′ sin u = $−2x\\sin(x^{2})$.',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-reciproque', 't-u-prime'] },
      enonce: 'Dérive $f(x) = (1 − 3x)^{4}$.',
      format: { kind: 'expression', attendu: '-12(1-3x)^3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-composee', contexte: 'puissance-bis' } },
      diagnostics: [{ si: { valeur: '4(1-3x)^3' }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: 'u′ = −3 : f′(x) = 4 × (−3) × $(1 − 3x)^{3}$ = $−12(1 − 3x)^{3}$.',
    },
    {
      id: 'v-racine',
      accompagnement: { nouveauxCas: ['v-reciproque', 't-point'] },
      enonce: 'Dérive $f(x) = \\sin(x^{2})$.',
      format: { kind: 'expression', attendu: '2xcos(x^2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-composee', contexte: 'sin-x2' } },
      diagnostics: [{ si: { valeur: 'cos(x^2)' }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: 'u = $x^{2}$, u′ = 2x : f′(x) = $2x\\cos(x^{2})$.',
    },
    {
      id: 'v-reciproque',
      accompagnement: { nouveauxCas: ['v-puissance', 't-u-prime'] },
      enonce: 'f est dérivable et strictement croissante, f(2) = 5, f′(2) = 4 et f′(5) = 7. Que vaut ($f^{−1}$)′(5) ?',
      format: { kind: 'choix', choix: ['1/4', '1/7', '4', '1/5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'formule-reciproque', contexte: 'valeurs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['point'] }],
      retourJuste: 'Oui : l’antécédent de 5 est 2.',
      retourFaux: '$f^{−1}$(5) = 2, donc ($f^{−1}$)′(5) = 1/f′(2) = 1/4. f′(5) ne sert à rien ici.',
    },
    {
      id: 'v-pb-antecedent',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-puissance', 't-u-prime'] },
      enonce: 'Calcule $g^{−1}$(4).',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'antecedent', contexte: 'g' } },
      retourJuste: 'Oui : g(1) = 1 + 2 + 1 = 4.',
      retourFaux: 'g(1) = 1 + 2 + 1 = 4 : $g^{−1}$(4) = 1.',
    },
    {
      id: 'v-pb-derivee',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-racine', 't-u-prime'] },
      enonce: 'Calcule ($g^{−1}$)′(4).',
      format: { kind: 'nombre', attendu: '1/7' },
      evaluation: { niveau: 'application', situation: { capacite: 'derivee-reciproque', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '1/1282' }, hypotheses: ['point'] }],
      retourJuste: 'Oui : g′(1) = 5 + 2 = 7.',
      retourFaux: 'g′(x) = $5x^{4}$ + 2. L’antécédent de 4 est 1 et g′(1) = 7 : ($g^{−1}$)′(4) = 1/7.',
    },

    // ─── Transferts ───
    {
      id: 't-u-prime',
      enonce: 'Quelle est la dérivée de $e^{x^{2}}$ ?',
      format: { kind: 'choix', choix: ['$2xe^{x^{2}}$', '$e^{x^{2}}$', '$e^{2x}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'deriver-composee', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['u-prime'] }],
      retourJuste: 'Oui.',
      retourFaux: '($e^{u}$)′ = u′$e^{u}$ avec u′ = 2x : $2xe^{x^{2}}$.',
    },
    {
      id: 't-point',
      enonce: 'f(x) = $x^{3}$ sur ]0 ; +∞[. Que vaut ($f^{−1}$)′(8) ?',
      format: { kind: 'choix', choix: ['1/12', '1/192'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'formule-reciproque', contexte: 'cube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['point'] }],
      retourJuste: 'Oui : 1/f′(2).',
      retourFaux: '$f^{−1}$(8) = 2 et f′(2) = 12 : 1/12. (1/192 = 1/f′(8) prend f′ au mauvais point.)',
    },

    // ─── Sondes ───
    {
      id: 's-u-prime',
      enonce: 'La pente de la courbe de sin(2x) en 0 vaut-elle 1 ou 2 ?',
      format: { kind: 'choix', choix: ['2', '1'], bonne: 0 },
      sonde: { hypothese: 'u-prime', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2 cos 0 = 2.',
      retourFaux: '(sin 2x)′ = 2 cos 2x, qui vaut 2 en 0.',
    },
    {
      id: 's-point',
      enonce: 'Dans ($f^{−1}$)′(y) = 1/f′(…), en quel point prend-on f′ ?',
      format: { kind: 'choix', choix: ['En $f^{−1}$(y)', 'En y'], bonne: 0 },
      sonde: { hypothese: 'point', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : en l’antécédent.',
      retourFaux: 'En l’antécédent $f^{−1}$(y).',
    },
  ],
};
