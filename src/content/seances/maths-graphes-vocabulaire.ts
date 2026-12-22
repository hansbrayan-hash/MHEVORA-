import type { Figure, Point } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Théorie des graphes, sous-chapitre « Vocabulaire des graphes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Sommet, arête, adjacence, degré, ordre, lemme des poignées de mains,
 * chaîne et longueur, graphe connexe, graphe complet.
 * Erreurs suivies : nombre d'arêtes pris égal à la somme des degrés ; longueur d'une chaîne comptée en sommets.
 * Vérifications : src/tutor/graphes.test.ts (degrés et chaînes recalculés sur les listes d'arêtes des figures).
 */

/** Graphe non pondéré décrit par ses sommets placés et ses arêtes. */
export function grapheSimple(description: string, sommets: Record<string, Point>, aretes: [string, string][], cadre: Figure['cadre'], oriente = false): Figure {
  return {
    description,
    cadre,
    elements: [{ k: 'graphe', sommets: Object.entries(sommets).map(([id, en]) => ({ id, en })), aretes: aretes.map(([de, a]) => ({ de, a, oriente })) }],
  };
}

export const ARETES_VOCABULAIRE = {
  A: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'D'], ['D', 'E']] as [string, string][],
  B: [['P', 'Q'], ['P', 'R'], ['Q', 'R'], ['Q', 'S'], ['R', 'T'], ['S', 'T'], ['S', 'U'], ['T', 'U']] as [string, string][],
  C: [['K', 'L'], ['L', 'M'], ['K', 'M'], ['N', 'O']] as [string, string][],
};

const GA = grapheSimple('Graphe à cinq sommets A, B, C, D, E. Arêtes : A–B, A–C, B–C, B–D, C–D, D–E.', { A: [0, 1], B: [1.5, 2], C: [1.5, 0], D: [3, 1], E: [4.5, 1] }, ARETES_VOCABULAIRE.A, { x: [-0.5, 5], y: [-0.5, 2.5] });
const GB = grapheSimple('Graphe à six sommets P, Q, R, S, T, U. Arêtes : P–Q, P–R, Q–R, Q–S, R–T, S–T, S–U, T–U.', { P: [0, 1], Q: [1.5, 2], R: [1.5, 0], S: [3, 2], T: [3, 0], U: [4.5, 1] }, ARETES_VOCABULAIRE.B, { x: [-0.5, 5], y: [-0.5, 2.5] });
const GC = grapheSimple('Graphe à cinq sommets en deux morceaux : un triangle K, L, M (arêtes K–L, L–M, K–M) et, à part, l’arête N–O.', { K: [0, 0], L: [1, 2], M: [2, 0], N: [3.5, 0.5], O: [4.5, 1.5] }, ARETES_VOCABULAIRE.C, { x: [-0.5, 5], y: [-0.5, 2.5] });

export const SEANCE_MATHS_GRAPHES_VOCABULAIRE: Seance = {
  id: 'seance-maths-graphes-vocabulaire',
  titre: 'Le vocabulaire des graphes',
  subjectId: 'maths',
  objectif: 'Décrire un graphe : sommets, arêtes, degrés, chaînes, connexité, et utiliser le lemme des poignées de mains.',
  objectifs: [
    'Connaître le vocabulaire : sommet, arête, degré, ordre.',
    'Mesurer une chaîne et reconnaître un graphe connexe ou complet.',
    'Utiliser le lemme des poignées de mains.',
  ],
  chapterId: 'graphes',
  notions: ['graphes'],
  competencyId: 'maths.graphes.euler',
  sousChapitre: 'maths/graphes/vocabulaire-graphes',
  review: 'pending',
  variantes: {
    'q-degre-def': ['v-degre-def'],
    'q-poignees': ['v-poignees'],
    'q-impairs': ['v-impairs'],
    'q-connexe': ['v-connexe'],
    'q-aretes': ['v-aretes'],
    'q-complet': ['v-complet'],
    'q-pb-degre': ['v-pb-degre'],
    'q-pb-chaine': ['v-pb-chaine'],
  },
  limite: 'Dessiner un graphe se fait sur papier : ici on vérifie la lecture et les raisonnements sur les degrés.',

  deroule: [
    { kind: 'explication', id: 'e-vocabulaire' },
    { kind: 'question', id: 'q-degre-def' },
    { kind: 'question', id: 'q-pb-degre' },
    { kind: 'question', id: 'q-pb-chaine' },
    { kind: 'question', id: 'q-connexe' },
    { kind: 'explication', id: 'e-poignees' },
    { kind: 'question', id: 'q-poignees' },
    { kind: 'question', id: 'q-impairs' },
    { kind: 'question', id: 'q-aretes' },
    { kind: 'question', id: 'q-complet' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Un premier graphe', texte: 'Le graphe ci-dessous a cinq sommets et six arêtes.', figure: GA },
    { id: 'c-b', titre: 'Un deuxième graphe', texte: 'Le graphe ci-dessous a six sommets et huit arêtes.', figure: GB },
  ],

  explications: [
    {
      id: 'e-vocabulaire',
      titre: 'Sommets, arêtes, chaînes',
      approches: [
        {
          titre: 'Les mots',
          texte: 'Un graphe est formé de sommets reliés par des arêtes. Deux sommets reliés sont adjacents. L’ordre est le nombre de sommets.\nLe degré d’un sommet est le nombre d’arêtes qui en partent.\n\nUne chaîne est une suite d’arêtes consécutives ; sa LONGUEUR est son nombre d’ARÊTES (A–B–D–E passe par 4 sommets et a pour longueur 3).\n\nConnexe : deux sommets quelconques sont toujours reliés par une chaîne (le graphe est « d’un seul morceau »).\nComplet : deux sommets distincts sont toujours adjacents.',
          figure: GA,
        },
        {
          titre: 'Plus simplement',
          texte: 'Pense à un plan de villes et de routes : les villes sont les sommets, les routes les arêtes. Le degré, c’est le nombre de routes qui partent d’une ville. Connexe : on peut aller de n’importe quelle ville à n’importe quelle autre.',
        },
      ],
      exemple: { enonce: 'Graphe ci-dessus : degré de D, longueur de A–C–D–E.', etapes: ['Arêtes de D : B–D, C–D, D–E. Degré de D : 3.', 'A–C–D–E utilise les arêtes A–C, C–D, D–E.', 'Sa longueur est 3 (on compte les arêtes, pas les sommets).'] },
    },
    {
      id: 'e-poignees',
      titre: 'Le lemme des poignées de mains',
      approches: [
        {
          titre: 'L’énoncé, et le graphe complet',
          texte: 'La somme des degrés est égale au DOUBLE du nombre d’arêtes : chaque arête compte une fois pour chacune de ses deux extrémités.\n\nConséquences :\n• le nombre de sommets de degré impair est toujours pair (une somme impaire est impossible) ;\n• un graphe complet à n sommets : chaque sommet a pour degré n − 1, donc il a $\\frac{n(n − 1)}{2}$ arêtes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dans une salle, chaque poignée de mains fait intervenir deux mains. Si on additionne les poignées de chacun, on compte chaque poignée deux fois.',
        },
      ],
      exemple: { enonce: '6 sommets, tous de degré 3 : nombre d’arêtes.', etapes: ['Somme des degrés : 6 × 3 = 18.', 'Elle vaut le double du nombre d’arêtes.', 'Nombre d’arêtes : 18/2 = 9.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les définitions',
          texte: 'Degré = nombre d’arêtes issues du sommet. Longueur d’une chaîne = nombre d’arêtes. Connexe : tout est relié. Complet : tous les sommets sont adjacents.',
        },
        {
          titre: 'Le lemme',
          texte: 'Somme des degrés = 2 × nombre d’arêtes. Un graphe complet à n sommets a $\\frac{n(n − 1)}{2}$ arêtes.',
        },
      ],
      exemple: { enonce: 'Graphe complet à 5 sommets.', etapes: ['Chaque sommet a pour degré 4.', 'Somme 20, donc 10 arêtes.'] },
    },
    {
      id: 'x-poignees',
      titre: 'Diviser la somme des degrés par 2',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'L’arête A–B est comptée dans le degré de A ET dans celui de B. En additionnant les degrés, chaque arête est donc comptée deux fois.\n\n6 sommets de degré 3 : somme 18, mais seulement 9 arêtes.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Sur un petit graphe dessiné, compter les arêtes une à une et comparer à la somme des degrés.',
        },
      ],
      exemple: { enonce: 'Un triangle.', etapes: ['Degrés 2, 2, 2 : somme 6.', '3 arêtes.'] },
    },
    {
      id: 'x-longueur',
      titre: 'La longueur compte les arêtes',
      approches: [
        {
          titre: 'Le piège',
          texte: 'La chaîne A–B–D–E nomme 4 sommets mais n’utilise que 3 arêtes : A–B, B–D, D–E. Sa longueur est 3.\n\nIl y a toujours un sommet de plus que d’arêtes dans une chaîne.',
        },
        {
          titre: 'La méthode',
          texte: 'Compter les tirets entre les sommets écrits.',
        },
      ],
      exemple: { enonce: 'Chaîne P–R–T–S–U.', etapes: ['5 sommets.', '4 arêtes : longueur 4.'] },
    },
  ],

  hypotheses: [
    { id: 'poignees', erreurId: 'maths.graphes.aretes-somme-degres', libelle: 'tu as peut-être oublié que chaque arête compte dans deux degrés', sondes: ['s-poignees'], explication: 'x-poignees', transferts: ['t-poignees'] },
    { id: 'longueur', erreurId: 'maths.graphes.longueur-sommets', libelle: 'tu as peut-être compté les sommets au lieu des arêtes', sondes: ['s-longueur'], explication: 'x-longueur', transferts: ['t-longueur'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-degre-def',
      accompagnement: { nouveauxCas: ['v-poignees', 'v-degre-def'] },
      enonce: 'Le degré d’un sommet est :',
      format: { kind: 'choix', choix: ['le nombre d’arêtes qui en partent', 'le nombre de sommets du graphe', 'la longueur de la plus longue chaîne qui en part', 'le nombre de sommets non adjacents'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'degre', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le nombre de sommets, c’est l’ordre du graphe.' },
        { si: { choix: 2 }, texte: 'Le degré compte les arêtes qui touchent ce sommet, pas une chaîne.' },
        { si: { choix: 3 }, texte: 'On compte les sommets AVEC lesquels il est relié (ses arêtes), pas les autres.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Degré = nombre d’arêtes issues du sommet.',
    },
    {
      id: 'q-pb-degre',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-aretes', 'v-pb-degre'] },
      enonce: 'Quel est le degré du sommet B ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-degre', contexte: 'a' } },
      retourJuste: 'Oui : A–B, B–C, B–D.',
      retourFaux: 'Arêtes issues de B : A–B, B–C, B–D. Degré 3.',
    },
    {
      id: 'q-pb-chaine',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-degre', 'v-pb-chaine'] },
      enonce: 'Quelle est la longueur de la chaîne A–C–D–E ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : A–C, C–D, D–E.',
      retourFaux: 'Elle utilise 3 arêtes : A–C, C–D, D–E. Longueur 3.',
    },
    {
      id: 'q-connexe',
      figure: GC,
      accompagnement: { nouveauxCas: ['v-impairs', 'v-connexe'] },
      enonce: 'Ce graphe est-il connexe ?',
      format: { kind: 'choix', choix: ['Non : aucune chaîne ne relie K à N', 'Oui : chaque sommet a au moins une arête', 'Oui : il a cinq sommets', 'Non : le triangle n’est pas complet'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'connexe', contexte: 'deux-morceaux' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avoir une arête ne suffit pas : il faut pouvoir aller de n’importe quel sommet à n’importe quel autre.' },
        { si: { choix: 2 }, texte: 'Le nombre de sommets ne dit rien : c’est la possibilité de tout relier qui compte.' },
        { si: { choix: 3 }, texte: 'Connexe ne demande pas d’être complet : le problème est qu’aucune chaîne ne relie K à N.' },
      ],
      retourJuste: 'Oui : il est en deux morceaux.',
      retourFaux: 'Connexe : deux sommets quelconques sont reliés par une chaîne. K et N ne le sont pas.',
    },
    {
      id: 'q-poignees',
      accompagnement: { nouveauxCas: ['v-degre-def', 'v-poignees'] },
      enonce: 'Dans tout graphe, la somme des degrés des sommets est égale :',
      format: { kind: 'choix', choix: ['au double du nombre d’arêtes', 'au nombre d’arêtes', 'au nombre de sommets', 'au carré du nombre de sommets'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'poignees', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['poignees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Chaque arête compte deux fois (une par extrémité) : c’est le DOUBLE.' },
        { si: { choix: 2 }, texte: 'On additionne des degrés, qui comptent des arêtes, pas des sommets.' },
        { si: { choix: 3 }, texte: 'Aucun rapport avec le carré : c’est 2 × nombre d’arêtes.' },
      ],
      retourJuste: 'Oui : lemme des poignées de mains.',
      retourFaux: 'Chaque arête compte pour ses deux extrémités : somme des degrés = 2 × nombre d’arêtes.',
    },
    {
      id: 'q-impairs',
      accompagnement: { nouveauxCas: ['v-connexe', 'v-impairs'] },
      enonce: 'Existe-t-il un graphe dont les sommets ont pour degrés 3, 3, 2, 2, 1 ?',
      format: { kind: 'choix', choix: ['Non : la somme des degrés, 11, est impaire', 'Oui : il suffit de le dessiner', 'Oui : tous les degrés sont positifs', 'Non : un degré vaut 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'impairs', contexte: 'liste' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le dessin est impossible : la somme 11 devrait être le double du nombre d’arêtes.' },
        { si: { choix: 2 }, texte: 'Des degrés positifs ne suffisent pas : la somme doit être paire.' },
        { si: { choix: 3 }, texte: 'Un degré 1 est possible. Le problème est la somme impaire.' },
      ],
      retourJuste: 'Oui : elle devrait être paire.',
      retourFaux: 'La somme des degrés vaut le double du nombre d’arêtes : elle est paire. Or 3 + 3 + 2 + 2 + 1 = 11.',
    },
    {
      id: 'q-aretes',
      accompagnement: { nouveauxCas: ['v-complet', 'v-aretes'] },
      enonce: 'Un graphe a 6 sommets, tous de degré 3. Combien a-t-il d’arêtes ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-aretes', contexte: 'reguliers' } },
      diagnostics: [{ si: { valeur: '18' }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : $\\frac{18}{2}$.',
      retourFaux: 'Somme des degrés : 18 = 2 × nombre d’arêtes, donc 9 arêtes.',
    },
    {
      id: 'q-complet',
      accompagnement: { nouveauxCas: ['v-aretes', 'v-complet'] },
      enonce: 'Combien d’arêtes a un graphe complet à 5 sommets ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'complet', contexte: 'cinq' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : 5 × 4 ÷ 2.',
      retourFaux: 'Chaque sommet a pour degré 4 : somme 20, donc 10 arêtes.',
    },

    // ─── Variantes ───
    {
      id: 'v-degre-def',
      accompagnement: { nouveauxCas: ['v-poignees', 't-poignees'] },
      enonce: 'L’ordre d’un graphe est :',
      format: { kind: 'choix', choix: ['son nombre de sommets', 'son nombre d’arêtes', 'le plus grand degré', 'la somme des degrés'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'degre', contexte: 'ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’ordre est le nombre de sommets.',
    },
    {
      id: 'v-pb-degre',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-aretes', 't-longueur'] },
      enonce: 'Quel est le degré du sommet T ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-degre', contexte: 'b' } },
      retourJuste: 'Oui : R–T, S–T, T–U.',
      retourFaux: 'Arêtes issues de T : R–T, S–T, T–U. Degré 3.',
    },
    {
      id: 'v-pb-chaine',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-degre', 't-poignees'] },
      enonce: 'Quelle est la longueur de la chaîne P–R–T–S–U ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : 4 arêtes.',
      retourFaux: 'P–R, R–T, T–S, S–U : 4 arêtes.',
    },
    {
      id: 'v-connexe',
      accompagnement: { nouveauxCas: ['v-impairs', 't-longueur'] },
      enonce: 'Dans un graphe complet, chaque sommet est adjacent :',
      format: { kind: 'choix', choix: ['à tous les autres sommets', 'à exactement deux sommets', 'à lui-même', 'à au moins un sommet'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'connexe', contexte: 'complet' } },
      retourJuste: 'Oui.',
      retourFaux: 'Complet : deux sommets distincts sont toujours adjacents.',
    },
    {
      id: 'v-poignees',
      accompagnement: { nouveauxCas: ['v-degre-def', 't-longueur'] },
      enonce: 'Un graphe a 7 arêtes. La somme des degrés de ses sommets vaut :',
      format: { kind: 'choix', choix: ['14', '7', '49', '3,5'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'poignees', contexte: 'nombre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : 2 × 7.',
      retourFaux: 'Somme des degrés = 2 × 7 = 14.',
    },
    {
      id: 'v-impairs',
      accompagnement: { nouveauxCas: ['v-connexe', 't-poignees'] },
      enonce: 'Un graphe peut-il avoir exactement 5 sommets de degré impair ?',
      format: { kind: 'choix', choix: ['Non : ce nombre est toujours pair', 'Oui, s’il a assez de sommets', 'Oui, s’il est connexe', 'Seulement s’il est complet'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'impairs', contexte: 'nombre-impairs' } },
      retourJuste: 'Oui.',
      retourFaux: 'La somme des degrés est paire : le nombre de degrés impairs est pair.',
    },
    {
      id: 'v-aretes',
      accompagnement: { nouveauxCas: ['v-complet', 't-poignees'] },
      enonce: 'Un graphe a 4 sommets de degré 3 et 2 sommets de degré 2. Combien a-t-il d’arêtes ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-aretes', contexte: 'mixte' } },
      diagnostics: [{ si: { valeur: '16' }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : $\\frac{16}{2}$.',
      retourFaux: 'Somme des degrés : 12 + 4 = 16, donc 8 arêtes.',
    },
    {
      id: 'v-complet',
      accompagnement: { nouveauxCas: ['v-aretes', 't-longueur'] },
      enonce: 'Combien d’arêtes a un graphe complet à 6 sommets ?',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'application', situation: { capacite: 'complet', contexte: 'six' } },
      diagnostics: [{ si: { valeur: '30' }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : 6 × 5 ÷ 2.',
      retourFaux: 'Degrés 5, somme 30, donc 15 arêtes.',
    },

    // ─── Transferts ───
    {
      id: 't-poignees',
      enonce: 'Dans un tournoi, 10 équipes jouent chacune exactement 3 matchs. Combien de matchs ont lieu ?',
      format: { kind: 'choix', choix: ['15', '30'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-aretes', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['poignees'] }],
      retourJuste: 'Oui : chaque match concerne deux équipes.',
      retourFaux: '10 × 3 = 30 compte chaque match deux fois : 15 matchs.',
    },
    {
      id: 't-longueur',
      enonce: 'Un trajet passe successivement par 6 villes distinctes, reliées deux à deux par une route. Combien de routes emprunte-t-il ?',
      format: { kind: 'choix', choix: ['5', '6'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : une route de moins que de villes.',
      retourFaux: '6 villes, 5 routes entre elles : longueur 5.',
    },

    // ─── Sondes ───
    {
      id: 's-poignees',
      enonce: 'L’arête A–B compte dans le degré :',
      format: { kind: 'choix', choix: ['de A et de B', 'de A seulement'], bonne: 0 },
      sonde: { hypothese: 'poignees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle part de A et de B : elle compte pour les deux.',
    },
    {
      id: 's-longueur',
      enonce: 'La chaîne X–Y–Z utilise combien d’arêtes ?',
      format: { kind: 'choix', choix: ['2', '3'], bonne: 0 },
      sonde: { hypothese: 'longueur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : X–Y et Y–Z.',
      retourFaux: 'X–Y et Y–Z : 2 arêtes.',
    },
  ],
};
