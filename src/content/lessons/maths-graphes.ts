import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsGraphes: Lesson = {
  id: 'maths-graphes',
  subjectId: 'maths',
  chapterId: 'graphes',
  notionIds: ['graphes'],
  chapter: 'Théorie des graphes',
  notion: 'Vocabulaire des graphes, degrés, matrice d’adjacence, chaînes et cycles eulériens, coloration, plus court chemin',
  title: 'Théorie des graphes',
  minutes: 45,
  review: 'pending',
  objectives: [
    'utiliser le vocabulaire des graphes : sommets, arêtes, degré, chaîne, cycle',
    'utiliser la relation entre la somme des degrés et le nombre d’arêtes',
    'écrire une matrice d’adjacence et compter les chaînes d’une longueur donnée',
    'reconnaître une chaîne ou un cycle eulérien (théorème d’Euler)',
    'déterminer un plus court chemin avec l’algorithme de Dijkstra',
  ],
  blocks: [
    { type: 'section', title: 'Vocabulaire' },
    { type: 'definition', term: 'Graphe', text: 'Un graphe est formé de sommets reliés par des arêtes. Deux sommets reliés par une arête sont adjacents. Le graphe est orienté si les arêtes (alors appelées arcs) ont un sens, et pondéré si chaque arête porte un nombre (distance, durée, coût).' },
    { type: 'definition', term: 'Degré d’un sommet', text: 'C’est le nombre d’arêtes qui partent de ce sommet. L’ordre du graphe est son nombre de sommets.' },
    { type: 'property', kind: 'theoreme', title: 'Lemme des poignées de mains', text: 'La somme des degrés de tous les sommets est égale au double du nombre d’arêtes. Par conséquent, le nombre de sommets de degré impair est toujours pair.' },
    {
      type: 'list', items: [
        'Chaîne : suite d’arêtes consécutives ; sa longueur est son nombre d’arêtes.',
        'Cycle : chaîne fermée dont les arêtes sont toutes distinctes.',
        'Graphe connexe : deux sommets quelconques sont toujours reliés par une chaîne.',
        'Graphe complet : deux sommets distincts sont toujours adjacents.',
      ],
    },

    { type: 'section', title: 'Matrice d’adjacence' },
    { type: 'definition', term: 'Matrice d’adjacence', text: 'Pour un graphe d’ordre n dont les sommets sont numérotés, c’est le tableau carré M à n lignes et n colonnes où le coefficient de la ligne i et de la colonne j vaut 1 si les sommets i et j sont adjacents, et 0 sinon. Pour un graphe non orienté, M est symétrique.' },
    { type: 'property', kind: 'propriete', title: 'Nombre de chaînes', text: 'Le coefficient de la ligne i et de la colonne j de la matrice Mᵏ est le nombre de chaînes de longueur k qui relient le sommet i au sommet j.' },

    { type: 'section', title: 'Chaînes et cycles eulériens' },
    { type: 'definition', term: 'Chaîne eulérienne', text: 'C’est une chaîne qui passe une fois et une seule par chaque arête du graphe. Si elle est fermée, c’est un cycle eulérien.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème d’Euler', text: 'Soit un graphe connexe. Il admet un cycle eulérien si et seulement si tous ses sommets sont de degré pair. Il admet une chaîne eulérienne non fermée si et seulement si exactement deux sommets sont de degré impair ; la chaîne relie alors ces deux sommets.' },
    { type: 'note', kind: 'remarque', text: 'C’est la question des « ponts de Königsberg » : peut-on se promener en passant une seule fois sur chaque pont ? Euler a montré que la réponse dépend seulement des degrés.' },

    { type: 'section', title: 'Plus court chemin : algorithme de Dijkstra' },
    { type: 'text', text: 'Le problème : des villes sont reliées par des routes, chaque route a une longueur. On veut le trajet le plus court d’une ville de départ à une ville d’arrivée. Essayer tous les trajets serait trop long : l’algorithme de Dijkstra trouve le meilleur en peu de calculs, à condition que les longueurs soient positives (distances, durées, coûts).' },
    { type: 'definition', term: 'Distance provisoire, sommet fixé', text: 'La distance provisoire d’un sommet est la longueur du meilleur trajet trouvé jusqu’ici depuis le départ ; elle peut encore baisser. Un sommet fixé a une distance définitive : on est sûr qu’aucun trajet ne fera mieux.' },
    {
      type: 'method', title: 'Algorithme de Dijkstra, en tableau', steps: [
        'Préparer un tableau : une colonne par sommet, une ligne par étape.',
        'Première ligne : écrire 0 sous le départ et ∞ sous tous les autres sommets (∞ veut dire « on ne connaît encore aucun trajet »).',
        'Repérer le plus petit nombre de la ligne parmi les sommets non fixés : ce sommet est FIXÉ. Sa distance ne changera plus.',
        'Ligne suivante : pour chaque voisin non fixé du sommet qu’on vient de fixer, calculer « distance du sommet fixé + longueur de la route ».',
        'Comparer avec ce qui est déjà écrit pour ce voisin : si le nouveau nombre est plus petit, on le remplace et on note entre parenthèses d’où l’on vient ; sinon on recopie l’ancien. Les sommets déjà fixés sont cochés ✔.',
        'Recommencer (repérer le plus petit, fixer, mettre à jour) jusqu’à ce que l’arrivée soit fixée.',
        'Lire le chemin à l’envers : partir de l’arrivée, regarder « d’où l’on vient », puis d’où vient ce sommet, et ainsi de suite jusqu’au départ.',
      ],
    },
    { type: 'note', kind: 'attention', text: 'On fixe toujours le plus petit nombre de TOUTE la ligne, pas le voisin le plus proche du dernier sommet fixé. Et on ajoute toujours la distance du sommet fixé : écrire seulement la longueur de la route est une erreur fréquente.' },
    {
      type: 'example', title: 'Le tableau rempli pas à pas',
      statement: 'Graphe de sommets A, B, C, D, E avec les routes : A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 2. Quel est le plus court chemin de A à E ?',
      steps: [
        'Ligne « Départ » : A = 0, les autres ∞. Le plus petit est A : on fixe A.',
        'Ligne « A (0) » : B = 0 + 4 = 4, C = 0 + 2 = 2. Le plus petit est C (2) : on fixe C.',
        'Ligne « C (2) » : B = 2 + 1 = 3, plus petit que 4, on remplace : 3 (C). D = 2 + 8 = 10, E = 2 + 10 = 12. Le plus petit est B (3) : on fixe B.',
        'Ligne « B (3) » : D = 3 + 5 = 8, plus petit que 10, on remplace : 8 (B). Le plus petit est D (8) : on fixe D.',
        'Ligne « D (8) » : E = 8 + 2 = 10, plus petit que 12, on remplace : 10 (D). On fixe E.',
        'On remonte : E vient de D, D de B, B de C, C de A.',
      ],
      result: 'Plus court chemin : A → C → B → D → E, de longueur 10. La route directe A–B (4) n’était pas la meilleure : par C, on arrive en B avec 3.',
    },
    {
      type: 'table', table: {
        entetes: ['Fixé', 'A', 'B', 'C', 'D', 'E'],
        lignes: [
          ['Départ', '**0**', '∞', '∞', '∞', '∞'],
          ['A (0)', '✔', '4 (A)', '**2 (A)**', '∞', '∞'],
          ['C (2)', '✔', '**3 (C)**', '✔', '10 (C)', '12 (C)'],
          ['B (3)', '✔', '✔', '✔', '**8 (B)**', '12 (C)'],
          ['D (8)', '✔', '✔', '✔', '✔', '**10 (D)**'],
          ['E (10)', '✔', '✔', '✔', '✔', '✔'],
        ],
        legende: '« 3 (C) » veut dire : distance 3, en venant de C. En gras : le plus petit de la ligne, qu’on fixe à la ligne suivante. ✔ : sommet déjà fixé.',
      },
    },
    {
      type: 'example', title: 'Le même graphe : chaîne eulérienne',
      statement: 'Ce graphe a-t-il une chaîne eulérienne ?',
      steps: ['Degrés : A 2, B 3, C 4, D 3, E 2. Somme 14 = 2 × 7 arêtes.', 'Deux sommets de degré impair (B et D) : chaîne eulérienne de B à D, mais pas de cycle eulérien.'],
    },

    { type: 'section', title: 'Coloration' },
    { type: 'definition', term: 'Nombre chromatique', text: 'Colorier un graphe, c’est donner une couleur à chaque sommet de sorte que deux sommets adjacents n’aient jamais la même couleur. Le nombre chromatique est le plus petit nombre de couleurs nécessaires.' },
    { type: 'property', kind: 'propriete', title: 'Encadrement', text: 'Si le graphe contient un sous-graphe complet d’ordre p et si son plus grand degré est Δ, alors p ≤ nombre chromatique ≤ Δ + 1.' },
    { type: 'note', kind: 'astuce', text: 'Application typique : organiser des examens sans conflit. Les sommets sont les matières, une arête relie deux matières qui ont un candidat commun, et chaque couleur correspond à un créneau.' },

    {
      type: 'summary', items: [
        'Somme des degrés = 2 × nombre d’arêtes.',
        'Mᵏ compte les chaînes de longueur k.',
        'Graphe connexe : 0 sommet impair ⇔ cycle eulérien ; 2 sommets impairs ⇔ chaîne eulérienne.',
        'Dijkstra : fixer à chaque étape le sommet non fixé le plus proche.',
        'Coloration : taille du plus grand sous-graphe complet ≤ nombre chromatique ≤ degré maximal + 1.',
      ],
    },
  ],
};
