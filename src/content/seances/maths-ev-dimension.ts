import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Dimension » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La dimension est le nombre de vecteurs d’une base ; elle se lit en
 * écrivant le vecteur général avec des paramètres libres. Conséquences : plus de n vecteurs sont liés, moins
 * de n n’engendrent pas.
 * Erreurs suivies : donner la dimension de l’espace ambiant (nombre de coordonnées) à un sous-espace ; oublier le
 * polynôme constant dans la dimension des polynômes de degré au plus n.
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_DIMENSION: Seance = {
  id: 'seance-maths-ev-dimension',
  titre: 'La dimension d’un espace vectoriel',
  subjectId: 'maths',
  objectif: 'Déterminer la dimension d’un espace ou d’un sous-espace en trouvant une base, et utiliser la dimension pour conclure sur une famille.',
  objectifs: [
    'Savoir ce qu’est la dimension.',
    'Trouver la dimension d’un sous-espace en trouvant une base.',
    'Utiliser la dimension pour conclure sur une famille.',
  ],
  chapterId: 'espaces-vectoriels',
  notions: ['espace-vectoriel'],
  competencyId: 'maths.ev.base',
  sousChapitre: 'maths/espaces-vectoriels/dimension',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-trop': ['v-trop'],
    'q-plan': ['v-plan'],
    'q-polynomes': ['v-polynomes'],
    'q-droite': ['v-droite'],
    'q-parametres': ['v-parametres'],
    'q-pb-dim': ['v-pb-dim'],
    'q-pb-famille': ['v-pb-famille'],
  },
  limite: 'La séance vérifie la dimension trouvée ; la justification complète (base explicite, liberté) s’écrit sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-trop' },
    { kind: 'explication', id: 'e-sous-espace' },
    { kind: 'question', id: 'q-plan' },
    { kind: 'question', id: 'q-polynomes' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-droite' },
    { kind: 'question', id: 'q-parametres' },
    { kind: 'question', id: 'q-pb-dim' },
    { kind: 'question', id: 'q-pb-famille' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-h', titre: 'L’hyperplan H', texte: 'Dans ℝ⁴, H = {(x ; y ; z ; t) : x + y + z + t = 0}. On admet que H est un sous-espace vectoriel de ℝ⁴.' },
    { id: 'c-k', titre: 'Le sous-espace K', texte: 'Dans ℝ⁴, K = {(x ; y ; z ; t) : x = y et z = t}. On admet que K est un sous-espace vectoriel de ℝ⁴.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Le nombre de vecteurs d’une base',
      approches: [
        {
          titre: 'La définition, et ce qu’elle mesure',
          texte: 'Toutes les bases d’un espace E ont le même nombre de vecteurs : c’est la dimension de E, notée dim E.\ndim ℝ² = 2, dim ℝ³ = 3, dim ℝⁿ = n. Les polynômes de degré au plus 2 ont pour base (1, X, X²) : dimension 3.\n\nElle compte les « directions indépendantes », pas les coordonnées : une droite de ℝ³ est de dimension 1, un plan de dimension 2.\n\nConséquences si dim E = n : plus de n vecteurs sont toujours liés ; n vecteurs libres forment une base.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La dimension, c’est le nombre de « réglages » indépendants pour se déplacer : 1 sur une droite (avancer), 2 sur un plan (avancer, aller de côté), 3 dans l’espace.',
        },
      ],
      exemple: { enonce: 'Dans ℝ³, 4 vecteurs peuvent-ils être libres ?', etapes: ['dim ℝ³ = 3 : une base a 3 vecteurs.', 'Avec 4 vecteurs, il y en a forcément un « en trop ».', 'Non : 4 vecteurs de ℝ³ sont toujours liés.'] },
    },
    {
      id: 'e-sous-espace',
      titre: 'Dimension d’un sous-espace',
      approches: [
        {
          titre: 'Compter les paramètres libres',
          texte: 'Pour F = {(x ; y ; z) : x + y − z = 0} :\n1. On résout : z = x + y.\n2. On écrit le vecteur général : (x ; y ; x + y) = x(1 ; 0 ; 1) + y(0 ; 1 ; 1).\n3. Ces deux vecteurs sont libres : c’est une base de F.\n4. On compte : dim F = 2 (un plan), même si ses vecteurs ont 3 coordonnées.\n\nRepère : dans ℝⁿ, chaque équation indépendante fait perdre 1 à la dimension.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On compte combien d’inconnues restent libres une fois les équations résolues : c’est la dimension.',
        },
      ],
      exemple: { enonce: 'dim de {(x ; y ; z) : x + 2y − z = 0 et x − y = 0} ?', etapes: ['Deuxième équation : x = y.', 'Première : z = x + 2y = 3y.', '(x ; y ; z) = y(1 ; 1 ; 3) : une seule inconnue libre.', 'Dimension 1 : c’est une droite.'] },
    },
    {
      id: 'e-calculer',
      titre: 'Avec des paramètres donnés',
      approches: [
        {
          titre: 'Lire une famille génératrice',
          texte: 'Quand le sous-espace est donné avec des paramètres, on sépare les paramètres :\n(a + b ; a ; b ; a − b) = a(1 ; 1 ; 0 ; 1) + b(1 ; 0 ; 1 ; −1).\n\nOn vérifie que ces vecteurs sont libres (ici, non colinéaires), puis on compte : dimension 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Chaque paramètre indépendant donne une direction. Deux paramètres, deux directions, dimension 2, à condition qu’aucune direction ne soit « en trop ».',
        },
      ],
      exemple: { enonce: 'dim de H = {x + y + z + t = 0} dans ℝ⁴ ?', etapes: ['t = −x − y − z : trois inconnues restent libres.', 'Base : (1 ; 0 ; 0 ; −1), (0 ; 1 ; 0 ; −1), (0 ; 0 ; 1 ; −1).', 'dim H = 3 (une équation dans ℝ⁴ : 4 − 1).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Paramétrer, extraire une famille génératrice, vérifier qu’elle est libre, compter.',
        },
        {
          titre: 'Les repères',
          texte: 'Sous-espace de ℝⁿ défini par une équation non nulle : dimension n − 1. Polynômes de degré au plus n : dimension n + 1.',
        },
      ],
      exemple: { enonce: 'dim H, avec H = {x + y + z + t = 0} dans ℝ⁴ ?', etapes: ['t = −x − y − z : trois paramètres libres.', 'Base : (1 ; 0 ; 0 ; −1), (0 ; 1 ; 0 ; −1), (0 ; 0 ; 1 ; −1).', 'dim H = 3.'] },
    },
    {
      id: 'x-ambiant',
      titre: 'Coordonnées et dimension',
      approches: [
        {
          titre: 'Ne pas compter les coordonnées',
          texte: 'Les vecteurs du plan F = {x + y − z = 0} ont 3 coordonnées, mais F n’a que 2 directions indépendantes : dim F = 2.\n\nLe nombre de coordonnées est la dimension de l’espace qui CONTIENT F, pas celle de F.',
        },
        {
          titre: 'Compter les paramètres',
          texte: 'Après résolution, on compte les inconnues restées libres : ici x et y (z = x + y). Deux paramètres, deux vecteurs de base.',
        },
      ],
      exemple: { enonce: 'La droite engendrée par (1 ; 2 ; 3) dans ℝ³ ?', etapes: ['Ses vecteurs sont les t(1 ; 2 ; 3).', 'Un seul paramètre : dimension 1.'] },
    },
    {
      id: 'x-polynomes',
      titre: 'Ne pas oublier les constantes',
      approches: [
        {
          titre: 'Écrire la base',
          texte: 'Un polynôme de degré au plus 2 s’écrit a + bX + cX² : trois coefficients, base (1, X, X²). La dimension est 3, pas 2.',
        },
        {
          titre: 'La règle',
          texte: 'Polynômes de degré au plus n : base (1, X, …, Xⁿ), soit n + 1 vecteurs. Le « 1 » compte.',
        },
      ],
      exemple: { enonce: 'Polynômes de degré au plus 3 ?', etapes: ['a + bX + cX² + dX³ : quatre coefficients.', 'Dimension 4.'] },
    },
  ],

  hypotheses: [
    { id: 'ambiant', erreurId: 'maths.ev.dimension-espace-ambiant', libelle: 'tu as peut-être compté les coordonnées au lieu des directions indépendantes', sondes: ['s-ambiant'], explication: 'x-ambiant', transferts: ['t-ambiant'] },
    { id: 'polynomes', erreurId: 'maths.ev.dimension-polynomes-degre', libelle: 'tu as peut-être oublié le polynôme constant 1 dans la base', sondes: ['s-polynomes'], explication: 'x-polynomes', transferts: ['t-polynomes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-trop', 'v-definition'] },
      enonce: 'La dimension d’un espace vectoriel E est :',
      format: { kind: 'choix', choix: ['le nombre de vecteurs d’une base de E', 'le nombre de coordonnées des vecteurs de E', 'le nombre de vecteurs de E', 'le nombre d’équations qui définissent E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-dimension', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ambiant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi le nombre de coordonnées : un plan de ℝ³ a des vecteurs à 3 coordonnées, mais il est de dimension 2.' },
        { si: { choix: 2 }, texte: 'Tu as choisi le nombre de vecteurs de E : il y en a une infinité. On compte les vecteurs d’une BASE.' },
        { si: { choix: 3 }, texte: 'Tu as choisi le nombre d’équations : c’est l’inverse, chaque équation fait PERDRE une dimension.' },
      ],
      retourJuste: 'Oui : et toutes les bases en ont le même nombre.',
      retourFaux: 'La dimension est le nombre de vecteurs d’une base (toutes les bases en ont le même). Un plan de ℝ³ a des vecteurs à 3 coordonnées mais il est de dimension 2.',
    },
    {
      id: 'q-trop',
      accompagnement: { nouveauxCas: ['v-plan', 'v-trop'] },
      enonce: 'Dans un espace de dimension 3, une famille de 4 vecteurs est :',
      format: { kind: 'choix', choix: ['toujours liée', 'toujours une base', 'toujours libre', 'libre ou liée selon les vecteurs'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'consequences-dimension', contexte: 'trop' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « une base » : une base de ℝ³ a exactement 3 vecteurs.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « libre » : 4 directions indépendantes ne tiennent pas dans un espace de dimension 3.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « selon les vecteurs » : ici, c’est toujours lié, quels que soient les 4 vecteurs.' },
      ],
      retourJuste: 'Oui : plus de n vecteurs en dimension n sont liés.',
      retourFaux: 'En dimension 3, une famille libre a au plus 3 vecteurs : 4 vecteurs sont toujours liés.',
    },
    {
      id: 'q-plan',
      accompagnement: { nouveauxCas: ['v-polynomes', 'v-plan'] },
      enonce: 'Quelle est la dimension de F = {(x ; y ; z) ∈ ℝ³ : x + y − z = 0} ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-sev', contexte: 'plan-F' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : base (1 ; 0 ; 1), (0 ; 1 ; 1).',
      retourFaux: 'z = x + y : (x ; y ; z) = x(1 ; 0 ; 1) + y(0 ; 1 ; 1). Deux vecteurs libres : dim F = 2 (c’est un plan).',
    },
    {
      id: 'q-polynomes',
      accompagnement: { nouveauxCas: ['v-droite', 'v-polynomes'] },
      enonce: 'Quelle est la dimension de l’espace des polynômes de degré au plus 2 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-polynomes', contexte: 'degre-2' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['polynomes'] }],
      retourJuste: 'Oui : base (1, X, X²).',
      retourFaux: 'a + bX + cX² : base (1, X, X²), trois vecteurs. La dimension est 3.',
    },
    {
      id: 'q-droite',
      accompagnement: { nouveauxCas: ['v-parametres', 'v-droite'] },
      enonce: 'Quelle est la dimension de {(x ; y ; z) ∈ ℝ³ : x + 2y − z = 0 et x − y = 0} ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-dimension', contexte: 'deux-equations' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : c’est la droite engendrée par (1 ; 1 ; 3).',
      retourFaux: 'x = y et z = x + 2y = 3y : (x ; y ; z) = y(1 ; 1 ; 3). Un seul paramètre : dimension 1.',
    },
    {
      id: 'q-parametres',
      accompagnement: { nouveauxCas: ['v-pb-dim', 'v-parametres'] },
      enonce: 'Quelle est la dimension de F = {(a + b ; a ; b ; a − b) : a, b ∈ ℝ}, sous-espace de ℝ⁴ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametrage-dimension', contexte: 'R4' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : base (1 ; 1 ; 0 ; 1), (1 ; 0 ; 1 ; −1).',
      retourFaux: '(a + b ; a ; b ; a − b) = a(1 ; 1 ; 0 ; 1) + b(1 ; 0 ; 1 ; −1). Ces deux vecteurs ne sont pas colinéaires : dim F = 2.',
    },
    {
      id: 'q-pb-dim',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-droite', 'v-pb-dim'] },
      enonce: 'Quelle est la dimension de H ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'dimension-sev', contexte: 'H' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : t = −x − y − z, trois paramètres libres.',
      retourFaux: 't = −x − y − z : (x ; y ; z ; t) = x(1 ; 0 ; 0 ; −1) + y(0 ; 1 ; 0 ; −1) + z(0 ; 0 ; 1 ; −1). dim H = 3.',
    },
    {
      id: 'q-pb-famille',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-plan', 'v-pb-famille'] },
      enonce: 'On choisit 4 vecteurs dans H. Que peut-on dire de cette famille ?',
      format: { kind: 'choix', choix: ['Elle est liée, car dim H = 3', 'Elle est une base de H', 'Elle est une base de ℝ⁴', 'Elle est libre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'consequences-dimension', contexte: 'H' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : plus de 3 vecteurs dans un espace de dimension 3.',
      retourFaux: 'dim H = 3 : quatre vecteurs de H sont toujours liés. Ils ne peuvent pas engendrer ℝ⁴, puisqu’ils restent dans H.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-trop', 't-ambiant'] },
      enonce: 'E possède une base de 4 vecteurs. Alors :',
      format: { kind: 'choix', choix: ['toutes les bases de E ont 4 vecteurs', 'E a des vecteurs à 4 coordonnées', 'toute famille de 4 vecteurs de E est une base', 'E n’a qu’une seule base'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-dimension', contexte: 'bases' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : dim E = 4.',
      retourFaux: 'Toutes les bases ont le même nombre de vecteurs : dim E = 4. Une famille de 4 vecteurs n’est une base que si elle est libre.',
    },
    {
      id: 'v-trop',
      accompagnement: { nouveauxCas: ['v-plan', 't-polynomes'] },
      enonce: 'Dans un espace de dimension 3, une famille de 2 vecteurs :',
      format: { kind: 'choix', choix: ['n’engendre jamais l’espace', 'est toujours libre', 'est toujours une base', 'engendre toujours l’espace'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'consequences-dimension', contexte: 'pas-assez' } },
      retourJuste: 'Oui : il faut au moins 3 vecteurs pour engendrer.',
      retourFaux: 'Une famille génératrice d’un espace de dimension 3 a au moins 3 vecteurs : 2 vecteurs n’engendrent qu’un plan au plus.',
    },
    {
      id: 'v-plan',
      accompagnement: { nouveauxCas: ['v-polynomes', 't-ambiant'] },
      enonce: 'Quelle est la dimension de G = {(x ; y ; z) ∈ ℝ³ : x = 2y} ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-sev', contexte: 'plan-G' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : base (2 ; 1 ; 0), (0 ; 0 ; 1).',
      retourFaux: '(2y ; y ; z) = y(2 ; 1 ; 0) + z(0 ; 0 ; 1) : deux paramètres libres, dim G = 2.',
    },
    {
      id: 'v-polynomes',
      accompagnement: { nouveauxCas: ['v-droite', 't-polynomes'] },
      enonce: 'Quelle est la dimension de l’espace des polynômes de degré au plus 3 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-polynomes', contexte: 'degre-3' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['polynomes'] }],
      retourJuste: 'Oui : base (1, X, X², X³).',
      retourFaux: 'a + bX + cX² + dX³ : quatre coefficients, base (1, X, X², X³). La dimension est 4.',
    },
    {
      id: 'v-droite',
      accompagnement: { nouveauxCas: ['v-parametres', 't-ambiant'] },
      enonce: 'Quelle est la dimension de {(x ; y ; z) ∈ ℝ³ : x + y = 0 et y − z = 0} ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-dimension', contexte: 'deux-equations-bis' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : la droite engendrée par (−1 ; 1 ; 1).',
      retourFaux: 'x = −y et z = y : (x ; y ; z) = y(−1 ; 1 ; 1). Dimension 1.',
    },
    {
      id: 'v-parametres',
      accompagnement: { nouveauxCas: ['v-pb-dim', 't-polynomes'] },
      enonce: 'Quelle est la dimension de F = {(a ; 2a ; a + b ; b) : a, b ∈ ℝ}, sous-espace de ℝ⁴ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametrage-dimension', contexte: 'R4-bis' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : base (1 ; 2 ; 1 ; 0), (0 ; 0 ; 1 ; 1).',
      retourFaux: '(a ; 2a ; a + b ; b) = a(1 ; 2 ; 1 ; 0) + b(0 ; 0 ; 1 ; 1), deux vecteurs non colinéaires : dimension 2.',
    },
    {
      id: 'v-pb-dim',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-droite', 't-ambiant'] },
      enonce: 'Quelle est la dimension de K ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'dimension-sev', contexte: 'K' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui : base (1 ; 1 ; 0 ; 0), (0 ; 0 ; 1 ; 1).',
      retourFaux: '(x ; x ; z ; z) = x(1 ; 1 ; 0 ; 0) + z(0 ; 0 ; 1 ; 1) : deux paramètres, dim K = 2.',
    },
    {
      id: 'v-pb-famille',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-polynomes', 't-ambiant'] },
      enonce: 'On choisit 3 vecteurs dans K. Que peut-on dire de cette famille ?',
      format: { kind: 'choix', choix: ['Elle est liée, car dim K = 2', 'Elle est une base de K', 'Elle est libre', 'Elle engendre ℝ⁴'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'consequences-dimension', contexte: 'K' } },
      retourJuste: 'Oui.',
      retourFaux: 'dim K = 2 : trois vecteurs de K sont toujours liés.',
    },

    // ─── Transferts ───
    {
      id: 't-ambiant',
      enonce: 'Quelle est la dimension de la droite de ℝ³ engendrée par (1 ; 2 ; 3) ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-sev', contexte: 'droite-engendree' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ambiant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Ses vecteurs sont les t(1 ; 2 ; 3) : un seul paramètre, dimension 1.',
    },
    {
      id: 't-polynomes',
      enonce: 'Quelle est la dimension de l’espace des polynômes de degré au plus 1 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dimension-polynomes', contexte: 'degre-1' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['polynomes'] }],
      retourJuste: 'Oui : base (1, X).',
      retourFaux: 'a + bX : base (1, X), dimension 2.',
    },

    // ─── Sondes ───
    {
      id: 's-ambiant',
      enonce: 'Un plan passant par l’origine dans ℝ³ est-il de dimension 3 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'ambiant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il est de dimension 2.',
      retourFaux: 'Non : un plan a deux directions indépendantes, il est de dimension 2.',
    },
    {
      id: 's-polynomes',
      enonce: 'Combien de vecteurs compte la famille (1, X, X²) ?',
      format: { kind: 'nombre', attendu: '3' },
      sonde: { hypothese: 'polynomes', pour: [{ valeur: '2' }] },
      retourJuste: 'Oui : 1, X et X².',
      retourFaux: 'Trois : 1, X et X².',
    },
  ],
};
