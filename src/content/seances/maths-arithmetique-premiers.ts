import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Nombres premiers » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance fait comprendre la définition (exactement deux diviseurs, donc
 * 1 n'est pas premier), le test par les nombres premiers p tels que p² ≤ n (astuce du cours), et le crible
 * d'Ératosthène. Elle vise deux erreurs : compter 1 comme premier, et conclure « premier » sur l'apparence (91, 221).
 * Vérifications : src/tutor/arithmetique.test.ts (primalité et comptes recalculés).
 */

export const SEANCE_MATHS_ARITH_PREMIERS: Seance = {
  id: 'seance-maths-arith-premiers',
  titre: 'Reconnaître un nombre premier',
  subjectId: 'maths',
  objectif: 'Savoir ce qu’est un nombre premier, tester si un entier l’est en s’arrêtant au bon endroit, et utiliser le crible d’Ératosthène.',
  objectifs: [
    'Savoir ce qu’est un nombre premier.',
    'Tester si un nombre est premier, en s’arrêtant à √n.',
    'Utiliser le crible d’Ératosthène.',
  ],
  chapterId: 'arithmetique',
  notions: ['pgcd'],
  competencyId: 'maths.arith.bezout',
  sousChapitre: 'maths/arithmetique/nombres-premiers',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-borne': ['v-borne'],
    'q-test': ['v-test'],
    'q-pb-arret': ['v-pb-arret'],
    'q-pb-compte': ['v-pb-compte'],
  },
  limite: 'Le crible se fait sur papier (ou à la calculatrice) ; la séance vérifie les décisions et les comptes.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-test' },
    { kind: 'question', id: 'q-borne' },
    { kind: 'question', id: 'q-test' },
    { kind: 'explication', id: 'e-crible' },
    { kind: 'question', id: 'q-pb-arret' },
    { kind: 'question', id: 'q-pb-compte' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-crible-50', titre: 'Le crible jusqu’à 50', texte: 'On écrit les entiers de 2 à 50. On barre les multiples de 2 (sauf 2), puis ceux de 3 (sauf 3), puis ceux de 5, puis ceux de 7.\n\nLes nombres qui restent sont premiers.' },
    { id: 'c-crible-100', titre: 'Le crible jusqu’à 100', texte: 'On écrit les entiers de 2 à 100 et on barre, pour chaque nombre premier p, les multiples de p autres que p.\n\nOn se demande quand s’arrêter, puis combien de nombres premiers il reste.' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Exactement deux diviseurs',
      approches: [
        {
          titre: 'La définition',
          texte: 'Un entier naturel p est premier s’il a EXACTEMENT deux diviseurs positifs : 1 et lui-même.\n\n7 est premier (diviseurs 1 et 7). 9 ne l’est pas (1, 3, 9). 1 non plus : il n’a qu’un seul diviseur.\n\nLes premiers inférieurs à 20 : 2, 3, 5, 7, 11, 13, 17, 19. 2 est le seul premier pair.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un nombre premier ne se « casse » pas en produit de deux nombres plus petits : 7 ne s’écrit que 1 × 7. 9, lui, se casse : 9 = 3 × 3.',
        },
      ],
      exemple: { enonce: '15 et 13 sont-ils premiers ?', etapes: ['15 = 3 × 5 : il a les diviseurs 1, 3, 5, 15. Pas premier.', '13 : on essaie 2, 3 : aucun ne divise 13. Ses seuls diviseurs sont 1 et 13. Premier.'] },
    },
    {
      id: 'e-test',
      titre: 'Tester jusqu’à √n',
      approches: [
        {
          titre: 'Pourquoi s’arrêter à √n',
          texte: 'Si n = a × b avec 1 < a ≤ b, alors a × a ≤ a × b = n. Donc un nombre qui n’est pas premier a forcément un diviseur premier p avec p² ≤ n.\n\nLa méthode : on teste les premiers 2, 3, 5, 7… tant que p² ≤ n. Si aucun ne divise n, n est premier.\n\nAttention, l’apparence trompe : 91 est impair, ne finit pas par 5, et pourtant 91 = 7 × 13.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les diviseurs vont par paires (a × b = n), un petit et un grand. Le petit est toujours inférieur à √n : il suffit donc de chercher les petits.',
        },
      ],
      exemple: { enonce: '221 est-il premier ?', etapes: ['√221 ≈ 14,9 : on teste les premiers jusqu’à 13 (13² = 169 ≤ 221, 17² = 289 > 221).', '2, 3, 5, 7, 11 ne divisent pas 221.', '221 = 13 × 17 : il n’est pas premier.'] },
    },
    {
      id: 'e-crible',
      titre: 'Le crible d’Ératosthène',
      approches: [
        {
          titre: 'Barrer les multiples',
          texte: 'On barre les multiples de 2, puis de 3, de 5, de 7… Ce qui reste est premier.\n\nOn s’arrête dès que p² dépasse la borne : tout nombre composé jusqu’à 50 a un diviseur premier ≤ 7, car 11² = 121 > 50.',
        },
        {
          titre: 'Ne pas compter 1',
          texte: 'Le crible commence à 2 : 1 n’est pas premier. Entre 1 et 50, il reste 15 nombres premiers.',
        },
      ],
      exemple: { enonce: 'Nombres premiers entre 20 et 30.', etapes: ['On retire les pairs, 21 = 3 × 7, 25 = 5 × 5, 27 = 3 × 9.', 'Restent 23 et 29.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Définition et test',
          texte: 'Premier : exactement deux diviseurs positifs (1 n’est pas premier).\n\nPour tester n : diviser par les nombres premiers p tels que p² ≤ n. Aucun ne divise ⇒ n est premier.',
        },
        {
          titre: 'Deux réflexes',
          texte: 'Ne jamais conclure sur l’apparence (91, 221, 391 sont composés). S’arrêter dès que p² > n.',
        },
      ],
      exemple: { enonce: '97 est-il premier ?', etapes: ['On teste 2, 3, 5, 7 (11² = 121 > 97).', 'Aucun ne divise 97 : il est premier.'] },
    },
    {
      id: 'x-un',
      titre: '1 n’est pas premier',
      approches: [
        {
          titre: 'Compter les diviseurs',
          texte: '1 n’a qu’un seul diviseur positif : lui-même. La définition en exige exactement deux.\n\n« Divisible seulement par 1 et par lui-même » est trompeur pour 1, car 1 et lui-même sont le même nombre.',
        },
        {
          titre: 'Pourquoi c’est utile',
          texte: 'Exclure 1 garde l’unicité de la décomposition en facteurs premiers : 12 = 2² × 3, et pas aussi 1 × 2² × 3.',
        },
      ],
      exemple: { enonce: 'Nombres premiers entre 1 et 10.', etapes: ['2, 3, 5 et 7.', 'Il y en a 4 (1 n’est pas compté).'] },
    },
    {
      id: 'x-apparence',
      titre: 'Tester vraiment',
      approches: [
        {
          titre: 'Les faux premiers',
          texte: '49 = 7 × 7, 91 = 7 × 13, 119 = 7 × 17, 221 = 13 × 17 : ils sont impairs et non multiples de 3 ou de 5, mais composés.\n\nIl faut tester 7, 11, 13… jusqu’à √n.',
        },
        {
          titre: 'Une liste à suivre',
          texte: 'Calcule d’abord √n, puis teste chaque nombre premier jusqu’à cette valeur. Ce n’est qu’après le dernier test qu’on peut conclure.',
        },
      ],
      exemple: { enonce: '391 est-il premier ?', etapes: ['√391 ≈ 19,8 : on teste jusqu’à 19.', '391 = 17 × 23 : il est composé.'] },
    },
  ],

  hypotheses: [
    { id: 'un', erreurId: 'maths.arithmetique.un-premier', libelle: 'tu as peut-être compté 1 parmi les nombres premiers', sondes: ['s-un'], explication: 'x-un', transferts: ['t-un'] },
    { id: 'apparence', erreurId: 'maths.arithmetique.premier-par-apparence', libelle: 'tu as peut-être conclu qu’un nombre est premier sans tester tous les diviseurs premiers jusqu’à sa racine carrée', sondes: ['s-apparence'], explication: 'x-apparence', transferts: ['t-apparence'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-definition'] },
      enonce: 'Un entier naturel p est premier quand :',
      format: { kind: 'choix', choix: ['il a exactement deux diviseurs positifs : 1 et p', 'il est impair', 'il n’a aucun diviseur', 'il n’est divisible par aucun nombre pair'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-premier', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « impair » : 9 et 15 sont impairs et pas premiers. Et 2 est premier et pair.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « aucun diviseur » : tout nombre est divisible par 1 et par lui-même.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « pas divisible par un pair » : 9 n’est divisible par aucun pair, et pourtant 9 = 3 × 3.' },
      ],
      retourJuste: 'Oui : exactement deux, ni plus ni moins.',
      retourFaux: 'Premier : exactement deux diviseurs positifs, 1 et lui-même. 2 est premier et pair ; 9 est impair et composé.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-borne', 'v-reconnaitre'] },
      enonce: 'Lequel de ces nombres est premier ?',
      format: { kind: 'choix', choix: ['97', '91', '1', '87'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-premier', contexte: 'moins-de-100' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['apparence'] }, { si: { choix: 2 }, hypotheses: ['un'] }, { si: { choix: 3 }, hypotheses: ['apparence'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 91 : 91 = 7 × 13. Il faut tester 7 aussi, pas seulement 2, 3 et 5.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 1 : 1 n’a qu’un seul diviseur. Un premier en a exactement deux.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 87 : 8 + 7 = 15 est multiple de 3, donc 87 = 3 × 29.' },
      ],
      retourJuste: 'Oui : 97 n’est divisible ni par 2, 3, 5 ni 7.',
      retourFaux: '91 = 7 × 13 et 87 = 3 × 29 sont composés ; 1 n’est pas premier. 97 n’a aucun diviseur premier ≤ 9 : il est premier.',
    },
    {
      id: 'q-borne',
      accompagnement: { nouveauxCas: ['v-test', 'v-borne'] },
      enonce: 'Pour savoir si 221 est premier, jusqu’à quel nombre premier suffit-il de tester ?',
      format: { kind: 'choix', choix: ['13, car 13² = 169 ≤ 221 < 17² = 289', '110, la moitié de 221', '5, il suffit de tester 2, 3 et 5', '221 lui-même'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'borne-racine', contexte: '221' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['apparence'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi la moitié : c’est beaucoup trop. Si 221 = a × b, le plus petit des deux est au plus √221 ≈ 14,9.' },
        { si: { choix: 2 }, texte: 'Tu as choisi de tester 2, 3 et 5 : c’est insuffisant. 91 = 7 × 13 passe ces tests et n’est pas premier.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 221 : on peut s’arrêter bien avant, à √221 ≈ 14,9.' },
      ],
      retourJuste: 'Oui : un nombre composé a un diviseur premier p avec p² ≤ n.',
      retourFaux: 'Si 221 = a × b avec a ≤ b, alors a² ≤ 221. On teste donc les premiers jusqu’à 13 (17² = 289 dépasse 221).',
    },
    {
      id: 'q-test',
      accompagnement: { nouveauxCas: ['v-pb-arret', 'v-test'] },
      enonce: '221 n’est pas premier. Quel est son plus petit diviseur premier ?',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-diviseur-premier', contexte: '221' } },
      retourJuste: 'Oui : 221 = 13 × 17.',
      retourFaux: '221 n’est divisible ni par 2, 3, 5, 7 ni 11. 221 ÷ 13 = 17 : son plus petit diviseur premier est 13.',
    },
    {
      id: 'q-pb-arret',
      contexte: 'c-crible-50',
      accompagnement: { nouveauxCas: ['t-apparence', 'v-pb-arret'] },
      enonce: 'Pourquoi peut-on s’arrêter après avoir barré les multiples de 7 ?',
      format: { kind: 'choix', choix: ['Car 11² = 121 dépasse 50', 'Car 7 est le plus grand nombre premier', 'Car 50 est pair', 'Car on a barré assez de nombres'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'arret-crible', contexte: 'crible-50' } },
      retourJuste: 'Oui : tout nombre composé ≤ 50 a un diviseur premier ≤ 7.',
      retourFaux: 'Un nombre composé n ≤ 50 a un diviseur premier p avec p² ≤ 50, donc p ≤ 7. Les multiples de 11 jusqu’à 50 sont déjà barrés (22, 33, 44).',
    },
    {
      id: 'q-pb-compte',
      contexte: 'c-crible-50',
      accompagnement: { nouveauxCas: ['t-un', 'v-pb-compte'] },
      enonce: 'Combien de nombres premiers y a-t-il entre 1 et 50 ?',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-premiers', contexte: 'crible-50' } },
      diagnostics: [{ si: { valeur: '16' }, hypotheses: ['un'] }],
      retourJuste: 'Oui : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.',
      retourFaux: 'Il reste 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 et 47 : 15 nombres (1 n’est pas premier).',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-un'] },
      enonce: 'Combien de diviseurs positifs un nombre premier a-t-il ?',
      format: { kind: 'choix', choix: ['Exactement 2', 'Exactement 1', 'Au moins 3', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nombre-diviseurs-premier', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un'] }],
      retourJuste: 'Oui : 1 et lui-même, qui sont distincts.',
      retourFaux: 'Un nombre premier a exactement 2 diviseurs positifs : 1 et lui-même. C’est pourquoi 1 (un seul diviseur) n’est pas premier.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-borne', 't-apparence'] },
      enonce: 'Lequel de ces nombres n’est PAS premier ?',
      format: { kind: 'choix', choix: ['119', '113', '2', '101'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-compose', contexte: 'autour-de-100' } },
      retourJuste: 'Oui : 119 = 7 × 17.',
      retourFaux: '119 = 7 × 17. 113 et 101 n’ont aucun diviseur premier ≤ 10 ; 2 est premier (le seul pair).',
    },
    {
      id: 'v-borne',
      accompagnement: { nouveauxCas: ['v-test', 't-un'] },
      enonce: 'Pour savoir si 403 est premier, quels nombres premiers suffit-il de tester ?',
      format: { kind: 'choix', choix: ['Ceux jusqu’à 19, car 19² = 361 ≤ 403 < 23² = 529', 'Ceux jusqu’à 201', 'Seulement 2, 3 et 5', 'Tous ceux jusqu’à 403'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'borne-racine', contexte: '403' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['apparence'] }],
      retourJuste: 'Oui : on s’arrête à 19.',
      retourFaux: '√403 ≈ 20,1 : on teste les premiers jusqu’à 19.',
    },
    {
      id: 'v-test',
      accompagnement: { nouveauxCas: ['v-pb-arret', 't-apparence'] },
      enonce: '403 n’est pas premier. Quel est son plus petit diviseur premier ?',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-diviseur-premier', contexte: '403' } },
      retourJuste: 'Oui : 403 = 13 × 31.',
      retourFaux: '403 n’est divisible ni par 2, 3, 5, 7 ni 11 ; 403 ÷ 13 = 31.',
    },
    {
      id: 'v-pb-arret',
      contexte: 'c-crible-100',
      accompagnement: { nouveauxCas: ['t-apparence', 'v-pb-compte'] },
      enonce: 'Après les multiples de quel nombre premier peut-on s’arrêter ?',
      format: { kind: 'choix', choix: ['7, car 11² = 121 dépasse 100', '47, la moitié de 100 environ', '97, le dernier nombre premier', '5, car 100 finit par 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'arret-crible', contexte: 'crible-100' } },
      retourJuste: 'Oui : 7² = 49 ≤ 100 < 121 = 11².',
      retourFaux: 'Tout composé ≤ 100 a un diviseur premier p avec p² ≤ 100, donc p ≤ 7. On s’arrête après 7.',
    },
    {
      id: 'v-pb-compte',
      contexte: 'c-crible-100',
      accompagnement: { nouveauxCas: ['t-un', 'v-pb-arret'] },
      enonce: 'Combien de nombres premiers y a-t-il entre 1 et 100 ?',
      format: { kind: 'nombre', attendu: '25' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-premiers', contexte: 'crible-100' } },
      diagnostics: [{ si: { valeur: '26' }, hypotheses: ['un'] }],
      retourJuste: 'Oui : 15 jusqu’à 50, puis 10 de 51 à 100.',
      retourFaux: 'Il y en a 25 : les 15 jusqu’à 50, puis 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. On ne compte pas 1.',
    },

    // ─── Transferts ───
    {
      id: 't-un',
      enonce: 'Le nombre 1 est-il premier ?',
      format: { kind: 'choix', choix: ['Non : il n’a qu’un seul diviseur positif', 'Oui : il n’est divisible que par 1 et par lui-même'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'cas-de-1', contexte: '1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un'] }],
      retourJuste: 'Oui : il en faudrait exactement deux.',
      retourFaux: '1 n’a qu’un seul diviseur positif (1 lui-même). La définition en demande exactement deux : 1 n’est pas premier.',
    },
    {
      id: 't-apparence',
      enonce: 'Donne le plus petit diviseur premier de 391 (écris 391 si tu penses qu’il est premier).',
      format: { kind: 'nombre', attendu: '17' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-diviseur-premier', contexte: '391' } },
      diagnostics: [{ si: { valeur: '391' }, hypotheses: ['apparence'] }],
      retourJuste: 'Oui : 391 = 17 × 23.',
      retourFaux: '√391 ≈ 19,8 : on teste jusqu’à 19. 391 ÷ 17 = 23 : 391 n’est pas premier, son plus petit diviseur premier est 17.',
    },

    // ─── Sondes ───
    {
      id: 's-un',
      enonce: 'Combien de diviseurs positifs le nombre 1 a-t-il ?',
      format: { kind: 'choix', choix: ['Un seul', 'Deux'], bonne: 0 },
      sonde: { hypothese: 'un', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : seulement 1.',
      retourFaux: 'Le seul diviseur positif de 1 est 1 : « 1 et lui-même » désignent le même nombre.',
    },
    {
      id: 's-apparence',
      enonce: 'Un nombre impair, qui n’est multiple ni de 3 ni de 5, est-il forcément premier ?',
      format: { kind: 'choix', choix: ['Non : par exemple 49 = 7 × 7', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'apparence', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, il faut encore tester 7, 11, 13…',
      retourFaux: 'Non : 49 = 7 × 7 et 91 = 7 × 13 sont impairs, non multiples de 3 ni de 5, et composés.',
    },
  ],
};
