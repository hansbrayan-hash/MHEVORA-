import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Algorithmique, sous-chapitre « structures de contrôle ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la fonction SI du tableur (chapitre Tableur) et la recette de cuisine, suite d'étapes.
 */

export const SEANCE_INFO_ALGO_CONTROLE: Seance = {
  id: 'seance-info-algo-controle',
  titre: 'Structures de contrôle : Si, Pour, TantQue, Répéter',
  subjectId: 'informatique',
  objectif: 'Exécuter à la main un algorithme avec Si…Alors…Sinon, Pour, TantQue et Répéter…Jusqu’à, et choisir la boucle adaptée selon que le nombre de tours est connu ou dépend d’une condition.',
  objectifs: [
    'Exécuter une alternative Si…Sinon.',
    'Compter les tours d’une boucle Pour.',
    'Suivre une boucle TantQue.',
    'Choisir entre Pour, TantQue et Répéter.',
  ],
  chapterId: 'algorithmique',
  notions: ['algorithme'],
  competencyId: 'info.algo.ecrire',
  sousChapitre: 'informatique/algorithmique/structures-controle',
  review: 'pending',
  variantes: {
    'q-si': ['v-si'],
    'q-pour': ['v-pour'],
    'q-tantque': ['v-tantque'],
    'q-choisir': ['v-choisir'],
  },
  limite: 'Pseudo-code français ; ← désigne l’affectation (la variable reçoit la valeur).',

  deroule: [
    { kind: 'explication', id: 'e-alternative' },
    { kind: 'question', id: 'q-si' },
    { kind: 'question', id: 'q-pour' },
    { kind: 'explication', id: 'e-boucles' },
    { kind: 'question', id: 'q-tantque' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-alternative',
      titre: 'Choisir et répéter',
      approches: [
        {
          titre: 'Si et Pour',
          texte: 'Tu connais =SI(test; vrai; faux) du tableur. En algorithmique :\nSi condition Alors … Sinon … FinSi\nexécute un bloc ou l’autre selon la condition.\n\nx ← 5 signifie « x reçoit la valeur 5 » (AFFECTATION).\n\nPour i ← 1 à n Faire … FinPour répète le bloc pour i = 1, 2, …, n : exactement n tours. On l’utilise quand le nombre de tours est CONNU à l’avance.\n\nPour suivre une boucle, on remplit un TABLEAU DE SUIVI : une ligne par tour, une colonne par variable. Exemple : s ← 0 ; Pour i ← 1 à 3 Faire s ← s + i.',
          tableau: { entetes: ['Tour', 'i', 's'], lignes: [['Avant', '—', '0'], ['1', '1', '1'], ['2', '2', '3'], ['3', '3', '**6**']], legende: 'À chaque tour, on calcule la nouvelle valeur de s avec l’ancienne : 0 + 1, puis 1 + 2, puis 3 + 3.' },
        },
        {
          titre: 'Plus simplement',
          texte: 's ← 0 ; Pour i ← 1 à 3 Faire s ← s + i FinPour. Tours : s = 1, puis 3, puis 6.',
        },
      ],
      exemple: { enonce: 'n ← 7 ; Si n mod 2 = 0 Alors Afficher « pair » Sinon Afficher « impair ».', etapes: ['7 mod 2 = 1 ≠ 0.', 'Affiche « impair ».'] },
    },
    {
      id: 'e-boucles',
      titre: 'TantQue et Répéter',
      approches: [
        {
          titre: 'Quand on ne sait pas combien de tours',
          texte: 'Tu sais utiliser Pour. Si le nombre de tours dépend d’une condition :\n• TantQue condition Faire … FinTantQue : la condition est testée AVANT chaque tour ; si elle est fausse dès le départ, zéro tour ;\n• Répéter … Jusqu’à condition : la condition est testée APRÈS ; au moins UN tour (utile pour contrôler une saisie).\n\nDans la boucle, une variable doit changer pour que la condition finisse par devenir fausse ; sinon la boucle ne s’arrête jamais.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour : « 10 fois ». TantQue : « tant qu’il reste… ». Répéter : « au moins une fois, puis jusqu’à… ».',
        },
      ],
      exemple: { enonce: 'x ← 1 ; TantQue x < 10 Faire x ← x × 2.', etapes: ['x : 1 → 2 → 4 → 8 → 16.', '4 tours ; x vaut 16.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Si…Alors…Sinon : choisir.\nPour : nombre de tours connu.\nTantQue : condition testée avant (0 tour possible).\nRépéter…Jusqu’à : testée après (au moins 1 tour).\nUne variable de la condition doit évoluer dans la boucle.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Fais un tableau de suivi : une colonne par variable, une ligne par tour.',
        },
      ],
      exemple: { enonce: 'Saisir une note entre 0 et 20, redemander si invalide.', etapes: ['Au moins une saisie : Répéter…Jusqu’à.'] },
    },
    {
      id: 'x-tours',
      titre: 'Compter les tours',
      approches: [
        {
          titre: 'Tableau de suivi',
          texte: 'Pour suivre une boucle, on note les variables à chaque tour, en vérifiant la condition AVANT chaque tour (TantQue). L’erreur fréquente est de faire un tour de trop ou de moins : on s’arrête dès que la condition est fausse, sans exécuter le bloc.',
        },
        {
          titre: 'Repère',
          texte: 'Teste, exécute, mets à jour, reteste.',
        },
      ],
      exemple: { enonce: 'i ← 0 ; TantQue i < 3 Faire i ← i + 1.', etapes: ['i : 0 → 1 → 2 → 3.', 'À i = 3, 3 < 3 est faux : arrêt. 3 tours.'] },
    },
    {
      id: 'x-choix',
      titre: 'La bonne boucle',
      approches: [
        {
          titre: 'Connu ou non',
          texte: 'Si l’on sait combien de fois répéter (les 40 élèves, les 12 mois), on prend Pour. Si l’on répète « jusqu’à ce que… » sans connaître le nombre de tours (jusqu’à une saisie valide, jusqu’à dépasser une somme), on prend TantQue ou Répéter.',
        },
        {
          titre: 'Repère',
          texte: 'Un nombre fixe ⇒ Pour ; une condition ⇒ TantQue / Répéter.',
        },
      ],
      exemple: { enonce: 'Afficher la table de 7 de 1 à 10.', etapes: ['10 tours connus : Pour.'] },
    },
  ],

  hypotheses: [
    { id: 'tour-en-trop', erreurId: 'informatique.algo.compte-tours', libelle: 'tu as peut-être fait un tour de boucle de trop ou de moins', sondes: ['s-tantque'], explication: 'x-tours', transferts: ['t-tantque'] },
    { id: 'mauvaise-boucle', erreurId: 'informatique.algo.choix-boucle', libelle: 'tu as peut-être choisi la boucle sans regarder si le nombre de tours est connu', sondes: ['s-choisir'], explication: 'x-choix', transferts: ['t-choisir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-si',
      accompagnement: { nouveauxCas: ['v-pour', 'v-si'] },
      enonce: 'm ← 9,5\nSi m ≥ 10 Alors Afficher « Admis » Sinon Afficher « Ajourné » FinSi\nQu’affiche l’algorithme ?',
      format: { kind: 'choix', choix: ['Ajourné', 'Admis', 'Admis puis Ajourné', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'executer-si', contexte: 'moyenne' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '9,5 ≥ 10 est faux : on exécute le Sinon.' },
        { si: { choix: 2 }, texte: 'Un seul des deux blocs est exécuté.' },
        { si: { choix: 3 }, texte: 'Le Sinon s’exécute quand la condition est fausse.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Condition fausse : « Ajourné ».',
    },
    {
      id: 'q-pour',
      accompagnement: { nouveauxCas: ['v-tantque', 'v-pour'] },
      enonce: 's ← 0\nPour i ← 1 à 4 Faire s ← s + i FinPour\nQue vaut s à la fin ?',
      tableau: { entetes: ['Tour', 'i', 's'], lignes: [['Avant', '—', '0'], ['1', '1', '1'], ['2', '2', ''], ['3', '3', ''], ['4', '4', '?']] },
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-pour', contexte: 'somme' } },
      pourquoiFaux: [{ si: { valeur: '4' }, texte: 's accumule 1 + 2 + 3 + 4, ce n’est pas la dernière valeur de i.' }, { si: { valeur: '6' }, texte: '1 + 2 + 3 = 6 : il manque le tour i = 4.' }],
      retourJuste: 'Oui : 1 + 2 + 3 + 4.',
      retourFaux: 's : 1, 3, 6, 10.',
    },
    {
      id: 'q-tantque',
      accompagnement: { raisonnement: 'r-suivi', guidage: ['g-arret'], nouveauxCas: ['v-choisir', 'v-tantque'] },
      enonce: 'x ← 1 ; n ← 0\nTantQue x < 20 Faire x ← x × 3 ; n ← n + 1 FinTantQue\nCombien de tours (valeur finale de n) ?',
      tableau: { entetes: ['Test x < 20 ?', 'x', 'n'], lignes: [['Avant', '1', '0'], ['1 < 20 : oui', '3', '1'], ['3 < 20 : oui', '', ''], ['…', '', '?']] },
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-tantque', contexte: 'triple' } },
      indice: 'Écris x après chaque tour : 1, 3, … et teste x < 20 avant chaque tour.',
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['tour-en-trop'] }, { si: { valeur: '2' }, hypotheses: ['tour-en-trop'] }],
      pourquoiFaux: [{ si: { valeur: '4' }, texte: 'Après 3 tours, x = 27 : 27 < 20 est faux, on n’entre plus.' }, { si: { valeur: '2' }, texte: 'Après 2 tours, x = 9 < 20 : on fait encore un tour.' }],
      retourJuste: 'Oui : x = 3, 9, 27.',
      retourFaux: 'x : 1 → 3 → 9 → 27 ; 3 tours.',
    },
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-si', 'v-choisir'] },
      enonce: 'On demande un code PIN à l’utilisateur et on redemande tant qu’il est faux. Quelle structure ?',
      format: { kind: 'choix', choix: ['Répéter … Jusqu’à code correct', 'Pour i ← 1 à 4', 'Si … Alors … Sinon', 'Aucune boucle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-boucle', contexte: 'pin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvaise-boucle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On ne sait pas combien d’essais seront nécessaires.' },
        { si: { choix: 2 }, texte: 'Un Si ne redemande pas.' },
        { si: { choix: 3 }, texte: 'Il faut répéter la saisie.' },
      ],
      retourJuste: 'Oui : au moins une saisie, nombre inconnu.',
      retourFaux: 'Au moins une saisie, puis jusqu’à : Répéter.',
    },

    // ─── Variantes ───
    {
      id: 'v-si',
      accompagnement: { nouveauxCas: ['v-pour', 'v-tantque'] },
      enonce: 'a ← 4 ; b ← 7\nSi a > b Alors c ← a Sinon c ← b FinSi\nQue vaut c ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'executer-si', contexte: 'max' } },
      retourJuste: 'Oui : le plus grand.',
      retourFaux: '4 > 7 faux : c ← b = 7.',
    },
    {
      id: 'v-pour',
      accompagnement: { nouveauxCas: ['v-tantque', 'v-choisir'] },
      enonce: 'Combien de fois s’exécute le bloc de « Pour i ← 3 à 8 » ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-pour', contexte: 'bornes' } },
      retourJuste: 'Oui : 3, 4, 5, 6, 7, 8.',
      retourFaux: '8 − 3 + 1 = 6.',
    },
    {
      id: 'v-tantque',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-si'] },
      enonce: 'k ← 10\nTantQue k > 10 Faire k ← k − 1 FinTantQue\nCombien de tours ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-tantque', contexte: 'zero' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['tour-en-trop'] }],
      retourJuste: 'Oui : 10 > 10 est faux dès le départ.',
      retourFaux: 'Condition fausse au départ : 0 tour.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-si', 'v-pour'] },
      enonce: 'Calculer la moyenne des 40 élèves d’une classe : quelle boucle ?',
      format: { kind: 'choix', choix: ['Pour i ← 1 à 40', 'Répéter … Jusqu’à', 'TantQue vrai', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-boucle', contexte: 'classe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvaise-boucle'] }],
      retourJuste: 'Oui.',
      retourFaux: '40 tours connus : Pour.',
    },

    // ─── Transferts ───
    {
      id: 't-tantque',
      enonce: 'Un épargnant a 1 000 F et ajoute 500 F chaque mois. Algorithme : s ← 1000 ; m ← 0 ; TantQue s < 3000 Faire s ← s + 500 ; m ← m + 1. Valeur finale de m ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'executer-tantque', contexte: 'epargne' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['tour-en-trop'] }, { si: { valeur: '3' }, hypotheses: ['tour-en-trop'] }],
      retourJuste: 'Oui : 1500, 2000, 2500, 3000.',
      retourFaux: 's atteint 3000 après 4 mois ; 3000 < 3000 faux.',
    },
    {
      id: 't-choisir',
      enonce: 'Un jeu lance un dé jusqu’à obtenir un 6. Un élève propose « Pour i ← 1 à 6 ». Bon choix ?',
      format: { kind: 'choix', choix: ['Non : le nombre de lancers est inconnu, il faut Répéter … Jusqu’à 6', 'Oui : un dé a 6 faces', 'Oui : 6 lancers suffisent toujours', 'Non : il faut un Si'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-boucle', contexte: 'de' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvaise-boucle'] }, { si: { choix: 2 }, hypotheses: ['mauvaise-boucle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Nombre de lancers inconnu : Répéter.',
    },

    // ─── Sondes ───
    {
      id: 's-tantque',
      enonce: 'Dans un TantQue, la condition est testée :',
      format: { kind: 'choix', choix: ['avant chaque tour', 'après chaque tour'], bonne: 0 },
      sonde: { hypothese: 'tour-en-trop', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Avant chaque tour.',
    },
    {
      id: 's-choisir',
      enonce: 'Quand le nombre de tours est connu à l’avance, on utilise :',
      format: { kind: 'choix', choix: ['Pour', 'TantQue'], bonne: 0 },
      sonde: { hypothese: 'mauvaise-boucle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Pour.',
    },

    // ─── Appui ───
    {
      id: 'r-suivi',
      appui: 'raisonnement',
      enonce: 'Après le 2ᵉ tour, x vaut 9. Fait-on un 3ᵉ tour ?',
      format: { kind: 'choix', choix: ['Oui : 9 < 20', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tour-en-trop'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La condition x < 20 est encore vraie.' }],
      retourJuste: 'Exact : x devient 27.',
      retourFaux: 'Oui : 9 < 20.',
    },
    {
      id: 'g-arret',
      appui: 'guidage',
      enonce: 'x vaut 27. La condition x < 20 est-elle vraie ?',
      format: { kind: 'choix', choix: ['Non : on sort, n = 3', 'Oui : 4ᵉ tour'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tour-en-trop'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '27 n’est pas inférieur à 20.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Non : arrêt après 3 tours.',
    },
  ],
};
