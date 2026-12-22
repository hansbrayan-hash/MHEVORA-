import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Divisibilité dans ℤ » (phase E de la mission).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Gabarit : reconnaître (exemple et contre-exemple), employer dans un calcul,
 * expliquer une condition. Réutilise la définition et la propriété des combinaisons du cours maths-arithmetique
 * (partie 1), sans les recopier : la séance fait comprendre ce que « a divise b » DIT, puis s'en sert.
 * Vérifications automatiques : src/tutor/arithmetique.test.ts (diviseurs comptés par une boucle).
 */

export const SEANCE_MATHS_ARITH_DIVISIBILITE: Seance = {
  id: 'seance-maths-arith-divisibilite',
  titre: 'Divisibilité dans ℤ',
  subjectId: 'maths',
  objectif: 'Savoir ce que veut dire « a divise b » dans ℤ, compter les diviseurs d’un entier et utiliser les combinaisons pour trouver un diviseur inconnu.',
  objectifs: [
    'Savoir ce que veut dire « a divise b ».',
    'Trouver tous les diviseurs d’un entier dans ℤ (négatifs compris).',
    'Combiner deux divisibilités pour trouver un diviseur inconnu.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.congruence',
  sousChapitre: 'maths/arithmetique/divisibilite-z',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-compter': ['v-compter'],
    'q-combinaison': ['v-combinaison'],
    'q-pb-nombre': ['v-pb-nombre'],
    'q-pb-plus-petit': ['v-pb-plus-petit'],
  },
  limite: 'La séance vérifie des réponses courtes. La rédaction complète d’une recherche de diviseurs (« d divise …, donc d divise … ») se travaille sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'explication', id: 'e-combinaison' },
    { kind: 'question', id: 'q-combinaison' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'question', id: 'q-pb-plus-petit' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    {
      id: 'c-pb-1',
      titre: 'Un diviseur qui dépend de n',
      texte: 'On cherche les entiers relatifs n tels que n + 2 divise 3n + 11.\n\nRemarque : 3n + 11 = 3(n + 2) + 5.',
    },
    {
      id: 'c-pb-2',
      titre: 'Un autre diviseur qui dépend de n',
      texte: 'On cherche les entiers relatifs n tels que n − 1 divise 2n + 5.\n\nRemarque : 2n + 5 = 2(n − 1) + 7.',
    },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Ce que veut dire « a divise b »',
      approches: [
        {
          titre: 'La définition, avec les signes',
          texte: 'a divise b (on écrit a | b) quand on peut écrire b = k × a avec k ENTIER. On dit aussi : b est un multiple de a.\n\nAttention au sens : dans « 3 | 12 », c’est 12 le multiple, car 12 = 4 × 3.\n\nDans ℤ, les négatifs comptent : −42 = (−7) × 6, donc 6 divise −42. Et chaque diviseur positif a un opposé qui divise aussi : 6 a pour diviseurs 1, 2, 3, 6 et −1, −2, −3, −6.\n\nCas à connaître : tout entier divise 0, car 0 = 0 × a.',
        },
        {
          titre: 'Plus simplement, en rangées',
          texte: 'a | b veut dire : on peut ranger b objets en rangées de a, sans reste. 12 objets se rangent par 3 (4 rangées), mais pas par 5.\n\nPour compter les diviseurs dans ℤ : on trouve les positifs, puis on double (on ajoute les négatifs).',
        },
      ],
      exemple: { enonce: 'Donne tous les diviseurs de 6 dans ℤ.', etapes: ['On cherche les positifs : 6 = 1 × 6 = 2 × 3. Diviseurs positifs : 1, 2, 3, 6.', 'Chacun a son opposé : −1, −2, −3, −6.', 'Il y en a donc 4 × 2 = 8.'] },
    },
    {
      id: 'e-combinaison',
      titre: 'Combiner pour éliminer n',
      approches: [
        {
          titre: 'La propriété, et à quoi elle sert',
          texte: 'Si d divise b et d divise c, alors d divise toute combinaison bu + cv (u, v entiers).\nPourquoi : si b = k·d et c = m·d, alors bu + cv = (ku + mv)·d.\n\nÀ quoi ça sert : faire disparaître n. Si d divise 3n + 11 et n + 2, on calcule (3n + 11) − 3(n + 2) = 5 : le n disparaît. Donc d divise 5.\n\nEnsuite, on liste TOUS les diviseurs de 5, négatifs compris : −5, −1, 1, 5.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On a deux expressions avec n. On les combine (multiplier, soustraire) pour qu’il ne reste qu’un nombre fixe. Tout diviseur des deux divise ce nombre.',
        },
      ],
      exemple: { enonce: 'Pour quels entiers n le nombre n + 1 divise-t-il n + 4 ?', etapes: ['n + 1 divise n + 1 et n + 4, donc il divise la différence : (n + 4) − (n + 1) = 3.', 'Les diviseurs de 3 dans ℤ : −3, −1, 1, 3.', 'n + 1 = −3, −1, 1 ou 3, donc n = −4, −2, 0 ou 2.', 'Il y a 4 entiers.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'En deux phrases',
          texte: 'a | b ⇔ b = k·a avec k entier. Dans ℤ, chaque diviseur positif a un opposé : on compte les deux.\n\nPour un diviseur qui dépend de n, on combine pour obtenir un nombre fixe, puis on liste ses diviseurs.',
        },
        {
          titre: 'Les deux pièges',
          texte: 'Lire « a | b » à l’envers (c’est b le multiple).\n\nOublier les diviseurs négatifs : n + 2 peut valoir −5.',
        },
      ],
      exemple: {
        enonce: 'Combien 10 a-t-il de diviseurs dans ℤ ?',
        etapes: ['Positifs : 1, 2, 5, 10.', 'Avec les opposés : 8 diviseurs.'],
      },
    },
    {
      id: 'x-sens',
      titre: 'Le sens de « a | b »',
      approches: [
        {
          titre: 'Qui est le multiple ?',
          texte: '« a | b » se lit « a divise b » : b = k × a. Le grand nombre (en valeur absolue) est en général à DROITE.\n\n« 15 | 5 » voudrait dire 5 = 15k : impossible avec k entier.',
        },
        {
          titre: 'Ce n’est pas une fraction',
          texte: 'a | b n’est pas un nombre comme a / b : c’est une affirmation, vraie ou fausse.\n\n3 | 12 est vraie ; 12 | 3 est fausse.',
        },
      ],
      exemple: { enonce: '4 | 2 est-elle vraie ?', etapes: ['Il faudrait 2 = 4k avec k entier.', 'k = 1/2 n’est pas entier : c’est faux. En revanche 2 | 4.'] },
    },
    {
      id: 'x-negatifs',
      titre: 'Les diviseurs négatifs',
      approches: [
        {
          titre: 'Dans ℤ, les signes comptent',
          texte: 'Si 3 divise 12 (12 = 4 × 3), alors −3 aussi : 12 = (−4) × (−3).\n\nUn entier non nul a donc deux fois plus de diviseurs dans ℤ que dans ℕ.',
        },
        {
          titre: 'Dans un problème avec n',
          texte: 'Si n + 2 divise 5, alors n + 2 peut valoir 1, 5, mais aussi −1 et −5.\n\nOublier les négatifs, c’est perdre la moitié des solutions.',
        },
      ],
      exemple: { enonce: 'Diviseurs de 9 dans ℤ.', etapes: ['Positifs : 1, 3, 9.', 'Avec les opposés : ±1, ±3, ±9, soit 6 diviseurs.'] },
    },
  ],

  hypotheses: [
    { id: 'ordre', erreurId: 'maths.arithmetique.sens-divise', libelle: 'tu as peut-être lu « a divise b » à l’envers, comme si a était le multiple de b', sondes: ['s-ordre'], explication: 'x-sens', transferts: ['t-notation'] },
    { id: 'negatifs', erreurId: 'maths.arithmetique.diviseurs-negatifs-oublies', libelle: 'tu as peut-être compté seulement les diviseurs positifs, alors qu’on travaille dans ℤ', sondes: ['s-negatifs'], explication: 'x-negatifs', transferts: ['t-premier'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-definition'] },
      enonce: 'Dire que 6 divise −42 signifie :',
      format: { kind: 'choix', choix: ['il existe un entier k tel que −42 = 6k', 'il existe un entier k tel que 6 = −42k', 'la division de −42 par 6 a un reste non nul', '−42 est plus petit que 6'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-divise', contexte: '6-et-moins-42' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit 6 = −42k : c’est le sens inverse. « 6 divise −42 » veut dire que −42 est un multiple de 6.' },
        { si: { choix: 2 }, texte: 'Tu as parlé d’un reste non nul : c’est le contraire. 6 divise −42 veut dire que la division tombe juste, sans reste.' },
        { si: { choix: 3 }, texte: 'Tu as parlé de taille : « divise » ne compare pas les tailles, il parle de multiples.' },
      ],
      retourJuste: 'Oui : −42 = 6 × (−7), et −7 est entier.',
      retourFaux: '6 | −42 veut dire −42 = 6 × k avec k entier. Ici k = −7 convient.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-compter', 'v-reconnaitre'] },
      enonce: 'Lequel de ces énoncés est vrai ?',
      format: { kind: 'choix', choix: ['0 divise 5', '5 divise 0', '4 divise 2', '3 divise 10'], bonne: 1 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-divise', contexte: 'cas-limites' } },
      diagnostics: [{ si: { choix: 0 }, hypotheses: ['ordre'] }, { si: { choix: 2 }, hypotheses: ['ordre'] }],
      pourquoiFaux: [
        { si: { choix: 0 }, texte: 'Tu as choisi « 0 divise 5 » : il faudrait 5 = k × 0 = 0, impossible.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « 4 divise 2 » : 2 n’est pas un multiple de 4 (2 = 0,5 × 4, et 0,5 n’est pas entier).' },
        { si: { choix: 3 }, texte: 'Tu as choisi « 3 divise 10 » : 10 = 3 × 3 + 1, il reste 1.' },
      ],
      retourJuste: 'Oui : 0 = 0 × 5, donc 5 divise 0. Tout entier divise 0.',
      retourFaux: '5 | 0 car 0 = 0 × 5. En revanche 0 ne divise pas 5 (0 × k vaut toujours 0), 4 ne divise pas 2 et 3 ne divise pas 10.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-combinaison', 'v-compter'] },
      enonce: 'Combien l’entier 12 a-t-il de diviseurs dans ℤ ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: '12' } },
      aide: 'Liste les diviseurs positifs, puis ajoute leurs opposés.',
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : ±1, ±2, ±3, ±4, ±6, ±12.',
      retourFaux: 'Diviseurs positifs : 1, 2, 3, 4, 6, 12. Avec leurs opposés, cela fait 12 diviseurs dans ℤ.',
    },
    {
      id: 'q-combinaison',
      accompagnement: { nouveauxCas: ['v-pb-nombre', 'v-combinaison'] },
      enonce: 'Un entier d divise 2n + 7 et divise n + 3. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['d divise 1, donc d = 1 ou d = −1', 'd divise n', 'd = 2', 'rien, car n est inconnu'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'combiner', contexte: '2n+7-et-n+3' } },
      aide: 'Calcule (2n + 7) − 2(n + 3).',
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « d divise n » : rien ne le dit. Combine : (2n + 7) − 2(n + 3) = 1.' },
        { si: { choix: 2 }, texte: 'Tu as répondu d = 2 : 2 ne divise pas 2n + 7, qui est impair.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « rien » : justement, on peut faire disparaître n en combinant : (2n + 7) − 2(n + 3) = 1.' },
      ],
      retourJuste: 'Oui : d divise (2n + 7) − 2(n + 3) = 1.',
      retourFaux: 'd divise toute combinaison : (2n + 7) − 2(n + 3) = 1. Donc d divise 1 : d = 1 ou d = −1.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-pb-1',
      accompagnement: { nouveauxCas: ['t-notation', 'v-pb-nombre'] },
      enonce: 'Combien y a-t-il d’entiers relatifs n tels que n + 2 divise 3n + 11 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-divisibilite', contexte: 'n+2' } },
      aide: 'n + 2 divise 3(n + 2) + 5, donc n + 2 divise 5.',
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : n + 2 ∈ {−5 ; −1 ; 1 ; 5}, donc n ∈ {−7 ; −3 ; −1 ; 3}.',
      retourFaux: 'n + 2 divise 5 : n + 2 vaut −5, −1, 1 ou 5. Cela donne 4 entiers : −7, −3, −1 et 3.',
    },
    {
      id: 'q-pb-plus-petit',
      contexte: 'c-pb-1',
      accompagnement: { nouveauxCas: ['t-premier', 'v-pb-plus-petit'] },
      enonce: 'Parmi ces entiers n, quel est le plus PETIT ?',
      format: { kind: 'nombre', attendu: '-7' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-divisibilite', contexte: 'n+2-plus-petit' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : n + 2 = −5 donne n = −7.',
      retourFaux: 'La plus petite valeur de n + 2 est −5 (un diviseur négatif de 5) : n = −7.',
    },

    // ─── Variantes (passages suivants) ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['t-multiple', 'v-reconnaitre'] },
      enonce: 'Dans ℤ, « −35 est un multiple de 7 » signifie :',
      format: { kind: 'choix', choix: ['il existe un entier k tel que −35 = 7k', 'il existe un entier k tel que 7 = −35k', '7 est plus petit que −35', '−35 et 7 sont premiers'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-multiple', contexte: '7-et-moins-35' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre'] }],
      retourJuste: 'Oui : −35 = 7 × (−5).',
      retourFaux: '« −35 est un multiple de 7 » veut dire −35 = 7k avec k entier : k = −5. C’est la même chose que « 7 divise −35 ».',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['t-premier', 't-multiple'] },
      enonce: 'Lequel de ces nombres n’est PAS un diviseur de −18 ?',
      format: { kind: 'choix', choix: ['−6', '9', '−1', '4'], bonne: 3 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-diviseur', contexte: 'moins-18' } },
      retourJuste: 'Oui : −18 / 4 = −4,5 n’est pas entier.',
      retourFaux: '−18 = (−6) × 3 = 9 × (−2) = (−1) × 18 : ce sont des diviseurs. Mais −18 = 4k n’a pas de solution entière.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-combinaison', 't-premier'] },
      enonce: 'Combien l’entier −20 a-t-il de diviseurs dans ℤ ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: 'moins-20' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : ±1, ±2, ±4, ±5, ±10, ±20.',
      retourFaux: '−20 a les mêmes diviseurs que 20 : 1, 2, 4, 5, 10, 20 et leurs opposés, soit 12.',
    },
    {
      id: 'v-combinaison',
      accompagnement: { nouveauxCas: ['v-pb-nombre', 't-multiple'] },
      enonce: 'Un entier d divise 3n + 5 et divise n + 1. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['d divise 2', 'd divise 8', 'd = 1', 'd divise n'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'combiner', contexte: '3n+5-et-n+1' } },
      retourJuste: 'Oui : (3n + 5) − 3(n + 1) = 2. Donc d ∈ {−2 ; −1 ; 1 ; 2}.',
      retourFaux: 'On élimine n : (3n + 5) − 3(n + 1) = 2. Donc d divise 2.',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-pb-2',
      accompagnement: { nouveauxCas: ['t-notation', 'v-pb-plus-petit'] },
      enonce: 'Combien y a-t-il d’entiers relatifs n tels que n − 1 divise 2n + 5 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-divisibilite', contexte: 'n-1' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : n − 1 ∈ {−7 ; −1 ; 1 ; 7}, donc n ∈ {−6 ; 0 ; 2 ; 8}.',
      retourFaux: 'n − 1 divise 7 : n − 1 vaut −7, −1, 1 ou 7, soit 4 entiers n : −6, 0, 2 et 8.',
    },
    {
      id: 'v-pb-plus-petit',
      contexte: 'c-pb-2',
      accompagnement: { nouveauxCas: ['t-premier', 'v-pb-nombre'] },
      enonce: 'Parmi ces entiers n, quel est le plus petit ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-divisibilite', contexte: 'n-1-plus-petit' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : n − 1 = −7 donne n = −6.',
      retourFaux: 'n − 1 peut valoir −7 (diviseur négatif de 7) : n = −6 est le plus petit.',
    },

    // ─── Nouveaux cas et transferts ───
    {
      id: 't-multiple',
      enonce: 'Pour quel entier k a-t-on −56 = 8k ? Écris k.',
      format: { kind: 'nombre', attendu: '-7' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecrire-multiple', contexte: '8-et-moins-56' } },
      retourJuste: 'Oui : −56 = 8 × (−7), donc 8 divise −56.',
      retourFaux: '−56 / 8 = −7 : −56 = 8 × (−7). C’est ce k entier qui prouve que 8 divise −56.',
    },
    {
      id: 't-notation',
      enonce: 'Un élève écrit « 15 | 5 » parce que 15 / 5 = 3. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : il faudrait 5 = 15k avec k entier, c’est impossible', 'Oui, car 15 / 5 = 3 est entier', 'Oui, car 15 et 5 sont impairs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'verifier-notation', contexte: '15-et-5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre'] }],
      retourJuste: 'Oui : c’est 5 | 15 qui est vrai.',
      retourFaux: '15 / 5 = 3 montre que 5 divise 15 (5 | 15), pas l’inverse.',
    },
    {
      id: 't-premier',
      enonce: 'Combien le nombre 7 a-t-il de diviseurs dans ℤ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-diviseurs', contexte: 'premier-7' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['negatifs'] }],
      retourJuste: 'Oui : 1, 7, −1 et −7.',
      retourFaux: '7 est premier : ses diviseurs positifs sont 1 et 7. Dans ℤ, on ajoute −1 et −7 : 4 diviseurs.',
    },

    // ─── Sondes ───
    {
      id: 's-ordre',
      enonce: 'Dans « 3 | 12 », quel nombre est le multiple de l’autre ?',
      format: { kind: 'choix', choix: ['12', '3'], bonne: 0 },
      sonde: { hypothese: 'ordre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 12 = 4 × 3.',
      retourFaux: '3 | 12 veut dire 12 = 4 × 3 : 12 est le multiple de 3.',
    },
    {
      id: 's-negatifs',
      enonce: 'Dans ℤ, −3 est-il un diviseur de 12 ?',
      format: { kind: 'choix', choix: ['Oui : 12 = (−3) × (−4)', 'Non : un diviseur est toujours positif'], bonne: 0 },
      sonde: { hypothese: 'negatifs', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : −4 est entier.',
      retourFaux: '12 = (−3) × (−4) avec −4 entier : −3 divise 12.',
    },
  ],
};
