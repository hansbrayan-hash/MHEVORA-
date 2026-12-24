import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Congruences modulo n » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance part du sens (même reste, n divise la différence), puis fait
 * employer la compatibilité avec les opérations (sommes, produits, puissances) et en montre la LIMITE : on ne divise
 * pas une congruence comme une équation. Un problème « examiner tous les restes » relie le calcul à la preuve.
 * Réutilise la méthode du cours (chercher une puissance congrue à 1) sans recopier son exemple (2²⁰²⁶ modulo 7).
 * Vérifications : src/tutor/arithmetique.test.ts (puissances modulaires et balayages recalculés).
 */

export const SEANCE_MATHS_ARITH_CONGRUENCES: Seance = {
  id: 'seance-maths-arith-congruences',
  titre: 'Calculer avec les congruences',
  subjectId: 'maths',
  objectif: 'Savoir ce que veut dire a ≡ b [n], calculer un reste avec les opérations et les puissances, et savoir ce qu’on n’a pas le droit de faire (diviser).',
  objectifs: [
    'Savoir ce que veut dire a ≡ b [n].',
    'Calculer un reste avec +, × et les puissances.',
    'Savoir ce qu’on n’a PAS le droit de faire : diviser.',
    'Prouver une propriété en examinant tous les restes.',
  ],
  chapterId: 'arithmetique',
  notions: ['congruences'],
  competencyId: 'maths.arith.congruence',
  sousChapitre: 'maths/arithmetique/congruences-modulo-n',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-somme': ['v-somme'],
    'q-puissance': ['v-puissance'],
    'q-division': ['v-division'],
    'q-pb-cas': ['v-pb-cas'],
    'q-pb-calcul': ['v-pb-calcul'],
  },
  limite: 'La séance fait remplir le tableau de congruences case par case ; la rédaction complète de la preuve se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'explication', id: 'e-puissances' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'explication', id: 'e-division' },
    { kind: 'question', id: 'q-division' },
    { kind: 'explication', id: 'e-restes' },
    { kind: 'question', id: 'q-pb-cas' },
    { kind: 'question', id: 'q-pb-calcul' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-n3', titre: 'n³ − n et le nombre 3', texte: 'On veut prouver que, pour tout entier n, le nombre n³ − n est divisible par 3.\n\nIdée : on examine tous les restes possibles de n dans la division par 3.' },
    { id: 'c-n5', titre: 'n⁵ − n et le nombre 5', texte: 'On veut prouver que, pour tout entier n, le nombre n⁵ − n est divisible par 5.\n\nIdée : on examine tous les restes possibles de n dans la division par 5.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Même reste',
      approches: [
        {
          titre: 'La définition, et la règle de calcul',
          texte: 'a ≡ b [n] (« a congru à b modulo n ») veut dire : a et b ont le même reste dans la division par n. C’est la même chose que : n divise a − b.\nExemple : 38 ≡ 3 [7], car 38 = 7 × 5 + 3 (et 38 − 3 = 35 = 7 × 5).\n\nLa règle qui rend les congruences utiles : on peut remplacer chaque nombre par son reste, dans une somme ou un produit.\n17 ≡ 2 [5] et 23 ≡ 3 [5], donc 17 × 23 ≡ 2 × 3 = 6 ≡ 1 [5], sans calculer 17 × 23.',
        },
        {
          titre: 'Plus simplement, comme une horloge',
          texte: 'Sur une horloge de 12 heures, 15 h et 3 h tombent au même endroit : 15 ≡ 3 [12].\n\nModulo n, on ne garde que la position sur un cercle de n cases. Et pour calculer, on travaille directement avec les positions, des petits nombres.',
        },
      ],
      exemple: { enonce: 'Reste de 17 × 23 + 41 dans la division par 5.', etapes: ['On remplace chaque nombre par son reste modulo 5 : 17 ≡ 2, 23 ≡ 3, 41 ≡ 1.', 'On calcule avec ces petits nombres : 2 × 3 + 1 = 7.', '7 ≡ 2 [5].', 'Le reste est 2.'] },
    },
    {
      id: 'e-puissances',
      titre: 'Grandes puissances',
      approches: [
        {
          titre: 'Chercher une puissance qui vaut 1',
          texte: 'Si a ≡ b [n], alors aᵖ ≡ bᵖ [n].\n\nPour 2¹⁰⁰ modulo 7 :\n1. On cherche une puissance de 2 congrue à 1, en faisant le tableau des restes : 2³ = 8 ≡ 1 [7].\n2. On divise l’exposant par 3 : 100 = 3 × 33 + 1.\n3. 2¹⁰⁰ = (2³)³³ × 2 ≡ 1³³ × 2 = 2 [7].\n\nPourquoi ça marche : 1 à n’importe quelle puissance reste 1.',
          tableau: { entetes: ['k', '1', '2', '3'], lignes: [['2ᵏ', '2', '4', '8'], ['reste mod 7', '2', '4', '**1**']] },
        },
        {
          titre: 'Plus simplement : le cycle des restes',
          texte: 'Restes de 2, 2², 2³, 2⁴… modulo 7 : 2, 4, 1, 2, 4, 1… Ils reviennent tous les 3.\n\nPour 2¹⁰⁰, on cherche où tombe 100 dans ce cycle de 3 : 100 = 3 × 33 + 1, donc comme 2¹ : reste 2.',
          tableau: { entetes: ['k', '1', '2', '3', '4', '5', '6'], lignes: [['2ᵏ', '2', '4', '8', '16', '32', '64'], ['reste mod 7', '2', '4', '**1**', '2', '4', '**1**']], legende: 'Les restes reviennent tous les 3 : le cycle est 2, 4, 1.' },
        },
      ],
      exemple: { enonce: 'Reste de 3⁵⁰ modulo 7.', etapes: ['On cherche le cycle : 3, 3² = 9 ≡ 2, puis 6, 4, 5, 1. Donc 3⁶ ≡ 1 [7].', 'On divise l’exposant par 6 : 50 = 6 × 8 + 2.', '3⁵⁰ = (3⁶)⁸ × 3² ≡ 1 × 9 ≡ 2 [7].', 'Le reste est 2.'] },
    },
    {
      id: 'e-division',
      titre: 'Ce qu’on n’a pas le droit de faire',
      approches: [
        {
          titre: 'Pas de division',
          texte: 'On peut ajouter, multiplier, élever à une puissance. Mais on ne peut PAS diviser en général.\n\nContre-exemple : 4 × 5 = 20 et 4 × 2 = 8, et 20 ≡ 8 [12]. Pourtant 5 n’est pas congru à 2 modulo 12.\n\nPourquoi : 4 et 12 ont un diviseur commun ; « diviser par 4 » perd de l’information.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Simplifier par un nombre, comme dans une équation ordinaire, est un piège avec les congruences. Si tu as envie de diviser, cherche plutôt un contre-exemple.',
        },
      ],
      exemple: { enonce: 'On sait que 6x ≡ 6 [9]. A-t-on x ≡ 1 [9] ?', etapes: ['On essaie x = 4 : 6 × 4 = 24 ≡ 6 [9]. L’hypothèse est vérifiée.', 'Mais 4 n’est pas congru à 1 modulo 9.', 'Donc on ne peut pas diviser par 6 : la réponse est non.'] },
    },
    {
      id: 'e-restes',
      titre: 'Examiner tous les restes',
      approches: [
        {
          titre: 'Un nombre fini de cas',
          texte: 'Modulo 3, tout entier est congru à 0, 1 ou 2. Pour prouver une propriété pour TOUS les entiers, il suffit de l’étudier dans ces 3 cas.\n\nExemple : n³ − n est-il toujours divisible par 3 ?\n• n ≡ 0 : 0 − 0 = 0 ;\n• n ≡ 1 : 1 − 1 = 0 ;\n• n ≡ 2 : 8 − 2 = 6 ≡ 0.\nDans les 3 cas, le reste est 0 : c’est prouvé pour tout n.\n\nOn présente ce raisonnement dans un TABLEAU DE CONGRUENCES : une colonne par reste possible, une ligne par calcul.',
          tableau: { entetes: ['n ≡ … [3]', '0', '1', '2'], lignes: [['n³ ≡', '0', '1', '8 ≡ 2'], ['n³ − n ≡', '**0**', '**0**', '**0**']], legende: 'La dernière ligne ne contient que des 0 : n³ − n est divisible par 3 pour tout entier n.' },
        },
        {
          titre: 'Plus simplement',
          texte: 'Il y a une infinité d’entiers, mais seulement 3 restes possibles modulo 3. On vérifie les 3 restes, et on a vérifié tous les entiers.',
        },
      ],
      exemple: { enonce: 'n² peut-il avoir un reste égal à 2 modulo 3 ?', etapes: ['Les cas : n ≡ 0, 1 ou 2 [3].', 'n² ≡ 0, 1 ou 4 ≡ 1 [3].', 'Le reste de n² est 0 ou 1, jamais 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les règles',
          texte: 'a ≡ b [n] ⇔ n | a − b ⇔ même reste. Les congruences se conservent par +, × et puissance.\n\nPour une grande puissance : cycle des restes, puis exposant réduit modulo la longueur du cycle.',
        },
        {
          titre: 'Les limites',
          texte: 'Pas de division en général. Et une preuve « pour tout n » se fait en examinant TOUS les restes.',
        },
      ],
      exemple: { enonce: 'Reste de 10¹⁰⁰ modulo 9.', etapes: ['10 ≡ 1 [9], donc 10¹⁰⁰ ≡ 1 [9].'] },
    },
    {
      id: 'x-exposant',
      titre: 'Par quoi réduire l’exposant',
      approches: [
        {
          titre: 'Le cycle, pas le module',
          texte: 'Pour 2¹⁰⁰ modulo 7, réduire 100 modulo 7 (100 ≡ 2) donnerait 2² = 4 : c’est faux.\n\nCe qui revient au point de départ, c’est 2³ ≡ 1 : on réduit l’exposant modulo 3.',
        },
        {
          titre: 'Vérifier sur un petit cas',
          texte: '2⁷ = 128 = 7 × 18 + 2. Réduire l’exposant modulo 7 donnerait 2⁰ = 1 : faux. Le cycle de longueur 3 donne 2⁷ ≡ 2¹ = 2 : juste.',
        },
      ],
      exemple: { enonce: 'Reste de 2⁵⁰ modulo 5.', etapes: ['2⁴ = 16 ≡ 1 [5].', '50 = 4 × 12 + 2, donc 2⁵⁰ ≡ 2² = 4 [5].'] },
    },
    {
      id: 'x-division',
      titre: 'On ne divise pas une congruence',
      approches: [
        {
          titre: 'Un contre-exemple suffit',
          texte: '4x ≡ 8 [12] : x = 2 convient, mais x = 5 aussi (4 × 5 = 20 ≡ 8 [12]), et x = 8, x = 11.\n\nDiviser par 4 donnerait seulement x ≡ 2 [12] : on perd des solutions.',
        },
        {
          titre: 'Pourquoi',
          texte: '12 divise 4(x − 2) n’implique pas que 12 divise x − 2 : 4 et 12 ont un facteur commun.\n\nLa division n’est permise que par un nombre premier avec n (théorème de Gauss).',
        },
      ],
      exemple: { enonce: 'Solutions de 3x ≡ 3 [6] entre 0 et 5.', etapes: ['On teste : x = 1, 3, 5 donnent 3, 9, 15, tous ≡ 3 [6].', 'Trois solutions, pas une seule.'] },
    },
  ],

  hypotheses: [
    { id: 'exposant', erreurId: 'maths.arithmetique.congruence-exposant-module', libelle: 'tu as peut-être réduit l’exposant modulo n, alors qu’on le réduit modulo la longueur du cycle des restes', sondes: ['s-exposant'], explication: 'x-exposant', transferts: ['t-exposant'] },
    { id: 'division', erreurId: 'maths.arithmetique.congruence-division', libelle: 'tu as peut-être divisé les deux membres d’une congruence comme dans une équation', sondes: ['s-division'], explication: 'x-division', transferts: ['t-division'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-definition'] },
      enonce: 'Dire que a ≡ b [n] signifie :',
      format: { kind: 'choix', choix: ['n divise a − b', 'a divise b − n', 'a − b = n', 'a et b sont tous deux divisibles par n'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-congruence', contexte: 'divise-difference' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « a divise b − n » : ce n’est pas ça. C’est n, le module, qui divise la différence a − b.' },
        { si: { choix: 2 }, texte: 'Tu as choisi a − b = n : la différence peut être n’importe quel multiple de n, pas seulement n. 38 − 3 = 35 = 5 × 7.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « tous deux divisibles par n » : ce n’est qu’un cas particulier (reste 0). 38 et 3 ne sont pas divisibles par 7, et pourtant 38 ≡ 3 [7].' },
      ],
      retourJuste: 'Oui : n divise a − b, c’est-à-dire que a et b ont le même reste.',
      retourFaux: 'a ≡ b [n] ⇔ n divise a − b. La différence peut valoir n, mais aussi 2n, −n, 0…',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-somme', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces congruences est vraie ?',
      format: { kind: 'choix', choix: ['38 ≡ 3 [7]', '38 ≡ 2 [7]', '−4 ≡ 4 [7]', '15 ≡ 0 [4]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-congruence', contexte: 'modulo-7' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 38 ≡ 2 [7] : 38 = 7 × 5 + 3, le reste est 3.' },
        { si: { choix: 2 }, texte: 'Tu as choisi −4 ≡ 4 [7] : −4 − 4 = −8 n’est pas un multiple de 7.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 15 ≡ 0 [4] : 15 = 4 × 3 + 3, le reste est 3.' },
      ],
      retourJuste: 'Oui : 38 − 3 = 35 = 7 × 5.',
      retourFaux: '38 = 7 × 5 + 3, donc 38 ≡ 3 [7]. −4 ≡ 3 [7] (et non 4) ; 15 ≡ 3 [4].',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-somme'] },
      enonce: 'Quel est le reste de 17 × 23 + 41 dans la division par 5 ? (Sans calculer le produit.)',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-operations', contexte: 'modulo-5' } },
      retourJuste: 'Oui : 2 × 3 + 1 = 7 ≡ 2 [5].',
      retourFaux: '17 ≡ 2, 23 ≡ 3, 41 ≡ 1 [5]. Donc 17 × 23 + 41 ≡ 2 × 3 + 1 = 7 ≡ 2 [5].',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-division', 'v-puissance'] },
      enonce: 'Quel est le reste de 2¹⁰⁰ dans la division par 7 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '2-modulo-7' } },
      aide: '2³ = 8 ≡ 1 [7].',
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 2¹⁰⁰ = (2³)³³ × 2 ≡ 2 [7].',
      retourFaux: '2³ ≡ 1 [7] et 100 = 3 × 33 + 1 : 2¹⁰⁰ ≡ 1³³ × 2 = 2 [7].',
    },
    {
      id: 'q-division',
      accompagnement: { nouveauxCas: ['v-pb-calcul', 'v-division'] },
      enonce: 'On sait que 4x ≡ 8 [12]. Peut-on en déduire que x ≡ 2 [12] ?',
      format: { kind: 'choix', choix: ['Non : x = 5 vérifie 4x ≡ 8 [12] et 5 n’est pas congru à 2', 'Oui : on divise les deux membres par 4', 'Oui, car 4 × 2 = 8'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-division', contexte: '4x-modulo-12' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }, { si: { choix: 2 }, hypotheses: ['division'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui, en divisant par 4 : c’est justement interdit. Essaie x = 5 : 4 × 5 = 20 ≡ 8 [12], et pourtant 5 n’est pas congru à 2.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui car 4 × 2 = 8 : x = 2 est UNE solution, mais pas la seule. x = 5 marche aussi.' },
      ],
      retourJuste: 'Oui : 4 × 5 = 20 ≡ 8 [12]. Diviser ferait perdre des solutions.',
      retourFaux: 'x = 5 donne 4x = 20 ≡ 8 [12], mais 5 n’est pas congru à 2 modulo 12. On n’a pas le droit de diviser par 4.',
    },
    {
      id: 'q-pb-cas',
      contexte: 'c-n3',
      accompagnement: { nouveauxCas: ['t-exposant', 'v-pb-cas'] },
      enonce: 'Combien de cas faut-il examiner pour couvrir tous les entiers n ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'disjonction-restes', contexte: 'n3-moins-n' } },
      retourJuste: 'Oui : n ≡ 0, 1 ou 2 [3].',
      retourFaux: 'Modulo 3, tout entier est congru à 0, 1 ou 2 : trois cas suffisent pour tous les entiers.',
    },
    {
      id: 'q-pb-calcul',
      contexte: 'c-n3',
      accompagnement: { nouveauxCas: ['t-division', 'v-pb-calcul'] },
      tableau: { entetes: ['n ≡ … [3]', '0', '1', '2'], lignes: [['n³ ≡', '0', '1', '8 ≡ 2'], ['n³ − n ≡', '0', '0', '?']] },
      enonce: 'Si n ≡ 2 [3], quel est le reste de n³ − n dans la division par 3 ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-dans-un-cas', contexte: 'n3-moins-n' } },
      retourJuste: 'Oui : 8 − 2 = 6 ≡ 0 [3]. Les trois cas donnent 0 : la propriété est prouvée.',
      retourFaux: 'n³ − n ≡ 2³ − 2 = 6 ≡ 0 [3]. Avec les cas 0 et 1 (qui donnent aussi 0), n³ − n est toujours divisible par 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-somme', 't-division'] },
      enonce: 'Dire que deux entiers sont congrus modulo 9 signifie :',
      format: { kind: 'choix', choix: ['ils ont le même reste dans la division par 9', 'leur somme est un multiple de 9', 'leur quotient vaut 9', 'ils sont tous deux inférieurs à 9'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-congruence', contexte: 'meme-reste' } },
      retourJuste: 'Oui : même reste, c’est-à-dire que 9 divise leur différence.',
      retourFaux: 'Congrus modulo 9 : même reste dans la division par 9 (9 divise leur différence).',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-pb-cas'] },
      enonce: 'Lequel de ces entiers est congru à 4 modulo 6 ?',
      format: { kind: 'choix', choix: ['−2', '2', '−4', '24'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-congruence', contexte: 'modulo-6' } },
      retourJuste: 'Oui : −2 − 4 = −6, multiple de 6.',
      retourFaux: '−2 − 4 = −6 est un multiple de 6, donc −2 ≡ 4 [6]. (−4 ≡ 2 [6] et 24 ≡ 0 [6].)',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['t-exposant', 'v-pb-calcul'] },
      enonce: 'Quel est le reste de 29 × 31 − 8 dans la division par 6 ? (Sans calculer le produit.)',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-operations', contexte: 'modulo-6' } },
      retourJuste: 'Oui : 5 × 1 − 2 = 3.',
      retourFaux: '29 ≡ 5, 31 ≡ 1, 8 ≡ 2 [6]. Donc 29 × 31 − 8 ≡ 5 × 1 − 2 = 3 [6].',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-division', 't-exposant'] },
      enonce: 'Quel est le reste de 3⁵⁰ dans la division par 7 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '3-modulo-7' } },
      aide: 'Calcule les restes de 3, 3², 3³… modulo 7 jusqu’à retrouver 1.',
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 3⁶ ≡ 1 [7] et 50 = 6 × 8 + 2, donc 3⁵⁰ ≡ 9 ≡ 2 [7].',
      retourFaux: 'Le cycle des restes de 3ᵏ modulo 7 a pour longueur 6. 50 = 6 × 8 + 2, donc 3⁵⁰ ≡ 3² = 9 ≡ 2 [7].',
    },
    {
      id: 'v-division',
      accompagnement: { nouveauxCas: ['v-pb-cas', 't-division'] },
      enonce: 'On sait que 6x ≡ 6 [9]. Peut-on en déduire que x ≡ 1 [9] ?',
      format: { kind: 'choix', choix: ['Non : x = 4 vérifie 6x ≡ 6 [9] et 4 n’est pas congru à 1', 'Oui : on divise les deux membres par 6', 'Oui, car 6 × 1 = 6'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-division', contexte: '6x-modulo-9' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }, { si: { choix: 2 }, hypotheses: ['division'] }],
      retourJuste: 'Oui : 6 × 4 = 24 ≡ 6 [9].',
      retourFaux: 'x = 4 donne 6x = 24 ≡ 6 [9], et 4 n’est pas congru à 1 modulo 9. 6 et 9 ont le facteur 3 en commun : pas de division.',
    },
    {
      id: 'v-pb-cas',
      contexte: 'c-n5',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-pb-calcul'] },
      enonce: 'Combien de cas faut-il examiner pour couvrir tous les entiers n ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'disjonction-restes', contexte: 'n5-moins-n' } },
      retourJuste: 'Oui : n ≡ 0, 1, 2, 3 ou 4 [5].',
      retourFaux: 'Modulo 5, il y a 5 restes possibles : 0, 1, 2, 3 et 4.',
    },
    {
      id: 'v-pb-calcul',
      contexte: 'c-n5',
      accompagnement: { nouveauxCas: ['t-division', 'v-pb-cas'] },
      enonce: 'Si n ≡ 2 [5], quel est le reste de n⁵ − n dans la division par 5 ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-dans-un-cas', contexte: 'n5-moins-n' } },
      retourJuste: 'Oui : 32 − 2 = 30 ≡ 0 [5].',
      retourFaux: 'n⁵ − n ≡ 2⁵ − 2 = 30 ≡ 0 [5]. Les cinq cas donnent 0 : c’est un cas du petit théorème de Fermat.',
    },

    // ─── Transferts ───
    {
      id: 't-exposant',
      enonce: 'Quel est le reste de 2⁵⁰ dans la division par 5 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '2-modulo-5' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 2⁴ ≡ 1 [5] et 50 = 4 × 12 + 2, donc 2⁵⁰ ≡ 4 [5].',
      retourFaux: '2⁴ = 16 ≡ 1 [5] : cycle de longueur 4. 50 = 4 × 12 + 2, donc 2⁵⁰ ≡ 2² = 4 [5].',
    },
    {
      id: 't-division',
      enonce: 'Combien d’entiers x compris entre 0 et 5 vérifient 3x ≡ 3 [6] ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'compter-solutions', contexte: '3x-modulo-6' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : x = 1, 3 et 5.',
      retourFaux: 'On teste x de 0 à 5 : 3x vaut 0, 3, 6, 9, 12, 15, soit 0, 3, 0, 3, 0, 3 modulo 6. Trois solutions : 1, 3 et 5.',
    },

    // ─── Sondes ───
    {
      id: 's-exposant',
      enonce: 'Pour calculer 2¹⁰⁰ modulo 7, par quoi faut-il diviser l’exposant 100 ?',
      format: { kind: 'choix', choix: ['Par 3, car 2³ ≡ 1 [7]', 'Par 7, le module'], bonne: 0 },
      sonde: { hypothese: 'exposant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : le cycle des restes a une longueur 3.',
      retourFaux: 'On réduit l’exposant modulo la longueur du cycle : 2³ ≡ 1 [7], donc modulo 3.',
    },
    {
      id: 's-division',
      enonce: 'A-t-on le droit, en général, de « simplifier » 4x ≡ 8 [12] par 4 ?',
      format: { kind: 'choix', choix: ['Non, pas en général', 'Oui, comme dans une équation'], bonne: 0 },
      sonde: { hypothese: 'division', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : on perdrait des solutions.',
      retourFaux: 'Non : 4 et 12 ont un facteur commun, et x = 5 est aussi solution.',
    },
  ],
};
