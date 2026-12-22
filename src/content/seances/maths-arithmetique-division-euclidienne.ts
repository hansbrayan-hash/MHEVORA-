import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Division euclidienne » (phase E de la mission).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Ce que la séance fait comprendre : la division euclidienne est définie par
 * la CONDITION sur le reste (0 ≤ r < |b|) ; c'est elle qui rend le couple (q ; r) unique, y compris pour un dividende
 * négatif. Réutilise la note « attention » du cours (reste de −17 par 5) : l'erreur du catalogue
 * maths.arithmetique.reste-negatif, qui en vient, est ici détectée et suivie.
 * Vérifications : src/tutor/arithmetique.test.ts (quotients et restes recalculés).
 */

export const SEANCE_MATHS_ARITH_DIVISION_EUCLIDIENNE: Seance = {
  id: 'seance-maths-arith-division-euclidienne',
  titre: 'La division euclidienne',
  subjectId: 'maths',
  objectif: 'Écrire la division euclidienne d’un entier, même négatif, en respectant la condition sur le reste, et s’en servir dans un problème de calendrier ou d’horloge.',
  objectifs: [
    'Écrire la division euclidienne, avec la condition sur le reste.',
    'Diviser un nombre négatif.',
    'S’en servir pour un calendrier ou une horloge.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.congruence',
  sousChapitre: 'maths/arithmetique/division-euclidienne',
  review: 'pending',
  variantes: {
    'q-condition': ['v-condition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-quotient': ['v-quotient'],
    'q-reste-negatif': ['v-reste-negatif'],
    'q-pb-reste': ['v-pb-reste'],
    'q-pb-jour': ['v-pb-heure'],
  },
  limite: 'Les quotients et restes se vérifient ici un par un. Écrire la phrase complète « a = bq + r avec 0 ≤ r < b » se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-condition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-quotient' },
    { kind: 'explication', id: 'e-negatif' },
    { kind: 'question', id: 'q-reste-negatif' },
    { kind: 'question', id: 'q-pb-reste' },
    { kind: 'question', id: 'q-pb-jour' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-calendrier', titre: 'Un jour de la semaine', texte: 'Aujourd’hui, nous sommes lundi. On cherche le jour de la semaine dans 100 jours.\n\nUne semaine compte 7 jours.' },
    { id: 'c-horloge', titre: 'Une heure sur le cadran', texte: 'Il est 9 h. On cherche l’heure qu’il sera dans 50 heures.\n\nUne journée compte 24 heures.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Faire des paquets, garder le reste',
      approches: [
        {
          titre: 'L’idée, puis la définition',
          texte: 'Diviser 47 par 5, c’est faire le plus de paquets de 5 possible : 9 paquets (45), il reste 2. On écrit 47 = 5 × 9 + 2.\n\nLa définition : pour a entier et b ≠ 0, il existe un unique couple (q ; r) tel que a = bq + r avec 0 ≤ r < |b|. q est le quotient, r le reste.\n\nLa condition 0 ≤ r < |b| est essentielle : 47 = 5 × 8 + 7 est juste, mais ce n’est pas la division euclidienne, car 7 ≥ 5 (on pouvait faire un paquet de plus).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le reste, c’est ce qui ne suffit plus pour faire un paquet : il est toujours plus petit que la taille d’un paquet. S’il est trop grand, c’est qu’on a oublié un paquet.',
        },
      ],
      exemple: { enonce: 'Division euclidienne de 2026 par 7.', etapes: ['On cherche le plus grand multiple de 7 qui ne dépasse pas 2026 : 7 × 289 = 2023 (et 7 × 290 = 2030, trop grand).', 'Donc q = 289 et r = 2026 − 2023 = 3.', 'On vérifie la condition : 0 ≤ 3 < 7. Donc 2026 = 7 × 289 + 3.'] },
    },
    {
      id: 'e-negatif',
      titre: 'Un dividende négatif',
      approches: [
        {
          titre: 'Le reste reste positif',
          texte: 'Pour −23 par 4, le reste doit rester entre 0 et 3. On cherche donc le multiple de 4 juste EN DESSOUS de −23 : c’est −24 = 4 × (−6).\n\nAlors −23 = 4 × (−6) + 1 : le reste est 1, et non −3.\n\nOn s’en sert aussi pour les cycles : le reste dit où l’on tombe dans une semaine (7 jours) ou une journée (24 heures).',
        },
        {
          titre: 'Plus simplement, sur une droite graduée',
          texte: 'Les multiples de 4 sont …, −28, −24, −20, … Le nombre −23 est entre −24 et −20.\n\nOn part du multiple de gauche (−24) et on avance jusqu’à −23 : on avance de 1. C’est le reste.',
        },
      ],
      exemple: { enonce: 'Nous sommes lundi. Quel jour serons-nous dans 100 jours ?', etapes: ['La semaine est un cycle de 7 jours : on divise 100 par 7.', '100 = 7 × 14 + 2 : 14 semaines complètes, plus 2 jours.', 'Les semaines complètes ramènent au lundi ; on avance de 2 jours : mercredi.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La condition d’abord',
          texte: 'a = bq + r avec 0 ≤ r < |b|. Une égalité a = bq + r sans cette condition n’est pas « la » division euclidienne.\n\nLe reste dit où l’on tombe dans un cycle : jour de la semaine (cycle de 7), heure (cycle de 24).',
        },
        {
          titre: 'Contrôle rapide',
          texte: 'Après le calcul, vérifie deux choses : bq + r redonne bien a, et 0 ≤ r < |b|.',
        },
      ],
      exemple: { enonce: 'Dans 30 jours, si on est mercredi ?', etapes: ['30 = 7 × 4 + 2.', 'On avance de 2 jours : vendredi.'] },
    },
    {
      id: 'x-negatif',
      titre: 'Pourquoi le reste n’est jamais négatif',
      approches: [
        {
          titre: 'La définition l’exige',
          texte: 'Le reste vérifie 0 ≤ r < |b|. −23 = 4 × (−5) − 3 est une égalité juste, mais −3 n’est pas un reste.\n\nOn prend un paquet de plus « vers le bas » : −23 = 4 × (−6) + 1.',
        },
        {
          titre: 'Ajouter le diviseur',
          texte: 'Si tu trouves un reste négatif, ajoute le diviseur au reste et enlève 1 au quotient : −3 + 4 = 1 et −5 − 1 = −6.',
        },
      ],
      exemple: { enonce: 'Reste de −10 par 3.', etapes: ['−10 = 3 × (−3) − 1 : le « reste » −1 ne convient pas.', '−10 = 3 × (−4) + 2 : le reste est 2.'] },
    },
    {
      id: 'x-trop-grand',
      titre: 'Un reste trop grand',
      approches: [
        {
          titre: 'Encore un paquet',
          texte: 'Dans 47 = 5 × 8 + 7, le « reste » 7 contient encore un paquet de 5. On le fait : 47 = 5 × 9 + 2.\n\nTant que le reste atteint le diviseur, le quotient n’est pas le bon.',
        },
        {
          titre: 'La condition stricte',
          texte: 'r < |b|, strictement : pour une division par 6, les restes possibles sont 0, 1, 2, 3, 4 et 5. Jamais 6.',
        },
      ],
      exemple: { enonce: '60 = 8 × 6 + 12 : corrige.', etapes: ['12 ≥ 8 : on retire un paquet de 8 au reste.', '60 = 8 × 7 + 4, et 0 ≤ 4 < 8.'] },
    },
  ],

  hypotheses: [
    { id: 'reste-negatif', erreurId: 'maths.arithmetique.reste-negatif', libelle: 'tu as peut-être gardé un reste négatif, comme en calcul ordinaire, au lieu de prendre le multiple juste en dessous', sondes: ['s-negatif'], explication: 'x-negatif', transferts: ['t-quotient-negatif'] },
    { id: 'trop-grand', erreurId: 'maths.arithmetique.reste-superieur-diviseur', libelle: 'tu as peut-être accepté un reste plus grand que le diviseur (ou égal), qui contient encore un paquet', sondes: ['s-trop-grand'], explication: 'x-trop-grand', transferts: ['t-reste-trop-grand'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-condition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-condition'] },
      enonce: 'Dans la division euclidienne de a par b (avec b > 0), le reste r vérifie :',
      format: { kind: 'choix', choix: ['0 ≤ r < b', '0 ≤ r ≤ b', '−b < r < b', 'r < a'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'condition-reste', contexte: 'b-positif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-grand'] }, { si: { choix: 2 }, hypotheses: ['reste-negatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi r ≤ b : si r = b, on pouvait faire un paquet de plus. Le reste est strictement plus petit que b.' },
        { si: { choix: 2 }, texte: 'Tu as choisi −b < r < b : le reste de la division euclidienne n’est jamais négatif.' },
        { si: { choix: 3 }, texte: 'Tu as choisi r < a : ce n’est pas la condition. Le reste se compare au diviseur b, pas au nombre a.' },
      ],
      retourJuste: 'Oui : le reste est positif ou nul, et strictement plus petit que le diviseur.',
      retourFaux: 'La condition est 0 ≤ r < b : jamais négatif, et strictement plus petit que b.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-quotient', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces égalités est la division euclidienne de 47 par 5 ?',
      format: { kind: 'choix', choix: ['47 = 5 × 9 + 2', '47 = 5 × 8 + 7', '47 = 5 × 10 − 3', '47 = 4 × 10 + 7'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-division', contexte: '47-par-5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-grand'] }, { si: { choix: 2 }, hypotheses: ['reste-negatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 47 = 5 × 8 + 7 : l’égalité est juste, mais 7 ≥ 5. On pouvait faire un paquet de plus.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 47 = 5 × 10 − 3 : le reste ne peut pas être négatif.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 47 = 4 × 10 + 7 : ici on divise par 4 ou par 10, pas par 5.' },
      ],
      retourJuste: 'Oui : 45 + 2 = 47, et 0 ≤ 2 < 5.',
      retourFaux: 'Les quatre égalités sont justes en calcul, mais une seule a un reste entre 0 et 4 : 47 = 5 × 9 + 2.',
    },
    {
      id: 'q-quotient',
      accompagnement: { nouveauxCas: ['v-reste-negatif', 'v-quotient'] },
      enonce: 'Quel est le quotient de la division euclidienne de 2026 par 7 ?',
      format: { kind: 'nombre', attendu: '289' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-quotient', contexte: '2026-par-7' } },
      aide: 'Cherche le plus grand multiple de 7 qui ne dépasse pas 2026.',
      retourJuste: 'Oui : 7 × 289 = 2023, et il reste 3.',
      retourFaux: '7 × 289 = 2023 ≤ 2026 < 2030 = 7 × 290. Le quotient est 289 (et le reste 3).',
    },
    {
      id: 'q-reste-negatif',
      accompagnement: { nouveauxCas: ['t-reste-trop-grand', 'v-reste-negatif'] },
      enonce: 'Quel est le reste de la division euclidienne de −23 par 4 ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-dividende-negatif', contexte: 'moins-23-par-4' } },
      aide: 'Cherche le multiple de 4 juste en dessous de −23.',
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['reste-negatif'] }],
      retourJuste: 'Oui : −23 = 4 × (−6) + 1.',
      retourFaux: 'Le multiple de 4 juste en dessous de −23 est −24 = 4 × (−6). Donc −23 = 4 × (−6) + 1 : le reste est 1.',
    },
    {
      id: 'q-pb-reste',
      contexte: 'c-calendrier',
      accompagnement: { nouveauxCas: ['v-pb-heure', 'v-pb-reste'] },
      enonce: 'Quel est le reste de la division euclidienne de 100 par 7 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-cycle', contexte: 'calendrier' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['trop-grand'] }],
      retourJuste: 'Oui : 100 = 7 × 14 + 2.',
      retourFaux: '7 × 14 = 98, donc 100 = 7 × 14 + 2 : le reste est 2.',
    },
    {
      id: 'q-pb-jour',
      contexte: 'c-calendrier',
      accompagnement: { nouveauxCas: ['v-pb-reste', 'v-pb-heure'] },
      enonce: 'Quel jour serons-nous dans 100 jours ?',
      format: { kind: 'choix', choix: ['mercredi', 'mardi', 'lundi', 'jeudi'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-reste', contexte: 'calendrier' } },
      retourJuste: 'Oui : 14 semaines complètes ramènent à lundi, puis on avance de 2 jours.',
      retourFaux: '100 = 7 × 14 + 2 : 14 semaines entières ramènent à lundi, puis 2 jours de plus donnent mercredi.',
    },

    // ─── Variantes ───
    {
      id: 'v-condition',
      accompagnement: { nouveauxCas: ['t-reste-trop-grand', 'v-reconnaitre'] },
      enonce: 'On fait la division euclidienne d’un entier par 6. Quels restes sont possibles ?',
      format: { kind: 'choix', choix: ['0, 1, 2, 3, 4 ou 5', 'de 0 à 6', 'de −5 à 5', 'de 1 à 6'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'valeurs-reste', contexte: 'b-6' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-grand'] }, { si: { choix: 2 }, hypotheses: ['reste-negatif'] }],
      retourJuste: 'Oui : six restes possibles, de 0 à 5.',
      retourFaux: '0 ≤ r < 6 : les restes possibles sont 0, 1, 2, 3, 4 et 5.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-quotient', 't-quotient-negatif'] },
      enonce: 'Laquelle de ces égalités est la division euclidienne de 60 par 8 ?',
      format: { kind: 'choix', choix: ['60 = 8 × 7 + 4', '60 = 8 × 6 + 12', '60 = 8 × 8 − 4', '60 = 8 × 7,5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-division', contexte: '60-par-8' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-grand'] }, { si: { choix: 2 }, hypotheses: ['reste-negatif'] }],
      retourJuste: 'Oui : 56 + 4 = 60, et 0 ≤ 4 < 8.',
      retourFaux: 'Seule 60 = 8 × 7 + 4 a un quotient entier et un reste entre 0 et 7.',
    },
    {
      id: 'v-quotient',
      accompagnement: { nouveauxCas: ['t-quotient-negatif', 'v-reste-negatif'] },
      enonce: 'Quel est le quotient de la division euclidienne de 1000 par 13 ?',
      format: { kind: 'nombre', attendu: '76' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-quotient', contexte: '1000-par-13' } },
      retourJuste: 'Oui : 13 × 76 = 988, et il reste 12.',
      retourFaux: '13 × 76 = 988 ≤ 1000 < 1001 = 13 × 77. Le quotient est 76.',
    },
    {
      id: 'v-reste-negatif',
      accompagnement: { nouveauxCas: ['v-pb-reste', 't-quotient-negatif'] },
      enonce: 'Quel est le reste de la division euclidienne de −50 par 7 ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-dividende-negatif', contexte: 'moins-50-par-7' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['reste-negatif'] }],
      retourJuste: 'Oui : −50 = 7 × (−8) + 6.',
      retourFaux: 'Le multiple de 7 juste en dessous de −50 est −56 = 7 × (−8). Donc −50 = 7 × (−8) + 6.',
    },
    {
      id: 'v-pb-reste',
      contexte: 'c-horloge',
      accompagnement: { nouveauxCas: ['v-pb-heure', 't-reste-trop-grand'] },
      enonce: 'Quel est le reste de la division euclidienne de 50 par 24 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-cycle', contexte: 'horloge' } },
      diagnostics: [{ si: { valeur: '26' }, hypotheses: ['trop-grand'] }],
      retourJuste: 'Oui : 50 = 24 × 2 + 2.',
      retourFaux: '24 × 2 = 48, donc 50 = 24 × 2 + 2 : le reste est 2.',
    },
    {
      id: 'v-pb-heure',
      contexte: 'c-horloge',
      accompagnement: { nouveauxCas: ['v-pb-reste', 'q-pb-jour-bis'] },
      enonce: 'Quelle heure sera-t-il dans 50 heures ?',
      format: { kind: 'choix', choix: ['11 h', '9 h', '2 h', '59 h'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-reste', contexte: 'horloge' } },
      retourJuste: 'Oui : deux journées entières ramènent à 9 h, puis 2 heures de plus.',
      retourFaux: '50 = 24 × 2 + 2 : deux jours complets ramènent à 9 h ; on ajoute 2 heures : 11 h.',
    },

    // ─── Nouveaux cas et transferts ───
    {
      id: 'q-pb-jour-bis',
      enonce: 'Nous sommes vendredi. Quel jour serons-nous dans 30 jours ?',
      format: { kind: 'choix', choix: ['dimanche', 'samedi', 'vendredi', 'lundi'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-reste', contexte: 'calendrier-30' } },
      retourJuste: 'Oui : 30 = 7 × 4 + 2, on avance de 2 jours.',
      retourFaux: '30 = 7 × 4 + 2 : quatre semaines ramènent à vendredi, puis 2 jours : dimanche.',
    },
    {
      id: 't-quotient-negatif',
      enonce: 'Quel est le QUOTIENT de la division euclidienne de −7 par 3 ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'quotient-dividende-negatif', contexte: 'moins-7-par-3' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['reste-negatif'] }],
      retourJuste: 'Oui : −7 = 3 × (−3) + 2, avec 0 ≤ 2 < 3.',
      retourFaux: '−7 = 3 × (−2) − 1 a un reste négatif. On descend d’un paquet : −7 = 3 × (−3) + 2. Le quotient est −3.',
    },
    {
      id: 't-reste-trop-grand',
      enonce: 'On sait que 83 = 9q + r avec q et r entiers et 0 ≤ r < 9. Combien vaut r ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'unicite-reste', contexte: '83-par-9' } },
      diagnostics: [{ si: { valeur: '11' }, hypotheses: ['trop-grand'] }],
      retourJuste: 'Oui : 83 = 9 × 9 + 2, et c’est le seul couple possible.',
      retourFaux: '9 × 9 = 81 ≤ 83 < 90 : q = 9 et r = 2. Avec r = 11, la condition r < 9 n’est pas respectée.',
    },

    // ─── Sondes ───
    {
      id: 's-negatif',
      enonce: 'Le reste d’une division euclidienne peut-il être négatif ?',
      format: { kind: 'choix', choix: ['Non, jamais : 0 ≤ r < |b|', 'Oui, quand le dividende est négatif'], bonne: 0 },
      sonde: { hypothese: 'reste-negatif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : même pour −23, le reste (1) est positif.',
      retourFaux: 'La définition impose 0 ≤ r < |b|, même si le dividende est négatif.',
    },
    {
      id: 's-trop-grand',
      enonce: '47 = 5 × 8 + 7 : est-ce la division euclidienne de 47 par 5 ?',
      format: { kind: 'choix', choix: ['Non : le reste 7 contient encore un paquet de 5', 'Oui : l’égalité est juste'], bonne: 0 },
      sonde: { hypothese: 'trop-grand', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 47 = 5 × 9 + 2.',
      retourFaux: 'L’égalité est juste, mais 7 ≥ 5 : ce n’est pas la division euclidienne. C’est 47 = 5 × 9 + 2.',
    },
  ],
};
