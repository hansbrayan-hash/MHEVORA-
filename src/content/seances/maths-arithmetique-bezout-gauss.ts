import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Théorèmes de Bézout et de Gauss » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance fait comprendre ce que DISENT les deux théorèmes et leurs
 * conditions : Bézout est une équivalence pour la valeur 1 seulement (au + bv = 2 ne donne pas PGCD = 2) ; Gauss exige
 * que a soit premier avec b. Elle fait aussi trouver u et v en remontant l'algorithme d'Euclide (méthode du cours).
 * Vérifications : src/tutor/arithmetique.test.ts (égalités de Bézout, coefficients, balayages de divisibilité).
 */

export const SEANCE_MATHS_ARITH_BEZOUT_GAUSS: Seance = {
  id: 'seance-maths-arith-bezout-gauss',
  titre: 'Les théorèmes de Bézout et de Gauss',
  subjectId: 'maths',
  objectif: 'Énoncer et utiliser les théorèmes de Bézout et de Gauss avec leurs conditions, et trouver des coefficients de Bézout en remontant l’algorithme d’Euclide.',
  objectifs: [
    'Énoncer et utiliser le théorème de Bézout.',
    'Trouver u et v en remontant l’algorithme d’Euclide.',
    'Énoncer et utiliser le théorème de Gauss, avec sa condition.',
  ],
  chapterId: 'arithmetique',
  notions: ['bezout'],
  competencyId: 'maths.arith.bezout',
  sousChapitre: 'maths/arithmetique/theoremes-bezout-gauss',
  review: 'pending',
  variantes: {
    'q-bezout': ['v-bezout'],
    'q-conclure': ['v-conclure'],
    'q-reciproque': ['v-reciproque'],
    'q-remonter': ['v-remonter'],
    'q-gauss': ['v-gauss'],
    'q-gauss-piege': ['v-gauss-piege'],
    'q-pb-gauss': ['v-pb-gauss'],
    'q-pb-n': ['v-pb-n'],
  },
  limite: 'La séance vérifie les conclusions et les coefficients. La rédaction d’une preuve qui cite le théorème de Gauss se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-bezout' },
    { kind: 'question', id: 'q-bezout' },
    { kind: 'question', id: 'q-conclure' },
    { kind: 'question', id: 'q-reciproque' },
    { kind: 'explication', id: 'e-remonter' },
    { kind: 'question', id: 'q-remonter' },
    { kind: 'explication', id: 'e-gauss' },
    { kind: 'question', id: 'q-gauss' },
    { kind: 'question', id: 'q-gauss-piege' },
    { kind: 'question', id: 'q-pb-gauss' },
    { kind: 'question', id: 'q-pb-n' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-euclide-17-5', titre: 'Remonter l’algorithme d’Euclide', texte: 'Euclide pour 17 et 5 :\n\n17 = 5 × 3 + 2\n\n5 = 2 × 2 + 1\n\nOn veut écrire 1 = 17u + 5v avec u et v entiers.' },
    { id: 'c-euclide-23-7', titre: 'Remonter l’algorithme d’Euclide', texte: 'Euclide pour 23 et 7 :\n\n23 = 7 × 3 + 2\n\n7 = 2 × 3 + 1\n\nOn veut écrire 1 = 23u + 7v avec u et v entiers.' },
    { id: 'c-9-4n', titre: '9 divise 4n', texte: 'On cherche les entiers n tels que 9 divise 4n.\n\nOn sait que PGCD(9 ; 4) = 1.' },
    { id: 'c-8-5n', titre: '8 divise 5n', texte: 'On cherche les entiers n tels que 8 divise 5n.\n\nOn sait que PGCD(8 ; 5) = 1.' },
  ],

  explications: [
    {
      id: 'e-bezout',
      titre: 'Le théorème de Bézout',
      approches: [
        {
          titre: 'Ce qu’il dit, et pourquoi le 1 compte',
          texte: 'a et b sont premiers entre eux (PGCD = 1) si et seulement s’il existe des entiers u et v tels que au + bv = 1.\n\nExemple : 7 × 3 + 5 × (−4) = 21 − 20 = 1. Cela prouve que 7 et 5 sont premiers entre eux.\n\nPourquoi : tout diviseur commun de a et b divise au + bv. Si au + bv = 1, ce diviseur divise 1.\n\nPiège : avec au + bv = 2, on sait seulement que le PGCD divise 2 (il vaut 1 ou 2), pas qu’il vaut 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si on arrive à fabriquer le nombre 1 en combinant a et b, alors a et b n’ont aucun diviseur commun à part 1. C’est un « certificat » qu’ils sont premiers entre eux.',
        },
      ],
      exemple: { enonce: '3 × 4 + 5 × (−2) = 2. Que vaut PGCD(3 ; 5) ?', etapes: ['La combinaison donne 2, pas 1 : on sait seulement que le PGCD divise 2.', 'Mais on trouve aussi 3 × 2 + 5 × (−1) = 1.', 'Donc, par Bézout, PGCD(3 ; 5) = 1.'] },
    },
    {
      id: 'e-remonter',
      titre: 'Trouver u et v : remonter Euclide',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Pour trouver u et v avec 17u + 5v = 1 :\n\n1. On écrit l’algorithme d’Euclide : 17 = 5 × 3 + 2, puis 5 = 2 × 2 + 1.\n2. On isole les restes : 2 = 17 − 5 × 3 et 1 = 5 − 2 × 2.\n3. On remplace 2 dans la dernière égalité : 1 = 5 − 2 × (17 − 5 × 3) = 7 × 5 − 2 × 17.\n\nDonc u = −2 et v = 7.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On fait Euclide en descendant, puis on remonte : chaque reste s’écrit avec les deux nombres d’au-dessus. On remplace, de bas en haut, jusqu’à n’avoir plus que a et b.',
        },
      ],
      exemple: { enonce: 'Trouver u, v avec 7u + 3v = 1.', etapes: ['Euclide : 7 = 3 × 2 + 1.', 'On isole le reste : 1 = 7 − 3 × 2.', 'Donc u = 1 et v = −2. Vérification : 7 − 6 = 1.'] },
    },
    {
      id: 'e-gauss',
      titre: 'Le théorème de Gauss',
      approches: [
        {
          titre: 'Ce qu’il dit, et sa condition',
          texte: 'Si a divise bc ET si a est premier avec b, alors a divise c.\n\nExemple : 9 divise 4n, et PGCD(9 ; 4) = 1. Donc 9 divise n.\n\nLa condition est indispensable : 6 divise 4 × 3 = 12, mais 6 ne divise pas 3. Ici 6 et 4 ont le facteur 2 en commun : Gauss ne s’applique pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si a divise un produit, mais n’a rien en commun avec le premier facteur, alors tout ce qu’il « prend » vient forcément du second facteur.',
        },
      ],
      exemple: { enonce: 'n entier tel que 8 divise 5n.', etapes: ['On vérifie la condition : PGCD(8 ; 5) = 1.', 'Par Gauss, 8 divise n.', 'Donc n = 8k, avec k entier.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les deux énoncés',
          texte: 'Bézout : PGCD(a ; b) = 1 ⇔ il existe u, v entiers avec au + bv = 1.\n\nGauss : a | bc et PGCD(a ; b) = 1 ⇒ a | c.',
        },
        {
          titre: 'Les deux précautions',
          texte: 'au + bv = d (d ≠ 1) ne donne pas PGCD = d : seulement que le PGCD divise d.\n\nPas de Gauss sans vérifier que a et b sont premiers entre eux.',
        },
      ],
      exemple: { enonce: '3 × 4 + 5 × (−2) = 2 : PGCD(3 ; 5) ?', etapes: ['On sait seulement que le PGCD divise 2.', 'En fait, 3 × 2 + 5 × (−1) = 1 : il vaut 1.'] },
    },
    {
      id: 'x-gauss',
      titre: 'L’hypothèse de Gauss',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: '6 divise 4c pour c = 3 (4 × 3 = 12), et pourtant 6 ne divise pas 3.\n\nGauss demande que a (ici 6) soit premier avec b (ici 4) : ce n’est pas le cas.',
        },
        {
          titre: 'Ce qu’on peut quand même dire',
          texte: '6 | 4c ⇔ 3 | 2c (on divise par 2 l’égalité 4c = 6k). Et 3 est premier avec 2 : par Gauss, 3 divise c.\n\nOn conclut donc « 3 divise c », pas « 6 divise c ».',
        },
      ],
      exemple: { enonce: '10 divise 15c. Que dire de c ?', etapes: ['15c = 10k ⇔ 3c = 2k : 2 divise 3c.', 'PGCD(2 ; 3) = 1 : par Gauss, 2 divise c.'] },
    },
    {
      id: 'x-bezout',
      titre: 'Bézout ne marche qu’avec 1',
      approches: [
        {
          titre: 'Ce qu’une égalité prouve',
          texte: 'Si au + bv = d, tout diviseur commun de a et b divise d. Donc le PGCD divise d, rien de plus.\n\n3 × 4 + 5 × (−2) = 2, mais PGCD(3 ; 5) = 1.',
        },
        {
          titre: 'Le cas d = 1',
          texte: 'Le PGCD divise 1, donc il vaut 1 : c’est le seul cas où l’égalité donne directement le PGCD.',
        },
      ],
      exemple: { enonce: '5 × 4 + 3 × (−6) = 2 : PGCD(5 ; 3) ?', etapes: ['Il divise 2.', '5 × 2 + 3 × (−3) = 1 : il vaut 1.'] },
    },
  ],

  hypotheses: [
    { id: 'gauss', erreurId: 'maths.arithmetique.gauss-sans-hypothese', libelle: 'tu as peut-être appliqué le théorème de Gauss sans vérifier que a est premier avec b', sondes: ['s-gauss'], explication: 'x-gauss', transferts: ['t-gauss'] },
    { id: 'bezout', erreurId: 'maths.arithmetique.bezout-egalite-pgcd', libelle: 'tu as peut-être cru qu’une égalité au + bv = d donne toujours PGCD(a ; b) = d', sondes: ['s-bezout'], explication: 'x-bezout', transferts: ['t-bezout'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-bezout',
      accompagnement: { nouveauxCas: ['v-conclure', 'v-bezout'] },
      enonce: 'Théorème de Bézout : a et b sont premiers entre eux si et seulement si…',
      format: { kind: 'choix', choix: ['il existe des entiers u et v tels que au + bv = 1', 'a et b sont des nombres premiers', 'a + b = 1', 'il existe des entiers u et v tels que au + bv = 2'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-bezout', contexte: 'enonce' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « a et b sont premiers » : 8 et 9 ne sont pas premiers, et pourtant ils sont premiers entre eux (8 × (−1) + 9 × 1 = 1).' },
        { si: { choix: 2 }, texte: 'Tu as choisi a + b = 1 : il faut des coefficients u et v quelconques, pas seulement 1 et 1.' },
        { si: { choix: 3 }, texte: 'Tu as choisi au + bv = 2 : avec 2, on sait seulement que le PGCD divise 2. Il faut obtenir 1.' },
      ],
      retourJuste: 'Oui : c’est l’égalité de Bézout avec 1.',
      retourFaux: 'Bézout : PGCD(a ; b) = 1 ⇔ il existe u, v entiers tels que au + bv = 1. (8 et 9 sont premiers entre eux sans être premiers.)',
    },
    {
      id: 'q-conclure',
      accompagnement: { nouveauxCas: ['v-reciproque', 'v-conclure'] },
      enonce: 'On a 7 × 3 + 5 × (−4) = 1. Que peut-on en conclure ?',
      format: { kind: 'choix', choix: ['7 et 5 sont premiers entre eux', 'PGCD(7 ; 5) = 3', '7 divise 5', 'Rien de particulier'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'utiliser-bezout', contexte: '7-5' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu PGCD = 3 : 3 est un coefficient, pas le PGCD. La combinaison vaut 1, donc le PGCD est 1.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « 7 divise 5 » : c’est faux, 5 < 7.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « rien » : obtenir 1 est exactement la condition de Bézout.' },
      ],
      retourJuste: 'Oui : une égalité au + bv = 1 suffit.',
      retourFaux: '21 − 20 = 1 : on a trouvé u et v avec 7u + 5v = 1. Par Bézout, 7 et 5 sont premiers entre eux.',
    },
    {
      id: 'q-reciproque',
      accompagnement: { nouveauxCas: ['v-remonter', 'v-reciproque'] },
      enonce: 'On a 3 × 4 + 5 × (−2) = 2. Peut-on en conclure que PGCD(3 ; 5) = 2 ?',
      format: { kind: 'choix', choix: ['Non : on sait seulement que PGCD(3 ; 5) divise 2 (en fait, il vaut 1)', 'Oui : c’est le théorème de Bézout', 'Oui : 2 est le plus petit nombre obtenu'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-bezout', contexte: '3-5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bezout'] }, { si: { choix: 2 }, hypotheses: ['bezout'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui par Bézout : Bézout ne marche qu’avec le nombre 1. Avec 2, le PGCD divise 2, sans plus.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui car c’est le plus petit : on n’a pas cherché le plus petit, on a trouvé une combinaison. Et on peut obtenir 1 : 3 × 2 + 5 × (−1) = 1.' },
      ],
      retourJuste: 'Oui : Bézout ne donne le PGCD que pour la valeur 1.',
      retourFaux: 'Le PGCD divise 3 × 4 + 5 × (−2) = 2, donc il vaut 1 ou 2. Comme 2 ne divise pas 3, il vaut 1.',
    },
    {
      id: 'q-remonter',
      contexte: 'c-euclide-17-5',
      accompagnement: { nouveauxCas: ['v-gauss', 'v-remonter'] },
      enonce: 'Quel est l’entier u, compris entre −4 et 0, tel que 17u + 5v = 1 pour un entier v ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'remonter-euclide', contexte: '17-5' } },
      aide: 'Écris 2 = 17 − 5 × 3, puis 1 = 5 − 2 × 2, et remplace 2.',
      retourJuste: 'Oui : 1 = 5 × 7 − 17 × 2, donc u = −2 et v = 7.',
      retourFaux: '1 = 5 − 2 × 2 = 5 − 2 × (17 − 5 × 3) = 5 × 7 − 17 × 2. Donc u = −2 (et v = 7). Vérification : −34 + 35 = 1.',
    },
    {
      id: 'q-gauss',
      accompagnement: { nouveauxCas: ['v-gauss-piege', 'v-gauss'] },
      enonce: 'Théorème de Gauss : si a divise bc et si…, alors a divise c. Complète.',
      format: { kind: 'choix', choix: ['a est premier avec b', 'a divise b', 'b divise c', 'a est pair'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-gauss', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gauss'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « a divise b » : c’est le contraire de ce qu’il faut. a doit n’avoir AUCUN facteur commun avec b.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « b divise c » : ce n’est pas la condition. La condition porte sur a et b.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « a pair » : la parité ne compte pas. Ce qui compte : a premier avec b.' },
      ],
      retourJuste: 'Oui : a | bc et PGCD(a ; b) = 1 ⇒ a | c.',
      retourFaux: 'L’hypothèse est : a premier avec b. Alors a | bc entraîne a | c.',
    },
    {
      id: 'q-gauss-piege',
      accompagnement: { nouveauxCas: ['v-pb-n', 'v-gauss-piege'] },
      enonce: 'On sait que 6 divise 4c. Peut-on en déduire que 6 divise c ?',
      format: { kind: 'choix', choix: ['Non : 6 et 4 ne sont pas premiers entre eux (c = 3 : 6 divise 12)', 'Oui, par le théorème de Gauss'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypothese-gauss', contexte: '6-4c' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gauss'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui par Gauss : la condition n’est pas vérifiée, 6 et 4 ont le facteur 2 en commun. Contre-exemple : c = 3, 6 divise 12 mais pas 3.' },
      ],
      retourJuste: 'Oui : Gauss ne s’applique pas, et c = 3 le montre.',
      retourFaux: 'PGCD(6 ; 4) = 2 : Gauss ne s’applique pas. Contre-exemple : c = 3, 4c = 12 est divisible par 6, mais 3 ne l’est pas.',
    },
    {
      id: 'q-pb-gauss',
      contexte: 'c-9-4n',
      accompagnement: { nouveauxCas: ['t-bezout', 'v-pb-gauss'] },
      enonce: 'Que permet de conclure le théorème de Gauss ?',
      format: { kind: 'choix', choix: ['9 divise n', '4 divise n', '36 divise n', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclure-gauss', contexte: '9-4n' } },
      retourJuste: 'Oui : 9 | 4n et PGCD(9 ; 4) = 1, donc 9 | n.',
      retourFaux: '9 divise 4 × n et 9 est premier avec 4 : par Gauss, 9 divise n.',
    },
    {
      id: 'q-pb-n',
      contexte: 'c-9-4n',
      accompagnement: { nouveauxCas: ['t-gauss', 'v-pb-n'] },
      enonce: 'Quel est le plus petit entier n strictement positif tel que 9 divise 4n ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-gauss', contexte: '9-4n' } },
      retourJuste: 'Oui : n doit être un multiple de 9.',
      retourFaux: 'Par Gauss, 9 divise n : les solutions sont 9, 18, 27… Le plus petit est 9 (4 × 9 = 36).',
    },

    // ─── Variantes ───
    {
      id: 'v-bezout',
      accompagnement: { nouveauxCas: ['v-conclure', 't-bezout'] },
      enonce: 'Deux entiers a et b sont « premiers entre eux » quand :',
      format: { kind: 'choix', choix: ['PGCD(a ; b) = 1', 'a et b sont tous les deux des nombres premiers', 'a ne divise pas b', 'a + b est un nombre premier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-premiers-entre-eux', contexte: 'definition' } },
      retourJuste: 'Oui : leur seul diviseur commun positif est 1.',
      retourFaux: 'Premiers entre eux : PGCD(a ; b) = 1. Exemple : 8 et 9, qui ne sont pas des nombres premiers.',
    },
    {
      id: 'v-conclure',
      accompagnement: { nouveauxCas: ['v-remonter', 't-bezout'] },
      enonce: 'On a 9 × 4 + 7 × (−5) = 1. Que peut-on en conclure ?',
      format: { kind: 'choix', choix: ['9 et 7 sont premiers entre eux', 'PGCD(9 ; 7) = 4', '9 divise 7', 'Rien de particulier'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'utiliser-bezout', contexte: '9-7' } },
      retourJuste: 'Oui : 36 − 35 = 1.',
      retourFaux: '9 × 4 + 7 × (−5) = 36 − 35 = 1 : par Bézout, 9 et 7 sont premiers entre eux.',
    },
    {
      id: 'v-reciproque',
      accompagnement: { nouveauxCas: ['v-remonter', 't-gauss'] },
      enonce: 'On a 4 × 5 + 9 × (−2) = 2. Peut-on en conclure que PGCD(4 ; 9) = 2 ?',
      format: { kind: 'choix', choix: ['Non : on sait seulement que PGCD(4 ; 9) divise 2 (en fait, il vaut 1)', 'Oui : c’est le théorème de Bézout', 'Oui : 2 est le plus petit nombre obtenu'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-bezout', contexte: '4-9' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bezout'] }, { si: { choix: 2 }, hypotheses: ['bezout'] }],
      retourJuste: 'Oui : 2 ne divise pas 9, donc le PGCD vaut 1.',
      retourFaux: 'Le PGCD divise 2 ; comme 2 ne divise pas 9, il vaut 1.',
    },
    {
      id: 'v-remonter',
      contexte: 'c-euclide-23-7',
      accompagnement: { nouveauxCas: ['v-gauss', 't-gauss'] },
      enonce: 'Quel est l’entier u, compris entre −7 et 0, tel que 23u + 7v = 1 pour un entier v ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'remonter-euclide', contexte: '23-7' } },
      retourJuste: 'Oui : 1 = 7 × 10 − 23 × 3.',
      retourFaux: '1 = 7 − 2 × 3 = 7 − 3 × (23 − 7 × 3) = 7 × 10 − 23 × 3. Donc u = −3 (et v = 10).',
    },
    {
      id: 'v-gauss',
      accompagnement: { nouveauxCas: ['v-gauss-piege', 't-gauss'] },
      enonce: 'Dans le théorème de Gauss (a | bc ⇒ a | c), quelle hypothèse est indispensable ?',
      format: { kind: 'choix', choix: ['a et b sont premiers entre eux', 'a et c sont premiers entre eux', 'a est un nombre premier', 'b divise c'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'hypothese-gauss-enonce', contexte: 'enonce' } },
      retourJuste: 'Oui : PGCD(a ; b) = 1.',
      retourFaux: 'Il faut que a soit premier avec b (le facteur qu’on « enlève »).',
    },
    {
      id: 'v-gauss-piege',
      accompagnement: { nouveauxCas: ['v-pb-n', 't-gauss'] },
      enonce: 'On sait que 10 divise 15c. Peut-on en déduire que 10 divise c ?',
      format: { kind: 'choix', choix: ['Non : 10 et 15 ne sont pas premiers entre eux (c = 2 : 10 divise 30)', 'Oui, par le théorème de Gauss'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypothese-gauss', contexte: '10-15c' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gauss'] }],
      retourJuste: 'Oui : PGCD(10 ; 15) = 5.',
      retourFaux: 'PGCD(10 ; 15) = 5 : Gauss ne s’applique pas. Avec c = 2, 15c = 30 est divisible par 10, mais 2 ne l’est pas.',
    },
    {
      id: 'v-pb-gauss',
      contexte: 'c-8-5n',
      accompagnement: { nouveauxCas: ['t-bezout', 'v-pb-n'] },
      enonce: 'Que permet de conclure le théorème de Gauss ?',
      format: { kind: 'choix', choix: ['8 divise n', '5 divise n', '40 divise n', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclure-gauss', contexte: '8-5n' } },
      retourJuste: 'Oui : 8 | 5n et PGCD(8 ; 5) = 1.',
      retourFaux: '8 divise 5n et 8 est premier avec 5 : par Gauss, 8 divise n.',
    },
    {
      id: 'v-pb-n',
      contexte: 'c-8-5n',
      accompagnement: { nouveauxCas: ['t-gauss', 'v-remonter'] },
      enonce: 'Quel est le plus petit entier n strictement positif tel que 8 divise 5n ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre-gauss', contexte: '8-5n' } },
      retourJuste: 'Oui : 5 × 8 = 40.',
      retourFaux: 'Par Gauss, 8 divise n : le plus petit n > 0 est 8.',
    },

    // ─── Transferts ───
    {
      id: 't-gauss',
      enonce: 'On sait que 6 divise 4c. Lequel de ces énoncés est toujours vrai ?',
      format: { kind: 'choix', choix: ['3 divise c', '6 divise c', '4 divise c', '12 divise c'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'gauss-apres-simplification', contexte: '6-4c' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['gauss'] }],
      retourJuste: 'Oui : 6 | 4c ⇔ 3 | 2c, et 3 est premier avec 2.',
      retourFaux: '4c = 6k ⇔ 2c = 3k : 3 divise 2c, et PGCD(3 ; 2) = 1, donc 3 divise c. « 6 divise c » est faux pour c = 3.',
    },
    {
      id: 't-bezout',
      enonce: 'On a 5 × 4 + 3 × (−6) = 2. Que peut-on dire de PGCD(5 ; 3) ?',
      format: { kind: 'choix', choix: ['Il divise 2 (et ici il vaut 1)', 'Il vaut 2', 'Il vaut 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'limite-bezout', contexte: '5-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bezout'] }],
      retourJuste: 'Oui : 5 × 2 + 3 × (−3) = 1 le confirme.',
      retourFaux: 'L’égalité montre seulement que le PGCD divise 2. Comme 5 est impair, il vaut 1.',
    },

    // ─── Sondes ───
    {
      id: 's-gauss',
      enonce: 'Le théorème de Gauss s’applique-t-il quand a et b ne sont pas premiers entre eux ?',
      format: { kind: 'choix', choix: ['Non : cette hypothèse est indispensable', 'Oui, toujours'], bonne: 0 },
      sonde: { hypothese: 'gauss', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : 6 divise 4 × 3 mais pas 3.',
    },
    {
      id: 's-bezout',
      enonce: 'Si au + bv = 5 avec u et v entiers, que sait-on de PGCD(a ; b) ?',
      format: { kind: 'choix', choix: ['Il divise 5', 'Il vaut 5'], bonne: 0 },
      sonde: { hypothese: 'bezout', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il vaut 1 ou 5.',
      retourFaux: 'Le PGCD divise au + bv = 5 : il vaut 1 ou 5, on ne peut pas trancher sans autre information.',
    },
  ],
};
