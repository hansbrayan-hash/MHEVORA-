import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Algorithmique, sous-chapitre « tableaux unidimensionnels ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la boucle Pour (séance précédente) et une plage de cellules B2:B10 du tableur.
 */

export const SEANCE_INFO_ALGO_TABLEAUX: Seance = {
  id: 'seance-info-algo-tableaux',
  titre: 'Tableaux à une dimension',
  subjectId: 'informatique',
  objectif: 'Déclarer un tableau T[1..n], lire et modifier une case T[i] par son indice, et parcourir le tableau avec une boucle Pour pour calculer une somme ou compter des éléments.',
  objectifs: [
    'Déclarer un tableau et repérer une case par son indice.',
    'Distinguer l’indice et la valeur.',
    'Parcourir un tableau avec Pour.',
    'Calculer une somme ou un comptage.',
  ],
  chapterId: 'algorithmique',
  notions: ['tableaux'],
  competencyId: 'info.algo.ecrire',
  sousChapitre: 'informatique/algorithmique/tableaux-unidimensionnels',
  review: 'pending',
  variantes: {
    'q-case': ['v-case'],
    'q-indice': ['v-indice'],
    'q-somme': ['v-somme'],
    'q-compter': ['v-compter'],
  },
  limite: 'Indices de 1 à n ; les tableaux à deux dimensions ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-tableau' },
    { kind: 'question', id: 'q-case' },
    { kind: 'question', id: 'q-indice' },
    { kind: 'explication', id: 'e-parcours' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-tableau',
      titre: 'Des cases numérotées',
      approches: [
        {
          titre: 'Indice et valeur',
          texte: 'Tu connais la plage B2:B10 du tableur, une colonne de cellules. Un TABLEAU est une suite de cases de MÊME TYPE, repérées par un INDICE :\nT : Tableau[1..5] d’Entier déclare 5 cases d’entiers.\nT[i] désigne la case d’indice i.\n\nNe pas confondre : l’INDICE i est la position (1, 2, 3…) ; T[i] est la VALEUR rangée dans la case. Si T = [8 ; 3 ; 12 ; 5 ; 9], alors T[3] = 12.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un tableau, c’est une rangée de casiers numérotés ; T[3] est le contenu du casier n° 3.',
        },
      ],
      exemple: { enonce: 'T = [8 ; 3 ; 12 ; 5 ; 9] ; T[2] ← 7.', etapes: ['La 2ᵉ case reçoit 7.', 'T = [8 ; 7 ; 12 ; 5 ; 9].'] },
    },
    {
      id: 'e-parcours',
      titre: 'Parcourir avec Pour',
      approches: [
        {
          titre: 'Une case par tour',
          texte: 'Tu sais que Pour fait un nombre de tours connu. Pour traiter toutes les cases, i va de 1 à n :\ns ← 0\nPour i ← 1 à n Faire s ← s + T[i] FinPour\ncalcule la SOMME des valeurs.\n\nCompter les valeurs vérifiant une condition :\nc ← 0\nPour i ← 1 à n Faire Si T[i] ≥ 10 Alors c ← c + 1 FinSi FinPour',
        },
        {
          titre: 'Plus simplement',
          texte: 'On ajoute T[i] (la valeur), jamais i (la position).',
        },
      ],
      exemple: { enonce: 'T = [4 ; 6 ; 5] : somme ?', etapes: ['s = 4, puis 10, puis 15.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'T : Tableau[1..n] de Type ; T[i] : valeur de la case d’indice i.\nIndice = position ; T[i] = contenu.\nParcours : Pour i ← 1 à n ; somme s ← s + T[i] ; comptage avec un Si.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans la boucle, chaque calcul porte sur T[i], pas sur i.',
        },
      ],
      exemple: { enonce: 'Moyenne d’un tableau de 5 notes.', etapes: ['Somme, puis division par 5.'] },
    },
    {
      id: 'x-indice',
      titre: 'Position ou contenu',
      approches: [
        {
          titre: 'Deux nombres différents',
          texte: 'i est un numéro de case ; T[i] est ce qu’elle contient. Dans T = [8 ; 3 ; 12], l’indice 3 désigne la case qui contient 12. Additionner i au lieu de T[i] calcule 1 + 2 + 3 = 6, la somme des positions, et non celle des valeurs.',
        },
        {
          titre: 'Repère',
          texte: 'i = adresse ; T[i] = contenu.',
        },
      ],
      exemple: { enonce: 'T = [8 ; 3 ; 12] ; somme des valeurs.', etapes: ['8 + 3 + 12 = 23.'] },
    },
    {
      id: 'x-compteur',
      titre: 'Initialiser le compteur',
      approches: [
        {
          titre: 'Avant la boucle, à zéro',
          texte: 'Un compteur ou une somme doit valoir 0 AVANT la boucle, et augmenter DANS la boucle. Le remettre à 0 dans la boucle efface les tours précédents ; l’oublier laisse une valeur inconnue au départ.',
        },
        {
          titre: 'Repère',
          texte: 'c ← 0 avant ; c ← c + 1 dedans.',
        },
      ],
      exemple: { enonce: 'Compter les notes ≥ 10 de [12 ; 8 ; 15].', etapes: ['c : 1, 1, 2.'] },
    },
  ],

  hypotheses: [
    { id: 'indice-valeur', erreurId: 'informatique.algo.indice-valeur', libelle: 'tu as peut-être confondu l’indice i et la valeur T[i]', sondes: ['s-indice'], explication: 'x-indice', transferts: ['t-indice'] },
    { id: 'compteur', erreurId: 'informatique.algo.compteur', libelle: 'tu as peut-être mal initialisé ou mal mis à jour le compteur', sondes: ['s-compter'], explication: 'x-compteur', transferts: ['t-compter'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-case',
      accompagnement: { nouveauxCas: ['v-indice', 'v-case'] },
      enonce: 'T = [8 ; 3 ; 12 ; 5 ; 9]. Que vaut T[4] ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-case', contexte: 'cinq' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['indice-valeur'] }],
      pourquoiFaux: [{ si: { valeur: '4' }, texte: '4 est l’indice ; on demande la valeur rangée dans la case 4.' }, { si: { valeur: '12' }, texte: '12 est en case 3.' }],
      retourJuste: 'Oui.',
      retourFaux: 'Case n° 4 : 5.',
    },
    {
      id: 'q-indice',
      accompagnement: { nouveauxCas: ['v-somme', 'v-indice'] },
      enonce: 'T = [8 ; 3 ; 12 ; 5 ; 9]. À quel indice se trouve la valeur 12 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indice-valeur', contexte: 'position' } },
      diagnostics: [{ si: { valeur: '12' }, hypotheses: ['indice-valeur'] }],
      pourquoiFaux: [{ si: { valeur: '12' }, texte: '12 est la valeur ; l’indice est sa position.' }],
      retourJuste: 'Oui : T[3] = 12.',
      retourFaux: 'Troisième case : indice 3.',
    },
    {
      id: 'q-somme',
      accompagnement: { raisonnement: 'r-ajouter', guidage: ['g-premier'], nouveauxCas: ['v-compter', 'v-somme'] },
      enonce: 'T = [4 ; 7 ; 2 ; 6]\ns ← 0\nPour i ← 1 à 4 Faire s ← s + T[i] FinPour\nValeur finale de s ?',
      format: { kind: 'nombre', attendu: '19' },
      evaluation: { niveau: 'application', situation: { capacite: 'parcourir', contexte: 'somme' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['indice-valeur'] }],
      pourquoiFaux: [{ si: { valeur: '10' }, texte: '10 = 1 + 2 + 3 + 4 : ce sont les indices, pas les valeurs.' }],
      retourJuste: 'Oui : 4 + 7 + 2 + 6.',
      retourFaux: 's : 4, 11, 13, 19.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-case', 'v-compter'] },
      enonce: 'Notes = [12 ; 8 ; 15 ; 9 ; 10]\nc ← 0\nPour i ← 1 à 5 Faire Si Notes[i] ≥ 10 Alors c ← c + 1 FinSi FinPour\nValeur de c ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter', contexte: 'admis' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['compteur'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: 'Le compteur s’accumule sur tous les tours ; il n’est pas remis à zéro.' }, { si: { valeur: '2' }, texte: '10 ≥ 10 est vrai : 10 compte aussi.' }],
      retourJuste: 'Oui : 12, 15 et 10.',
      retourFaux: '12, 15, 10 : c = 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-case',
      accompagnement: { nouveauxCas: ['v-indice', 'v-somme'] },
      enonce: 'T = [2 ; 4 ; 6] ; on exécute T[1] ← T[1] + T[3]. Que vaut T[1] ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-case', contexte: 'affectation' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['indice-valeur'] }],
      retourJuste: 'Oui : 2 + 6.',
      retourFaux: 'T[1] + T[3] = 2 + 6 = 8.',
    },
    {
      id: 'v-indice',
      accompagnement: { nouveauxCas: ['v-somme', 'v-compter'] },
      enonce: 'Combien de cases a le tableau déclaré T : Tableau[1..40] de Réel ?',
      format: { kind: 'nombre', attendu: '40' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indice-valeur', contexte: 'taille' } },
      retourJuste: 'Oui.',
      retourFaux: 'De 1 à 40 : 40 cases.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-compter', 'v-case'] },
      enonce: 'P = [500 ; 250 ; 1000] (prix en F). Somme des prix calculée par la boucle Pour ?',
      format: { kind: 'nombre', attendu: '1750' },
      evaluation: { niveau: 'application', situation: { capacite: 'parcourir', contexte: 'prix' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['indice-valeur'] }],
      retourJuste: 'Oui.',
      retourFaux: '500 + 250 + 1000 = 1750.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-case', 'v-indice'] },
      enonce: 'Où placer c ← 0 dans un algorithme de comptage ?',
      format: { kind: 'choix', choix: ['Avant la boucle', 'Au début de chaque tour', 'Après la boucle', 'Nulle part'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'compter', contexte: 'initialiser' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compteur'] }, { si: { choix: 3 }, hypotheses: ['compteur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Avant la boucle.',
    },

    // ─── Transferts ───
    {
      id: 't-indice',
      enonce: 'Ventes de la semaine V = [3 ; 0 ; 5 ; 2 ; 4 ; 6 ; 1] (lundi = indice 1). Combien de ventes le vendredi (V[5]) ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'lire-case', contexte: 'semaine' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['indice-valeur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'V[5] = 4.',
    },
    {
      id: 't-compter',
      enonce: 'Un médecin note les températures T = [37 ; 38,5 ; 39 ; 36,8]. Il compte celles ≥ 38 avec un compteur. Valeur finale ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter', contexte: 'fievre' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['compteur'] }],
      retourJuste: 'Oui : 38,5 et 39.',
      retourFaux: '38,5 et 39 : 2.',
    },

    // ─── Sondes ───
    {
      id: 's-indice',
      enonce: 'Dans T[i], i représente :',
      format: { kind: 'choix', choix: ['la position de la case', 'la valeur rangée'], bonne: 0 },
      sonde: { hypothese: 'indice-valeur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La position.',
    },
    {
      id: 's-compter',
      enonce: 'Un compteur est mis à 0 :',
      format: { kind: 'choix', choix: ['une fois, avant la boucle', 'à chaque tour'], bonne: 0 },
      sonde: { hypothese: 'compteur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une fois, avant.',
    },

    // ─── Appui ───
    {
      id: 'r-ajouter',
      appui: 'raisonnement',
      enonce: 'Au tour i = 2, qu’ajoute-t-on à s ?',
      format: { kind: 'choix', choix: ['T[2], soit 7', 'i, soit 2'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indice-valeur'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’instruction est s ← s + T[i] : on ajoute la valeur.' }],
      retourJuste: 'Exact.',
      retourFaux: 'T[2] = 7.',
    },
    {
      id: 'g-premier',
      appui: 'guidage',
      enonce: 'Après le premier tour (i = 1), que vaut s ?',
      format: { kind: 'nombre', attendu: '4' },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['indice-valeur'] }],
      pourquoiFaux: [{ si: { valeur: '1' }, texte: '1 est l’indice ; T[1] = 4.' }],
      retourJuste: 'Exact : puis 11, 13, 19.',
      retourFaux: '0 + T[1] = 4.',
    },
  ],
};
