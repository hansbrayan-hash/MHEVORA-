import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Algorithmique, sous-chapitre « extremums et tri par insertion ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le parcours d'un tableau et la recherche séquentielle (séances précédentes),
 * et le geste de ranger des cartes dans sa main.
 */

export const SEANCE_INFO_ALGO_TRI: Seance = {
  id: 'seance-info-algo-tri',
  titre: 'Maximum, minimum et tri par insertion',
  subjectId: 'informatique',
  objectif: 'Trouver le maximum (ou le minimum) d’un tableau en gardant la meilleure valeur rencontrée, puis exécuter à la main le tri par insertion : insérer chaque élément dans la partie gauche déjà triée en décalant les plus grands.',
  objectifs: [
    'Écrire la recherche du maximum.',
    'Initialiser max avec T[1].',
    'Exécuter un passage du tri par insertion.',
    'Donner le tableau après chaque passage.',
  ],
  chapterId: 'algorithmique',
  notions: ['tableaux'],
  competencyId: 'info.algo.ecrire',
  sousChapitre: 'informatique/algorithmique/extremums-tri-insertion',
  review: 'pending',
  variantes: {
    'q-max': ['v-max'],
    'q-init': ['v-init'],
    'q-passage': ['v-passage'],
    'q-principe': ['v-principe'],
  },
  limite: 'Tri croissant ; les autres tris (sélection, bulles) ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-max' },
    { kind: 'question', id: 'q-max' },
    { kind: 'question', id: 'q-init' },
    { kind: 'explication', id: 'e-tri' },
    { kind: 'question', id: 'q-principe' },
    { kind: 'question', id: 'q-passage' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-max',
      titre: 'Garder la meilleure valeur',
      approches: [
        {
          titre: 'Recherche du maximum',
          texte: 'Tu sais parcourir un tableau. Pour le MAXIMUM, on garde la plus grande valeur rencontrée :\nmax ← T[1]\nPour i ← 2 à n Faire Si T[i] > max Alors max ← T[i] FinSi FinPour\n\nOn part de T[1] (une vraie valeur du tableau), puis chaque case plus grande remplace max. Pour le MINIMUM, on remplace > par <.\n\nPour suivre l’algorithme, on remplit un TABLEAU DE SUIVI : une colonne par tour, et la valeur de max après ce tour.',
          tableau: { entetes: ['i', '—', '2', '3', '4', '5'], lignes: [['T[i]', '7', '12', '5', '15', '9'], ['max', '7', '12', '12', '**15**', '15']], legende: 'Tableau de suivi : une colonne par tour, et la valeur de max après ce tour.' },
        },
        {
          titre: 'Plus simplement',
          texte: 'T = [7 ; 12 ; 5 ; 15 ; 9] : max vaut 7, puis 12, reste 12, puis 15, reste 15.',
        },
      ],
      exemple: { enonce: 'Minimum de [7 ; 12 ; 5 ; 15].', etapes: ['min : 7, 7, 5, 5.', 'Minimum 5.'] },
    },
    {
      id: 'e-tri',
      titre: 'Le tri par insertion',
      approches: [
        {
          titre: 'Insérer dans la partie triée',
          texte: 'Tu sais comparer des valeurs. Le TRI PAR INSERTION range le tableau dans l’ordre croissant, comme on range des cartes dans sa main. À chaque passage (i de 2 à n), la partie GAUCHE est déjà triée ; on prend T[i] (la « clé ») et on l’INSÈRE à sa place en DÉCALANT d’une case vers la droite les éléments plus grands.\n\n[5 ; 2 ; 4 ; 1 ; 3] :\ni = 2 → [2 ; 5 ; 4 ; 1 ; 3]\ni = 3 → [2 ; 4 ; 5 ; 1 ; 3]\ni = 4 → [1 ; 2 ; 4 ; 5 ; 3]\ni = 5 → [1 ; 2 ; 3 ; 4 ; 5]',
          tableau: { entetes: ['Passage', 'Clé', 'T[1]', 'T[2]', 'T[3]', 'T[4]', 'T[5]'], lignes: [['Départ', '—', '5', '2', '4', '1', '3'], ['i = 2', '2', '**2**', '**5**', '4', '1', '3'], ['i = 3', '4', '**2**', '**4**', '**5**', '1', '3'], ['i = 4', '1', '**1**', '**2**', '**4**', '**5**', '3'], ['i = 5', '3', '**1**', '**2**', '**3**', '**4**', '**5**']], legende: 'En gras : la partie gauche, déjà triée. Elle grandit d’une case à chaque passage.' },
        },
        {
          titre: 'Plus simplement',
          texte: 'On prend l’élément suivant et on le fait glisser vers la gauche tant que son voisin est plus grand.',
        },
      ],
      exemple: { enonce: 'Partie triée [3 ; 8], clé 5.', etapes: ['8 > 5 : 8 se décale.', '3 < 5 : on insère : [3 ; 5 ; 8].'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Maximum : max ← T[1], puis remplacer si T[i] > max.\nTri par insertion : pour i de 2 à n, insérer T[i] dans la partie gauche triée en décalant les plus grands.\nn − 1 passages ; très rapide si le tableau est presque trié.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Après le passage i, les i premières cases sont triées entre elles.',
        },
      ],
      exemple: { enonce: 'Tableau de 6 éléments.', etapes: ['5 passages.'] },
    },
    {
      id: 'x-init',
      titre: 'Partir d’une vraie valeur',
      approches: [
        {
          titre: 'Pourquoi T[1] et pas 0',
          texte: 'Si l’on initialise max ← 0 et que toutes les valeurs sont négatives (températures en hiver : −3, −8, −1), max reste 0, une valeur qui n’est même pas dans le tableau. En partant de T[1], on part d’une vraie valeur : le résultat est toujours juste.',
        },
        {
          titre: 'Repère',
          texte: 'max ← T[1] ; puis i de 2 à n.',
        },
      ],
      exemple: { enonce: 'T = [−3 ; −8 ; −1].', etapes: ['max ← −3 ; −1 > −3 : max = −1.'] },
    },
    {
      id: 'x-insertion',
      titre: 'Insérer, pas échanger au hasard',
      approches: [
        {
          titre: 'Seule la clé se déplace vers la gauche',
          texte: 'À un passage, on ne touche qu’à la partie gauche et à la clé T[i]. On ne trie pas tout d’un coup, et on n’échange pas avec n’importe quelle case. La clé recule tant que son voisin de gauche est plus grand ; les éléments plus grands avancent d’une case.',
        },
        {
          titre: 'Repère',
          texte: 'Après le passage i, la partie droite (au-delà de i) n’a pas bougé.',
        },
      ],
      exemple: { enonce: '[2 ; 5 ; 4 ; 1 ; 3], passage i = 3.', etapes: ['Clé 4 : 5 se décale.', '[2 ; 4 ; 5 ; 1 ; 3] ; 1 et 3 n’ont pas bougé.'] },
    },
  ],

  hypotheses: [
    { id: 'init-zero', erreurId: 'informatique.algo.init-maximum', libelle: 'tu as peut-être initialisé le maximum à 0 au lieu de T[1]', sondes: ['s-init'], explication: 'x-init', transferts: ['t-init'] },
    { id: 'tout-trier', erreurId: 'informatique.algo.passage-insertion', libelle: 'tu as peut-être trié tout le tableau d’un coup au lieu d’insérer seulement la clé', sondes: ['s-passage'], explication: 'x-insertion', transferts: ['t-passage'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-max',
      accompagnement: { nouveauxCas: ['v-init', 'v-max'] },
      enonce: 'T = [7 ; 12 ; 5 ; 15 ; 9]. Valeur finale de max avec l’algorithme du maximum ?',
      tableau: { entetes: ['i', '—', '2', '3', '4', '5'], lignes: [['T[i]', '7', '12', '5', '15', '9'], ['max', '7', '', '', '', '?']] },
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'application', situation: { capacite: 'maximum', contexte: 'cinq' } },
      pourquoiFaux: [{ si: { valeur: '9' }, texte: 'max ne prend pas la dernière valeur, mais la plus grande.' }, { si: { valeur: '12' }, texte: '15 > 12 : max est remplacé au 4ᵉ tour.' }],
      retourJuste: 'Oui.',
      retourFaux: 'max : 7, 12, 12, 15, 15.',
    },
    {
      id: 'q-init',
      accompagnement: { raisonnement: 'r-negatif', guidage: ['g-zero'], nouveauxCas: ['v-passage', 'v-init'] },
      enonce: 'Températures T = [−3 ; −8 ; −1 ; −5]. Un élève écrit max ← 0 puis applique l’algorithme. Quel résultat obtient-il ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'initialiser-max', contexte: 'negatif' } },
      indice: 'Aucune température n’est supérieure à 0 : max est-il remplacé une seule fois ?',
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['init-zero'] }],
      pourquoiFaux: [{ si: { valeur: '-1' }, texte: '−1 est le vrai maximum, mais −1 > 0 est faux : avec max ← 0, il n’est jamais retenu.' }],
      retourJuste: 'Oui : un résultat faux. Il fallait max ← T[1].',
      retourFaux: 'max reste 0 : il faut partir de T[1].',
    },
    {
      id: 'q-principe',
      accompagnement: { nouveauxCas: ['v-max', 'v-principe'] },
      enonce: 'Au début du passage i du tri par insertion, que sait-on de la partie T[1..i−1] ?',
      format: { kind: 'choix', choix: ['Elle est déjà triée', 'Elle contient les plus petites valeurs du tableau', 'Elle est vide', 'Elle n’a jamais été regardée'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'principe-insertion', contexte: 'invariant' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Triée entre elles, oui ; mais une valeur plus petite peut encore arriver de la droite.' },
        { si: { choix: 2 }, texte: 'Elle contient i − 1 éléments.' },
        { si: { choix: 3 }, texte: 'Les passages précédents l’ont triée.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La partie gauche est triée.',
    },
    {
      id: 'q-passage',
      accompagnement: { nouveauxCas: ['v-principe', 'v-passage'] },
      enonce: 'Tableau [2 ; 4 ; 5 ; 1 ; 3]. Quel est le tableau après le passage i = 4 ?',
      tableau: { entetes: ['Passage', 'Clé', 'T[1]', 'T[2]', 'T[3]', 'T[4]', 'T[5]'], lignes: [['Avant', '—', '2', '4', '5', '1', '3'], ['i = 4', '1', '?', '?', '?', '?', '3']] },
      format: { kind: 'choix', choix: ['[1 ; 2 ; 4 ; 5 ; 3]', '[1 ; 2 ; 3 ; 4 ; 5]', '[2 ; 4 ; 1 ; 5 ; 3]', '[2 ; 1 ; 4 ; 5 ; 3]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-insertion', contexte: 'passage-4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-trier'] }, { si: { choix: 2 }, hypotheses: ['tout-trier'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un passage n’insère que la clé T[4] = 1 ; le 3 attend le passage suivant.' },
        { si: { choix: 2 }, texte: '1 doit reculer tant que son voisin est plus grand : jusqu’au début.' },
        { si: { choix: 3 }, texte: '2 > 1 : le 1 doit encore reculer.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La clé 1 recule jusqu’au début ; 3 ne bouge pas.',
    },

    // ─── Variantes ───
    {
      id: 'v-max',
      accompagnement: { nouveauxCas: ['v-init', 'v-passage'] },
      enonce: 'Que faut-il changer dans l’algorithme du maximum pour obtenir le minimum ?',
      format: { kind: 'choix', choix: ['Remplacer T[i] > max par T[i] < min', 'Commencer à i = 1', 'Initialiser à 100', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'maximum', contexte: 'minimum' } },
      retourJuste: 'Oui.',
      retourFaux: 'On inverse la comparaison.',
    },
    {
      id: 'v-init',
      accompagnement: { nouveauxCas: ['v-passage', 'v-principe'] },
      enonce: 'Avec max ← T[1], la boucle Pour commence à :',
      format: { kind: 'choix', choix: ['i ← 2', 'i ← 0', 'i ← n', 'i ← 1, obligatoirement'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'initialiser-max', contexte: 'debut' } },
      retourJuste: 'Oui : T[1] est déjà pris en compte.',
      retourFaux: 'i ← 2.',
    },
    {
      id: 'v-passage',
      accompagnement: { nouveauxCas: ['v-principe', 'v-max'] },
      enonce: 'Tableau [5 ; 2 ; 4 ; 1 ; 3]. Après le passage i = 2 ?',
      format: { kind: 'choix', choix: ['[2 ; 5 ; 4 ; 1 ; 3]', '[1 ; 2 ; 3 ; 4 ; 5]', '[5 ; 2 ; 4 ; 1 ; 3]', '[2 ; 4 ; 5 ; 1 ; 3]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-insertion', contexte: 'passage-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-trier'] }, { si: { choix: 3 }, hypotheses: ['tout-trier'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On insère seulement 2 avant 5.',
    },
    {
      id: 'v-principe',
      accompagnement: { nouveauxCas: ['v-max', 'v-init'] },
      enonce: 'Combien de passages fait le tri par insertion sur un tableau de 8 éléments ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'principe-insertion', contexte: 'passages' } },
      retourJuste: 'Oui : i de 2 à 8.',
      retourFaux: 'n − 1 = 7.',
    },

    // ─── Transferts ───
    {
      id: 't-init',
      enonce: 'Un club relève les soldes (en F) de ses membres : [−2000 ; −500 ; −1500]. Pour trouver le solde le plus élevé, faut-il écrire max ← 0 ou max ← T[1] ?',
      format: { kind: 'choix', choix: ['max ← T[1] : sinon on obtient 0, qui n’est pas un solde', 'max ← 0 : c’est plus simple', 'Les deux donnent −500', 'max ← −1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'initialiser-max', contexte: 'soldes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['init-zero'] }, { si: { choix: 2 }, hypotheses: ['init-zero'] }],
      retourJuste: 'Oui : le résultat est −500.',
      retourFaux: 'max ← T[1] ; avec 0, on obtient 0.',
    },
    {
      id: 't-passage',
      enonce: 'Un bibliothécaire range des livres par numéro avec le tri par insertion : [3 ; 7 ; 9 ; 4 ; 1]. Rangée après le passage i = 4 ?',
      format: { kind: 'choix', choix: ['[3 ; 4 ; 7 ; 9 ; 1]', '[1 ; 3 ; 4 ; 7 ; 9]', '[3 ; 7 ; 4 ; 9 ; 1]', '[4 ; 3 ; 7 ; 9 ; 1]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-insertion', contexte: 'bibliotheque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-trier'] }, { si: { choix: 2 }, hypotheses: ['tout-trier'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La clé 4 se place entre 3 et 7 ; 1 attend.',
    },

    // ─── Sondes ───
    {
      id: 's-init',
      enonce: 'On initialise max avec :',
      format: { kind: 'choix', choix: ['T[1]', '0'], bonne: 0 },
      sonde: { hypothese: 'init-zero', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'T[1].',
    },
    {
      id: 's-passage',
      enonce: 'Un passage du tri par insertion déplace :',
      format: { kind: 'choix', choix: ['la clé T[i] dans la partie gauche', 'tous les éléments à leur place finale'], bonne: 0 },
      sonde: { hypothese: 'tout-trier', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Seulement la clé.',
    },

    // ─── Appui ───
    {
      id: 'r-negatif',
      appui: 'raisonnement',
      enonce: 'Avec max ← 0, la condition −3 > 0 est-elle vraie ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['init-zero'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Un nombre négatif est toujours inférieur à 0.' }],
      retourJuste: 'Exact : max n’est jamais remplacé.',
      retourFaux: 'Non.',
    },
    {
      id: 'g-zero',
      appui: 'guidage',
      enonce: 'Toutes les températures sont négatives. Avec max ← 0, combien de fois max est-il remplacé ?',
      format: { kind: 'nombre', attendu: '0' },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['init-zero'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'Aucune valeur n’est supérieure à 0.' }],
      retourJuste: 'Exact : le résultat reste 0, faux.',
      retourFaux: 'Jamais : il reste 0.',
    },
  ],
};
