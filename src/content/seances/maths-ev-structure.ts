import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Structure d'espace vectoriel réel » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Un espace vectoriel est un ensemble où l'on sait ADDITIONNER et MULTIPLIER
 * PAR UN RÉEL en restant dans l'ensemble, avec les règles habituelles : la séance fait reconnaître des exemples
 * (ℝⁿ, polynômes, fonctions) et des contre-exemples, et calculer des combinaisons linéaires.
 * Erreurs suivies : accepter un ensemble sans vecteur nul ; oublier la multiplication par un réel NÉGATIF.
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_STRUCTURE: Seance = {
  id: 'seance-maths-ev-structure',
  titre: 'Qu’est-ce qu’un espace vectoriel ?',
  subjectId: 'maths',
  objectif: 'Reconnaître un espace vectoriel réel, connaître son vecteur nul et calculer des combinaisons linéaires de vecteurs.',
  chapterId: 'espaces-vectoriels',
  notions: ['espace-vectoriel'],
  competencyId: 'maths.ev.base',
  sousChapitre: 'maths/espaces-vectoriels/structure-espace-vectoriel-reel',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-exemples': ['v-exemples'],
    'q-nul': ['v-nul'],
    'q-combinaison': ['v-combinaison'],
    'q-fonctions': ['v-fonctions'],
    'q-pb-nul': ['v-pb-nul'],
    'q-pb-somme': ['v-pb-somme'],
  },
  limite: 'La liste complète des axiomes n’est pas à réciter ; la séance vérifie qu’on sait reconnaître la structure et calculer.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-exemples' },
    { kind: 'question', id: 'q-nul' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-combinaison' },
    { kind: 'question', id: 'q-fonctions' },
    { kind: 'question', id: 'q-pb-nul' },
    { kind: 'question', id: 'q-pb-somme' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'L’ensemble A', texte: 'On considère A = {(x ; y) ∈ ℝ² : y = 2x + 1}, avec l’addition et la multiplication par un réel habituelles de ℝ².' },
    { id: 'c-b', titre: 'L’ensemble B', texte: 'On considère B = {(x ; y) ∈ ℝ² : x ≥ 0}, avec l’addition et la multiplication par un réel habituelles de ℝ².' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Additionner et multiplier par un réel',
      approches: [
        {
          titre: 'L’idée',
          texte: 'Un espace vectoriel réel est un ensemble E où l’on sait additionner deux éléments et multiplier un élément par un réel, SANS SORTIR de E, avec les règles de calcul des vecteurs.\n\nSes éléments s’appellent des vecteurs, même si ce sont des fonctions ou des polynômes.',
        },
        {
          titre: 'Plus simplement, avec les vecteurs du plan',
          texte: 'Tu connais déjà les vecteurs du plan : on peut en ADDITIONNER deux, et MULTIPLIER un vecteur par un nombre (2u, −u…). Le résultat est encore un vecteur du plan.\n\nUn espace vectoriel, c’est n’importe quel ensemble où ces deux mêmes opérations marchent de la même façon, sans jamais en sortir.\n\nC’est tout : deux opérations, l’addition et la multiplication par un réel.',
        },
        {
          titre: 'D’autres ensembles qui marchent pareil',
          texte: 'Les couples (x ; y) de ℝ² : (1 ; 2) + (3 ; 0) = (4 ; 2), et 2 × (1 ; 2) = (2 ; 4). On calcule coordonnée par coordonnée.\n\nLes polynômes aussi : on peut additionner deux polynômes et multiplier un polynôme par un réel, on obtient encore un polynôme. On les appelle donc aussi des « vecteurs ».',
        },
      ],
      exemple: { enonce: 'Dans ℝ³, calcule 2u − v pour u = (1 ; 0 ; 3) et v = (4 ; −1 ; 2).', etapes: ['2u = (2 ; 0 ; 6).', '2u − v = (2 − 4 ; 0 + 1 ; 6 − 2) = (−2 ; 1 ; 4).'] },
    },
    {
      id: 'e-calculer',
      titre: 'Reconnaître ou refuser',
      approches: [
        {
          titre: 'Deux tests rapides',
          texte: '1. Le vecteur nul est-il dedans ? Sinon, ce n’est pas un espace vectoriel.\n\n2. Une somme, et un produit par un réel quelconque (même NÉGATIF), restent-ils dedans ?',
        },
        {
          titre: 'Deux contre-exemples',
          texte: '{(x ; y) : x + y = 1} ne contient pas (0 ; 0).\n\n{(x ; y) : x ≥ 0} contient (0 ; 0) et est stable par addition, mais (−1)·(1 ; 0) = (−1 ; 0) en sort.',
        },
      ],
      exemple: { enonce: 'L’ensemble ℤ des entiers est-il un espace vectoriel réel ?', etapes: ['$\\frac{1}{2} × 1 = \\frac{1}{2}$ n’est pas entier.', 'Non : la multiplication par un réel fait sortir de ℤ.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La structure',
          texte: 'Espace vectoriel réel : addition et multiplication par les réels, internes, avec les règles habituelles (vecteur nul, opposé, distributivité, $1 · u = u$…).\n\nCombinaison linéaire : $αu + βv$, avec α et β réels.',
        },
        {
          titre: 'Pour refuser',
          texte: 'Un seul contre-exemple suffit : absence du vecteur nul, ou une somme, ou un produit par un réel qui sort de l’ensemble.',
        },
      ],
      exemple: { enonce: 'Avec $f(x) = x^2$ et $g(x) = 3x$, calcule $(2f − g)(2)$.', etapes: ['$2f(2) = 8$ et $g(2) = 6$.', '$(2f − g)(2) = 8 − 6 = 2$.'] },
    },
    {
      id: 'x-nul',
      titre: 'Le vecteur nul doit être dedans',
      approches: [
        {
          titre: 'Pourquoi',
          texte: '$0 · u = 0$ pour tout vecteur u : si l’ensemble est stable par multiplication par un réel, il contient forcément le vecteur nul.\n\n{(x ; y) : y = 2x + 1} ne contient pas (0 ; 0) : ce n’est pas un espace vectoriel (c’est une droite qui ne passe pas par l’origine).',
        },
        {
          titre: 'Le premier test',
          texte: 'Avant tout calcul, regarder si le vecteur nul vérifie la condition. Si non, la réponse est déjà « non ».',
        },
      ],
      exemple: { enonce: '{(x ; y ; z) : x + y + z = 3} ?', etapes: ['(0 ; 0 ; 0) donne 0 ≠ 3.', 'Ce n’est pas un espace vectoriel.'] },
    },
    {
      id: 'x-operations',
      titre: 'Tous les réels, même négatifs',
      approches: [
        {
          titre: 'Le piège',
          texte: '{(x ; y) : x ≥ 0} contient le vecteur nul et la somme de deux de ses éléments y reste. Mais il faut AUSSI que λu y reste pour tout réel λ.\n\nAvec λ = −1 : (−1)·(1 ; 0) = (−1 ; 0), qui n’y est pas.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Tester un réel négatif. Un ensemble défini par des inégalités (≥ 0, > 0) n’est presque jamais un espace vectoriel.',
        },
      ],
      exemple: { enonce: 'Les fonctions positives sur ℝ forment-elles un espace vectoriel ?', etapes: ['La fonction x ↦ 1 est positive.', '(−1) × (x ↦ 1) = (x ↦ −1) ne l’est pas : non.'] },
    },
  ],

  hypotheses: [
    { id: 'nul', erreurId: 'maths.ev.ensemble-sans-vecteur-nul', libelle: 'tu as peut-être accepté un ensemble qui ne contient pas le vecteur nul', sondes: ['s-nul'], explication: 'x-nul', transferts: ['t-nul'] },
    { id: 'operations', erreurId: 'maths.ev.stabilite-reel-negatif', libelle: 'tu as peut-être vérifié l’addition sans tester la multiplication par un réel négatif', sondes: ['s-operations'], explication: 'x-operations', transferts: ['t-operations'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-exemples', 'v-definition'] },
      enonce: 'Un espace vectoriel réel est un ensemble muni :',
      format: { kind: 'choix', choix: ['d’une addition et d’une multiplication par les réels, qui vérifient les règles de calcul des vecteurs', 'd’une multiplication entre ses éléments', 'd’une distance entre ses éléments', 'd’un ordre (plus petit, plus grand)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-ev', contexte: 'structure' } },
      retourJuste: 'Oui.',
      retourFaux: 'La structure repose sur deux opérations : l’addition de deux vecteurs et la multiplication d’un vecteur par un réel.',
    },
    {
      id: 'q-exemples',
      accompagnement: { nouveauxCas: ['v-nul', 'v-exemples'] },
      enonce: 'Lequel de ces ensembles, muni des opérations habituelles, est un espace vectoriel réel ?',
      format: { kind: 'choix', choix: ['L’ensemble des polynômes à coefficients réels', 'L’ensemble ℤ des entiers relatifs', '{(x ; y) ∈ ℝ² : x + y = 1}', '{(x ; y) ∈ ℝ² : x ≥ 0}'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-ev', contexte: 'liste-1' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['nul'] }, { si: { choix: 3 }, hypotheses: ['operations'] }, { si: { choix: 1 }, hypotheses: ['operations'] }],
      retourJuste: 'Oui : somme et produit par un réel d’un polynôme sont des polynômes.',
      retourFaux: 'ℤ : $\\frac{1}{2} × 1$ n’est pas entier. x + y = 1 : pas de vecteur nul. x ≥ 0 : (−1)·(1 ; 0) en sort. Seuls les polynômes conviennent.',
    },
    {
      id: 'q-nul',
      accompagnement: { nouveauxCas: ['v-combinaison', 'v-nul'] },
      enonce: 'Dans l’espace vectoriel des fonctions de ℝ dans ℝ, quel est le vecteur nul ?',
      format: { kind: 'choix', choix: ['La fonction x ↦ 0', 'Le nombre 0', 'La fonction x ↦ x', 'Il n’y en a pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vecteur-nul', contexte: 'fonctions' } },
      retourJuste: 'Oui : c’est un élément de l’ensemble, donc une fonction.',
      retourFaux: 'Les vecteurs sont ici des fonctions : le vecteur nul est la fonction nulle x ↦ 0, qui vérifie f + 0 = f.',
    },
    {
      id: 'q-combinaison',
      accompagnement: { nouveauxCas: ['v-pb-nul', 'v-combinaison'] },
      enonce: 'Dans ℝ³, u = (1 ; 2 ; −1) et v = (0 ; 1 ; 3). Quelle est la troisième coordonnée de 2u − 3v ?',
      format: { kind: 'nombre', attendu: '-11' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'R3' } },
      retourJuste: 'Oui : 2 × (−1) − 3 × 3 = −11.',
      retourFaux: 'On calcule coordonnée par coordonnée : 2 × (−1) − 3 × 3 = −2 − 9 = −11.',
    },
    {
      id: 'q-fonctions',
      accompagnement: { nouveauxCas: ['v-pb-nul', 'v-fonctions'] },
      enonce: 'Dans l’espace des polynômes, P = 3X² − X + 2. Quel est le coefficient de X dans −2P + X² ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'polynomes' } },
      retourJuste: 'Oui : −2P + X² = −5X² + 2X − 4.',
      retourFaux: '−2P = −6X² + 2X − 4, puis on ajoute X² : −5X² + 2X − 4. Le coefficient de X est 2.',
    },
    {
      id: 'q-pb-nul',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-somme', 'v-pb-nul'] },
      enonce: 'A est-il un espace vectoriel ?',
      format: { kind: 'choix', choix: ['Non : (0 ; 0) n’est pas dans A, car 0 ≠ 2 × 0 + 1', 'Oui : c’est une droite', 'Oui : A contient une infinité de points', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-ev', contexte: 'A' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nul'] }, { si: { choix: 2 }, hypotheses: ['nul'] }],
      retourJuste: 'Oui : une droite qui ne passe pas par l’origine.',
      retourFaux: 'Le vecteur nul (0 ; 0) ne vérifie pas y = 2x + 1. A n’est donc pas un espace vectoriel.',
    },
    {
      id: 'q-pb-somme',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-nul', 'v-combinaison'] },
      enonce: 'u = (0 ; 1) et v = (1 ; 3) sont dans A. Quelle est la deuxième coordonnée de u + v ? (Compare avec 2x + 1.)',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'A' } },
      retourJuste: 'Oui : u + v = (1 ; 4), et 2 × 1 + 1 = 3 ≠ 4 : u + v n’est pas dans A.',
      retourFaux: 'u + v = (0 + 1 ; 1 + 3) = (1 ; 4). Comme 2 × 1 + 1 = 3 ≠ 4, la somme sort de A.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-exemples', 't-operations'] },
      enonce: 'Laquelle de ces règles fait partie de la définition d’un espace vectoriel ?',
      format: { kind: 'choix', choix: ['$1 · u = u$ pour tout vecteur u', '$u × v = v × u$ pour tous vecteurs u et v', 'tout vecteur a une longueur positive', '$u^2 = u$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-ev', contexte: 'axiomes' } },
      retourJuste: 'Oui.',
      retourFaux: 'On ne multiplie pas deux vecteurs entre eux dans la définition. $1 · u = u$ est l’une des règles.',
    },
    {
      id: 'v-exemples',
      accompagnement: { nouveauxCas: ['v-nul', 't-nul'] },
      enonce: 'Lequel de ces ensembles, muni des opérations habituelles, est un espace vectoriel réel ?',
      format: { kind: 'choix', choix: ['ℝ³', '{(x ; y ; z) ∈ ℝ³ : z = 1}', '{(x ; y) ∈ ℝ² : x ≥ 0 et y ≥ 0}', 'ℕ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-ev', contexte: 'liste-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nul'] }, { si: { choix: 2 }, hypotheses: ['operations'] }, { si: { choix: 3 }, hypotheses: ['operations'] }],
      retourJuste: 'Oui.',
      retourFaux: 'z = 1 : pas de vecteur nul. x ≥ 0 et y ≥ 0 : un réel négatif en fait sortir. ℕ : idem. ℝ³ convient.',
    },
    {
      id: 'v-nul',
      accompagnement: { nouveauxCas: ['v-combinaison', 't-nul'] },
      enonce: 'Dans l’espace vectoriel des suites réelles, quel est le vecteur nul ?',
      format: { kind: 'choix', choix: ['La suite dont tous les termes valent 0', 'Le nombre 0', 'La suite (n)', 'Il n’y en a pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vecteur-nul', contexte: 'suites' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les vecteurs sont des suites : le vecteur nul est la suite nulle (0, 0, 0, …).',
    },
    {
      id: 'v-combinaison',
      accompagnement: { nouveauxCas: ['v-pb-nul', 't-operations'] },
      enonce: 'Dans ℝ³, u = (2 ; −1 ; 4) et v = (1 ; 3 ; −2). Quelle est la deuxième coordonnée de 3u + 2v ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'R3-bis' } },
      retourJuste: 'Oui : −3 + 6 = 3.',
      retourFaux: '3 × (−1) + 2 × 3 = −3 + 6 = 3.',
    },
    {
      id: 'v-fonctions',
      accompagnement: { nouveauxCas: ['v-pb-nul', 't-nul'] },
      enonce: 'Dans l’espace des fonctions, $f(x) = x^2 + 1$ et $g(x) = 2x − 3$. Calcule $(2f − g)(1)$.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'fonctions' } },
      retourJuste: 'Oui : 2 × 2 − (−1) = 5.',
      retourFaux: '$f(1) = 2$ et $g(1) = −1$ : $(2f − g)(1) = 4 + 1 = 5$.',
    },
    {
      id: 'v-pb-nul',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-somme', 't-operations'] },
      enonce: 'B est-il un espace vectoriel ?',
      format: { kind: 'choix', choix: ['Non : (1 ; 0) est dans B, mais (−1)·(1 ; 0) = (−1 ; 0) n’y est pas', 'Oui : il contient (0 ; 0) et la somme de deux éléments de B reste dans B', 'Non : il ne contient pas (0 ; 0)', 'Oui : c’est un demi-plan'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-ev', contexte: 'B' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['operations'] }, { si: { choix: 3 }, hypotheses: ['operations'] }],
      retourJuste: 'Oui : un réel négatif fait sortir de B.',
      retourFaux: 'B contient (0 ; 0) et est stable par addition, mais pas par multiplication par −1 : ce n’est pas un espace vectoriel.',
    },
    {
      id: 'v-pb-somme',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-nul', 't-operations'] },
      enonce: 'u = (1 ; 2) et v = (3 ; −5) sont dans B. Quelle est la première coordonnée de −2u + v ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-lineaire', contexte: 'B' } },
      retourJuste: 'Oui : −2 + 3 = 1.',
      retourFaux: '−2 × 1 + 3 = 1. (Ici le résultat est dans B, mais −2u seul n’y est pas.)',
    },

    // ─── Transferts ───
    {
      id: 't-nul',
      enonce: '{(x ; y ; z) ∈ ℝ³ : x + y + z = 3} est-il un espace vectoriel (opérations habituelles) ?',
      format: { kind: 'choix', choix: ['Non : il ne contient pas (0 ; 0 ; 0)', 'Oui : c’est un plan'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-ev', contexte: 'plan-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nul'] }],
      retourJuste: 'Oui : 0 + 0 + 0 ≠ 3.',
      retourFaux: '(0 ; 0 ; 0) donne 0 ≠ 3 : pas de vecteur nul, donc pas d’espace vectoriel (plan qui ne passe pas par l’origine).',
    },
    {
      id: 't-operations',
      enonce: 'L’ensemble des fonctions positives sur ℝ est-il un espace vectoriel (opérations habituelles) ?',
      format: { kind: 'choix', choix: ['Non : (−1) × (x ↦ 1) n’est pas positive', 'Oui : la somme de deux fonctions positives est positive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-ev', contexte: 'fonctions-positives' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['operations'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La stabilité par addition ne suffit pas : multiplier par −1 donne une fonction négative.',
    },

    // ─── Sondes ───
    {
      id: 's-nul',
      enonce: 'Un espace vectoriel contient-il toujours le vecteur nul ?',
      format: { kind: 'choix', choix: ['Oui, toujours', 'Pas forcément'], bonne: 0 },
      sonde: { hypothese: 'nul', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : $0 · u = 0$.',
      retourFaux: 'Oui : $0 · u$ est le vecteur nul, et il doit rester dans l’ensemble.',
    },
    {
      id: 's-operations',
      enonce: 'Pour qu’un ensemble soit un espace vectoriel, λu doit y rester pour :',
      format: { kind: 'choix', choix: ['tout réel λ, même négatif', 'tout réel λ positif seulement'], bonne: 0 },
      sonde: { hypothese: 'operations', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Pour tout réel λ, y compris les négatifs.',
    },
  ],
};
