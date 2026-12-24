import { tableauDijkstra, type AreteP } from '@/math/dijkstraTableau';
import type { Figure, Point } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-5 — Terminale C, Mathématiques, Théorie des graphes : le plus court chemin (algorithme de Dijkstra).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : algorithme. Le gabarit (src/content/parcours/methodes.ts) demande de faire EXÉCUTER l'algorithme pas
 * à pas (état à chaque étape), de remettre ses étapes dans l'ordre, de donner le résultat sur un nouvel exemple, et
 * de montrer un cas où l'idée naïve (« toujours aller vers le voisin le plus proche ») échoue.
 * Déroulé :
 *   un trajet le plus court entre deux villes → l'idée (fixer le sommet non fixé le plus proche du départ) → ordre des
 *   étapes → choisir le sommet à fixer → mettre à jour une distance provisoire → l'exécution complète en tableau →
 *   distance et chemin (en remontant les provenances) → pourquoi une distance fixée ne change plus → problème :
 *   un réseau de routes → nouveaux cas (raccourci trompeur, voisin le plus proche qui égare).
 *
 * Chaque graphe est écrit UNE fois (liste d'arêtes) ; la figure en est tirée. src/tutor/dijkstra.test.ts relit les
 * arêtes sur les figures et refait tourner l'algorithme pour vérifier chaque valeur. Identifiants stables.
 */


type Arete = [string, string, number];

/** Figure d'un graphe pondéré non orienté : sommets placés, arêtes avec leur poids. */
function graphe(description: string, sommets: Record<string, Point>, aretes: Arete[], cadre: Figure['cadre']): Figure {
  return {
    description,
    cadre,
    elements: [{ k: 'graphe', sommets: Object.entries(sommets).map(([id, en]) => ({ id, en })), aretes: aretes.map(([de, a, p]) => ({ de, a, poids: String(p) })) }],
  };
}

/** Graphe du cours : six villes A à F. Plus court chemin de A à F : A → C → B → D → F, longueur 12. */
const G: Figure = graphe(
  'Graphe pondéré à six sommets A, B, C, D, E, F. Arêtes et poids : A–B 7, A–C 3, B–C 2, B–D 4, C–D 8, C–E 5, D–E 2, D–F 3, E–F 6.',
  { A: [0, 1], B: [2, 2], C: [2, 0], D: [4, 2], E: [4, 0], F: [6, 1] },
  [['A', 'B', 7], ['A', 'C', 3], ['B', 'C', 2], ['B', 'D', 4], ['C', 'D', 8], ['C', 'E', 5], ['D', 'E', 2], ['D', 'F', 3], ['E', 'F', 6]] satisfies AreteP[],
  { x: [-0.5, 6.5], y: [-0.5, 2.5] },
);

/** Réseau de routes (km) : de P à V, 12 km par P → Q → R → S → U → V. */
const ROUTES: Figure = graphe(
  'Réseau de routes entre six localités P, Q, R, S, U, V, longueurs en km : P–Q 2, P–R 6, Q–R 3, Q–S 7, R–S 2, R–U 9, S–U 3, S–V 8, U–V 2.',
  { P: [0, 1], Q: [1.5, 2], R: [1.5, 0], S: [3.5, 1], U: [5, 0], V: [6, 2] },
  [['P', 'Q', 2], ['P', 'R', 6], ['Q', 'R', 3], ['Q', 'S', 7], ['R', 'S', 2], ['R', 'U', 9], ['S', 'U', 3], ['S', 'V', 8], ['U', 'V', 2]] satisfies AreteP[],
  { x: [-0.5, 6.5], y: [-0.5, 2.5] },
);

/** Livraisons (minutes) : de l'entrepôt W au client O, 9 min par W → L → N → M → O. */
const LIVRAISONS: Figure = graphe(
  'Réseau de livraison entre un entrepôt W et cinq points K, L, M, N, O, durées en minutes : W–K 4, W–L 1, L–K 2, K–M 5, L–M 8, L–N 4, N–M 1, M–O 3, N–O 7.',
  { W: [0, 1], K: [2, 2], L: [2, 0], M: [4, 2], N: [4, 0], O: [6, 1] },
  [['W', 'K', 4], ['W', 'L', 1], ['L', 'K', 2], ['K', 'M', 5], ['L', 'M', 8], ['L', 'N', 4], ['N', 'M', 1], ['M', 'O', 3], ['N', 'O', 7]] satisfies AreteP[],
  { x: [-0.5, 6.5], y: [-0.5, 2.5] },
);

/** Raccourci trompeur : l'arête directe S–T (6) n'est pas le plus court chemin (S → A → B → T, 5). */
const RACCOURCI: Figure = graphe(
  'Graphe à quatre sommets S, A, B, T. Arêtes : S–T 6, S–A 2, A–B 1, B–T 2.',
  { S: [0, 0], A: [1, 2], B: [3, 2], T: [4, 0] },
  [['S', 'T', 6], ['S', 'A', 2], ['A', 'B', 1], ['B', 'T', 2]],
  { x: [-0.5, 4.5], y: [-0.5, 2.5] },
);

/** Le voisin le plus proche égare : S → A (1) puis A → T (10) = 11, alors que S → B → T = 6. */
const GLOUTON: Figure = graphe(
  'Graphe à quatre sommets S, A, B, T. Arêtes : S–A 1, A–T 10, S–B 3, B–T 3.',
  { S: [0, 1], A: [2, 2], B: [2, 0], T: [4, 1] },
  [['S', 'A', 1], ['A', 'T', 10], ['S', 'B', 3], ['B', 'T', 3]],
  { x: [-0.5, 4.5], y: [-0.5, 2.5] },
);

/** Tableau de Dijkstra CALCULÉ à partir des arêtes affichées sur la figure (aucune case recopiée à la main). */
function tableau(f: Figure, depart: string, o: Parameters<typeof tableauDijkstra>[3] = {}) {
  const g = f.elements.find((e) => e.k === 'graphe');
  if (!g || g.k !== 'graphe') throw new Error('figure sans graphe');
  return tableauDijkstra(g.sommets.map((x) => x.id), g.aretes.map((a) => [a.de, a.a, Number(a.poids)] as AreteP), depart, o);
}
const LIRE = 'Chaque ligne : le sommet qu’on vient de fixer, puis la distance provisoire de chaque sommet ; « 5 (C) » veut dire 5, en venant de C ; ✔ = déjà fixé. En gras : le plus petit, qu’on fixe à la ligne suivante.';

/** Les étapes de l'algorithme, dans l'ordre (la question d'ordre les mélange). */
const ETAPES = [
  'Donner la distance 0 au départ et ∞ aux autres sommets.',
  'Parmi les sommets non fixés, choisir celui de plus petite distance provisoire, et le fixer.',
  'Pour chaque voisin non fixé, calculer distance du sommet fixé + poids de l’arête ; garder la plus petite valeur.',
  'Recommencer jusqu’à fixer l’arrivée.',
  'Remonter les provenances depuis l’arrivée pour lire le chemin.',
];

export const SEANCE_MATHS_GRAPHES_DIJKSTRA: Seance = {
  id: 'seance-maths-graphes-dijkstra',
  titre: 'Le plus court chemin : l’algorithme de Dijkstra',
  subjectId: 'maths',
  objectif: 'Exécuter l’algorithme de Dijkstra pas à pas (choisir le sommet à fixer, mettre à jour les distances), en déduire la longueur et le chemin les plus courts, et savoir pourquoi il fonctionne.',
  chapterId: 'graphes',
  notions: ['graphes'],
  competencyId: 'maths.graphes.dijkstra',
  sousChapitre: 'maths/graphes/graphes-ponderes-plus-court-chemin',
  review: 'pending',
  variantes: {
    'q-ordre': ['v-ordre'],
    'q-premier': ['v-premier'],
    'q-maj-b': ['v-maj-b'],
    'q-maj-d': ['v-maj-d'],
    'q-distance': ['v-distance'],
    'q-chemin': ['v-chemin'],
    'q-pourquoi': ['v-pourquoi'],
    'q-pb-provisoire': ['v-pb-provisoire'],
    'q-pb-distance': ['v-pb-distance'],
  },
  limite: 'On remplit le tableau de Dijkstra case par case, comme à l’examen ; la rédaction complète de la copie se travaille sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'explication', id: 'e-idee' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'question', id: 'q-premier' },
    { kind: 'question', id: 'q-maj-b' },
    { kind: 'question', id: 'q-maj-d' },
    { kind: 'explication', id: 'e-deroulement' },
    { kind: 'question', id: 'q-distance' },
    { kind: 'question', id: 'q-chemin' },
    { kind: 'explication', id: 'e-pourquoi' },
    { kind: 'question', id: 'q-pourquoi' },
    { kind: 'question', id: 'q-pb-provisoire' },
    { kind: 'question', id: 'q-pb-distance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés ────────────────────────────────────────────────────────
  contextes: [
    {
      id: 'c-routes',
      titre: 'Un réseau de routes',
      texte: 'Le graphe donne les routes entre six localités et leur longueur en kilomètres. Un car part de P et doit arriver en V par le trajet le plus court. On applique l’algorithme de Dijkstra depuis P.',
      figure: ROUTES,
    },
    {
      id: 'c-livraisons',
      titre: 'Des livraisons',
      texte: 'Le graphe donne les durées de trajet, en minutes, entre un entrepôt W et cinq points de livraison. Un livreur part de W et doit atteindre le client O au plus vite. On applique l’algorithme de Dijkstra depuis W.',
      figure: LIVRAISONS,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Le trajet le plus court',
      approches: [
        {
          titre: 'Le problème',
          texte: 'Six villes sont reliées par des routes. Le nombre sur chaque route est sa longueur. On cherche le trajet le plus court de A à F.\n\nOn pourrait essayer tous les trajets, mais leur nombre explose dès que le graphe grandit. Il faut une méthode sûre, qui fait peu de calculs : l’algorithme de Dijkstra.',
          figure: G,
        },
        {
          titre: 'Une idée qui ne marche pas',
          texte: 'Aller à chaque fois vers la ville voisine la plus proche semble naturel. Mais une route courte peut mener à un détour très long.\n\nSur ce graphe : de S, la route la plus courte mène à A (1), puis A → T coûte 10. Total 11. Le trajet S → B → T ne fait que 6.',
          figure: GLOUTON,
        },
      ],
      exemple: {
        enonce: 'Sur le graphe des six villes, comparer deux trajets de A à F.',
        etapes: ['A → C → E → F : 3 + 5 + 6 = 14.', 'A → C → B → D → F : 3 + 2 + 4 + 3 = 12, plus court malgré une ville de plus.'],
      },
    },
    {
      id: 'e-idee',
      titre: 'L’idée de Dijkstra',
      approches: [
        {
          titre: 'La méthode en tableau',
          texte: 'Chaque sommet porte une distance PROVISOIRE : le meilleur trajet trouvé jusqu’ici depuis le départ. On travaille dans un TABLEAU : une colonne par sommet, une ligne par étape.\n\n1. Première ligne : 0 sous le départ, ∞ (« pas encore de trajet ») partout ailleurs.\n2. On entoure le plus petit nombre de la ligne : ce sommet est FIXÉ, sa distance ne bougera plus.\n3. Ligne suivante : pour chaque voisin non fixé, on calcule « distance du sommet fixé + poids de la route ». Si c’est plus petit que ce qui est écrit, on remplace et on note d’où l’on vient.\n\n4. On recommence jusqu’à fixer l’arrivée, puis on remonte les « d’où l’on vient » pour lire le chemin.',
          figure: G,
          tableau: tableau(G, 'A', { lignes: 2, legende: LIRE }),
        },
        {
          titre: 'Distances provisoires et sommets fixés',
          texte: 'Chaque sommet porte une distance PROVISOIRE : la longueur du meilleur trajet trouvé jusqu’ici depuis le départ.\n\nÀ chaque étape, on FIXE le sommet non fixé de plus petite distance provisoire : sa distance est alors définitive.\n\nPuis on regarde ses voisins non fixés : distance du sommet fixé + poids de l’arête. Si c’est plus petit que leur distance provisoire, on la remplace et on note d’où l’on vient.',
        },
      ],
      exemple: {
        enonce: 'Premières étapes sur le graphe des six villes, depuis A.',
        etapes: ['A = 0, les autres ∞. On fixe A.', 'Voisins de A : B = 0 + 7 = 7, C = 0 + 3 = 3.', 'Le plus petit non fixé est C (3) : on fixe C.'],
      },
    },
    {
      id: 'e-deroulement',
      titre: 'L’exécution complète',
      approches: [
        {
          titre: 'Le tableau complet',
          tableau: tableau(G, 'A', { legende: LIRE }),
          texte: 'Fixer A (0) : B = 7, C = 3.\n\nFixer C (3) : B = min(7 ; 3 + 2) = 5 depuis C ; D = 3 + 8 = 11 ; E = 3 + 5 = 8.\n\nFixer B (5) : D = min(11 ; 5 + 4) = 9 depuis B.\n\nFixer E (8) : D = min(9 ; 8 + 2) = 9, inchangé ; F = 8 + 6 = 14.\n\nFixer D (9) : F = min(14 ; 9 + 3) = 12 depuis D. Fixer F (12).',
          figure: G,
        },
        {
          titre: 'Lire le chemin',
          texte: 'On remonte les provenances depuis l’arrivée : F vient de D, D vient de B, B vient de C, C vient de A.\n\nLe chemin le plus court est A → C → B → D → F, de longueur 12. On vérifie : 3 + 2 + 4 + 3 = 12.',
        },
      ],
      exemple: {
        enonce: 'Pourquoi F n’est-il pas fixé à 14 ?',
        etapes: ['14 est une distance PROVISOIRE, trouvée en fixant E.', 'Tant que F n’est pas fixé, un meilleur trajet peut apparaître : en fixant D, on trouve 9 + 3 = 12.'],
      },
    },
    {
      id: 'e-pourquoi',
      titre: 'Pourquoi ça marche',
      approches: [
        {
          titre: 'Une distance fixée ne change plus',
          texte: 'Quand on fixe un sommet X, sa distance d est la plus petite parmi les non fixés.\n\nUn autre trajet jusqu’à X devrait sortir des sommets fixés par un sommet non fixé, déjà à une distance au moins d. Comme les poids sont positifs, ce trajet mesure au moins d. Donc d est bien la plus courte.',
        },
        {
          titre: 'La condition',
          texte: 'Tout repose sur des poids POSITIFS (ou nuls) : avancer ne fait jamais diminuer la longueur.\n\nAvec un poids négatif, un trajet qui passe par un sommet éloigné pourrait finir plus court, et une distance déjà fixée serait fausse. Longueurs, durées et coûts sont positifs : Dijkstra s’applique.',
        },
      ],
      exemple: {
        enonce: 'Sur le graphe des six villes, C est fixé à 3. Un autre trajet vers C pourrait-il être plus court ?',
        etapes: ['Il passerait par B (7 à ce moment-là) ou un autre sommet non fixé, déjà à 7 au moins.', 'Il mesurerait donc au moins 7 > 3 : non.'],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Départ à 0, les autres à ∞.\n\nFixer le sommet NON FIXÉ de plus petite distance provisoire.\n\nMettre à jour ses voisins non fixés : distance du sommet fixé + poids, en gardant la plus petite valeur et sa provenance.\n\nS’arrêter quand l’arrivée est FIXÉE, puis remonter les provenances.',
        },
        {
          titre: 'Les pièges',
          texte: 'Remplacer une distance provisoire quand on trouve mieux (et seulement dans ce cas).\n\nAjouter le poids à la distance du sommet fixé, pas écrire le poids seul.\n\nUne distance provisoire n’est pas une réponse : attendre que le sommet soit fixé.\n\nChoisir le plus petit parmi TOUS les non fixés, pas le voisin le plus proche du dernier fixé.',
        },
      ],
      exemple: {
        enonce: 'Contrôler un résultat.',
        etapes: ['Additionner les poids du chemin trouvé : on doit retrouver la distance.', 'Essayer un ou deux autres trajets : aucun ne doit être plus court.'],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-maj',
      titre: 'Remplacer quand on trouve mieux',
      approches: [
        {
          titre: 'Une distance provisoire peut baisser',
          texte: 'La première distance trouvée pour un sommet n’est qu’un premier essai. Chaque fois qu’on fixe un voisin, on compare :\n\nnouvelle valeur = distance du sommet fixé + poids de l’arête.\n\nSi elle est plus petite, on REMPLACE l’ancienne et on change la provenance. Sinon, on garde l’ancienne.',
          figure: G,
        },
        {
          titre: 'Sur l’exemple',
          texte: 'B avait 7 (directement depuis A). En fixant C (3), on trouve 3 + 2 = 5 < 7 : B passe à 5, et vient maintenant de C.\n\nGarder 7 ferait rater le chemin le plus court.',
        },
      ],
      exemple: {
        enonce: 'D a la distance provisoire 11. On fixe B à 5 ; l’arête B–D pèse 4.',
        etapes: ['5 + 4 = 9.', '9 < 11 : D passe à 9, depuis B.'],
      },
    },
    {
      id: 'x-poids',
      titre: 'Distance depuis le départ, pas poids d’une arête',
      approches: [
        {
          titre: 'Ce que mesure une distance provisoire',
          texte: 'La distance d’un sommet est la longueur d’un trajet DEPUIS LE DÉPART, pas la longueur de la dernière route.\n\nPour aller jusqu’à un voisin, il faut d’abord venir jusqu’au sommet fixé : on ajoute donc sa distance au poids de l’arête.',
          figure: G,
        },
        {
          titre: 'Un contrôle',
          texte: 'Une distance provisoire ne peut pas être plus petite que celle du sommet fixé d’où elle vient.\n\nSi tu écris « 2 » pour B alors que C est déjà à 3, c’est le signe que tu as oublié d’ajouter la distance de C.',
        },
      ],
      exemple: {
        enonce: 'C est fixé à 3 ; l’arête C–E pèse 5.',
        etapes: ['Distance provisoire de E : 3 + 5 = 8, pas 5.'],
      },
    },
    {
      id: 'x-provisoire',
      titre: 'Attendre que le sommet soit fixé',
      approches: [
        {
          titre: 'Provisoire ou définitive',
          texte: 'Quand l’arrivée reçoit sa première distance, d’autres sommets plus proches du départ ne sont pas encore fixés. Ils peuvent encore ouvrir un trajet plus court.\n\nLa distance n’est définitive qu’au moment où l’on FIXE l’arrivée.',
          figure: RACCOURCI,
        },
        {
          titre: 'Le raccourci trompeur',
          texte: 'Ici, T reçoit 6 dès le départ (route directe S–T). Mais en fixant A (2) puis B (3), on trouve 3 + 2 = 5 pour T.\n\nLa route directe n’est pas la plus courte.',
        },
      ],
      exemple: {
        enonce: 'Sur le graphe des six villes, F reçoit 14 en fixant E.',
        etapes: ['D n’est pas encore fixé (9).', 'En fixant D : 9 + 3 = 12 < 14. La bonne réponse est 12.'],
      },
    },
    {
      id: 'x-choix',
      titre: 'Fixer le plus proche du DÉPART',
      approches: [
        {
          titre: 'Parmi tous les non fixés',
          texte: 'À chaque étape, on compare les distances provisoires de TOUS les sommets non fixés, et on fixe la plus petite.\n\nCe n’est ni le voisin le plus proche du dernier sommet fixé, ni le suivant dans l’ordre alphabétique.',
          figure: GLOUTON,
        },
        {
          titre: 'Pourquoi le voisin le plus proche égare',
          texte: 'Avancer vers le voisin le plus proche ne regarde que la route suivante. Sur ce graphe : S → A (1) puis A → T (10), soit 11.\n\nDijkstra fixe S (0), A (1), B (3), puis T à min(11 ; 3 + 3) = 6.',
        },
      ],
      exemple: {
        enonce: 'Non fixés : B (5), D (11), E (8). On vient de fixer C.',
        etapes: ['On compare 5, 11 et 8.', 'On fixe B, la plus petite distance.'],
      },
    },
  ],

  // ─── Hypothèses ──────────────────────────────────────────────────────────────
  hypotheses: [
    { id: 'pas-mise-a-jour', erreurId: 'maths.graphes.dijkstra-mise-a-jour', libelle: 'tu as peut-être gardé la première distance trouvée au lieu de la remplacer par une plus petite', sondes: ['s-maj'], explication: 'x-maj', transferts: ['t-maj'] },
    { id: 'poids-seul', erreurId: 'maths.graphes.dijkstra-poids-arete', libelle: 'tu as peut-être écrit le poids de l’arête seul, sans ajouter la distance du sommet fixé', sondes: ['s-poids'], explication: 'x-poids', transferts: ['t-poids'] },
    { id: 'provisoire-definitive', erreurId: 'maths.graphes.dijkstra-arret-premature', libelle: 'tu as peut-être pris une distance provisoire pour la distance définitive', sondes: ['s-provisoire'], explication: 'x-provisoire', transferts: ['t-raccourci'] },
    { id: 'choix-sommet', erreurId: 'maths.graphes.dijkstra-choix-sommet', libelle: 'tu as peut-être choisi le voisin le plus proche du dernier sommet fixé, au lieu du sommet non fixé le plus proche du départ', sondes: ['s-choix'], explication: 'x-choix', transferts: ['t-glouton'] },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal.
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['t-condition'] },
      enonce: 'Remets dans l’ordre les étapes de l’algorithme de Dijkstra.',
      format: { kind: 'ordre', etapes: ETAPES },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ordonner-etapes', contexte: 'algorithme-complet' } },
      retourJuste: 'Oui : initialiser, fixer le plus proche, mettre à jour ses voisins, recommencer, puis lire le chemin.',
      retourFaux: 'On initialise (0 et ∞), puis on répète : fixer le non fixé le plus proche, mettre à jour ses voisins. On s’arrête quand l’arrivée est fixée, et on remonte les provenances.',
    },
    {
      id: 'q-premier',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 1, sansMiseEnValeur: true }),
      accompagnement: { nouveauxCas: ['t-maj', 't-glouton'] },
      enonce: 'Depuis A, on a fixé A (0). Distances provisoires : B = 7, C = 3, les autres ∞. Quel sommet fixe-t-on ensuite ?',
      format: { kind: 'choix', choix: ['C', 'B', 'D', 'F'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-sommet', contexte: 'apres-A' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['choix-sommet'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'B a 7, mais C a 3 : on fixe le PLUS PETIT des non fixés.' },
        { si: { choix: 2 }, texte: 'D est à ∞ : on n’en connaît encore aucun trajet.' },
        { si: { choix: 3 }, texte: 'F est à ∞ : on fixe le plus petit, C (3).' },
      ],
      retourJuste: 'Oui : C a la plus petite distance provisoire (3). Aucun trajet ne peut l’atteindre plus vite.',
      retourFaux: 'On fixe le sommet non fixé de plus petite distance provisoire : C (3), pas B (7). D et F sont encore à ∞.',
    },
    {
      id: 'q-maj-b',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 2, aTrouver: 'B' }),
      accompagnement: { nouveauxCas: ['t-glouton', 't-maj'] },
      enonce: 'On vient de fixer C à la distance 3. B avait la distance provisoire 7. Quelle est maintenant la distance provisoire de B ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'B-apres-C' } },
      aide: 'Calcule distance de C + poids de l’arête C–B, et compare avec 7.',
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '2' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 3 + 2 = 5 < 7. B passe à 5, et vient maintenant de C.',
      retourFaux: 'Par C : 3 + 2 = 5. C’est plus petit que 7, donc on remplace : B = 5, depuis C.',
    },
    {
      id: 'q-maj-d',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 3, aTrouver: 'D' }),
      accompagnement: { nouveauxCas: ['t-raccourci', 't-poids'] },
      enonce: 'Ensuite, on fixe B à la distance 5. D avait la distance provisoire 11 (depuis C). Quelle est maintenant la distance provisoire de D ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'D-apres-B' } },
      diagnostics: [{ si: { valeur: '11' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '4' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 5 + 4 = 9 < 11. D passe à 9, depuis B.',
      retourFaux: 'Par B : 5 + 4 = 9, plus petit que 11. On remplace : D = 9, depuis B.',
    },
    {
      id: 'q-distance',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 5, aTrouver: 'F' }),
      accompagnement: { nouveauxCas: ['t-maj', 't-raccourci'] },
      enonce: 'Termine l’algorithme. Quelle est la longueur du plus court chemin de A à F ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'A-vers-F' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : F reçoit 14 en fixant E, puis 9 + 3 = 12 en fixant D. On fixe F à 12.',
      retourFaux: 'F reçoit d’abord 14 (en fixant E), mais ce n’est que provisoire. En fixant D (9) : 9 + 3 = 12. La distance est 12.',
    },
    {
      id: 'q-chemin',
      figure: G,
      tableau: tableau(G, 'A', { legende: LIRE }),
      accompagnement: { nouveauxCas: ['t-raccourci'] },
      enonce: 'Quel est ce plus court chemin de A à F ?',
      format: { kind: 'choix', choix: ['A → C → B → D → F', 'A → C → E → F', 'A → B → D → F', 'A → C → D → F'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-chemin', contexte: 'A-vers-F' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['provisoire-definitive'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'A → C → E → F mesure 3 + 5 + 6 = 14, plus long que 12.' },
        { si: { choix: 2 }, texte: 'A → B → D → F mesure 7 + 4 + 3 = 14. B est mieux atteint par C (5).' },
        { si: { choix: 3 }, texte: 'A → C → D → F mesure 3 + 8 + 3 = 14.' },
      ],
      retourJuste: 'Oui : F vient de D, D de B, B de C, C de A. Et 3 + 2 + 4 + 3 = 12.',
      retourFaux: 'On remonte les provenances : F ← D ← B ← C ← A. Les trois autres trajets mesurent 14.',
    },
    {
      id: 'q-pourquoi',
      accompagnement: { nouveauxCas: ['t-condition'] },
      enonce: 'Pourquoi la distance d’un sommet, une fois fixé, ne change-t-elle plus ?',
      format: {
        kind: 'choix',
        choix: [
          'Tout autre trajet passe par un sommet non fixé, déjà au moins aussi loin, et les poids sont positifs',
          'Parce qu’on ne revient jamais sur un sommet déjà visité',
          'Parce que le graphe est connexe',
          'Parce que c’est la première distance trouvée',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'fixation' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Exactement : sortir des sommets fixés coûte déjà au moins autant, et des poids positifs ne font qu’allonger.',
      retourFaux: 'Le sommet fixé est le plus proche des non fixés. Un autre trajet passerait par un non fixé, déjà au moins aussi loin, puis ajouterait des poids positifs : il ne peut pas être plus court.',
    },
    {
      id: 'q-pb-provisoire',
      contexte: 'c-routes',
      tableau: tableau(ROUTES, 'P', { lignes: 3, aTrouver: 'S' }),
      accompagnement: { nouveauxCas: ['t-glouton'] },
      enonce: 'On a fixé P (0), puis Q (2), puis R (5). Quelle est la distance provisoire de S juste après avoir fixé R ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'routes' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '2' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : S avait 2 + 7 = 9 (depuis Q) ; par R, 5 + 2 = 7 < 9.',
      retourFaux: 'En fixant Q, S reçoit 2 + 7 = 9. En fixant R : 5 + 2 = 7, plus petit. S passe à 7 km, depuis R.',
    },
    {
      id: 'q-pb-distance',
      contexte: 'c-routes',
      tableau: tableau(ROUTES, 'P', { lignes: 5, aTrouver: 'V' }),
      accompagnement: { nouveauxCas: ['t-maj'] },
      enonce: 'Quelle est la longueur, en km, du trajet le plus court de P à V ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'routes' } },
      diagnostics: [{ si: { valeur: '15' }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : P → Q → R → S → U → V, 2 + 3 + 2 + 3 + 2 = 12 km.',
      retourFaux: 'V reçoit d’abord 7 + 8 = 15 (en fixant S), mais en fixant U (10) : 10 + 2 = 12. Trajet P → Q → R → S → U → V, 12 km.',
    },

    // Variantes (2ᵉ passage, un autre jour).
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['t-condition'] },
      enonce: 'Voici les actions d’UNE étape de l’algorithme. Remets-les dans l’ordre.',
      format: {
        kind: 'ordre',
        etapes: [
          'Comparer les distances provisoires de tous les sommets non fixés.',
          'Fixer celui qui a la plus petite.',
          'Pour chacun de ses voisins non fixés, calculer sa distance + le poids de l’arête.',
          'Si cette valeur est plus petite, remplacer la distance provisoire et noter la provenance.',
        ],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ordonner-etapes', contexte: 'une-iteration' } },
      retourJuste: 'Oui : choisir, fixer, calculer, remplacer si c’est mieux.',
      retourFaux: 'On choisit d’abord le sommet à fixer (le plus petit des non fixés), puis on met à jour ses voisins en ne remplaçant que si c’est plus petit.',
    },
    {
      id: 'v-premier',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 3, sansMiseEnValeur: true }),
      accompagnement: { nouveauxCas: ['t-maj', 't-glouton'] },
      enonce: 'On a fixé A (0), C (3) et B (5), dans cet ordre. Non fixés : D = 9, E = 8, F = ∞. Quel sommet fixe-t-on ensuite ?',
      format: { kind: 'choix', choix: ['E', 'D', 'F'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-sommet', contexte: 'apres-B' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['choix-sommet'] }],
      retourJuste: 'Oui : E (8) est le plus petit des non fixés, même s’il n’est pas voisin de B.',
      retourFaux: 'D est le voisin de B, le dernier fixé, mais on compare TOUS les non fixés : E = 8 < D = 9. On fixe E.',
    },
    {
      id: 'v-maj-b',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 4, aTrouver: 'F' }),
      accompagnement: { nouveauxCas: ['t-glouton', 't-poids'] },
      enonce: 'On vient de fixer E à la distance 8. F n’avait encore aucune distance (∞). Quelle est maintenant la distance provisoire de F ?',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'F-apres-E' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 8 + 6 = 14. Ce n’est encore qu’une distance provisoire.',
      retourFaux: 'Distance de E + poids de E–F : 8 + 6 = 14.',
    },
    {
      id: 'v-maj-d',
      figure: G,
      tableau: tableau(G, 'A', { lignes: 5, aTrouver: 'F' }),
      accompagnement: { nouveauxCas: ['t-raccourci', 't-maj'] },
      enonce: 'On fixe ensuite D à la distance 9. F avait la distance provisoire 14. Quelle est maintenant la distance provisoire de F ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'F-apres-D' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '3' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 9 + 3 = 12 < 14. F passe à 12, depuis D.',
      retourFaux: 'Par D : 9 + 3 = 12, plus petit que 14. On remplace : F = 12, depuis D.',
    },
    {
      id: 'v-distance',
      figure: G,
      accompagnement: { nouveauxCas: ['t-maj', 't-raccourci'] },
      enonce: 'Quelle est la longueur du plus court chemin de A à D ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'A-vers-D' } },
      diagnostics: [{ si: { valeur: '11' }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : D reçoit 11 en fixant C, puis 9 en fixant B. On fixe D à 9.',
      retourFaux: 'D reçoit d’abord 3 + 8 = 11, mais en fixant B (5) : 5 + 4 = 9. La distance est 9.',
    },
    {
      id: 'v-chemin',
      figure: G,
      tableau: tableau(G, 'A', { legende: LIRE }),
      accompagnement: { nouveauxCas: ['t-raccourci'] },
      enonce: 'Quel est le plus court chemin de A à D ?',
      format: { kind: 'choix', choix: ['A → C → B → D', 'A → C → D', 'A → B → D', 'A → C → E → D'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-chemin', contexte: 'A-vers-D' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : D vient de B, B de C, C de A. Et 3 + 2 + 4 = 9.',
      retourFaux: 'On remonte les provenances : D ← B ← C ← A, longueur 9. A → C → D et A → B → D mesurent 11, A → C → E → D mesure 10.',
    },
    {
      id: 'v-pourquoi',
      accompagnement: { nouveauxCas: ['t-condition'] },
      enonce: 'Pourquoi l’algorithme de Dijkstra peut-il se tromper si une arête a un poids négatif ?',
      format: {
        kind: 'choix',
        choix: [
          'Un trajet passant par un sommet plus éloigné pourrait finir plus court, après qu’une distance a été fixée',
          'Parce qu’on ne sait pas additionner un nombre négatif',
          'Il ne se trompe jamais, quels que soient les poids',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'poids-negatif' } },
      retourJuste: 'Exactement : l’argument « avancer ne fait qu’allonger » tombe, et une distance fixée peut être fausse.',
      retourFaux: 'Avec un poids négatif, avancer peut faire baisser la longueur : un trajet par un sommet éloigné peut devenir plus court qu’une distance déjà fixée.',
    },
    {
      id: 'v-pb-provisoire',
      contexte: 'c-livraisons',
      tableau: tableau(LIVRAISONS, 'W', { lignes: 3, aTrouver: 'M' }),
      accompagnement: { nouveauxCas: ['t-glouton'] },
      enonce: 'On a fixé W (0), puis L (1), puis K (3). Quelle est la distance provisoire de M juste après avoir fixé K ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'livraisons' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '5' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : M avait 1 + 8 = 9 (depuis L) ; par K, 3 + 5 = 8 < 9.',
      retourFaux: 'En fixant L, M reçoit 1 + 8 = 9. En fixant K : 3 + 5 = 8, plus petit. M passe à 8 min, depuis K.',
    },
    {
      id: 'v-pb-distance',
      contexte: 'c-livraisons',
      tableau: tableau(LIVRAISONS, 'W', { lignes: 4 }),
      accompagnement: { nouveauxCas: ['t-maj'] },
      enonce: 'Quelle est la durée, en minutes, du trajet le plus rapide de W à O ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'livraisons' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : W → L → N → M → O, 1 + 4 + 1 + 3 = 9 min.',
      retourFaux: 'O reçoit d’abord 5 + 7 = 12 (en fixant N), mais en fixant M (6) : 6 + 3 = 9. Trajet W → L → N → M → O, 9 min.',
    },

    // Nouveaux cas et transferts (évalués, hors du parcours).
    {
      id: 't-condition',
      enonce: 'L’algorithme de Dijkstra donne à coup sûr le plus court chemin lorsque :',
      format: { kind: 'choix', choix: ['tous les poids sont positifs ou nuls', 'le graphe a un cycle eulérien', 'les poids sont des nombres entiers', 'le graphe a au plus dix sommets'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'condition-emploi', contexte: 'condition' } },
      retourJuste: 'Exact : c’est la seule condition, et longueurs, durées ou coûts la vérifient.',
      retourFaux: 'La seule condition est que les poids soient positifs ou nuls : c’est ce qui garantit qu’une distance fixée ne change plus.',
    },
    {
      id: 't-maj',
      enonce: 'Pendant l’algorithme, X vient d’être fixé à la distance 4. Son voisin Y a la distance provisoire 10, et l’arête X–Y pèse 3. Quelle est la nouvelle distance provisoire de Y ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'etat-decrit' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['pas-mise-a-jour'] }, { si: { valeur: '3' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 4 + 3 = 7 < 10, on remplace.',
      retourFaux: '4 + 3 = 7, plus petit que 10 : Y passe à 7, depuis X.',
    },
    {
      id: 't-poids',
      enonce: 'Z vient d’être fixé à la distance 6. Son voisin W n’avait encore aucune distance (∞), et l’arête Z–W pèse 4. Quelle est la distance provisoire de W ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'mettre-a-jour', contexte: 'premiere-distance' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['poids-seul'] }],
      retourJuste: 'Oui : 6 + 4 = 10, une distance depuis le départ.',
      retourFaux: 'Pour aller jusqu’à W, il faut d’abord aller jusqu’à Z (6), puis prendre l’arête (4) : 6 + 4 = 10.',
    },
    {
      id: 't-raccourci',
      figure: RACCOURCI,
      enonce: 'Quelle est la longueur du plus court chemin de S à T ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'raccourci-trompeur' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['provisoire-definitive'] }],
      retourJuste: 'Oui : S → A → B → T, 2 + 1 + 2 = 5, plus court que la route directe.',
      retourFaux: 'T reçoit d’abord 6 (route directe), mais en fixant A (2) puis B (3) : 3 + 2 = 5. Le plus court est S → A → B → T.',
    },
    {
      id: 't-glouton',
      figure: GLOUTON,
      enonce: 'Quelle est la longueur du plus court chemin de S à T ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'resultat-final', contexte: 'voisin-le-plus-proche' } },
      diagnostics: [{ si: { valeur: '11' }, hypotheses: ['choix-sommet'] }],
      retourJuste: 'Oui : S → B → T, 3 + 3 = 6. Partir vers A, le plus proche, menait à 11.',
      retourFaux: 'Aller vers le voisin le plus proche (A) donne 1 + 10 = 11. Dijkstra fixe S, A (1), B (3), puis T à min(11 ; 6) = 6.',
    },

    // Sondes (jamais des preuves).
    {
      id: 's-maj',
      enonce: 'B a la distance provisoire 7. En passant par C, on trouve un trajet de longueur 5. Que fait-on ?',
      format: { kind: 'choix', choix: ['On remplace 7 par 5', 'On garde 7, la première distance trouvée', 'On additionne : 12'], bonne: 0 },
      sonde: { hypothese: 'pas-mise-a-jour', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : on garde toujours la plus petite.',
      retourFaux: 'On garde la plus petite : 5 remplace 7, et B vient maintenant de C.',
    },
    {
      id: 's-poids',
      enonce: 'C est fixé à la distance 3 ; l’arête C–E pèse 5. Quelle distance provisoire donne-t-on à E ?',
      format: { kind: 'choix', choix: ['8', '5', '3'], bonne: 0 },
      sonde: { hypothese: 'poids-seul', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 3 + 5 = 8, depuis le départ.',
      retourFaux: 'La distance se compte depuis le départ : 3 + 5 = 8.',
    },
    {
      id: 's-provisoire',
      enonce: 'Pendant l’algorithme, F reçoit la distance 14 alors que D n’est pas encore fixé. Peut-on conclure que la distance de A à F est 14 ?',
      format: { kind: 'choix', choix: ['Non : il faut attendre que F soit fixé', 'Oui : F a reçu une distance'], bonne: 0 },
      sonde: { hypothese: 'provisoire-definitive', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 14 n’est que provisoire.',
      retourFaux: '14 n’est que provisoire : en fixant D, on trouve 12.',
    },
    {
      id: 's-choix',
      enonce: 'À chaque étape de l’algorithme, quel sommet fixe-t-on ?',
      format: { kind: 'choix', choix: ['Le sommet non fixé de plus petite distance provisoire', 'Le voisin le plus proche du dernier sommet fixé', 'Le sommet suivant dans l’ordre alphabétique'], bonne: 0 },
      sonde: { hypothese: 'choix-sommet', pour: [{ choix: 1 }, { choix: 2 }] },
      retourJuste: 'Oui : on compare tous les non fixés.',
      retourFaux: 'On compare les distances provisoires de TOUS les sommets non fixés, et on fixe la plus petite.',
    },
  ],
};
