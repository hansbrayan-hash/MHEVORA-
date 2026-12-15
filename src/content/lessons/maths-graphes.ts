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
    {
      type: 'method', title: 'Algorithme de Dijkstra (poids positifs)', steps: [
        'Donner la distance 0 au sommet de départ et ∞ aux autres.',
        'Choisir, parmi les sommets non fixés, celui de plus petite distance, et le fixer.',
        'Pour chacun de ses voisins non fixés, calculer distance du sommet fixé + poids de l’arête ; garder la plus petite valeur et noter d’où elle vient.',
        'Recommencer jusqu’à fixer le sommet d’arrivée, puis remonter les provenances pour lire le chemin.',
      ],
    },
    {
      type: 'example', title: 'Un exemple traité en entier',
      statement: 'Graphe de sommets A, B, C, D, E avec les arêtes pondérées : A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 2. a) Ce graphe a-t-il une chaîne eulérienne ? b) Quel est le plus court chemin de A à E ?',
      steps: [
        'Degrés : A 2, B 3, C 4, D 3, E 2. Somme 14 = 2 × 7 arêtes.',
        'Deux sommets de degré impair (B et D) : chaîne eulérienne de B à D, mais pas de cycle eulérien.',
        'Dijkstra : on fixe A (0), puis C (2, depuis A).',
        'B : min(4 ; 2 + 1) = 3, depuis C. On fixe B (3).',
        'D : min(2 + 8 ; 3 + 5) = 8, depuis B. E : 2 + 10 = 12 depuis C. On fixe D (8).',
        'E : min(12 ; 8 + 2) = 10, depuis D. On fixe E (10).',
      ],
      result: 'Plus court chemin : A → C → B → D → E, de longueur 10.',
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
