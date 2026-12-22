import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « PGCD et PPCM (algorithme d'Euclide) » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Gabarit : choisir la méthode (Euclide plutôt que la liste des diviseurs),
 * mener l'algorithme soi-même, reprendre l'étape de lecture (dernier reste NON NUL). Deux problèmes concrets
 * (carrelage, bouquets) montrent à quoi sert le PGCD ; le transfert sur des bus montre le PPCM.
 * Réutilise la méthode et la relation PGCD × PPCM = ab du cours ; son exemple (252 ; 198) n'est pas repris.
 * Vérifications : src/tutor/arithmetique.test.ts (PGCD et PPCM recalculés, étapes d'Euclide vérifiées).
 */

export const SEANCE_MATHS_ARITH_PGCD: Seance = {
  id: 'seance-maths-arith-pgcd',
  titre: 'PGCD et PPCM avec l’algorithme d’Euclide',
  subjectId: 'maths',
  objectif: 'Calculer un PGCD par l’algorithme d’Euclide, en déduire le PPCM, et reconnaître un problème de PGCD ou de PPCM.',
  objectifs: [
    'Calculer un PGCD avec l’algorithme d’Euclide.',
    'En déduire le PPCM.',
    'Reconnaître un problème de PGCD ou de PPCM.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.bezout',
  sousChapitre: 'maths/arithmetique/pgcd-ppcm',
  review: 'pending',
  variantes: {
    'q-relation': ['v-relation'],
    'q-methode': ['v-methode'],
    'q-etape': ['v-etape'],
    'q-pgcd': ['v-pgcd'],
    'q-ppcm': ['v-ppcm'],
    'q-pb-cote': ['v-pb-bouquets'],
    'q-pb-nombre': ['v-pb-fleurs'],
  },
  limite: 'Les divisions successives se posent sur papier ; la séance vérifie le résultat et la lecture du PGCD.',

  deroule: [
    { kind: 'explication', id: 'e-euclide' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-etape' },
    { kind: 'question', id: 'q-pgcd' },
    { kind: 'explication', id: 'e-ppcm' },
    { kind: 'question', id: 'q-relation' },
    { kind: 'question', id: 'q-ppcm' },
    { kind: 'question', id: 'q-pb-cote' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-carrelage', titre: 'Carreler un sol', texte: 'Un sol rectangulaire mesure 360 cm sur 252 cm. On veut le couvrir de carreaux carrés tous identiques, sans les découper, et les plus grands possible.' },
    { id: 'c-bouquets', titre: 'Faire des bouquets', texte: 'Un fleuriste a 84 roses et 120 tulipes. Il veut faire des bouquets tous identiques, en utilisant toutes les fleurs, et le plus de bouquets possible.' },
  ],

  explications: [
    {
      id: 'e-euclide',
      titre: 'L’algorithme d’Euclide',
      approches: [
        {
          titre: 'La méthode, et pourquoi',
          texte: 'Pourquoi : si a = bq + r, les diviseurs communs de a et b sont les mêmes que ceux de b et r. Donc PGCD(a ; b) = PGCD(b ; r), avec des nombres plus petits.\n\nLa méthode : on divise, on remplace (a ; b) par (b ; r), et on recommence jusqu’à un reste nul.\n\nLe PGCD est le DERNIER RESTE NON NUL. Exemple : 1071 = 462 × 2 + 147 ; 462 = 147 × 3 + 21 ; 147 = 21 × 7 + 0. PGCD = 21.',
        },
        {
          titre: 'Plus simplement',
          texte: 'À chaque ligne, le diviseur descend à la place du dividende, et le reste à la place du diviseur. Quand le reste devient 0, on regarde la ligne d’avant : son reste est le PGCD.',
        },
      ],
      exemple: { enonce: 'PGCD(480 ; 135).', etapes: ['480 = 135 × 3 + 75.', '135 = 75 × 1 + 60 (le 135 et le 75 ont « descendu »).', '75 = 60 × 1 + 15.', '60 = 15 × 4 + 0 : le reste est nul. Le dernier reste non nul est 15 : PGCD = 15.'] },
    },
    {
      id: 'e-ppcm',
      titre: 'Du PGCD au PPCM',
      approches: [
        {
          titre: 'La relation, et quand s’en servir',
          texte: 'Pour a et b strictement positifs : PGCD(a ; b) × PPCM(a ; b) = a × b.\nDonc PPCM(a ; b) = a × b ÷ PGCD(a ; b).\n\nLequel utiliser dans un problème ?\n• PGCD : partager en parts égales les plus grandes possible (carreaux, bouquets).\n• PPCM : attendre que deux cycles se retrouvent (bus, engrenages).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le PGCD est le plus grand « morceau » qui rentre un nombre entier de fois dans les deux. Le PPCM est le premier « rendez-vous » commun aux deux.',
        },
      ],
      exemple: { enonce: 'PPCM(12 ; 18).', etapes: ['On calcule d’abord le PGCD : 18 = 12 × 1 + 6 ; 12 = 6 × 2 + 0. PGCD = 6.', 'PPCM = 12 × 18 ÷ 6 = 216 ÷ 6 = 36.', 'Vérification : 36 = 12 × 3 = 18 × 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Euclide : PGCD(a ; b) = PGCD(b ; r), jusqu’au reste nul ; le PGCD est le dernier reste non nul.\n\nPPCM = ab ÷ PGCD.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le PGCD doit diviser les deux nombres ; le PPCM doit être un multiple des deux, et pas plus grand que leur produit.',
        },
      ],
      exemple: { enonce: 'Vérifie PGCD(360 ; 252) = 36.', etapes: ['360 = 36 × 10 et 252 = 36 × 7.', '10 et 7 sont premiers entre eux : 36 est bien le plus grand.'] },
    },
    {
      id: 'x-dernier-reste',
      titre: 'Où lire le PGCD',
      approches: [
        {
          titre: 'Le dernier reste non nul',
          texte: 'La dernière ligne a un reste 0 : elle dit que le diviseur de cette ligne divise le précédent. C’est ce diviseur (le dernier reste non nul) qui est le PGCD.\n\nLe quotient de la dernière ligne n’a pas de rôle.',
        },
        {
          titre: 'Vérifier en divisant',
          texte: 'Le PGCD divise les deux nombres de départ. 7 ne divise pas 462 : ce ne peut pas être le PGCD de 1071 et 462. 21 divise les deux.',
        },
      ],
      exemple: { enonce: 'PGCD(208 ; 117).', etapes: ['208 = 117 × 1 + 91 ; 117 = 91 × 1 + 26.', '91 = 26 × 3 + 13 ; 26 = 13 × 2 + 0.', 'Dernier reste non nul : 13.'] },
    },
    {
      id: 'x-ppcm',
      titre: 'Le produit n’est pas le PPCM',
      approches: [
        {
          titre: 'Un multiple, pas le plus petit',
          texte: '4 × 6 = 24 est un multiple commun de 4 et 6, mais 12 l’est aussi, et il est plus petit.\n\nOn divise le produit par le PGCD : 24 ÷ 2 = 12.',
        },
        {
          titre: 'Seulement s’ils sont premiers entre eux',
          texte: 'PPCM(a ; b) = a × b seulement quand PGCD(a ; b) = 1 (par exemple 4 et 9 : PPCM = 36).',
        },
      ],
      exemple: { enonce: 'PPCM(84 ; 120).', etapes: ['PGCD(84 ; 120) = 12.', 'PPCM = 84 × 120 ÷ 12 = 840.'] },
    },
  ],

  hypotheses: [
    { id: 'dernier-reste', erreurId: 'maths.arithmetique.euclide-lecture-pgcd', libelle: 'tu as peut-être lu le PGCD au mauvais endroit (dernier quotient ou reste nul) au lieu du dernier reste non nul', sondes: ['s-dernier-reste'], explication: 'x-dernier-reste', transferts: ['t-dernier-reste'] },
    { id: 'ppcm-produit', erreurId: 'maths.arithmetique.ppcm-egal-produit', libelle: 'tu as peut-être pris le produit des deux nombres pour leur PPCM, sans diviser par le PGCD', sondes: ['s-ppcm'], explication: 'x-ppcm', transferts: ['t-ppcm'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-relation',
      accompagnement: { nouveauxCas: ['v-methode', 'v-relation'] },
      enonce: 'Pour deux entiers a et b strictement positifs, PGCD(a ; b) × PPCM(a ; b) est égal à :',
      format: { kind: 'choix', choix: ['a × b', 'a + b', '1', 'PGCD(a ; b)²'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relation-pgcd-ppcm', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi a + b : pour 12 et 18, PGCD × PPCM = 6 × 36 = 216 = 12 × 18, pas 30.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 1 : ce serait vrai seulement pour a = b = 1.' },
        { si: { choix: 3 }, texte: 'Tu as choisi PGCD² : pour 12 et 18, 6 × 36 = 216, alors que 6² = 36.' },
      ],
      retourJuste: 'Oui : PGCD × PPCM = ab, d’où PPCM = ab ÷ PGCD.',
      retourFaux: 'PGCD(a ; b) × PPCM(a ; b) = a × b. Par exemple 6 × 36 = 12 × 18.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-etape', 'v-methode'] },
      enonce: 'Pour calculer rapidement PGCD(1071 ; 462), quelle méthode convient le mieux ?',
      format: {
        kind: 'choix',
        choix: ['L’algorithme d’Euclide : PGCD(a ; b) = PGCD(b ; r)', 'Écrire la liste de tous les diviseurs de 1071', 'Diviser 1071 par 462 : le quotient est le PGCD', 'Multiplier 1071 par 462'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: '1071-462' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['dernier-reste'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi de lister les diviseurs : c’est possible mais long pour des grands nombres. Euclide va beaucoup plus vite.' },
        { si: { choix: 2 }, texte: 'Tu as choisi le quotient : le quotient ne donne pas le PGCD. Il faut continuer les divisions jusqu’au reste nul.' },
        { si: { choix: 3 }, texte: 'Tu as choisi de multiplier : le produit donne un multiple commun, pas un diviseur commun.' },
      ],
      retourJuste: 'Oui : quelques divisions suffisent, même avec de grands nombres.',
      retourFaux: 'L’algorithme d’Euclide remplace (a ; b) par (b ; r) jusqu’au reste nul. Lister tous les diviseurs serait long ; le quotient n’est pas le PGCD.',
    },
    {
      id: 'q-etape',
      accompagnement: { nouveauxCas: ['v-pgcd', 'v-etape'] },
      enonce: 'Euclide pour 1071 et 462 : 1071 = 462 × 2 + 147 ; 462 = 147 × 3 + 21 ; 147 = 21 × 7 + 0. Quel est le PGCD ?',
      format: { kind: 'nombre', attendu: '21' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-pgcd', contexte: '1071-462' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['dernier-reste'] }, { si: { valeur: '7' }, hypotheses: ['dernier-reste'] }],
      retourJuste: 'Oui : le dernier reste non nul est 21.',
      retourFaux: 'Le PGCD est le dernier reste NON NUL : 21. Vérification : 1071 = 21 × 51 et 462 = 21 × 22.',
    },
    {
      id: 'q-pgcd',
      accompagnement: { nouveauxCas: ['v-ppcm', 'v-pgcd'] },
      enonce: 'Calcule PGCD(391 ; 299) avec l’algorithme d’Euclide.',
      format: { kind: 'nombre', attendu: '23' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pgcd', contexte: '391-299' } },
      aide: '391 = 299 × 1 + 92. Continue avec 299 et 92.',
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['dernier-reste'] }],
      retourJuste: 'Oui : 391 = 299 + 92 ; 299 = 92 × 3 + 23 ; 92 = 23 × 4 + 0.',
      retourFaux: '391 = 299 × 1 + 92 ; 299 = 92 × 3 + 23 ; 92 = 23 × 4 + 0. Dernier reste non nul : 23.',
    },
    {
      id: 'q-ppcm',
      accompagnement: { nouveauxCas: ['v-pb-bouquets', 'v-ppcm'] },
      enonce: 'On sait que PGCD(391 ; 299) = 23. Calcule PPCM(391 ; 299).',
      format: { kind: 'nombre', attendu: '5083' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ppcm', contexte: '391-299' } },
      diagnostics: [{ si: { valeur: '116909' }, hypotheses: ['ppcm-produit'] }],
      retourJuste: 'Oui : 391 × 299 ÷ 23 = 17 × 299 = 5083.',
      retourFaux: 'PPCM = 391 × 299 ÷ 23. Comme 391 = 23 × 17, cela fait 17 × 299 = 5083.',
    },
    {
      id: 'q-pb-cote',
      contexte: 'c-carrelage',
      accompagnement: { nouveauxCas: ['t-ppcm', 'v-pb-bouquets'] },
      enonce: 'Quelle est la longueur, en cm, du côté d’un carreau ?',
      format: { kind: 'nombre', attendu: '36' },
      evaluation: { niveau: 'application', situation: { capacite: 'probleme-pgcd', contexte: 'carrelage' } },
      aide: 'Le côté doit diviser 360 et 252, et être le plus grand possible.',
      retourJuste: 'Oui : PGCD(360 ; 252) = 36.',
      retourFaux: 'Le côté divise 360 et 252 et doit être le plus grand : c’est PGCD(360 ; 252) = 36 cm (360 = 252 + 108 ; 252 = 108 × 2 + 36 ; 108 = 36 × 3).',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-carrelage',
      accompagnement: { nouveauxCas: ['t-dernier-reste', 'v-pb-fleurs'] },
      enonce: 'Combien de carreaux faut-il en tout ?',
      format: { kind: 'nombre', attendu: '70' },
      evaluation: { niveau: 'application', situation: { capacite: 'exploiter-pgcd', contexte: 'carrelage' } },
      retourJuste: 'Oui : 10 carreaux sur la longueur, 7 sur la largeur.',
      retourFaux: '360 ÷ 36 = 10 et 252 ÷ 36 = 7 : 10 × 7 = 70 carreaux.',
    },

    // ─── Variantes ───
    {
      id: 'v-relation',
      accompagnement: { nouveauxCas: ['v-etape', 't-ppcm'] },
      enonce: 'Le PPCM de deux entiers a et b strictement positifs est :',
      format: { kind: 'choix', choix: ['leur plus petit multiple commun strictement positif', 'leur plus grand diviseur commun', 'toujours leur produit a × b', 'leur somme a + b'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-ppcm', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['ppcm-produit'] }],
      retourJuste: 'Oui : le plus petit multiple commun strictement positif.',
      retourFaux: 'Le PPCM est le plus petit multiple commun strictement positif. Il n’est égal à ab que si PGCD(a ; b) = 1.',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-pgcd', 't-dernier-reste'] },
      enonce: 'Pour savoir si 221 et 323 sont premiers entre eux, que fait-on ?',
      format: {
        kind: 'choix',
        choix: ['On calcule leur PGCD avec l’algorithme d’Euclide', 'On vérifie qu’ils sont tous les deux impairs', 'On vérifie qu’ils ne sont divisibles ni par 2 ni par 3', 'On calcule leur somme'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: '221-323' } },
      retourJuste: 'Oui : ici PGCD = 17, ils ne sont donc pas premiers entre eux.',
      retourFaux: 'Premiers entre eux ⇔ PGCD = 1. Euclide donne PGCD(221 ; 323) = 17 : ils ne le sont pas, bien qu’impairs et non multiples de 3.',
    },
    {
      id: 'v-etape',
      accompagnement: { nouveauxCas: ['v-ppcm', 't-dernier-reste'] },
      enonce: 'Euclide pour 480 et 135 : 480 = 135 × 3 + 75 ; 135 = 75 × 1 + 60 ; 75 = 60 × 1 + 15 ; 60 = 15 × 4 + 0. Quel est le PGCD ?',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-pgcd', contexte: '480-135' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['dernier-reste'] }, { si: { valeur: '4' }, hypotheses: ['dernier-reste'] }],
      retourJuste: 'Oui : dernier reste non nul, 15.',
      retourFaux: 'Le dernier reste non nul est 15. Vérification : 480 = 15 × 32 et 135 = 15 × 9.',
    },
    {
      id: 'v-pgcd',
      accompagnement: { nouveauxCas: ['v-ppcm', 't-dernier-reste'] },
      enonce: 'Calcule PGCD(1001 ; 455) avec l’algorithme d’Euclide.',
      format: { kind: 'nombre', attendu: '91' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pgcd', contexte: '1001-455' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['dernier-reste'] }],
      retourJuste: 'Oui : 1001 = 455 × 2 + 91 ; 455 = 91 × 5 + 0.',
      retourFaux: '1001 = 455 × 2 + 91 ; 455 = 91 × 5 + 0. Dernier reste non nul : 91.',
    },
    {
      id: 'v-ppcm',
      accompagnement: { nouveauxCas: ['v-pb-bouquets', 't-ppcm'] },
      enonce: 'On sait que PGCD(84 ; 120) = 12. Calcule PPCM(84 ; 120).',
      format: { kind: 'nombre', attendu: '840' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ppcm', contexte: '84-120' } },
      diagnostics: [{ si: { valeur: '10080' }, hypotheses: ['ppcm-produit'] }],
      retourJuste: 'Oui : 84 × 120 ÷ 12 = 7 × 120 = 840.',
      retourFaux: 'PPCM = 84 × 120 ÷ 12 = 7 × 120 = 840.',
    },
    {
      id: 'v-pb-bouquets',
      contexte: 'c-bouquets',
      accompagnement: { nouveauxCas: ['t-ppcm', 'v-pb-fleurs'] },
      enonce: 'Combien de bouquets le fleuriste peut-il faire au maximum ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'probleme-pgcd', contexte: 'bouquets' } },
      retourJuste: 'Oui : PGCD(84 ; 120) = 12.',
      retourFaux: 'Le nombre de bouquets divise 84 et 120 et doit être le plus grand : PGCD(84 ; 120) = 12.',
    },
    {
      id: 'v-pb-fleurs',
      contexte: 'c-bouquets',
      accompagnement: { nouveauxCas: ['t-dernier-reste', 'v-pb-bouquets'] },
      enonce: 'Combien de fleurs (roses et tulipes) y a-t-il dans chaque bouquet ?',
      format: { kind: 'nombre', attendu: '17' },
      evaluation: { niveau: 'application', situation: { capacite: 'exploiter-pgcd', contexte: 'bouquets' } },
      retourJuste: 'Oui : 7 roses et 10 tulipes.',
      retourFaux: '84 ÷ 12 = 7 roses et 120 ÷ 12 = 10 tulipes par bouquet : 17 fleurs.',
    },

    // ─── Transferts ───
    {
      id: 't-dernier-reste',
      enonce: 'Calcule PGCD(208 ; 117).',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-pgcd', contexte: '208-117' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['dernier-reste'] }],
      retourJuste: 'Oui : 208 = 117 + 91 ; 117 = 91 + 26 ; 91 = 26 × 3 + 13 ; 26 = 13 × 2.',
      retourFaux: '208 = 117 × 1 + 91 ; 117 = 91 × 1 + 26 ; 91 = 26 × 3 + 13 ; 26 = 13 × 2 + 0. Dernier reste non nul : 13.',
    },
    {
      id: 't-ppcm',
      enonce: 'Deux bus partent ensemble de la gare. L’un y repasse toutes les 12 minutes, l’autre toutes les 18 minutes. Dans combien de minutes repartiront-ils ensemble pour la première fois ?',
      format: { kind: 'nombre', attendu: '36' },
      evaluation: { niveau: 'application', situation: { capacite: 'probleme-ppcm', contexte: 'bus' } },
      diagnostics: [{ si: { valeur: '216' }, hypotheses: ['ppcm-produit'] }],
      retourJuste: 'Oui : PPCM(12 ; 18) = 36.',
      retourFaux: 'On cherche le premier multiple commun de 12 et 18 : PPCM = 12 × 18 ÷ 6 = 36 minutes (216 est un multiple commun, mais pas le premier).',
    },

    // ─── Sondes ───
    {
      id: 's-dernier-reste',
      enonce: 'Dans l’algorithme d’Euclide, le PGCD est :',
      format: { kind: 'choix', choix: ['le dernier reste non nul', 'le dernier quotient', 'le dernier reste (celui qui vaut 0)'], bonne: 0 },
      sonde: { hypothese: 'dernier-reste', pour: [{ choix: 1 }, { choix: 2 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est le dernier reste non nul : il divise tous les nombres précédents.',
    },
    {
      id: 's-ppcm',
      enonce: 'Le PPCM de 4 et 6 est-il 24 ?',
      format: { kind: 'choix', choix: ['Non : 12 est déjà un multiple commun', 'Oui : 4 × 6 = 24'], bonne: 0 },
      sonde: { hypothese: 'ppcm-produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : PPCM(4 ; 6) = 12.',
      retourFaux: '12 = 4 × 3 = 6 × 2 est un multiple commun plus petit que 24 : PPCM(4 ; 6) = 12.',
    },
  ],
};
