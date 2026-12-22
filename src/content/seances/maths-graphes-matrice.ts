import type { Seance } from '@/tutor/types';
import { grapheSimple } from './maths-graphes-vocabulaire';

/**
 * SÉANCE M-E — Terminale C, Théorie des graphes, sous-chapitre « Matrice d'adjacence » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Définition, symétrie (graphe non orienté), lien avec les degrés,
 * graphe orienté (ligne = départ), coefficient de Mᵏ = nombre de chaînes de longueur k.
 * Erreurs suivies : Mᵏ calculée en élevant chaque coefficient à la puissance k ; ligne et colonne échangées
 * dans un graphe orienté.
 * Vérifications : src/tutor/graphes.test.ts (matrices et produits recalculés à partir des arêtes).
 */

const r = String.raw;

export const ARETES_MATRICE = {
  M: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'D']] as [string, string][],
  N: [['P', 'Q'], ['P', 'R'], ['P', 'S'], ['Q', 'R']] as [string, string][],
};

const GM = grapheSimple('Graphe à quatre sommets A, B, C, D. Arêtes : A–B, A–C, B–C, C–D.', { A: [0, 2], B: [2, 2], C: [1, 0], D: [3, 0] }, ARETES_MATRICE.M, { x: [-0.5, 3.5], y: [-0.5, 2.5] });
const GN = grapheSimple('Graphe à quatre sommets P, Q, R, S. Arêtes : P–Q, P–R, P–S, Q–R.', { P: [1, 1], Q: [0, 2.2], R: [0, -0.2], S: [3, 1] }, ARETES_MATRICE.N, { x: [-0.5, 3.5], y: [-0.5, 2.5] });

export const SEANCE_MATHS_GRAPHES_MATRICE: Seance = {
  id: 'seance-maths-graphes-matrice',
  titre: 'La matrice d’adjacence',
  subjectId: 'maths',
  objectif: 'Écrire et lire la matrice d’adjacence d’un graphe, et compter des chaînes avec ses puissances.',
  objectifs: [
    'Écrire et lire la matrice d’adjacence d’un graphe.',
    'Lire un degré, et traiter un graphe orienté.',
    'Compter des chaînes avec les puissances de la matrice.',
  ],
  chapterId: 'graphes',
  notions: ['graphes'],
  competencyId: 'maths.graphes.euler',
  sousChapitre: 'maths/graphes/matrice-adjacence',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-puissance': ['v-puissance'],
    'q-symetrique': ['v-symetrique'],
    'q-ligne': ['v-ligne'],
    'q-sens': ['v-sens'],
    'q-pb-degre': ['v-pb-degre'],
    'q-pb-carre': ['v-pb-carre'],
    'q-pb-chaines': ['v-pb-chaines'],
  },
  limite: 'Le produit de matrices se pose sur papier ou à la calculatrice : ici on vérifie les coefficients et leur sens.',

  deroule: [
    { kind: 'explication', id: 'e-matrice' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-symetrique' },
    { kind: 'question', id: 'q-ligne' },
    { kind: 'question', id: 'q-pb-degre' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-puissances' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'question', id: 'q-pb-carre' },
    { kind: 'question', id: 'q-pb-chaines' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-m', titre: 'Le graphe G', texte: r`Sommets rangés dans l’ordre A, B, C, D. Matrice d’adjacence : $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$`, figure: GM },
    { id: 'c-n', titre: 'Le graphe H', texte: r`Sommets rangés dans l’ordre P, Q, R, S. Matrice d’adjacence : $N = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$`, figure: GN },
  ],

  explications: [
    {
      id: 'e-matrice',
      titre: 'Un tableau de 0 et de 1',
      approches: [
        {
          titre: 'La définition, orienté ou non',
          texte: 'Les sommets sont numérotés. Le coefficient de la ligne i et de la colonne j vaut 1 si les sommets i et j sont adjacents, 0 sinon.\n\nGraphe non orienté : si i est adjacent à j, alors j est adjacent à i, donc la matrice est symétrique. La somme d’une ligne donne le degré du sommet.\n\nGraphe orienté : le coefficient (i, j) vaut 1 s’il y a un arc DE i VERS j. La ligne est le départ, la colonne l’arrivée : la matrice n’est plus symétrique en général.',
          figure: GM,
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est un tableau à double entrée : on met 1 à la croisée de deux sommets reliés, 0 sinon. Pour un graphe avec des flèches, on lit « de la ligne vers la colonne ».',
        },
      ],
      exemple: { enonce: 'Graphe G : ligne de C.', etapes: ['C est adjacent à A, B et D, pas à lui-même.', 'Ligne de C (ordre A, B, C, D) : 1, 1, 0, 1.', 'Somme 3 : c’est le degré de C.'] },
    },
    {
      id: 'e-puissances',
      titre: 'Compter les chaînes',
      approches: [
        {
          titre: 'La propriété, et le calcul',
          texte: 'Le coefficient (i, j) de $M^{k}$ est le nombre de chaînes de longueur k qui relient i à j.\n\n$M^{2}$ se calcule par le PRODUIT M × M (on n’élève pas chaque coefficient au carré) : coefficient (i, j) = somme des produits « ligne i de M » × « colonne j de M ».\n\nPourquoi : chaque produit vaut 1 exactement quand il existe une étape intermédiaire reliée aux deux.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour compter les trajets en 2 étapes de i à j, on teste chaque sommet comme étape au milieu : le produit ligne × colonne fait ce test pour tous à la fois.',
        },
      ],
      exemple: { enonce: 'Graphe G : chaînes de longueur 2 de A à A.', etapes: ['Ligne A de M : (0, 1, 1, 0). Colonne A : (0, 1, 1, 0).', 'Produit : 0 + 1 + 1 + 0 = 2.', 'Deux chaînes : A–B–A et A–C–A.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Lire',
          texte: '1 = adjacents. Non orienté : symétrique, somme d’une ligne = degré. Orienté : ligne = départ, colonne = arrivée.',
        },
        {
          titre: 'Compter',
          texte: 'Coefficient (i, j) de $M^{k}$ = nombre de chaînes de longueur k de i à j ; $M^{k}$ est un produit de matrices.',
        },
      ],
      exemple: { enonce: 'Graphe H : coefficient (P, P) de $N^{2}$.', etapes: ['Ligne P × colonne P : 0 + 1 + 1 + 1.', '= 3 = degré de P.'] },
    },
    {
      id: 'x-carre',
      titre: '$M^{2}$ est un produit, pas un carré coefficient par coefficient',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Le coefficient (A, A) de M vaut 0, et $0^{2}$ = 0. Pourtant le coefficient (A, A) de $M^{2}$ vaut 2 : il y a deux chaînes A–B–A et A–C–A.\n\nÉlever chaque coefficient au carré ne fait que recopier M (des 0 et des 1).',
        },
        {
          titre: 'La méthode',
          texte: 'Coefficient (i, j) de $M^{2}$ = ligne i de M « fois » colonne j de M : on multiplie terme à terme et on additionne.',
        },
      ],
      exemple: { enonce: 'Deux sommets reliés : M = (0 1 ; 1 0).', etapes: ['Coefficient (1, 1) de $M^{2}$ : 0 × 0 + 1 × 1 = 1.', 'Une chaîne : 1–2–1.'] },
    },
    {
      id: 'x-sens',
      titre: 'Ligne = départ, colonne = arrivée',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Arcs A→B, B→C, C→A, A→C. Le coefficient ligne B, colonne A demande : y a-t-il un arc DE B VERS A ? Non : 0.\n\nL’arc A→B donne le coefficient ligne A, colonne B.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Dans un graphe orienté, la somme d’une ligne compte les arcs qui PARTENT du sommet.',
        },
      ],
      exemple: { enonce: 'Arc de X vers Y seulement.', etapes: ['Ligne X, colonne Y : 1.', 'Ligne Y, colonne X : 0.'] },
    },
  ],

  hypotheses: [
    { id: 'carre', erreurId: 'maths.graphes.carre-coefficients', libelle: 'tu as peut-être élevé chaque coefficient au carré au lieu de faire le produit de matrices', sondes: ['s-carre'], explication: 'x-carre', transferts: ['t-carre'] },
    { id: 'sens', erreurId: 'maths.graphes.matrice-sens-arc', libelle: 'tu as peut-être échangé la ligne et la colonne', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-definition'] },
      enonce: 'Dans la matrice d’adjacence d’un graphe non orienté, le coefficient de la ligne i et de la colonne j vaut 1 quand :',
      format: { kind: 'choix', choix: ['les sommets i et j sont adjacents', 'i = j', 'le sommet i a pour degré j', 'il existe une chaîne de longueur 2 de i à j'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'non-oriente' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'i = j correspond à la diagonale, souvent nulle.' },
        { si: { choix: 2 }, texte: 'Le degré se lit en additionnant une ligne, pas dans un coefficient.' },
        { si: { choix: 3 }, texte: 'Les chaînes de longueur 2 se lisent dans M², pas dans M.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '1 si i et j sont reliés par une arête, 0 sinon.',
    },
    {
      id: 'q-symetrique',
      accompagnement: { nouveauxCas: ['v-ligne', 'v-symetrique'] },
      enonce: 'Pourquoi la matrice d’adjacence d’un graphe non orienté est-elle symétrique ?',
      format: { kind: 'choix', choix: ['Si i est adjacent à j, alors j est adjacent à i', 'Parce que la diagonale est nulle', 'Parce que tous les degrés sont égaux', 'Elle ne l’est pas toujours'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'symetrie', contexte: 'non-oriente' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La diagonale nulle ne rend pas symétrique : c’est le fait que « i relié à j » équivaut à « j relié à i ».' },
        { si: { choix: 2 }, texte: 'Les degrés n’ont pas à être égaux.' },
        { si: { choix: 3 }, texte: 'Pour un graphe NON orienté, elle l’est toujours.' },
      ],
      retourJuste: 'Oui : une arête relie i et j dans les deux sens.',
      retourFaux: 'L’arête i–j est aussi l’arête j–i : coefficients (i, j) et (j, i) égaux.',
    },
    {
      id: 'q-ligne',
      accompagnement: { nouveauxCas: ['v-symetrique', 'v-ligne'] },
      enonce: 'Graphe non orienté : la somme des coefficients de la ligne d’un sommet est égale :',
      format: { kind: 'choix', choix: ['au degré de ce sommet', 'au nombre de sommets', 'au nombre total d’arêtes', 'à 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ligne-degre', contexte: 'non-oriente' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La ligne compte seulement les voisins de ce sommet, pas tous les sommets.' },
        { si: { choix: 2 }, texte: 'Le total des arêtes s’obtient avec toute la matrice (divisée par 2).' },
        { si: { choix: 3 }, texte: 'La somme vaut le nombre de voisins, rarement 1.' },
      ],
      retourJuste: 'Oui : un 1 par voisin.',
      retourFaux: 'Chaque 1 de la ligne est une arête issue du sommet : la somme est son degré.',
    },
    {
      id: 'q-pb-degre',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-sens', 'v-pb-degre'] },
      enonce: 'Avec la matrice M, quel est le degré de C ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-degre', contexte: 'm' } },
      retourJuste: 'Oui : 1 + 1 + 0 + 1.',
      retourFaux: 'Ligne de C : 1, 1, 0, 1. Somme 3.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-pb-degre', 'v-sens'] },
      enonce: 'Un graphe orienté a pour sommets A, B, C (dans cet ordre) et pour arcs A→B, B→C, C→A, A→C. Le coefficient (i, j) vaut 1 s’il y a un arc de i vers j. Que vaut le coefficient ligne B, colonne A ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'oriente', contexte: 'trois-sommets' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : pas d’arc de B vers A.',
      retourFaux: 'Ligne B = départ B, colonne A = arrivée A. Il n’y a pas d’arc B→A : 0.',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-definition', 'v-puissance'] },
      enonce: 'Le coefficient de la ligne i et de la colonne j de $M^{k}$ est :',
      format: { kind: 'choix', choix: ['le nombre de chaînes de longueur k de i à j', 'le coefficient (i, j) de M élevé à la puissance k', 'k fois le coefficient (i, j) de M', 'le degré de i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'puissance', contexte: 'propriete' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Mᵏ est un produit de matrices, pas chaque coefficient élevé à la puissance k.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas une multiplication par k : il faut calculer le produit de matrices.' },
        { si: { choix: 3 }, texte: 'Le degré se lit sur M, pas sur Mᵏ.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Coefficient (i, j) de $M^{k}$ = nombre de chaînes de longueur k reliant i à j.',
    },
    {
      id: 'q-pb-carre',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-degre', 'v-pb-carre'] },
      enonce: 'Que vaut le coefficient ligne A, colonne A de $M^{2}$ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'm' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : A–B–A et A–C–A.',
      retourFaux: 'Ligne A × colonne A : 0 × 0 + 1 × 1 + 1 × 1 + 0 × 0 = 2.',
    },
    {
      id: 'q-pb-chaines',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-degre', 'v-pb-chaines'] },
      enonce: 'Combien de chaînes de longueur 2 relient B à D ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'chaines', contexte: 'm' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : B–C–D.',
      retourFaux: 'Coefficient (B, D) de $M^{2}$ : 1 × 0 + 0 × 0 + 1 × 1 + 0 × 0 = 1. La chaîne B–C–D.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-puissance', 't-sens'] },
      enonce: 'Un graphe sans boucle (aucune arête d’un sommet vers lui-même). La diagonale de sa matrice d’adjacence contient :',
      format: { kind: 'choix', choix: ['uniquement des 0', 'uniquement des 1', 'les degrés', 'des nombres quelconques'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'diagonale' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le coefficient (i, i) vaudrait 1 seulement s’il y avait une boucle en i.',
    },
    {
      id: 'v-symetrique',
      accompagnement: { nouveauxCas: ['v-ligne', 't-carre'] },
      enonce: 'La matrice d’adjacence d’un graphe ORIENTÉ est-elle toujours symétrique ?',
      format: { kind: 'choix', choix: ['Non : un arc de i vers j n’entraîne pas un arc de j vers i', 'Oui, comme pour un graphe non orienté', 'Oui, si la diagonale est nulle', 'Elle n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'symetrie', contexte: 'oriente' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un arc A→B sans arc B→A donne (A, B) = 1 et (B, A) = 0.',
    },
    {
      id: 'v-ligne',
      accompagnement: { nouveauxCas: ['v-symetrique', 't-sens'] },
      enonce: 'Graphe non orienté à 5 arêtes. La somme de TOUS les coefficients de sa matrice d’adjacence vaut :',
      format: { kind: 'choix', choix: ['10', '5', '25', '2,5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ligne-degre', contexte: 'somme-totale' } },
      retourJuste: 'Oui : somme des degrés = 2 × 5.',
      retourFaux: 'Somme de toutes les lignes = somme des degrés = 2 × 5 = 10.',
    },
    {
      id: 'v-pb-degre',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-sens', 't-carre'] },
      enonce: 'Avec la matrice N, quel est le degré de P ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-degre', contexte: 'n' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ligne de P : 0, 1, 1, 1. Somme 3.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-pb-degre', 't-carre'] },
      enonce: 'Un graphe orienté a pour sommets P, Q, R (dans cet ordre) et pour arcs P→Q, Q→R, R→P. Le coefficient (i, j) vaut 1 s’il y a un arc de i vers j. Que vaut le coefficient ligne P, colonne R ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'oriente', contexte: 'cycle' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : l’arc va de R vers P, pas de P vers R.',
      retourFaux: 'Ligne P = départ P. Il n’y a pas d’arc P→R : 0.',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-definition', 't-sens'] },
      enonce: 'Pour compter les chaînes de longueur 3, on calcule :',
      format: { kind: 'choix', choix: ['$M^{3}$ = M × M × M', 'la matrice des cubes des coefficients de M', '3M', 'M + M + M'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'puissance', contexte: 'longueur-trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }],
      retourJuste: 'Oui.',
      retourFaux: '$M^{3}$ est le produit M × M × M.',
    },
    {
      id: 'v-pb-carre',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-degre', 't-sens'] },
      enonce: 'Que vaut le coefficient ligne P, colonne P de $N^{2}$ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'n' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : P–Q–P, P–R–P, P–S–P.',
      retourFaux: 'Ligne P × colonne P : 0 + 1 + 1 + 1 = 3.',
    },
    {
      id: 'v-pb-chaines',
      contexte: 'c-n',
      accompagnement: { nouveauxCas: ['v-pb-degre', 't-carre'] },
      enonce: 'Combien de chaînes de longueur 2 relient S à Q ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'chaines', contexte: 'n' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : S–P–Q.',
      retourFaux: 'Ligne S × colonne Q : 1 × 1 + 0 + 0 + 0 = 1. La chaîne S–P–Q.',
    },

    // ─── Transferts ───
    {
      id: 't-carre',
      enonce: r`Deux sommets reliés par une arête : $M = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Le coefficient (1, 1) de $M^{2}$ vaut :`,
      format: { kind: 'choix', choix: ['1', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre'] }],
      retourJuste: 'Oui : la chaîne 1–2–1.',
      retourFaux: '0 × 0 + 1 × 1 = 1 : la chaîne 1–2–1.',
    },
    {
      id: 't-sens',
      enonce: 'Un graphe orienté n’a qu’un arc, de X vers Y. Le coefficient ligne Y, colonne X vaut :',
      format: { kind: 'choix', choix: ['0', '1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'oriente', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Ligne Y = départ Y : aucun arc ne part de Y.',
    },

    // ─── Sondes ───
    {
      id: 's-carre',
      enonce: 'Le coefficient (1, 1) du produit de deux matrices A × B se calcule avec :',
      format: { kind: 'choix', choix: ['la ligne 1 de A et la colonne 1 de B', 'seulement le coefficient (1, 1) de A et celui de B'], bonne: 0 },
      sonde: { hypothese: 'carre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On multiplie terme à terme la ligne 1 de A par la colonne 1 de B, puis on additionne.',
    },
    {
      id: 's-sens',
      enonce: 'Dans la matrice d’un graphe orienté, la ligne correspond au sommet :',
      format: { kind: 'choix', choix: ['de départ', 'd’arrivée'], bonne: 0 },
      sonde: { hypothese: 'sens', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ligne = départ, colonne = arrivée.',
    },
  ],
};
