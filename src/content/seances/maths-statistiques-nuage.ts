import type { Figure } from '@/math/figure';
import type { Seance } from '@/tutor/types';
import { nuage } from './maths-statistiques-ajustement';

/**
 * SÉANCE M-E — Terminale C, Statistique à deux variables, sous-chapitre « Nuage de points » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : exploitation de données. Série double, point du nuage = individu, lecture, placement, tendance,
 * forme du nuage (ajustement affine envisageable ou non). Aucun calcul nouveau : les indicateurs viennent ensuite.
 * TOUTES LES DONNÉES SONT FICTIVES (dit dans chaque énoncé). Séries différentes de celles du pilote M1-6.
 * Erreurs suivies : axes inversés ; tendance jugée sur deux points voisins.
 * Vérifications : src/tutor/statistiques.test.ts (lectures recalculées sur les séries et sur les figures).
 */

// Série E : engrais x (kg) et récolte y (sacs) de six parcelles.
const XE = [1, 2, 3, 4, 5, 6];
const YE = [3, 4, 6, 6, 8, 10];
// Série F : heures de sommeil x et erreurs y à une dictée, cinq élèves.
const XF = [4, 5, 6, 7, 8];
const YF = [10, 9, 6, 5, 2];
// Nuages des questions « forme » : dispersé, puis allongé.
const XG = [1, 2, 3, 4, 5, 6];
const YG = [5, 2, 7, 3, 6, 4];
const XH = [1, 2, 3, 4, 5, 6];
const YH = [9, 8, 6, 5, 3, 2];

export const SERIES_NUAGE = { E: [XE, YE], F: [XF, YF], G: [XG, YG], H: [XH, YH] } as const;

const NUAGE_E = nuage('Nuage de points : engrais en kg en abscisse (1 à 6), récolte en sacs en ordonnée. Points (1 ; 3), (2 ; 4), (3 ; 6), (4 ; 6), (5 ; 8), (6 ; 10).', XE, YE, { x: [-0.8, 7], y: [-1.6, 12] }, { x: [1, 2, 3, 4, 5, 6], y: [2, 4, 6, 8, 10] });
const NUAGE_F = nuage('Nuage de points : heures de sommeil en abscisse (4 à 8), nombre d’erreurs en ordonnée. Points (4 ; 10), (5 ; 9), (6 ; 6), (7 ; 5), (8 ; 2).', XF, YF, { x: [-1.2, 9.5], y: [-1.6, 12] }, { x: [2, 4, 6, 8], y: [2, 4, 6, 8, 10] });
const NUAGE_G: Figure = nuage('Nuage de six points très dispersés : (1 ; 5), (2 ; 2), (3 ; 7), (4 ; 3), (5 ; 6), (6 ; 4). Aucune forme allongée.', XG, YG, { x: [-0.8, 7], y: [-1.2, 9] }, { x: [1, 2, 3, 4, 5, 6], y: [2, 4, 6, 8] });
const NUAGE_H: Figure = nuage('Nuage de six points presque alignés, qui descendent : (1 ; 9), (2 ; 8), (3 ; 6), (4 ; 5), (5 ; 3), (6 ; 2).', XH, YH, { x: [-0.8, 7], y: [-1.6, 11] }, { x: [1, 2, 3, 4, 5, 6], y: [2, 4, 6, 8, 10] });

export const SEANCE_MATHS_STATISTIQUES_NUAGE: Seance = {
  id: 'seance-maths-statistiques-nuage',
  titre: 'Nuage de points',
  subjectId: 'maths',
  objectif: 'Représenter une série double par un nuage de points, le lire et décrire sa forme.',
  objectifs: [
    'Savoir ce qu’est une série double.',
    'Lire et placer un point dans un nuage.',
    'Décrire la tendance et la forme du nuage.',
  ],
  chapterId: 'statistiques',
  notions: ['serie-double'],
  competencyId: 'maths.stats.ajustement',
  sousChapitre: 'maths/statistiques/nuage-points',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-point': ['v-point'],
    'q-lire': ['v-lire'],
    'q-placer': ['v-placer'],
    'q-sens': ['v-sens'],
    'q-forme': ['v-forme'],
    'q-pb-combien': ['v-pb-combien'],
    'q-pb-entre': ['v-pb-entre'],
  },
  limite: 'Tracer un nuage se fait sur papier millimétré : ici on vérifie la lecture, le placement des points et l’interprétation.',

  deroule: [
    { kind: 'explication', id: 'e-nuage' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-point' },
    { kind: 'question', id: 'q-lire' },
    { kind: 'question', id: 'q-placer' },
    { kind: 'explication', id: 'e-forme' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'question', id: 'q-forme' },
    { kind: 'question', id: 'q-pb-combien' },
    { kind: 'question', id: 'q-pb-entre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Engrais et récolte (données fictives)', texte: 'Un agriculteur note la quantité d’engrais x (en kg) et la récolte y (en sacs) de six parcelles.\n\nx : 1 ; 2 ; 3 ; 4 ; 5 ; 6\n\ny : 3 ; 4 ; 6 ; 6 ; 8 ; 10', figure: NUAGE_E },
    { id: 'c-f', titre: 'Sommeil et erreurs (données fictives)', texte: 'Cinq élèves notent leurs heures de sommeil x la veille d’une dictée et leur nombre d’erreurs y.\n\nx : 4 ; 5 ; 6 ; 7 ; 8\n\ny : 10 ; 9 ; 6 ; 5 ; 2', figure: NUAGE_F },
  ],

  explications: [
    {
      id: 'e-nuage',
      titre: 'Deux mesures par individu',
      approches: [
        {
          titre: 'La série double',
          texte: 'On mesure deux caractères x et y sur les MÊMES individus. Chaque individu donne un couple (xᵢ ; yᵢ).\n\nDans un repère, chaque couple devient un point : x en abscisse (horizontal), y en ordonnée (vertical). L’ensemble des points est le nuage.',
        },
        {
          titre: 'Sur un exemple',
          texte: 'La parcelle qui a reçu 3 kg d’engrais a donné 6 sacs : c’est le point (3 ; 6). Six parcelles, six points.',
          figure: NUAGE_E,
        },
      ],
      exemple: { enonce: 'Lire la récolte de la parcelle qui a reçu 5 kg.', etapes: ['Partir de 5 sur l’axe horizontal.', 'Monter jusqu’au point.', 'Lire son ordonnée : 8 sacs.'] },
    },
    {
      id: 'e-forme',
      titre: 'Décrire la forme du nuage',
      approches: [
        {
          titre: 'La tendance, puis la forme',
          texte: 'On regarde l’ENSEMBLE des points, de gauche à droite.\nS’ils montent globalement, y tend à augmenter quand x augmente. S’ils descendent globalement, y tend à diminuer.\nDeux points voisins au même niveau ne changent pas la tendance générale.\n\nForme : si les points sont proches d’une droite (nuage allongé), un ajustement affine est envisageable. S’ils sont dispersés sans direction, il ne l’est pas, quel que soit le nombre de points.',
          figure: NUAGE_G,
        },
        {
          titre: 'Plus simplement',
          texte: 'On plisse les yeux : est-ce que les points dessinent à peu près une droite qui monte ou qui descend ? Si oui, on pourra la tracer. Si c’est un nuage informe, non.',
        },
      ],
      exemple: { enonce: 'Heures de sommeil et nombre d’erreurs.', etapes: ['Les points descendent de gauche à droite : plus on dort, moins on fait d’erreurs, en tendance.', 'Ils sont proches d’une droite : le nuage est allongé.', 'Un ajustement affine est envisageable.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Lire',
          texte: 'Un point = un individu. Abscisse = x, ordonnée = y : toujours dans cet ordre.',
        },
        {
          titre: 'Interpréter',
          texte: 'La tendance se juge sur tout le nuage. Une forme allongée permet d’envisager un ajustement affine ; les calculs viennent ensuite.',
        },
      ],
      exemple: { enonce: 'Engrais et récolte.', etapes: ['Six points qui montent globalement.', 'Forme allongée : ajustement affine envisageable.'] },
    },
    {
      id: 'x-axes',
      titre: 'x en abscisse, y en ordonnée',
      approches: [
        {
          titre: 'L’ordre des coordonnées',
          texte: 'Le couple (x ; y) se place avec x sur l’axe HORIZONTAL et y sur l’axe VERTICAL.\n\nPour « la récolte avec 4 kg », on part de 4 en abscisse et on lit l’ordonnée : 6. Partir de 4 en ordonnée répond à une autre question.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Relire l’énoncé : la quantité donnée est-elle x ou y ? On part toujours de l’axe de la quantité connue.',
        },
      ],
      exemple: { enonce: 'Parcelle de 7 kg et 11 sacs.', etapes: ['x = 7, y = 11.', 'Point (7 ; 11), pas (11 ; 7).'] },
    },
    {
      id: 'x-tendance',
      titre: 'La tendance se juge sur tout le nuage',
      approches: [
        {
          titre: 'Un palier n’annule pas la tendance',
          texte: 'Avec 3 kg et 4 kg on récolte 6 sacs dans les deux cas. Mais de 1 kg à 6 kg, la récolte passe de 3 à 10 sacs : la tendance est à la hausse.\n\nInversement, deux points qui montent ne suffisent pas si le reste du nuage descend.',
        },
        {
          titre: 'La méthode',
          texte: 'Regarder le premier tiers, le milieu et le dernier tiers des points, puis comparer.',
        },
      ],
      exemple: { enonce: 'Points (1 ; 9), (2 ; 8), (3 ; 8), (4 ; 5).', etapes: ['Palier entre 2 et 3.', 'Globalement les points descendent.'] },
    },
  ],

  hypotheses: [
    { id: 'axes', erreurId: 'maths.statistiques.axes-inverses', libelle: 'tu as peut-être échangé l’abscisse et l’ordonnée', sondes: ['s-axes'], explication: 'x-axes', transferts: ['t-axes'] },
    { id: 'tendance', erreurId: 'maths.statistiques.tendance-locale', libelle: 'tu as peut-être jugé la tendance sur deux points seulement', sondes: ['s-tendance'], explication: 'x-tendance', transferts: ['t-tendance'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-point', 'v-definition'] },
      enonce: 'Une série statistique double, c’est :',
      format: { kind: 'choix', choix: ['deux caractères mesurés sur les mêmes individus', 'deux séries mesurées sur des individus différents', 'une série mesurée deux fois', 'un caractère et sa moyenne'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'serie-double', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les individus doivent être les MÊMES : chacun donne un couple (x ; y).' },
        { si: { choix: 2 }, texte: 'Une série mesurée deux fois reste une série simple. Il faut deux caractères différents.' },
        { si: { choix: 3 }, texte: 'La moyenne n’est pas un deuxième caractère mesuré.' },
      ],
      retourJuste: 'Oui : chaque individu donne un couple.',
      retourFaux: 'On mesure deux caractères x et y sur les MÊMES individus.',
    },
    {
      id: 'q-point',
      accompagnement: { nouveauxCas: ['v-definition', 'v-point'] },
      enonce: 'Dans un nuage de points, chaque point représente :',
      format: { kind: 'choix', choix: ['un individu, avec ses deux valeurs', 'une valeur de x', 'la moyenne des deux caractères', 'un caractère'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'point', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un point a deux coordonnées : x ET y d’un même individu.' },
        { si: { choix: 2 }, texte: 'La moyenne donne un point spécial, le point moyen, pas chaque point.' },
        { si: { choix: 3 }, texte: 'Un caractère, c’est un axe. Un point, c’est un individu.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un point = un individu, de coordonnées (xᵢ ; yᵢ).',
    },
    {
      id: 'q-lire',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-placer', 'v-lire'] },
      enonce: 'Quelle récolte la parcelle qui a reçu 4 kg d’engrais a-t-elle donnée (en sacs) ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : le point (4 ; 6).',
      retourFaux: 'On part de 4 en ABSCISSE et on lit l’ordonnée : 6.',
    },
    {
      id: 'q-placer',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-lire', 'v-placer'] },
      enonce: 'Une septième parcelle reçoit 7 kg d’engrais et donne 11 sacs. Quel point ajoute-t-on au nuage ?',
      format: { kind: 'choix', choix: ['(7 ; 11)', '(11 ; 7)', '(7 ; 7)', '(11 ; 11)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'placer', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : l’engrais (x) est en abscisse, en premier : (7 ; 11).' },
        { si: { choix: 2 }, texte: 'La récolte est 11, pas 7 : (7 ; 11).' },
        { si: { choix: 3 }, texte: 'L’engrais est 7, pas 11 : (7 ; 11).' },
      ],
      retourJuste: 'Oui : x = 7, y = 11.',
      retourFaux: 'L’engrais est x (abscisse), la récolte est y (ordonnée) : (7 ; 11).',
    },
    {
      id: 'q-sens',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-forme', 'v-sens'] },
      enonce: 'Que peut-on dire de la récolte quand la quantité d’engrais augmente ?',
      format: { kind: 'choix', choix: ['Elle tend à augmenter', 'Rien : elle est la même pour 3 kg et pour 4 kg', 'Elle tend à diminuer', 'Elle double à chaque kg'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tendance', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tendance'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux points au même niveau ne changent pas la tendance : on regarde tout le nuage.' },
        { si: { choix: 2 }, texte: 'Les points montent de gauche à droite : la récolte tend à augmenter.' },
        { si: { choix: 3 }, texte: 'Rien ne dit que ça double : on parle seulement de tendance.' },
      ],
      retourJuste: 'Oui : de 3 à 10 sacs, malgré le palier.',
      retourFaux: 'Sur l’ensemble du nuage, les points montent : la récolte tend à augmenter.',
    },
    {
      id: 'q-forme',
      figure: NUAGE_G,
      accompagnement: { nouveauxCas: ['v-sens', 'v-forme'] },
      enonce: 'Voici un nuage de points. Un ajustement affine est-il envisageable ?',
      format: { kind: 'choix', choix: ['Non : les points sont dispersés sans direction', 'Oui : il y a six points', 'Oui : le dernier point est plus bas que le troisième', 'Oui : tout nuage peut être ajusté'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme', contexte: 'disperse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le nombre de points ne suffit pas : il faut qu’ils soient proches d’une droite.' },
        { si: { choix: 2 }, texte: 'Deux points isolés ne font pas une tendance : on regarde tout le nuage.' },
        { si: { choix: 3 }, texte: 'Un nuage dispersé sans direction ne se résume pas par une droite.' },
      ],
      retourJuste: 'Oui : aucune forme allongée.',
      retourFaux: 'Un ajustement affine suppose une forme allongée, proche d’une droite. Ici les points sont dispersés.',
    },
    {
      id: 'q-pb-combien',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-sens', 'v-pb-combien'] },
      enonce: 'Combien de parcelles ont donné au moins 6 sacs ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'denombrement', contexte: 'e' } },
      retourJuste: 'Oui : 6, 6, 8 et 10.',
      retourFaux: 'Au moins 6 : les ordonnées 6, 6, 8 et 10, donc 4 parcelles.',
    },
    {
      id: 'q-pb-entre',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-sens', 'v-pb-entre'] },
      enonce: 'Combien de parcelles ont reçu plus de 3 kg d’engrais ET donné moins de 9 sacs ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'deux-conditions', contexte: 'e' } },
      retourJuste: 'Oui : (4 ; 6) et (5 ; 8).',
      retourFaux: 'Plus de 3 kg : 4, 5, 6 kg. Parmi elles, moins de 9 sacs : 6 et 8. Donc 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-point', 't-axes'] },
      enonce: 'On étudie une série double sur 12 individus. Combien de points compte le nuage ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'serie-double', contexte: 'effectif' } },
      retourJuste: 'Oui : un point par individu.',
      retourFaux: 'Un point par individu : 12 points.',
    },
    {
      id: 'v-point',
      accompagnement: { nouveauxCas: ['v-definition', 't-tendance'] },
      enonce: 'Le i-ème individu a pour valeurs xᵢ et yᵢ. Son point dans le nuage a pour coordonnées :',
      format: { kind: 'choix', choix: ['(xᵢ ; yᵢ)', '(yᵢ ; xᵢ)', '(xᵢ ; xᵢ)', '(i ; yᵢ)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'point', contexte: 'coordonnees' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x en abscisse, y en ordonnée : (xᵢ ; yᵢ).',
    },
    {
      id: 'v-lire',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-placer', 't-tendance'] },
      enonce: 'Combien d’erreurs l’élève qui a dormi 5 h a-t-il faites ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['axes'] }],
      retourJuste: 'Oui : le point (5 ; 9).',
      retourFaux: 'On part de 5 en abscisse : le point (5 ; 9).',
    },
    {
      id: 'v-placer',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-lire', 't-tendance'] },
      enonce: 'Un sixième élève a dormi 9 h et fait 1 erreur. Quel point ajoute-t-on au nuage ?',
      format: { kind: 'choix', choix: ['(9 ; 1)', '(1 ; 9)', '(9 ; 9)', '(1 ; 1)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'placer', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sommeil = x, erreurs = y : (9 ; 1).',
    },
    {
      id: 'v-sens',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-forme', 't-axes'] },
      enonce: 'Que peut-on dire du nombre d’erreurs quand le temps de sommeil augmente ?',
      format: { kind: 'choix', choix: ['Il tend à diminuer', 'Il tend à augmenter', 'Rien : il ne baisse que de 1 entre 4 h et 5 h', 'Il est divisé par deux chaque heure'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tendance', contexte: 'f' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['tendance'] }],
      retourJuste: 'Oui : de 10 à 2 erreurs.',
      retourFaux: 'Sur tout le nuage, les points descendent.',
    },
    {
      id: 'v-forme',
      figure: NUAGE_H,
      accompagnement: { nouveauxCas: ['v-sens', 't-axes'] },
      enonce: 'Voici un autre nuage. Un ajustement affine est-il envisageable ?',
      format: { kind: 'choix', choix: ['Oui : les points sont presque alignés', 'Non : les points descendent', 'Non : il faudrait plus de points', 'Non : une droite ne peut pas descendre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'forme', contexte: 'allonge' } },
      retourJuste: 'Oui : forme allongée, même si elle descend.',
      retourFaux: 'Les points sont proches d’une droite (qui descend) : l’ajustement affine est envisageable.',
    },
    {
      id: 'v-pb-combien',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-sens', 't-axes'] },
      enonce: 'Combien d’élèves ont fait au plus 6 erreurs ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'denombrement', contexte: 'f' } },
      retourJuste: 'Oui : 6, 5 et 2.',
      retourFaux: 'Au plus 6 : les ordonnées 6, 5 et 2, donc 3 élèves.',
    },
    {
      id: 'v-pb-entre',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-sens', 't-tendance'] },
      enonce: 'Combien d’élèves ont dormi au moins 6 h ET fait plus de 4 erreurs ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'deux-conditions', contexte: 'f' } },
      retourJuste: 'Oui : (6 ; 6) et (7 ; 5).',
      retourFaux: 'Au moins 6 h : 6, 7, 8 h. Plus de 4 erreurs parmi eux : 6 et 5. Donc 2.',
    },

    // ─── Transferts ───
    {
      id: 't-axes',
      enonce: 'On étudie l’âge x (en mois) et la taille y (en cm) de bébés. Un bébé de 6 mois mesure 67 cm. Son point est :',
      format: { kind: 'choix', choix: ['(6 ; 67)', '(67 ; 6)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'placer', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x = âge = 6, y = taille = 67 : (6 ; 67).',
    },
    {
      id: 't-tendance',
      enonce: 'Un nuage a pour points (1 ; 2), (2 ; 4), (3 ; 3), (4 ; 6), (5 ; 7), (6 ; 9). Quelle est sa tendance ?',
      format: { kind: 'choix', choix: ['y tend à augmenter', 'Aucune : y baisse entre 2 et 3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tendance', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tendance'] }],
      retourJuste: 'Oui : de 2 à 9.',
      retourFaux: 'Une baisse isolée ne change pas la tendance : de 2 à 9, y augmente globalement.',
    },

    // ─── Sondes ───
    {
      id: 's-axes',
      enonce: 'Dans un repère, l’abscisse d’un point se lit sur l’axe :',
      format: { kind: 'choix', choix: ['horizontal', 'vertical'], bonne: 0 },
      sonde: { hypothese: 'axes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L’abscisse se lit sur l’axe horizontal, l’ordonnée sur l’axe vertical.',
    },
    {
      id: 's-tendance',
      enonce: 'Pour juger la tendance d’un nuage, on regarde :',
      format: { kind: 'choix', choix: ['l’ensemble des points', 'deux points voisins'], bonne: 0 },
      sonde: { hypothese: 'tendance', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On regarde tout le nuage, de gauche à droite.',
    },
  ],
};
