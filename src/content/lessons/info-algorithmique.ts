import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoAlgorithmique: Lesson = {
  id: 'info-algorithmique',
  subjectId: 'informatique',
  chapterId: 'algorithmique',
  notionIds: ['algorithme', 'tableaux'],
  chapter: 'Structures algorithmiques avancées',
  notion: 'Structures de contrôle, tableaux à une dimension, enregistrements, recherche séquentielle, recherche d’extremum, tri par insertion',
  title: 'Structures algorithmiques avancées',
  minutes: 50,
  review: 'pending',
  objectives: [
    'utiliser les structures conditionnelles et répétitives',
    'déclarer et parcourir un tableau à une dimension',
    'définir et utiliser un enregistrement',
    'écrire une recherche séquentielle et une recherche de maximum',
    'écrire et exécuter à la main le tri par insertion',
  ],
  blocks: [
    { type: 'section', title: 'Rappels : structures de contrôle' },
    { type: 'code', language: 'Pseudo-code', code: 'Si condition Alors\n  instructions\nSinon\n  instructions\nFinSi\n\nPour i ← 1 à n Faire\n  instructions\nFinPour\n\nTantQue condition Faire\n  instructions\nFinTantQue\n\nRépéter\n  instructions\nJusqu’à condition' },
    { type: 'note', kind: 'astuce', text: 'Utilise Pour quand le nombre de tours est connu à l’avance, TantQue quand il dépend d’une condition testée avant chaque tour, Répéter quand il faut au moins un tour (contrôle de saisie).' },
    {
      type: 'method', title: 'Exécuter un algorithme à la main : le tableau de suivi', steps: [
        'Faire une colonne par variable (et une colonne « Tour » ou « Test » pour savoir où l’on en est).',
        'Première ligne : la valeur de chaque variable avant la boucle (après les affectations de départ).',
        'Pour chaque tour, écrire une nouvelle ligne : on calcule les nouvelles valeurs à partir de la ligne précédente, dans l’ordre des instructions.',
        'Avec TantQue, tester la condition AVANT chaque tour : si elle est fausse, on n’écrit plus de ligne, la boucle est finie.',
        'La dernière ligne donne les valeurs finales ; le nombre de lignes de tours donne le nombre de tours.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['Tour', 'i', 's'],
        lignes: [['Avant', '—', '0'], ['1', '1', '1'], ['2', '2', '3'], ['3', '3', '6'], ['4', '4', '**10**']],
        legende: 'Suivi de : s ← 0 ; Pour i ← 1 à 4 Faire s ← s + i FinPour. À la fin, s = 10.',
      },
    },

    { type: 'section', title: 'Tableaux et enregistrements' },
    { type: 'definition', term: 'Tableau à une dimension', text: 'Suite de cases de même type, repérées par un indice. T[i] désigne la case d’indice i. On le parcourt avec une boucle Pour.' },
    { type: 'definition', term: 'Enregistrement', text: 'Structure qui regroupe des champs de types différents sous un même nom. On accède à un champ avec un point : e.nom.' },
    { type: 'code', language: 'Pseudo-code', code: 'Type Eleve = Enregistrement\n  nom     : Chaîne\n  moyenne : Réel\nFinEnregistrement\n\nVariables classe : Tableau[1..40] de Eleve\n          e      : Eleve\ne.nom ← "Atangana"\ne.moyenne ← 12.5' },

    { type: 'section', title: 'Recherche séquentielle et extremum' },
    { type: 'code', language: 'Pseudo-code', code: 'Fonction Recherche(T : Tableau[1..n] d’Entier, x : Entier) : Booléen\n  i ← 1\n  TantQue i ≤ n ET T[i] ≠ x Faire\n    i ← i + 1\n  FinTantQue\n  Retourner i ≤ n\nFinFonction', caption: 'On s’arrête dès que x est trouvé ; au pire, on parcourt les n cases.' },
    { type: 'code', language: 'Pseudo-code', code: 'max ← T[1]\nPour i ← 2 à n Faire\n  Si T[i] > max Alors\n    max ← T[i]\n  FinSi\nFinPour', caption: 'Recherche du maximum : on garde la plus grande valeur rencontrée.' },

    { type: 'section', title: 'Le tri par insertion' },
    { type: 'text', text: 'Principe : on parcourt le tableau de gauche à droite. À chaque étape, la partie gauche est déjà triée ; on y insère l’élément suivant à sa place en décalant vers la droite les éléments plus grands, comme on range des cartes dans sa main.' },
    { type: 'code', language: 'Pseudo-code', code: 'Pour i ← 2 à n Faire\n  cle ← T[i]\n  j ← i − 1\n  TantQue j ≥ 1 ET T[j] > cle Faire\n    T[j + 1] ← T[j]\n    j ← j − 1\n  FinTantQue\n  T[j + 1] ← cle\nFinPour' },
    {
      type: 'example', title: 'Exécution à la main', statement: 'Applique le tri par insertion au tableau [5 ; 2 ; 4 ; 1 ; 3] et donne le tableau après chaque passage.',
      steps: ['i = 2 : on insère 2 avant 5 → [2 ; 5 ; 4 ; 1 ; 3].', 'i = 3 : on insère 4 entre 2 et 5 → [2 ; 4 ; 5 ; 1 ; 3].', 'i = 4 : on insère 1 au début → [1 ; 2 ; 4 ; 5 ; 3].', 'i = 5 : on insère 3 entre 2 et 4 → [1 ; 2 ; 3 ; 4 ; 5].'],
      result: 'Tableau trié : [1 ; 2 ; 3 ; 4 ; 5], en 4 passages.',
    },
    {
      type: 'table', table: {
        entetes: ['Passage', 'Clé', 'T[1]', 'T[2]', 'T[3]', 'T[4]', 'T[5]'],
        lignes: [['Départ', '—', '5', '2', '4', '1', '3'], ['i = 2', '2', '**2**', '**5**', '4', '1', '3'], ['i = 3', '4', '**2**', '**4**', '**5**', '1', '3'], ['i = 4', '1', '**1**', '**2**', '**4**', '**5**', '3'], ['i = 5', '3', '**1**', '**2**', '**3**', '**4**', '**5**']],
        legende: 'En gras : la partie gauche, déjà triée ; elle grandit d’une case à chaque passage.',
      },
    },
    { type: 'note', kind: 'remarque', text: 'Dans le pire des cas (tableau trié à l’envers), le tri par insertion fait environ n²/2 comparaisons ; il est très rapide si le tableau est presque trié.' },

    {
      type: 'summary', items: [
        'Si, Pour, TantQue, Répéter : choisir selon que le nombre de tours est connu ou non.',
        'Tableau : cases de même type, T[i] ; enregistrement : champs de types différents, e.champ.',
        'Recherche séquentielle : parcourir jusqu’à trouver ; maximum : garder la plus grande valeur.',
        'Tri par insertion : insérer chaque élément dans la partie gauche déjà triée.',
      ],
    },
  ],
};
