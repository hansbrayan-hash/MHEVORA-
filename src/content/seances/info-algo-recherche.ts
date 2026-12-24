import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Algorithmique, sous-chapitre « algorithmes de recherche séquentielle ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : TantQue (structures de contrôle) et le parcours d'un tableau.
 */

export const SEANCE_INFO_ALGO_RECHERCHE: Seance = {
  id: 'seance-info-algo-recherche',
  titre: 'Recherche séquentielle',
  subjectId: 'informatique',
  objectif: 'Écrire et exécuter une recherche séquentielle : parcourir le tableau case par case avec TantQue i ≤ n ET T[i] ≠ x, s’arrêter dès que x est trouvé, et interpréter le résultat (trouvé si i ≤ n).',
  objectifs: [
    'Expliquer le principe de la recherche séquentielle.',
    'Compter les comparaisons effectuées.',
    'Écrire la condition d’arrêt.',
    'Interpréter le résultat i ≤ n.',
  ],
  chapterId: 'algorithmique',
  notions: ['tableaux'],
  competencyId: 'info.algo.ecrire',
  sousChapitre: 'informatique/algorithmique/algorithmes-recherche-sequentielle',
  review: 'pending',
  variantes: {
    'q-principe': ['v-principe'],
    'q-comparaisons': ['v-comparaisons'],
    'q-condition': ['v-condition'],
    'q-resultat': ['v-resultat'],
  },
  limite: 'Tableau non trié ; la recherche dichotomique n’est pas traitée ici.',

  deroule: [
    { kind: 'explication', id: 'e-principe' },
    { kind: 'question', id: 'q-principe' },
    { kind: 'question', id: 'q-comparaisons' },
    { kind: 'explication', id: 'e-algorithme' },
    { kind: 'question', id: 'q-condition' },
    { kind: 'question', id: 'q-resultat' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-principe',
      titre: 'Chercher case par case',
      approches: [
        {
          titre: 'Le principe',
          texte: 'Tu sais parcourir un tableau. Pour savoir si une valeur x est dans T, la RECHERCHE SÉQUENTIELLE compare x à T[1], puis T[2], etc., et S’ARRÊTE dès qu’elle trouve x.\n\nSi x est en case 3, on fait 3 comparaisons. Au pire (x absent ou en dernière case), on compare les n cases.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme chercher un nom dans une liste non rangée : on lit ligne par ligne jusqu’à le trouver.',
        },
      ],
      exemple: { enonce: 'T = [7 ; 2 ; 9 ; 4], x = 9.', etapes: ['7 ≠ 9, 2 ≠ 9, 9 = 9.', 'Trouvé en 3 comparaisons.'] },
    },
    {
      id: 'e-algorithme',
      titre: 'L’algorithme',
      approches: [
        {
          titre: 'TantQue avec deux conditions',
          texte: 'Tu sais utiliser TantQue. La recherche s’écrit :\ni ← 1\nTantQue i ≤ n ET T[i] ≠ x Faire i ← i + 1 FinTantQue\nTrouvé ← (i ≤ n)\n\nOn continue tant qu’il RESTE des cases (i ≤ n) ET qu’on n’a PAS trouvé (T[i] ≠ x). Sortie : si i ≤ n, x est en case i ; si i = n + 1, on a dépassé la fin : x est absent.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux raisons d’arrêter : on a trouvé, ou il n’y a plus de cases.',
        },
      ],
      exemple: { enonce: 'T = [7 ; 2 ; 9], x = 5.', etapes: ['i : 1, 2, 3, 4.', 'i = 4 > 3 : absent.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Comparer x à chaque case dans l’ordre ; s’arrêter dès qu’on trouve.\nTantQue i ≤ n ET T[i] ≠ x : i ← i + 1.\ni ≤ n à la sortie : trouvé en case i ; sinon absent.\nAu pire : n comparaisons.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Teste ton algorithme avec x en 1ʳᵉ case, en dernière case, et absent.',
        },
      ],
      exemple: { enonce: 'x en 1ʳᵉ case.', etapes: ['1 comparaison, i = 1.'] },
    },
    {
      id: 'x-arret',
      titre: 'S’arrêter dès qu’on trouve',
      approches: [
        {
          titre: 'Pas besoin de tout lire',
          texte: 'La recherche séquentielle s’arrête au premier T[i] égal à x : les cases suivantes ne sont pas comparées. Compter toutes les cases revient à confondre recherche et parcours complet (somme, comptage).',
        },
        {
          titre: 'Repère',
          texte: 'Nombre de comparaisons = position de x (si présent).',
        },
      ],
      exemple: { enonce: 'x en case 2 d’un tableau de 10.', etapes: ['2 comparaisons, pas 10.'] },
    },
    {
      id: 'x-condition',
      titre: 'ET, pas OU',
      approches: [
        {
          titre: 'Deux conditions à la fois',
          texte: 'On continue seulement si les DEUX conditions sont vraies : il reste des cases ET on n’a pas trouvé. Avec OU, la boucle continuerait après avoir trouvé x (si i ≤ n reste vrai), ou dépasserait la fin du tableau (si T[i] ≠ x reste vrai).',
        },
        {
          titre: 'Repère',
          texte: 'Continuer = encore des cases ET pas trouvé.',
        },
      ],
      exemple: { enonce: 'Avec OU et x en case 1.', etapes: ['i ≤ n est vrai : la boucle avance quand même.', 'Résultat faux.'] },
    },
  ],

  hypotheses: [
    { id: 'tout-parcourir', erreurId: 'informatique.algo.recherche-arret', libelle: 'tu penses peut-être que la recherche compare toujours toutes les cases', sondes: ['s-comparaisons'], explication: 'x-arret', transferts: ['t-comparaisons'] },
    { id: 'et-ou', erreurId: 'informatique.algo.recherche-condition', libelle: 'tu as peut-être relié les deux conditions de la boucle par OU au lieu de ET', sondes: ['s-condition'], explication: 'x-condition', transferts: ['t-condition'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-principe',
      accompagnement: { nouveauxCas: ['v-comparaisons', 'v-principe'] },
      enonce: 'Le principe de la recherche séquentielle est de :',
      format: { kind: 'choix', choix: ['comparer x à chaque case dans l’ordre jusqu’à le trouver', 'trier d’abord le tableau', 'additionner toutes les cases', 'comparer x à la case du milieu'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'principe-recherche', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Aucun tri n’est nécessaire.' },
        { si: { choix: 2 }, texte: 'C’est un calcul de somme.' },
        { si: { choix: 3 }, texte: 'C’est la recherche dichotomique, sur tableau trié.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Case par case, dans l’ordre.',
    },
    {
      id: 'q-comparaisons',
      accompagnement: { nouveauxCas: ['v-condition', 'v-comparaisons'] },
      enonce: 'T = [15 ; 8 ; 22 ; 8 ; 30 ; 4]. Combien de comparaisons pour trouver x = 22 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-comparaisons', contexte: 'six' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['tout-parcourir'] }],
      pourquoiFaux: [{ si: { valeur: '6' }, texte: 'On s’arrête dès que 22 est trouvé, en case 3.' }],
      retourJuste: 'Oui.',
      retourFaux: '15, 8, 22 : 3 comparaisons.',
    },
    {
      id: 'q-condition',
      accompagnement: { raisonnement: 'r-continuer', guidage: ['g-trouve'], nouveauxCas: ['v-resultat', 'v-condition'] },
      enonce: 'Complète : TantQue i ≤ n … T[i] ≠ x Faire i ← i + 1',
      format: { kind: 'choix', choix: ['ET', 'OU', 'NON', 'Alors'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-arret', contexte: 'connecteur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['et-ou'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec OU, on continuerait après avoir trouvé x tant que i ≤ n.' },
        { si: { choix: 2 }, texte: 'NON n’est pas un connecteur entre deux conditions.' },
        { si: { choix: 3 }, texte: 'Alors appartient à Si.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Encore des cases ET pas trouvé : ET.',
    },
    {
      id: 'q-resultat',
      accompagnement: { nouveauxCas: ['v-principe', 'v-resultat'] },
      enonce: 'Tableau de n = 5 cases. À la sortie de la boucle, i = 6. Que conclure ?',
      format: { kind: 'choix', choix: ['x est absent du tableau', 'x est en case 6', 'x est en case 5', 'x est en case 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-resultat', contexte: 'absent' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il n’y a pas de case 6 : on a dépassé la fin.' },
        { si: { choix: 2 }, texte: 'Si x était en case 5, la boucle se serait arrêtée à i = 5.' },
        { si: { choix: 3 }, texte: 'On s’arrêterait à i = 1.' },
      ],
      retourJuste: 'Oui : i = n + 1.',
      retourFaux: 'i > n : absent.',
    },

    // ─── Variantes ───
    {
      id: 'v-principe',
      accompagnement: { nouveauxCas: ['v-comparaisons', 'v-condition'] },
      enonce: 'La recherche séquentielle exige-t-elle un tableau trié ?',
      format: { kind: 'choix', choix: ['Non', 'Oui', 'Seulement si n > 10', 'Seulement pour des entiers'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'principe-recherche', contexte: 'tri' } },
      retourJuste: 'Oui : elle marche sur n’importe quel tableau.',
      retourFaux: 'Non.',
    },
    {
      id: 'v-comparaisons',
      accompagnement: { nouveauxCas: ['v-condition', 'v-resultat'] },
      enonce: 'Tableau de 50 cases ; x est absent. Combien de comparaisons ?',
      format: { kind: 'nombre', attendu: '50' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-comparaisons', contexte: 'absent' } },
      retourJuste: 'Oui : le pire cas.',
      retourFaux: 'Absent : on compare les 50 cases.',
    },
    {
      id: 'v-condition',
      accompagnement: { nouveauxCas: ['v-resultat', 'v-principe'] },
      enonce: 'Pourquoi la condition i ≤ n est-elle nécessaire ?',
      format: { kind: 'choix', choix: ['Pour ne pas dépasser la fin du tableau si x est absent', 'Pour trier le tableau', 'Pour compter les cases', 'Elle est inutile'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-arret', contexte: 'borne' } },
      retourJuste: 'Oui.',
      retourFaux: 'Sans elle, on lirait T[n + 1], qui n’existe pas.',
    },
    {
      id: 'v-resultat',
      accompagnement: { nouveauxCas: ['v-principe', 'v-comparaisons'] },
      enonce: 'T = [4 ; 9 ; 1 ; 7], x = 1. Valeur de i à la sortie ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-resultat', contexte: 'position' } },
      retourJuste: 'Oui : trouvé en case 3.',
      retourFaux: 'T[3] = 1 : i = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-comparaisons',
      enonce: 'Un surveillant cherche le matricule 12A078 dans une liste non triée de 40 élèves ; il est le 9ᵉ de la liste. Combien de matricules lit-il avec la recherche séquentielle ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-comparaisons', contexte: 'surveillant' } },
      diagnostics: [{ si: { valeur: '40' }, hypotheses: ['tout-parcourir'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il s’arrête au 9ᵉ.',
    },
    {
      id: 't-condition',
      enonce: 'Un élève écrit : TantQue i ≤ n OU T[i] ≠ x Faire i ← i + 1. Avec x en case 2 d’un tableau de 5, où s’arrête i ?',
      format: { kind: 'choix', choix: ['Il dépasse la case 2 : la boucle ne s’arrête pas au bon endroit', 'À i = 2, correctement', 'À i = 1', 'La boucle ne démarre pas'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-arret', contexte: 'erreur-ou' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['et-ou'] }],
      retourJuste: 'Oui : il faut ET.',
      retourFaux: 'À i = 2, i ≤ 5 reste vrai : avec OU, on continue.',
    },

    // ─── Sondes ───
    {
      id: 's-comparaisons',
      enonce: 'Quand x est trouvé, la recherche séquentielle :',
      format: { kind: 'choix', choix: ['s’arrête', 'continue jusqu’à la fin'], bonne: 0 },
      sonde: { hypothese: 'tout-parcourir', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle s’arrête.',
    },
    {
      id: 's-condition',
      enonce: 'Les deux conditions de la boucle sont reliées par :',
      format: { kind: 'choix', choix: ['ET', 'OU'], bonne: 0 },
      sonde: { hypothese: 'et-ou', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'ET.',
    },

    // ─── Appui ───
    {
      id: 'r-continuer',
      appui: 'raisonnement',
      enonce: 'On doit continuer à chercher si :',
      format: { kind: 'choix', choix: ['il reste des cases ET on n’a pas trouvé', 'il reste des cases OU on n’a pas trouvé'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['et-ou'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Si l’on a trouvé, on doit s’arrêter même s’il reste des cases.' }],
      retourJuste: 'Exact : les deux à la fois.',
      retourFaux: 'Les deux à la fois : ET.',
    },
    {
      id: 'g-trouve',
      appui: 'guidage',
      enonce: 'x vient d’être trouvé en case 2 (n = 5). Faut-il continuer ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, il reste des cases'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['et-ou'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Trouver x suffit à arrêter.' }],
      retourJuste: 'Exact : la condition doit devenir fausse, donc ET.',
      retourFaux: 'Non : d’où le ET.',
    },
  ],
};
