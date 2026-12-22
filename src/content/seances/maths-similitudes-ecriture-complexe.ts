import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Similitudes planes, sous-chapitre « Écriture complexe et analytique » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. z′ = az + b (directe : rapport |a|, angle arg a, centre ω = b/(1 − a),
 * translation si a = 1) ; z′ = a z̄ + b (indirecte) ; similitude directe déterminée par deux points et leurs
 * images (a = (z_B′ − z_A′)/(z_B − z_A)) ; écriture analytique x′, y′.
 * Erreurs suivies : centre calculé par b/(a − 1) ; coefficient a calculé à l'envers.
 * Vérifications : src/tutor/similitudes.test.ts (centres, images et coefficients recalculés en complexes).
 */

const FC: Figure = {
  description: 'Repère orthonormé. s : z′ = (1 + i)z + 2 a pour centre Ω d’affixe 2i. Le point M d’affixe 1 a pour image M′ d’affixe 3 + i. ΩM′ = √2 × ΩM, et l’angle de →ΩM à →ΩM′ mesure 45°.',
  cadre: { x: [-1, 4], y: [-0.8, 3] },
  orthonorme: true,
  axes: true,
  elements: [
    { k: 'segment', de: [0, 2], a: [1, 0], ton: 'second' },
    { k: 'segment', de: [0, 2], a: [3, 1], ton: 'accent' },
    { k: 'point', en: [0, 2], nom: 'Ω' },
    { k: 'point', en: [1, 0], nom: 'M' },
    { k: 'point', en: [3, 1], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_SIMILITUDES_ECRITURE_COMPLEXE: Seance = {
  id: 'seance-maths-similitudes-ecriture-complexe',
  titre: 'L’écriture complexe d’une similitude',
  subjectId: 'maths',
  objectif: 'Lire, écrire et utiliser l’écriture complexe et analytique d’une similitude.',
  objectifs: [
    'Lire une similitude sur son écriture complexe.',
    'Trouver son centre.',
    'Trouver la similitude qui envoie deux points sur deux points, et l’écrire en coordonnées.',
  ],
  chapterId: 'similitudes',
  notions: ['similitudes'],
  competencyId: 'maths.similitudes.elements',
  sousChapitre: 'maths/similitudes/ecriture-complexe-analytique',
  review: 'pending',
  variantes: {
    'q-forme': ['v-forme'],
    'q-elements': ['v-elements'],
    'q-translation': ['v-translation'],
    'q-indirecte': ['v-indirecte'],
    'q-pb-centre': ['v-pb-centre'],
    'q-pb-image': ['v-pb-image'],
    'q-coefficient': ['v-coefficient'],
    'q-pb-analytique': ['v-pb-analytique'],
  },
  limite: 'Les démonstrations et les rédactions complètes se font sur papier : ici on vérifie les éléments et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-lire' },
    { kind: 'question', id: 'q-forme' },
    { kind: 'question', id: 'q-elements' },
    { kind: 'question', id: 'q-translation' },
    { kind: 'question', id: 'q-indirecte' },
    { kind: 'question', id: 'q-pb-centre' },
    { kind: 'explication', id: 'e-trouver' },
    { kind: 'question', id: 'q-pb-image' },
    { kind: 'question', id: 'q-coefficient' },
    { kind: 'question', id: 'q-pb-analytique' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'La similitude s', texte: 's est la transformation d’écriture complexe z′ = 2iz + 5.' },
    { id: 'c-b', titre: 'La similitude t', texte: 't est la transformation d’écriture complexe z′ = (1 − i)z + 2i.' },
  ],

  explications: [
    {
      id: 'e-lire',
      titre: 'Lire z′ = az + b',
      approches: [
        {
          titre: 'Les éléments, puis le centre',
          texte: 'z′ = az + b avec a ≠ 0 : similitude directe.\nSi a = 1 : translation de vecteur d’affixe b.\nSi a ≠ 1 : rapport |a|, angle arg a, et un centre Ω.\n\nLe centre est le point fixe : ω = aω + b, donc ω = b / (1 − a). Forme réduite : z′ − ω = a(z − ω).\n\nz′ = a z̄ + b (avec le conjugué) : similitude indirecte, de rapport |a|.',
          figure: FC,
        },
        {
          titre: 'Plus simplement',
          texte: 'Tout se lit sur le nombre a devant z : sa taille donne l’agrandissement, son argument donne la rotation. Le centre est le seul point qui ne bouge pas.',
        },
      ],
      exemple: { enonce: 's : z′ = (1 + i)z + 2.', etapes: ['Rapport |1 + i| = √2, angle arg(1 + i) = π/4.', 'Centre : ω = 2/(1 − (1 + i)) = 2/(−i) = 2i.', 'Contrôle : (1 + i) × 2i + 2 = 2i − 2 + 2 = 2i. Le centre ne bouge pas.'] },
    },
    {
      id: 'e-trouver',
      titre: 'Trouver la similitude, l’écrire en coordonnées',
      approches: [
        {
          titre: 'Deux points, puis l’écriture analytique',
          texte: 'Si A ≠ B, une unique similitude directe envoie A sur A′ et B sur B′.\nz′_B − z′_A = a(z_B − z_A) donne a = (z_B′ − z_A′) / (z_B − z_A) : les images en haut.\nPuis b avec z_A′ = a z_A + b.\n\nÉcriture analytique : on pose z = x + iy et on sépare parties réelle et imaginaire.\nz′ = 2iz + 5 : 2i(x + iy) + 5 = (5 − 2y) + 2xi, donc x′ = −2y + 5 et y′ = 2x.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le rapport des « flèches images » sur les « flèches de départ » donne a. Pour les coordonnées, on développe et on range ce qui n’a pas de i d’un côté, ce qui en a de l’autre.',
        },
      ],
      exemple: { enonce: 'A(0) → A′(1) et B(1) → B′(1 + 2i).', etapes: ['a = (1 + 2i − 1)/(1 − 0) = 2i.', 'b : 1 = 2i × 0 + b, donc b = 1.', 'z′ = 2iz + 1.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Lire',
          texte: 'z′ = az + b : rapport |a|, angle arg a, centre b / (1 − a) (si a ≠ 1). z′ = a z̄ + b : indirecte.',
        },
        {
          titre: 'Construire',
          texte: 'a = (z_B′ − z_A′) / (z_B − z_A) : images en haut. Puis b. Analytique : séparer parties réelle et imaginaire.',
        },
      ],
      exemple: { enonce: 'z′ = 3z + 4.', etapes: ['Homothétie de rapport 3.', 'Centre 4 / (1 − 3) = −2.'] },
    },
    {
      id: 'x-centre',
      titre: 'ω = b / (1 − a)',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'ω = aω + b donne ω − aω = b, soit ω(1 − a) = b.\n\nÉcrire b / (a − 1) change le signe du résultat : on obtient le symétrique du centre par rapport à O.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Remplacer z par la valeur trouvée : elle doit être son propre image. Avec z′ = 2iz + 5 : 2i(1 + 2i) + 5 = 1 + 2i.',
        },
      ],
      exemple: { enonce: 'z′ = 3z + 4.', etapes: ['ω = 4 / (1 − 3) = −2.', 'Contrôle : 3 × (−2) + 4 = −2.'] },
    },
    {
      id: 'x-coefficient',
      titre: 'Les images au numérateur',
      approches: [
        {
          titre: 'D’où vient la formule',
          texte: 'z′ = az + b, appliquée à A et B, puis soustraite : z_B′ − z_A′ = a(z_B − z_A).\n\nLes IMAGES sont à gauche : a = (z_B′ − z_A′) / (z_B − z_A).',
        },
        {
          titre: 'Le contrôle',
          texte: 'Le rapport |a| vaut A′B′ / AB : si les images sont plus éloignées que les points, |a| > 1.',
        },
      ],
      exemple: { enonce: 'A(0) → A′(0), B(1) → B′(2).', etapes: ['a = (2 − 0) / (1 − 0) = 2.', 'Pas 1/2.'] },
    },
  ],

  hypotheses: [
    { id: 'centre', erreurId: 'maths.similitudes.centre-signe', libelle: 'tu as peut-être calculé le centre avec b / (a − 1) au lieu de b / (1 − a)', sondes: ['s-centre'], explication: 'x-centre', transferts: ['t-centre'] },
    { id: 'coefficient', erreurId: 'maths.similitudes.coefficient-inverse', libelle: 'tu as peut-être mis les points au numérateur et leurs images au dénominateur', sondes: ['s-coefficient'], explication: 'x-coefficient', transferts: ['t-coefficient'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-forme',
      accompagnement: { nouveauxCas: ['v-elements', 'v-forme'] },
      enonce: 'Une transformation est une similitude directe si et seulement si son écriture complexe est de la forme :',
      format: { kind: 'choix', choix: ['z′ = az + b, avec a ≠ 0', 'z′ = a z̄ + b, avec a ≠ 0', 'z′ = az² + b', 'z′ = z + b seulement'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'forme', contexte: 'directe' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec z̄, la similitude est INDIRECTE.' },
        { si: { choix: 2 }, texte: 'z² ne donne pas une similitude : les distances ne sont pas multipliées par un même nombre.' },
        { si: { choix: 3 }, texte: 'z + b est le cas a = 1 seulement : les autres valeurs de a donnent aussi des similitudes directes.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Directe : z′ = az + b (a ≠ 0). La forme avec z̄ est celle des indirectes.',
    },
    {
      id: 'q-elements',
      accompagnement: { nouveauxCas: ['v-forme', 'v-elements'] },
      enonce: 'Pour z′ = az + b avec a ≠ 1, le rapport et l’angle de la similitude sont :',
      format: { kind: 'choix', choix: ['|a| et arg a', 'a et b', '|b| et arg b', '|a| et arg b'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'elements', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le rapport est un réel positif : c’est |a|, pas a.' },
        { si: { choix: 2 }, texte: 'b sert au centre ; le rapport et l’angle se lisent sur a.' },
        { si: { choix: 3 }, texte: 'L’angle se lit aussi sur a : arg a.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rapport |a|, angle arg a ; b sert à trouver le centre.',
    },
    {
      id: 'q-translation',
      accompagnement: { nouveauxCas: ['v-indirecte', 'v-translation'] },
      enonce: 'La transformation z′ = z + 3 − i est :',
      format: { kind: 'choix', choix: ['la translation de vecteur d’affixe 3 − i', 'la similitude de centre 3 − i et de rapport 1', 'l’homothétie de rapport 3', 'une similitude indirecte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'a-egal-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'a = 1 : on ne fait qu’ajouter 3 − i, sans agrandir ni tourner. C’est une translation, sans centre.' },
        { si: { choix: 2 }, texte: 'Le coefficient de z est 1, pas 3.' },
        { si: { choix: 3 }, texte: 'Il n’y a pas de z̄ : ce n’est pas une indirecte.' },
      ],
      retourJuste: 'Oui : a = 1, pas de point fixe.',
      retourFaux: 'a = 1 : c’est une translation, de vecteur d’affixe b = 3 − i. La formule du centre ne s’applique pas.',
    },
    {
      id: 'q-indirecte',
      accompagnement: { nouveauxCas: ['v-translation', 'v-indirecte'] },
      enonce: 'La transformation z′ = (1 + i) z̄ + 2 est :',
      format: { kind: 'choix', choix: ['une similitude indirecte de rapport √2', 'une similitude directe de rapport √2 et d’angle π/4', 'une translation', 'une similitude directe de rapport 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indirecte', contexte: 'conjugue' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le conjugué z̄ rend la similitude indirecte : pas d’angle.' },
        { si: { choix: 2 }, texte: 'Avec z̄, on n’a pas une translation.' },
        { si: { choix: 3 }, texte: 'Le rapport est |1 + i| = √2, et elle est indirecte (z̄).' },
      ],
      retourJuste: 'Oui : z̄ apparaît.',
      retourFaux: 'La présence de z̄ indique une similitude indirecte ; son rapport est |1 + i| = √2.',
    },
    {
      id: 'q-pb-centre',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-coefficient', 'v-pb-centre'] },
      enonce: 'Quelle est l’affixe ω du centre de s ?',
      format: { kind: 'complexe', attendu: '1+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '-1-2i' }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : 2i(1 + 2i) + 5 = 1 + 2i.',
      retourFaux: 'ω = 5 / (1 − 2i) = 5(1 + 2i) / 5 = 1 + 2i.',
    },
    {
      id: 'q-pb-image',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-coefficient', 'v-pb-image'] },
      enonce: 'Quelle est l’affixe de l’image par s du point d’affixe 1 + i ?',
      format: { kind: 'complexe', attendu: '3+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'image', contexte: 'a' } },
      retourJuste: 'Oui.',
      retourFaux: '2i(1 + i) + 5 = 2i − 2 + 5 = 3 + 2i.',
    },
    {
      id: 'q-coefficient',
      accompagnement: { nouveauxCas: ['v-pb-centre', 'v-coefficient'] },
      enonce: 'Une similitude directe envoie A(0) sur A′(1) et B(1) sur B′(1 + i). Quelle est la valeur de a dans z′ = az + b ?',
      format: { kind: 'complexe', attendu: 'i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'coefficient', contexte: 'rotation' } },
      diagnostics: [{ si: { valeur: '-i' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : c’est la rotation z′ = iz + 1.',
      retourFaux: 'a = (1 + i − 1) / (1 − 0) = i.',
    },
    {
      id: 'q-pb-analytique',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-coefficient', 'v-pb-analytique'] },
      enonce: 'Quelle est l’écriture analytique de s ?',
      format: { kind: 'choix', choix: ['x′ = −2y + 5 et y′ = 2x', 'x′ = 2x + 5 et y′ = 2y', 'x′ = 2y + 5 et y′ = −2x', 'x′ = −2x + 5 et y′ = 2y'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'analytique', contexte: 'a' } },
      retourJuste: 'Oui.',
      retourFaux: '2i(x + iy) + 5 = (5 − 2y) + 2x i : x′ = −2y + 5, y′ = 2x.',
    },

    // ─── Variantes ───
    {
      id: 'v-forme',
      accompagnement: { nouveauxCas: ['v-elements', 't-centre'] },
      enonce: 'Les similitudes indirectes ont une écriture complexe de la forme :',
      format: { kind: 'choix', choix: ['z′ = a z̄ + b, avec a ≠ 0', 'z′ = az + b, avec a ≠ 0', 'z′ = −z + b seulement', 'z′ = a / z'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'forme', contexte: 'indirecte' } },
      retourJuste: 'Oui.',
      retourFaux: 'Indirecte : z′ = a z̄ + b.',
    },
    {
      id: 'v-elements',
      accompagnement: { nouveauxCas: ['v-forme', 't-coefficient'] },
      enonce: 'Quel est le rapport de la similitude z′ = 3iz − 1 ?',
      format: { kind: 'choix', choix: ['3', '3i', '−1', '1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'elements', contexte: 'rapport' } },
      retourJuste: 'Oui : |3i| = 3, et l’angle vaut π/2.',
      retourFaux: 'Le rapport est |a| = |3i| = 3.',
    },
    {
      id: 'v-translation',
      accompagnement: { nouveauxCas: ['v-indirecte', 't-centre'] },
      enonce: 'La transformation z′ = −z + 4 est :',
      format: { kind: 'choix', choix: ['la symétrie de centre le point d’affixe 2', 'la translation de vecteur d’affixe 4', 'la symétrie de centre le point d’affixe −2', 'une similitude indirecte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'a-egal-moins-1' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : a = −1, rotation d’angle π, centre 4 / 2 = 2.',
      retourFaux: 'a = −1 ≠ 1 : rotation d’angle π (symétrie centrale), de centre ω = 4 / (1 − (−1)) = 2.',
    },
    {
      id: 'v-indirecte',
      accompagnement: { nouveauxCas: ['v-translation', 't-coefficient'] },
      enonce: 'La transformation z′ = i z̄ est :',
      format: { kind: 'choix', choix: ['un antidéplacement (similitude indirecte de rapport 1)', 'la rotation d’angle π/2', 'une homothétie', 'une translation'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indirecte', contexte: 'rapport-un' } },
      retourJuste: 'Oui : c’est une réflexion.',
      retourFaux: 'z̄ : indirecte ; |i| = 1 : elle conserve les distances, c’est un antidéplacement.',
    },
    {
      id: 'v-pb-centre',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-coefficient', 't-centre'] },
      enonce: 'Quelle est l’affixe ω du centre de t ?',
      format: { kind: 'complexe', attendu: '2', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : (1 − i) × 2 + 2i = 2.',
      retourFaux: 'ω = 2i / (1 − (1 − i)) = 2i / i = 2.',
    },
    {
      id: 'v-pb-image',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-coefficient', 't-coefficient'] },
      enonce: 'Quelle est l’affixe de l’image par t du point d’affixe 1 + i ?',
      format: { kind: 'complexe', attendu: '2+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'image', contexte: 'b' } },
      retourJuste: 'Oui.',
      retourFaux: '(1 − i)(1 + i) + 2i = 2 + 2i.',
    },
    {
      id: 'v-coefficient',
      accompagnement: { nouveauxCas: ['v-pb-centre', 't-coefficient'] },
      enonce: 'Une similitude directe envoie A(0) sur A′(2) et B(1) sur B′(2 − i). Quelle est la valeur de a dans z′ = az + b ?',
      format: { kind: 'complexe', attendu: '-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'coefficient', contexte: 'rotation-b' } },
      diagnostics: [{ si: { valeur: 'i' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : z′ = −iz + 2.',
      retourFaux: 'a = (2 − i − 2) / (1 − 0) = −i.',
    },
    {
      id: 'v-pb-analytique',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-coefficient', 't-centre'] },
      enonce: 'Quelle est l’écriture analytique de t ?',
      format: { kind: 'choix', choix: ['x′ = x + y et y′ = −x + y + 2', 'x′ = x − y et y′ = x + y + 2', 'x′ = x + y + 2 et y′ = −x + y', 'x′ = x et y′ = −y + 2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'analytique', contexte: 'b' } },
      retourJuste: 'Oui.',
      retourFaux: '(1 − i)(x + iy) + 2i = (x + y) + (y − x + 2)i.',
    },

    // ─── Transferts ───
    {
      id: 't-centre',
      enonce: 'L’homothétie z′ = 3z + 4 a pour centre le point d’affixe :',
      format: { kind: 'choix', choix: ['−2', '2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : 3 × (−2) + 4 = −2.',
      retourFaux: 'ω = 4 / (1 − 3) = −2.',
    },
    {
      id: 't-coefficient',
      enonce: 'Une similitude directe envoie A(0) sur A′(0) et B(1) sur B′(2). Dans z′ = az + b :',
      format: { kind: 'choix', choix: ['a = 2', 'a = 1/2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'coefficient', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : les distances doublent.',
      retourFaux: 'a = (2 − 0) / (1 − 0) = 2.',
    },

    // ─── Sondes ───
    {
      id: 's-centre',
      enonce: 'Le centre vérifie ω = aω + b. On en tire :',
      format: { kind: 'choix', choix: ['ω = b / (1 − a)', 'ω = b / (a − 1)'], bonne: 0 },
      sonde: { hypothese: 'centre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'ω − aω = b, donc ω(1 − a) = b.',
    },
    {
      id: 's-coefficient',
      enonce: 'La similitude directe qui envoie A sur A′ et B sur B′ a pour coefficient :',
      format: { kind: 'choix', choix: ['a = (z_B′ − z_A′) / (z_B − z_A)', 'a = (z_B − z_A) / (z_B′ − z_A′)'], bonne: 0 },
      sonde: { hypothese: 'coefficient', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les images au numérateur.',
    },
  ],
};
