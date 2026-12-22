import type { Figure } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Écriture complexe des transformations planes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique (figure obligatoire). La séance relie une écriture z′ = az + b à ce que l'on voit :
 * translation (a = 1), homothétie (a réel), rotation (|a| = 1) ; elle fait calculer des images et le point fixe
 * ω = b/(1 − a), et lire une transformation sur une figure.
 * Erreurs suivies : point fixe calculé b/(a − 1) (ou centre oublié dans l'écriture) ; nature confondue (rapport i, angle 3…).
 * Vérifications : src/tutor/complexes.test.ts (images et points fixes recalculés ; figures cohérentes avec les écritures).
 */

const FIG_F: Figure = {
  description: 'Repère orthonormé. Le point Ω(1 ; 1), le point A(3 ; 1) et son image A′(1 ; 3) par f. Les segments [ΩA] et [ΩA′] ont la même longueur et forment un angle droit.',
  cadre: { x: [-1, 4], y: [-1, 4] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'segment', de: [1, 1], a: [3, 1], ton: 'second' },
    { k: 'segment', de: [1, 1], a: [1, 3], ton: 'second' },
    { k: 'point', en: [1, 1], nom: 'Ω' },
    { k: 'point', en: [3, 1], nom: 'A' },
    { k: 'point', en: [1, 3], nom: 'A′', ton: 'accent' },
  ],
};

const FIG_G: Figure = {
  description: 'Repère orthonormé. Le point Ω(2 ; 1), le point A(1 ; 0) et son image A′(3 ; 2) par g. Ω est le milieu de [AA′].',
  cadre: { x: [-1, 4], y: [-1, 3] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'segment', de: [1, 0], a: [3, 2], pointille: true, ton: 'second' },
    { k: 'point', en: [2, 1], nom: 'Ω' },
    { k: 'point', en: [1, 0], nom: 'A' },
    { k: 'point', en: [3, 2], nom: 'A′', ton: 'accent' },
  ],
};

const FIG_ROTATION: Figure = {
  description: 'Rotation de centre O et d’angle π/2 : le point M(2 ; 1) et son image M′(−1 ; 2). OM = OM′ et l’angle (vecteur OM, vecteur OM′) est droit.',
  cadre: { x: [-2, 3], y: [-1, 3] },
  axes: true,
  grille: true,
  orthonorme: true,
  elements: [
    { k: 'vecteur', de: [0, 0], a: [2, 1], nom: 'M', ton: 'second' },
    { k: 'vecteur', de: [0, 0], a: [-1, 2], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_CPLX_TRANSFORMATIONS: Seance = {
  id: 'seance-maths-cplx-transformations',
  titre: 'Écriture complexe des transformations',
  subjectId: 'maths',
  objectif: 'Reconnaître une translation, une homothétie ou une rotation à partir de son écriture complexe, trouver son centre et calculer des images.',
  objectifs: [
    'Connaître l’écriture complexe d’une translation, d’une homothétie, d’une rotation.',
    'Reconnaître la transformation z′ = az + b.',
    'Trouver son centre et calculer des images.',
  ],
  chapterId: 'complexes',
  notions: ['forme-exponentielle'],
  competencyId: 'maths.complexes.forme',
  sousChapitre: 'maths/complexes/ecriture-complexe-transformations-planes',
  review: 'pending',
  variantes: {
    'q-translation': ['v-translation'],
    'q-rotation': ['v-rotation'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-image': ['v-image'],
    'q-point-fixe': ['v-point-fixe'],
    'q-pb-nature': ['v-pb-nature'],
    'q-pb-image': ['v-pb-image'],
  },
  limite: 'Les similitudes (|a| ≠ 1 et a non réel) sont traitées dans le chapitre « Similitudes planes ».',

  deroule: [
    { kind: 'explication', id: 'e-trois' },
    { kind: 'question', id: 'q-translation' },
    { kind: 'question', id: 'q-rotation' },
    { kind: 'explication', id: 'e-nature' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-image' },
    { kind: 'explication', id: 'e-centre' },
    { kind: 'question', id: 'q-point-fixe' },
    { kind: 'question', id: 'q-pb-nature' },
    { kind: 'question', id: 'q-pb-image' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La transformation f', texte: 'f est la transformation d’écriture complexe z′ = iz + 2. La figure montre un point A et son image A′.', figure: FIG_F },
    { id: 'c-g', titre: 'La transformation g', texte: 'g est la transformation d’écriture complexe z′ = −z + 4 + 2i. La figure montre un point A et son image A′.', figure: FIG_G },
  ],

  explications: [
    {
      id: 'e-trois',
      titre: 'Trois transformations, trois écritures',
      approches: [
        {
          titre: 'Les écritures',
          texte: 'Translation de vecteur d’affixe b : z′ = z + b (on ajoute b).\n\nHomothétie de centre Ω(ω), de rapport k réel : z′ − ω = k(z − ω) (on agrandit depuis Ω).\n\nRotation de centre Ω(ω), d’angle θ : z′ − ω = $e^{iθ}$(z − ω) (on tourne autour de Ω).\n\nPourquoi « z − ω » : c’est la flèche qui va du centre au point. On la transforme, puis on repart du centre.',
        },
        {
          titre: 'Ce que l’on voit',
          texte: 'Multiplier par i fait tourner d’un quart de tour autour de O : 2 + i devient −1 + 2i.\n\nMultiplier par 3 agrandit 3 fois depuis O, sans tourner.',
          figure: FIG_ROTATION,
        },
      ],
      exemple: { enonce: 'Écriture de la rotation de centre O, d’angle π/2.', etapes: ['ω = 0 et $e^{iπ/2}$ = i.', 'z′ = iz.'] },
    },
    {
      id: 'e-nature',
      titre: 'Reconnaître z′ = az + b',
      approches: [
        {
          titre: 'Lire le nombre a',
          texte: 'Pour une écriture z′ = az + b, tout se lit sur a :\n• a = 1 : translation de vecteur d’affixe b ;\n• a réel, a ≠ 1 : homothétie de rapport a ;\n• |a| = 1, a ≠ 1 : rotation d’angle arg a.\n\nExemples : z′ = 3z − 2 est une homothétie de rapport 3 ; z′ = iz est la rotation de centre O d’angle π/2 (multiplier par i, c’est un quart de tour : 2 + i devient −1 + 2i).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le nombre devant z dit ce qu’on fait : 1, on ne fait que glisser ; un réel, on agrandit ou on rétrécit ; un nombre de module 1, on tourne.',
        },
      ],
      exemple: { enonce: 'Nature de z′ = −z + 4.', etapes: ['a = −1 : réel et différent de 1.', 'C’est une homothétie de rapport −1, c’est-à-dire une symétrie centrale.', 'C’est aussi une rotation d’angle π, puisque |−1| = 1 et arg(−1) = π.'] },
    },
    {
      id: 'e-centre',
      titre: 'Trouver le centre',
      approches: [
        {
          titre: 'Le point qui ne bouge pas',
          texte: 'Si a ≠ 1, le centre Ω est le seul point qui ne bouge pas : son affixe ω vérifie ω = aω + b.\nDonc ω − aω = b, et ω = b / (1 − a).\n\nExemple : z′ = iz + 1 + i. ω = (1 + i)/(1 − i) = i.\nC’est la rotation de centre Ω(i), d’angle arg(i) = π/2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le centre d’une rotation ou d’une homothétie est le point fixe. On résout donc « z′ = z » : le point qui est sa propre image.',
        },
      ],
      exemple: { enonce: 'Nature et centre de z′ = 2z − 3 + i.', etapes: ['a = 2, réel différent de 1 : homothétie de rapport 2.', 'Centre : ω = 2ω − 3 + i, donc ω = 3 − i.', 'C’est l’homothétie de centre Ω(3 − i) et de rapport 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: '1. Lire a. 2. a = 1 : translation de vecteur b. Sinon : centre ω = b/(1 − a). 3. a réel : homothétie de rapport a ; |a| = 1 : rotation d’angle arg a.',
        },
        {
          titre: 'Contrôle sur la figure',
          texte: 'Le centre ne bouge pas. Pour une rotation, ΩA = ΩA′ ; pour une homothétie, Ω, A et A′ sont alignés.',
        },
      ],
      exemple: { enonce: 'Nature de z′ = −z + 4 + 2i.', etapes: ['a = −1 : homothétie de rapport −1 (symétrie centrale), ou rotation d’angle π.', 'ω = (4 + 2i)/2 = 2 + i.'] },
    },
    {
      id: 'x-centre',
      titre: 'Le centre est le point fixe',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'Le centre vérifie ω = aω + b. Donc ω − aω = b, (1 − a)ω = b, ω = b/(1 − a).\n\nÉcrire b/(a − 1) donne −ω : le symétrique du centre.',
        },
        {
          titre: 'Contrôle',
          texte: 'Remplacer z par ω doit redonner ω. Pour z′ = iz + 1 + i : i × i + 1 + i = i. Avec −i : i × (−i) + 1 + i = 2 + i ≠ −i.',
        },
      ],
      exemple: { enonce: 'Centre de z′ = −iz + 2.', etapes: ['ω = 2/(1 + i) = 2(1 − i)/2 = 1 − i.', 'Vérification : −i(1 − i) + 2 = −i − 1 + 2 = 1 − i.'] },
    },
    {
      id: 'x-nature',
      titre: 'Rapport réel, angle pour |a| = 1',
      approches: [
        {
          titre: 'Ne pas mélanger',
          texte: 'z′ = iz n’est pas une « homothétie de rapport i » : i n’est pas réel. |i| = 1 : c’est une rotation d’angle π/2.\n\nz′ = 3z n’est pas une « rotation d’angle 3 » : 3 est réel, c’est une homothétie de rapport 3.',
        },
        {
          titre: 'Ce que l’on vérifie',
          texte: 'Pour une homothétie, Ω, M et M′ sont alignés. Pour une rotation, ΩM = ΩM′.',
        },
      ],
      exemple: { enonce: 'Nature de z′ = −3z + 1.', etapes: ['a = −3, réel.', 'Homothétie de rapport −3, de centre 1/(1 + 3) = 1/4.'] },
    },
  ],

  hypotheses: [
    { id: 'centre', erreurId: 'maths.complexes.transformation-centre', libelle: 'tu as peut-être calculé le centre par b/(a − 1), ou oublié le centre dans l’écriture', sondes: ['s-centre'], explication: 'x-centre', transferts: ['t-centre'] },
    { id: 'nature', erreurId: 'maths.complexes.transformation-nature', libelle: 'tu as peut-être confondu homothétie et rotation (un rapport non réel, ou un angle pris pour un rapport)', sondes: ['s-nature'], explication: 'x-nature', transferts: ['t-nature'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-translation',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-translation'] },
      enonce: 'Quelle est l’écriture complexe de la translation de vecteur d’affixe 2 − i ?',
      format: { kind: 'choix', choix: ['z′ = z + 2 − i', 'z′ = (2 − i)z', 'z′ = z − 2 + i', 'z′ = 2 − i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecriture-transformation', contexte: 'translation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as multiplié : multiplier tourne ou agrandit. Une translation AJOUTE le vecteur.' },
        { si: { choix: 2 }, texte: 'Tu as soustrait : z − 2 + i déplace dans l’autre sens. On ajoute 2 − i.' },
        { si: { choix: 3 }, texte: 'Tu as écrit z′ = 2 − i : tous les points iraient au même endroit. Il faut z + (2 − i).' },
      ],
      retourJuste: 'Oui : on ajoute l’affixe du vecteur.',
      retourFaux: 'Une translation ajoute le même vecteur à tous les points : z′ = z + (2 − i). Multiplier par 2 − i ferait tourner et agrandir.',
    },
    {
      id: 'q-rotation',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-rotation'] },
      enonce: 'Quelle est l’écriture complexe de la rotation de centre Ω(ω) et d’angle θ ?',
      format: { kind: 'choix', choix: ['z′ − ω = $e^{iθ}$(z − ω)', 'z′ = $e^{iθ}$z + ω', 'z′ − ω = θ(z − ω)', 'z′ = $e^{iθ}$(z − ω)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecriture-transformation', contexte: 'rotation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centre'] }, { si: { choix: 3 }, hypotheses: ['centre'] }, { si: { choix: 2 }, hypotheses: ['nature'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit z′ = $e^{iθ}$z + ω : ça ne garde pas Ω fixe. Il faut faire tourner la flèche z − ω.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié par θ : un angle ne se multiplie pas directement. On multiplie par $e^{iθ}$.' },
        { si: { choix: 3 }, texte: 'Tu as oublié de repartir du centre : à gauche, il faut z′ − ω.' },
      ],
      retourJuste: 'Oui : on tourne le vecteur →ΩM d’un angle θ.',
      retourFaux: 'L’affixe de →ΩM′ est $e^{iθ}$ fois celle de →ΩM : z′ − ω = $e^{iθ}$(z − ω).',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-image', 'v-reconnaitre'] },
      enonce: 'La transformation d’écriture z′ = 3z − 2 est :',
      format: { kind: 'choix', choix: ['une homothétie de rapport 3', 'une rotation d’angle 3', 'une translation', 'une rotation d’angle π/2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-transformation', contexte: '3z-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi une rotation d’angle 3 : 3 est un réel, il agrandit sans tourner. C’est une homothétie de rapport 3.' },
        { si: { choix: 2 }, texte: 'Tu as choisi une translation : il faudrait a = 1. Ici a = 3.' },
        { si: { choix: 3 }, texte: 'Tu as choisi un quart de tour : il faudrait a = i.' },
      ],
      retourJuste: 'Oui : a = 3 est réel, différent de 1.',
      retourFaux: 'a = 3 est un réel différent de 1 : homothétie de rapport 3 (de centre ω = −2/(1 − 3) = 1).',
    },
    {
      id: 'q-image',
      accompagnement: { nouveauxCas: ['v-point-fixe', 'v-image'] },
      enonce: 'Donne l’affixe de l’image de A(2 + i) par la rotation de centre O et d’angle π/2 (forme a + ib).',
      format: { kind: 'complexe', attendu: '-1+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-image', contexte: 'rot-O-pi/2' } },
      retourJuste: 'Oui : i(2 + i) = 2i − 1.',
      retourFaux: 'z′ = $e^{iπ/2}$z = iz = i(2 + i) = 2i + i² = −1 + 2i.',
    },
    {
      id: 'q-point-fixe',
      accompagnement: { nouveauxCas: ['v-pb-nature', 't-centre'] },
      enonce: 'Donne l’affixe du centre de la transformation z′ = iz + 1 + i (forme a + ib).',
      format: { kind: 'complexe', attendu: 'i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'point-fixe', contexte: 'iz+1+i' } },
      diagnostics: [{ si: { valeur: '-i' }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : ω = (1 + i)/(1 − i) = i.',
      retourFaux: 'ω = b/(1 − a) = (1 + i)/(1 − i) = (1 + i)²/2 = 2i/2 = i. Vérification : i × i + 1 + i = i.',
    },
    {
      id: 'q-pb-nature',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-image', 'v-pb-nature'] },
      enonce: 'Quelle est la transformation f ?',
      format: { kind: 'choix', choix: ['La rotation de centre Ω(1 + i) et d’angle π/2', 'L’homothétie de rapport i', 'La rotation de centre O et d’angle π/2', 'La translation de vecteur d’affixe 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-transformation', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }, { si: { choix: 2 }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : |i| = 1, arg i = π/2, et ω = 2/(1 − i) = 1 + i.',
      retourFaux: 'a = i : |a| = 1, rotation d’angle π/2. Centre : ω = 2/(1 − i) = 1 + i. Sur la figure, ΩA = ΩA′ et l’angle est droit.',
    },
    {
      id: 'q-pb-image',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-point-fixe', 't-nature'] },
      enonce: 'Donne l’affixe de l’image par f du point B(1 − i) (forme a + ib).',
      format: { kind: 'complexe', attendu: '3+i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-image', contexte: 'f' } },
      retourJuste: 'Oui : i(1 − i) + 2 = i + 1 + 2.',
      retourFaux: 'z′ = i(1 − i) + 2 = i − i² + 2 = 3 + i.',
    },

    // ─── Variantes ───
    {
      id: 'v-translation',
      accompagnement: { nouveauxCas: ['v-image', 't-nature'] },
      enonce: 'La transformation d’écriture z′ = z + 3i est :',
      format: { kind: 'choix', choix: ['la translation de vecteur d’affixe 3i', 'l’homothétie de rapport 3i', 'la rotation de centre O d’angle π/2', 'la symétrie par rapport à l’axe réel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecriture-transformation', contexte: 'z+3i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : a = 1.',
      retourFaux: 'z′ = z + b avec b = 3i : translation de vecteur d’affixe 3i.',
    },
    {
      id: 'v-rotation',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-centre'] },
      enonce: 'Quelle est l’écriture complexe de l’homothétie de centre Ω(ω) et de rapport k (k réel non nul) ?',
      format: { kind: 'choix', choix: ['z′ − ω = k(z − ω)', 'z′ = kz + ω', 'z′ − ω = $e^{ik}$(z − ω)', 'z′ = k(z − ω)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecriture-transformation', contexte: 'homothetie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centre'] }, { si: { choix: 3 }, hypotheses: ['centre'] }, { si: { choix: 2 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : →ΩM′ = k·→ΩM.',
      retourFaux: '→ΩM′ = k·→ΩM s’écrit z′ − ω = k(z − ω).',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-image', 't-nature'] },
      enonce: 'La transformation d’écriture z′ = iz est :',
      format: { kind: 'choix', choix: ['la rotation de centre O et d’angle π/2', 'l’homothétie de centre O et de rapport i', 'la translation de vecteur d’affixe i', 'l’homothétie de rapport −1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-transformation', contexte: 'iz' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : |i| = 1 et arg i = π/2.',
      retourFaux: 'i n’est pas réel, ce ne peut pas être un rapport d’homothétie. |i| = 1 : rotation d’angle π/2, de centre O.',
    },
    {
      id: 'v-image',
      accompagnement: { nouveauxCas: ['v-point-fixe', 't-centre'] },
      enonce: 'Donne l’affixe de l’image de B(1 − 3i) par l’homothétie de centre O et de rapport −2 (forme a + ib).',
      format: { kind: 'complexe', attendu: '-2+6i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-image', contexte: 'hom-O--2' } },
      retourJuste: 'Oui : −2(1 − 3i) = −2 + 6i.',
      retourFaux: 'z′ = −2z = −2(1 − 3i) = −2 + 6i.',
    },
    {
      id: 'v-point-fixe',
      accompagnement: { nouveauxCas: ['v-pb-nature', 't-centre'] },
      enonce: 'Donne l’affixe du centre de la transformation z′ = 2z − 3 + i (forme a + ib).',
      format: { kind: 'complexe', attendu: '3-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'point-fixe', contexte: '2z-3+i' } },
      diagnostics: [{ si: { valeur: '-3+i' }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : (−3 + i)/(1 − 2) = 3 − i.',
      retourFaux: 'ω = b/(1 − a) = (−3 + i)/(−1) = 3 − i. Vérification : 2(3 − i) − 3 + i = 3 − i.',
    },
    {
      id: 'v-pb-nature',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-pb-image', 't-centre'] },
      enonce: 'Quelle est la transformation g ?',
      format: { kind: 'choix', choix: ['La symétrie de centre Ω(2 + i) (rotation d’angle π)', 'La symétrie de centre O', 'La translation de vecteur d’affixe 4 + 2i', 'La symétrie par rapport à l’axe réel'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-transformation', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : a = −1 et ω = (4 + 2i)/2 = 2 + i, milieu de [AA′].',
      retourFaux: 'a = −1 : rotation d’angle π, c’est-à-dire symétrie centrale. Centre ω = (4 + 2i)/(1 + 1) = 2 + i : sur la figure, Ω est le milieu de [AA′].',
    },
    {
      id: 'v-pb-image',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-point-fixe', 't-nature'] },
      enonce: 'Donne l’affixe de l’image par g du point B(5 − i) (forme a + ib).',
      format: { kind: 'complexe', attendu: '-1+3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-image', contexte: 'g' } },
      retourJuste: 'Oui : −(5 − i) + 4 + 2i = −1 + 3i.',
      retourFaux: 'z′ = −(5 − i) + 4 + 2i = −5 + i + 4 + 2i = −1 + 3i.',
    },

    // ─── Transferts ───
    {
      id: 't-centre',
      enonce: 'Donne l’affixe du centre de la transformation z′ = −iz + 2 (forme a + ib).',
      format: { kind: 'complexe', attendu: '1-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'point-fixe', contexte: '-iz+2' } },
      diagnostics: [{ si: { valeur: '-1+i' }, hypotheses: ['centre'] }],
      retourJuste: 'Oui : 2/(1 + i) = 1 − i.',
      retourFaux: 'ω = 2/(1 − (−i)) = 2/(1 + i) = 2(1 − i)/2 = 1 − i.',
    },
    {
      id: 't-nature',
      enonce: 'La transformation d’écriture z′ = −3z + 1 est :',
      format: { kind: 'choix', choix: ['une homothétie de rapport −3', 'une rotation d’angle −3', 'une rotation d’angle π et de rapport 3', 'une translation'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-transformation', contexte: '-3z+1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }, { si: { choix: 2 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : a = −3 est réel.',
      retourFaux: 'a = −3 est réel, différent de 1 : homothétie de rapport −3. Une rotation n’a pas de rapport (|a| = 1).',
    },

    // ─── Sondes ───
    {
      id: 's-centre',
      enonce: 'Le centre Ω(ω) de z′ = az + b (a ≠ 1) vérifie :',
      format: { kind: 'choix', choix: ['ω = aω + b, donc ω = b/(1 − a)', 'ω = b/(a − 1)'], bonne: 0 },
      sonde: { hypothese: 'centre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : le centre est fixe.',
      retourFaux: 'Le centre ne bouge pas : ω = aω + b, d’où (1 − a)ω = b.',
    },
    {
      id: 's-nature',
      enonce: 'Le rapport d’une homothétie est :',
      format: { kind: 'choix', choix: ['un réel non nul', 'un nombre complexe quelconque'], bonne: 0 },
      sonde: { hypothese: 'nature', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le rapport d’une homothétie est un réel ; si a n’est pas réel, la transformation tourne.',
    },
  ],
};
