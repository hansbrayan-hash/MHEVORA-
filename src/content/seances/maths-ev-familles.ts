import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Familles libres, génératrices, bases » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Trois notions distinctes : libre (seule la combinaison nulle donne 0),
 * génératrice (tout vecteur est combinaison), base (les deux à la fois, coordonnées uniques).
 * Les trois notions sont traitées distinctement (exigence du propriétaire, 15 décembre 2026) : une explication
 * et des questions pour chacune, dans cet ordre.
 * Erreurs suivies : confondre libre et génératrice ; croire que n vecteurs de ℝⁿ forment toujours une base.
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_FAMILLES: Seance = {
  id: 'seance-maths-ev-familles',
  titre: 'Familles libres, génératrices et bases',
  subjectId: 'maths',
  objectif: 'Distinguer famille libre, famille génératrice et base, le démontrer sur des vecteurs de ℝ² ou ℝ³, et calculer des coordonnées dans une base.',
  chapterId: 'espaces-vectoriels',
  notions: ['espace-vectoriel'],
  competencyId: 'maths.ev.base',
  sousChapitre: 'maths/espaces-vectoriels/familles-libres-generatrices-bases',
  review: 'pending',
  variantes: {
    'q-libre': ['v-libre'],
    'q-generatrice': ['v-generatrice'],
    'q-base': ['v-base'],
    'q-classer': ['v-classer'],
    'q-cardinal': ['v-cardinal'],
    'q-parametre': ['v-parametre'],
    'q-coordonnees': ['v-coordonnees'],
    'q-pb-base': ['v-pb-base'],
    'q-pb-coord': ['v-pb-coord'],
  },
  limite: 'La rédaction complète de la preuve (système, conclusion) se fait sur papier ; la séance vérifie les étapes et les résultats.',

  deroule: [
    { kind: 'explication', id: 'e-libre' },
    { kind: 'question', id: 'q-libre' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-parametre' },
    { kind: 'explication', id: 'e-generatrice' },
    { kind: 'question', id: 'q-generatrice' },
    { kind: 'explication', id: 'e-base' },
    { kind: 'question', id: 'q-base' },
    { kind: 'question', id: 'q-cardinal' },
    { kind: 'question', id: 'q-coordonnees' },
    { kind: 'question', id: 'q-pb-base' },
    { kind: 'question', id: 'q-pb-coord' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-uvw', titre: 'Une famille de ℝ³', texte: 'Dans ℝ³ : u = (1 ; 1 ; 0), v = (0 ; 1 ; 1), w = (1 ; 0 ; 1).' },
    { id: 'c-abc', titre: 'Une autre famille de ℝ³', texte: 'Dans ℝ³ : a = (1 ; 0 ; 0), b = (1 ; 1 ; 0), c = (1 ; 1 ; 1).' },
  ],

  explications: [
    {
      id: 'e-libre',
      titre: '1. Famille libre',
      approches: [
        {
          titre: 'La définition',
          texte: 'La famille $(u_1, …, u_p)$ est LIBRE si la seule façon d’obtenir le vecteur nul est de prendre tous les coefficients nuls :\nsi $λ_1u_1 + … + λ_pu_p = 0$, alors $λ_1 = … = λ_p = 0$.\n\nSinon, elle est LIÉE : l’un des vecteurs s’écrit avec les autres. Libre veut dire : « pas de vecteur en trop ».\n\nDans ℝ², un calcul rapide : (a ; b) et (c ; d) sont liés si et seulement si ad − bc = 0 (ils sont colinéaires). Et trois vecteurs de ℝ² sont toujours liés.',
        },
        {
          titre: 'L’idée, simplement',
          texte: 'Une famille est libre quand AUCUN de ses vecteurs ne peut s’écrire avec les autres. Chacun apporte une direction nouvelle.\n\nu = (1 ; 0) et v = (0 ; 1) : impossible d’écrire v avec u seul. La famille est libre.\n\nu = (1 ; 2) et w = (2 ; 4) : w = 2u, w n’apporte rien de nouveau, il est « en trop ». La famille est liée.',
        },
        {
          titre: 'Deux vecteurs de ℝ² : un calcul rapide',
          texte: '(a ; b) et (c ; d) sont liés si et seulement si ad − bc = 0 : ils sont alors colinéaires.\n\nTrois vecteurs de ℝ² sont toujours liés.',
        },
      ],
      exemple: { enonce: 'Pour quelle valeur de k la famille ((1 ; k), (2 ; 6)) est-elle liée ?', etapes: ['1 × 6 − k × 2 = 0.', '6 − 2k = 0, donc k = 3.', 'Alors (2 ; 6) = 2·(1 ; 3).'] },
    },
    {
      id: 'e-generatrice',
      titre: '2. Famille génératrice',
      approches: [
        {
          titre: 'La définition',
          texte: '$(u_1, …, u_p)$ ENGENDRE E si tout vecteur de E est une combinaison des $u_i$.\n\nGénératrice veut dire : « assez de vecteurs pour tout atteindre ».',
        },
        {
          titre: 'Différent de libre',
          texte: '(1 ; 0 ; 0) et (0 ; 1 ; 0) sont libres, mais leurs combinaisons ont toutes z = 0 : elles engendrent le plan z = 0, pas ℝ³.\n\n(1 ; 0), (0 ; 1), (1 ; 1) engendrent ℝ², mais sont liées.',
        },
      ],
      exemple: { enonce: '(1 ; 1) et (1 ; −1) engendrent-ils ℝ² ?', etapes: ['On cherche α, β avec α(1 ; 1) + β(1 ; −1) = (x ; y).', 'α + β = x et α − β = y : α = (x + y)/2, β = (x − y)/2.', 'Une solution existe pour tout (x ; y) : oui.'] },
    },
    {
      id: 'e-base',
      titre: '3. Base et coordonnées',
      approches: [
        {
          titre: 'La définition, et comment calculer',
          texte: 'Une BASE est une famille libre ET génératrice. Tout vecteur s’y écrit alors de façon UNIQUE : ses coefficients sont ses coordonnées.\n\nEn dimension n, une famille libre de n vecteurs est automatiquement une base.\n\nCalculer des coordonnées : dans la base ((1 ; 1), (1 ; −1)), on cherche (α ; β) tels que α(1 ; 1) + β(1 ; −1) = (3 ; 5). On résout α + β = 3 et α − β = 5 : α = 4, β = −1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une base, c’est un jeu de « briques » : assez pour tout construire (génératrice), et pas une de trop (libre). Les coordonnées disent combien de chaque brique il faut.',
        },
      ],
      exemple: { enonce: '(1 ; 2 ; 0), (2 ; 4 ; 0), (0 ; 0 ; 1) : base de ℝ³ ?', etapes: ['Il y a 3 vecteurs, comme la dimension de ℝ³ : c’est bien le bon nombre.', 'Mais (2 ; 4 ; 0) = 2·(1 ; 2 ; 0) : la famille est liée.', 'Ce n’est donc pas une base.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Libre : on pose une combinaison nulle et on montre que tous les coefficients sont nuls.\n\nEn dimension n, une famille libre de n vecteurs est une base : il reste à compter.',
        },
        {
          titre: 'Les pièges',
          texte: 'Libre ne veut pas dire génératrice. Et n vecteurs de ℝⁿ ne forment une base que s’ils sont libres.',
        },
      ],
      exemple: { enonce: 'u = (1 ; 1 ; 0), v = (0 ; 1 ; 1), w = (1 ; 0 ; 1) : base de ℝ³ ?', etapes: ['au + bv + cw = 0 : a + c = 0, a + b = 0, b + c = 0.', 'c = −a, b = −a, puis −2a = 0 : a = b = c = 0.', 'Libre, 3 vecteurs, dim ℝ³ = 3 : base.'] },
    },
    {
      id: 'x-libre-generatrice',
      titre: 'Libre n’est pas génératrice',
      approches: [
        {
          titre: 'Contre-exemple',
          texte: '(1 ; 0 ; 0) et (0 ; 1 ; 0) sont libres. Mais toute combinaison a sa troisième coordonnée nulle : (0 ; 0 ; 1) n’en est pas une. Elles n’engendrent pas ℝ³.',
        },
        {
          titre: 'Et l’inverse',
          texte: '(1 ; 0), (0 ; 1), (1 ; 1) engendrent ℝ², mais (1 ; 1) = (1 ; 0) + (0 ; 1) : la famille est liée.\n\nUne base doit vérifier LES DEUX propriétés.',
        },
      ],
      exemple: { enonce: '(1 ; 2 ; 3) et (0 ; 1 ; 1) : base de ℝ³ ?', etapes: ['Libres : non colinéaires.', 'Deux vecteurs engendrent au plus un plan.', 'Pas génératrice de ℝ³, donc pas une base.'] },
    },
    {
      id: 'x-cardinal',
      titre: 'Compter ne suffit pas',
      approches: [
        {
          titre: 'Le bon nombre, mais liés',
          texte: '(1 ; 2 ; 0), (2 ; 4 ; 0), (0 ; 0 ; 1) : trois vecteurs dans ℝ³. Mais (2 ; 4 ; 0) = 2·(1 ; 2 ; 0) : la famille est liée. Ce n’est pas une base.',
        },
        {
          titre: 'Ce que dit la propriété',
          texte: 'En dimension n, il faut n vecteurs LIBRES (ou n vecteurs générateurs). Le nombre est nécessaire, mais il faut aussi prouver la liberté.',
        },
      ],
      exemple: { enonce: '(1 ; −1 ; 2), (−2 ; 2 ; −4), (0 ; 1 ; 1) ?', etapes: ['(−2 ; 2 ; −4) = −2·(1 ; −1 ; 2).', 'Liée : pas une base, malgré ses 3 vecteurs.'] },
    },
  ],

  hypotheses: [
    { id: 'libre-generatrice', erreurId: 'maths.ev.libre-confondue-generatrice', libelle: 'tu as peut-être confondu famille libre et famille génératrice', sondes: ['s-libre-generatrice'], explication: 'x-libre-generatrice', transferts: ['t-libre-generatrice'] },
    { id: 'cardinal', erreurId: 'maths.ev.base-par-cardinal', libelle: 'tu as peut-être pensé que n vecteurs de ℝⁿ forment toujours une base', sondes: ['s-cardinal'], explication: 'x-cardinal', transferts: ['t-cardinal'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-libre',
      accompagnement: { nouveauxCas: ['v-base', 'v-libre'] },
      enonce: 'La famille $(u_1, …, u_p)$ est libre si :',
      format: { kind: 'choix', choix: ['si $λ_1u_1 + … + λ_pu_p = 0$, alors $λ_1 = … = λ_p = 0$', 'tout vecteur de E est une combinaison des $u_i$', 'aucun des $u_i$ n’est nul', 'elle contient autant de vecteurs que la dimension de E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-libre', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }, { si: { choix: 3 }, hypotheses: ['cardinal'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « tout vecteur de E est une combinaison des uᵢ » : c’est la définition d’une famille GÉNÉRATRICE, pas libre. Libre veut dire « pas de vecteur en trop », génératrice veut dire « assez de vecteurs pour tout fabriquer ».' },
        { si: { choix: 2 }, texte: 'Tu as choisi « aucun des uᵢ n’est nul » : cela ne suffit pas. (1 ; 2) et (2 ; 4) sont non nuls, mais (2 ; 4) = 2·(1 ; 2) : la famille est liée.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « autant de vecteurs que la dimension » : le nombre de vecteurs ne suffit pas. (1 ; 2) et (2 ; 4) sont deux vecteurs de ℝ², de dimension 2, et pourtant liés.' },
      ],
      retourJuste: 'Oui : seule la combinaison nulle donne le vecteur nul.',
      retourFaux: 'Libre : la seule combinaison égale à 0 est celle dont tous les coefficients sont nuls. « Tout vecteur est combinaison » définit une famille génératrice.',
    },
    {
      id: 'q-generatrice',
      accompagnement: { nouveauxCas: ['v-parametre', 'v-generatrice'] },
      enonce: 'Quel ensemble la famille (1 ; 0 ; 0), (0 ; 1 ; 0) engendre-t-elle ?',
      format: { kind: 'choix', choix: ['Le plan des vecteurs (x ; y ; 0)', 'Tout ℝ³, puisqu’elle est libre', 'La droite des vecteurs (x ; 0 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-generatrice', contexte: 'R3-plan' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « tout ℝ³, puisqu’elle est libre » : libre ne veut pas dire génératrice. Avec deux vecteurs de troisième coordonnée 0, on ne fabrique que des vecteurs (x ; y ; 0).' },
        { si: { choix: 2 }, texte: 'Tu as choisi la droite (x ; 0 ; 0) : tu as oublié le second vecteur (0 ; 1 ; 0). Avec les deux, on fabrique x(1 ; 0 ; 0) + y(0 ; 1 ; 0) = (x ; y ; 0).' },
      ],
      retourJuste: 'Oui : x(1 ; 0 ; 0) + y(0 ; 1 ; 0) = (x ; y ; 0).',
      retourFaux: 'Ses combinaisons sont x(1 ; 0 ; 0) + y(0 ; 1 ; 0) = (x ; y ; 0) : le plan z = 0. Libre ne veut pas dire génératrice de ℝ³.',
    },
    {
      id: 'q-base',
      accompagnement: { nouveauxCas: ['v-classer', 'v-base'] },
      enonce: 'Une base de E est une famille :',
      format: { kind: 'choix', choix: ['libre et génératrice de E', 'libre', 'génératrice de E', 'de vecteurs non nuls'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-base', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }, { si: { choix: 2 }, hypotheses: ['libre-generatrice'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « libre » seulement : il faut aussi qu’elle soit génératrice. (1 ; 0 ; 0) seul est libre, mais ne fabrique pas tout ℝ³.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « génératrice » seulement : il faut aussi qu’elle soit libre, sinon il y a un vecteur en trop et les coordonnées ne sont plus uniques.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « vecteurs non nuls » : cela ne suffit pas. Une base doit être libre ET génératrice.' },
      ],
      retourJuste: 'Oui : les deux propriétés à la fois.',
      retourFaux: 'Une base est libre ET génératrice. L’une des deux seulement ne suffit pas.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-cardinal', 'v-classer'] },
      enonce: 'Range chaque famille de vecteurs de ℝ² : libre ou liée.',
      format: {
        kind: 'classement',
        elements: ['(1 ; 2), (2 ; 4)', '(1 ; 0), (0 ; 1)', '(1 ; 1), (2 ; 3)', '(1 ; 0), (0 ; 1), (1 ; 1)', '(3 ; −6), (−1 ; 2)'],
        categories: [{ id: 'libre', label: 'Libre' }, { id: 'liee', label: 'Liée' }],
        attendu: ['liee', 'libre', 'libre', 'liee', 'liee'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-libre', contexte: 'R2' } },
      diagnostics: [{ si: { element: 3, categorie: 'libre' }, hypotheses: ['libre-generatrice'] }],
      retourJuste: 'Oui : colinéaires → liée ; trois vecteurs de ℝ² → toujours liée.',
      retourFaux: '(2 ; 4) = 2·(1 ; 2) et (3 ; −6) = −3·(−1 ; 2) : liées. Trois vecteurs de ℝ² sont toujours liés : (1 ; 1) = (1 ; 0) + (0 ; 1).',
    },
    {
      id: 'q-cardinal',
      accompagnement: { nouveauxCas: ['v-parametre', 'v-cardinal'] },
      enonce: 'La famille (1 ; 2 ; 0), (2 ; 4 ; 0), (0 ; 0 ; 1) est-elle une base de ℝ³ ?',
      format: { kind: 'choix', choix: ['Non : (2 ; 4 ; 0) = 2·(1 ; 2 ; 0), elle est liée', 'Oui : elle a 3 vecteurs et dim ℝ³ = 3', 'Oui : aucun vecteur n’est nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-base', contexte: 'R3-liee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cardinal'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui car il y a 3 vecteurs : le nombre est bon, mais il faut aussi que la famille soit libre. Or (2 ; 4 ; 0) = 2·(1 ; 2 ; 0) : un vecteur est en trop.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui car aucun vecteur n’est nul : cela ne suffit pas. (2 ; 4 ; 0) s’écrit avec (1 ; 2 ; 0), la famille est liée.' },
      ],
      retourJuste: 'Oui : le bon nombre de vecteurs ne suffit pas.',
      retourFaux: '(2 ; 4 ; 0) = 2·(1 ; 2 ; 0) : la famille est liée, donc ce n’est pas une base, malgré ses 3 vecteurs.',
    },
    {
      id: 'q-parametre',
      accompagnement: { nouveauxCas: ['v-coordonnees', 'v-parametre'] },
      enonce: 'Pour quelle valeur du réel k la famille ((1 ; k), (2 ; 6)) est-elle liée ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre-liee', contexte: 'R2-k' } },
      retourJuste: 'Oui : 1 × 6 − k × 2 = 0.',
      retourFaux: 'Liée si 1 × 6 − k × 2 = 0, soit 6 − 2k = 0 : k = 3. On a alors (2 ; 6) = 2·(1 ; 3).',
    },
    {
      id: 'q-coordonnees',
      accompagnement: { nouveauxCas: ['v-parametre', 'v-coordonnees'] },
      enonce: 'Dans la base ((1 ; 1), (1 ; −1)) de ℝ², le vecteur (3 ; 5) a pour coordonnées (α ; β). Donne α.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'R2' } },
      retourJuste: 'Oui : α = 4 et β = −1.',
      retourFaux: 'α(1 ; 1) + β(1 ; −1) = (3 ; 5) : α + β = 3 et α − β = 5. En additionnant : 2α = 8, α = 4 (et β = −1).',
    },
    {
      id: 'q-pb-base',
      contexte: 'c-uvw',
      accompagnement: { nouveauxCas: ['v-pb-coord', 'v-pb-base'] },
      enonce: 'On a montré que au + bv + cw = 0 entraîne a = b = c = 0. Que peut-on conclure ?',
      format: { kind: 'choix', choix: ['(u, v, w) est libre ; avec 3 vecteurs dans ℝ³, c’est une base', '(u, v, w) est libre, mais on ne sait rien de plus', '(u, v, w) engendre un plan de ℝ³'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclure-base', contexte: 'uvw' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « on ne sait rien de plus » : si. Dans ℝ³, de dimension 3, une famille libre de 3 vecteurs est automatiquement une base.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « un plan » : trois vecteurs libres dans ℝ³ ne restent pas dans un plan, ils engendrent tout ℝ³.' },
      ],
      retourJuste: 'Oui : en dimension 3, trois vecteurs libres forment une base.',
      retourFaux: 'La famille est libre. Comme dim ℝ³ = 3 et qu’elle compte 3 vecteurs, c’est une base : elle est aussi génératrice.',
    },
    {
      id: 'q-pb-coord',
      contexte: 'c-uvw',
      accompagnement: { nouveauxCas: ['v-parametre', 't-cardinal'] },
      enonce: 'On écrit (2 ; 3 ; 1) = au + bv + cw. Donne a.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'uvw' } },
      retourJuste: 'Oui : a = 2, b = 1, c = 0.',
      retourFaux: 'a + c = 2, a + b = 3, b + c = 1. En additionnant : a + b + c = 3, donc c = 0, a = 2, b = 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-libre',
      accompagnement: { nouveauxCas: ['v-base', 't-libre-generatrice'] },
      enonce: 'Deux vecteurs u et v forment une famille liée si et seulement si :',
      format: { kind: 'choix', choix: ['ils sont colinéaires', 'ils engendrent l’espace', 'ils sont orthogonaux', 'ils sont non nuls'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-libre', contexte: 'deux-vecteurs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }],
      retourJuste: 'Oui : l’un est un multiple de l’autre.',
      retourFaux: 'Deux vecteurs sont liés quand l’un est un multiple de l’autre : ils sont colinéaires.',
    },
    {
      id: 'v-generatrice',
      accompagnement: { nouveauxCas: ['v-parametre', 't-libre-generatrice'] },
      enonce: 'La famille (1 ; 1), (1 ; −1) engendre-t-elle ℝ² ?',
      format: { kind: 'choix', choix: ['Oui : (x ; y) = ((x + y)/2)·(1 ; 1) + ((x − y)/2)·(1 ; −1)', 'Non : il faudrait trois vecteurs', 'Non : seulement les vecteurs à coordonnées égales'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-generatrice', contexte: 'R2' } },
      retourJuste: 'Oui : on trouve des coefficients pour tout (x ; y).',
      retourFaux: 'α + β = x et α − β = y donnent α = (x + y)/2 et β = (x − y)/2 : tout vecteur de ℝ² est atteint.',
    },
    {
      id: 'v-base',
      accompagnement: { nouveauxCas: ['v-classer', 't-cardinal'] },
      enonce: 'Si $(e_1, …, e_n)$ est une base de E, tout vecteur de E s’écrit comme combinaison des $e_i$ :',
      format: { kind: 'choix', choix: ['de façon unique', 'd’au moins deux façons', 'pas forcément', 'seulement s’il est non nul'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-base', contexte: 'unicite' } },
      retourJuste: 'Oui : génératrice donne l’existence, libre donne l’unicité.',
      retourFaux: 'Génératrice : il existe une écriture. Libre : elle est unique. Ce sont les coordonnées du vecteur dans la base.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-cardinal', 't-libre-generatrice'] },
      enonce: 'Range chaque famille de ℝ³ : base de ℝ³, libre sans être une base, ou liée.',
      format: {
        kind: 'classement',
        elements: ['(1 ; 0 ; 0), (0 ; 1 ; 0)', '(1 ; 0 ; 0), (0 ; 1 ; 0), (0 ; 0 ; 1)', '(1 ; 1 ; 1), (2 ; 2 ; 2)', '(1 ; 0 ; 0), (0 ; 1 ; 0), (0 ; 0 ; 1), (1 ; 1 ; 1)'],
        categories: [{ id: 'base', label: 'Base' }, { id: 'libre', label: 'Libre, pas une base' }, { id: 'liee', label: 'Liée' }],
        attendu: ['libre', 'base', 'liee', 'liee'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-libre', contexte: 'R3' } },
      diagnostics: [{ si: { element: 0, categorie: 'base' }, hypotheses: ['libre-generatrice'] }, { si: { element: 3, categorie: 'base' }, hypotheses: ['libre-generatrice'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Deux vecteurs libres n’engendrent qu’un plan : pas une base. Quatre vecteurs de ℝ³ sont toujours liés. (2 ; 2 ; 2) = 2·(1 ; 1 ; 1) : liée.',
    },
    {
      id: 'v-cardinal',
      accompagnement: { nouveauxCas: ['v-parametre', 't-libre-generatrice'] },
      enonce: 'La famille (1 ; −1 ; 2), (−2 ; 2 ; −4), (0 ; 1 ; 1) est-elle une base de ℝ³ ?',
      format: { kind: 'choix', choix: ['Non : (−2 ; 2 ; −4) = −2·(1 ; −1 ; 2)', 'Oui : 3 vecteurs dans ℝ³', 'Oui : les trois vecteurs sont distincts'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-base', contexte: 'R3-liee-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cardinal'] }],
      retourJuste: 'Oui : la famille est liée.',
      retourFaux: '(−2 ; 2 ; −4) = −2·(1 ; −1 ; 2) : liée, donc pas une base.',
    },
    {
      id: 'v-parametre',
      accompagnement: { nouveauxCas: ['v-coordonnees', 't-cardinal'] },
      enonce: 'Pour quelle valeur du réel m la famille ((m ; 2), (3 ; 1)) est-elle liée ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre-liee', contexte: 'R2-m' } },
      retourJuste: 'Oui : m × 1 − 2 × 3 = 0.',
      retourFaux: 'm × 1 − 2 × 3 = 0, donc m = 6. On a alors (6 ; 2) = 2·(3 ; 1).',
    },
    {
      id: 'v-coordonnees',
      accompagnement: { nouveauxCas: ['v-parametre', 't-libre-generatrice'] },
      enonce: 'Dans la base ((1 ; 2), (0 ; 1)) de ℝ², le vecteur (1 ; 7) a pour coordonnées (α ; β). Donne β.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'R2-bis' } },
      retourJuste: 'Oui : α = 1 et β = 5.',
      retourFaux: 'α(1 ; 2) + β(0 ; 1) = (1 ; 7) : α = 1, puis 2 + β = 7, β = 5.',
    },
    {
      id: 'v-pb-base',
      contexte: 'c-abc',
      accompagnement: { nouveauxCas: ['v-pb-coord', 't-cardinal'] },
      enonce: 'xa + yb + zc = 0 donne x + y + z = 0, y + z = 0 et z = 0. Que peut-on conclure ?',
      format: { kind: 'choix', choix: ['x = y = z = 0 : (a, b, c) est libre, donc une base de ℝ³', '(a, b, c) est libre, mais pas forcément génératrice', '(a, b, c) est liée'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclure-base', contexte: 'abc' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }],
      retourJuste: 'Oui : z = 0, puis y = 0, puis x = 0 ; 3 vecteurs libres en dimension 3.',
      retourFaux: 'De bas en haut : z = 0, y = 0, x = 0. La famille est libre ; avec 3 vecteurs dans ℝ³, c’est une base.',
    },
    {
      id: 'v-pb-coord',
      contexte: 'c-abc',
      accompagnement: { nouveauxCas: ['v-parametre', 'v-coordonnees'] },
      enonce: 'On écrit (4 ; 3 ; 2) = xa + yb + zc. Donne y.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'coordonnees', contexte: 'abc' } },
      retourJuste: 'Oui : z = 2, y = 1, x = 1.',
      retourFaux: 'x + y + z = 4, y + z = 3, z = 2 : donc y = 1 et x = 1.',
    },

    // ─── Transferts ───
    {
      id: 't-libre-generatrice',
      enonce: 'La famille (1 ; 2 ; 3), (0 ; 1 ; 1) est libre. Est-elle une base de ℝ³ ?',
      format: { kind: 'choix', choix: ['Non : deux vecteurs n’engendrent pas ℝ³', 'Oui : elle est libre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-base', contexte: 'deux-vecteurs-R3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-generatrice'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Libre ne suffit pas : deux vecteurs engendrent au plus un plan, il en faut trois pour ℝ³.',
    },
    {
      id: 't-cardinal',
      enonce: 'Trois vecteurs de ℝ³, dont deux sont colinéaires, forment-ils une base de ℝ³ ?',
      format: { kind: 'choix', choix: ['Non : la famille est liée', 'Oui : ils sont trois'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-base', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cardinal'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Deux vecteurs colinéaires rendent la famille liée : ce n’est pas une base.',
    },

    // ─── Sondes ───
    {
      id: 's-libre-generatrice',
      enonce: 'Une famille libre de vecteurs de ℝ³ engendre-t-elle toujours ℝ³ ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'libre-generatrice', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : (1 ; 0 ; 0) seul est libre et n’engendre qu’une droite.',
      retourFaux: '(1 ; 0 ; 0) seul est libre, mais n’engendre qu’une droite.',
    },
    {
      id: 's-cardinal',
      enonce: 'Trois vecteurs de ℝ³ forment-ils toujours une base de ℝ³ ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'cardinal', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il faut encore qu’ils soient libres.',
      retourFaux: 'Non : (1 ; 0 ; 0), (2 ; 0 ; 0), (0 ; 1 ; 0) sont trois, mais liés.',
    },
  ],
};
