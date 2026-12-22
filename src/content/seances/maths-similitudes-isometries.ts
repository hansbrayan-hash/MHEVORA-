import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Similitudes planes, sous-chapitre « Isométries du plan » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Isométrie ; déplacements (translations, rotations) et antidéplacements
 * (réflexions, symétries glissées) ; composée de deux réflexions (axes parallèles : translation de vecteur
 * double de l'écart ; axes sécants d'angle θ : rotation d'angle 2θ).
 * Erreurs suivies : angle ou longueur non doublés ; déplacement et antidéplacement confondus (parité du nombre
 * de réflexions, effet sur les angles orientés).
 * Vérifications : src/tutor/similitudes.test.ts (composées de réflexions calculées en coordonnées).
 */

const c = Math.cos(Math.PI / 6);
const s = Math.sin(Math.PI / 6);
/** Image de (x, y) par la réflexion d'axe passant par O et dirigé par l'angle a. */
export function reflexion(a: number, [x, y]: [number, number]): [number, number] {
  return [Math.cos(2 * a) * x + Math.sin(2 * a) * y, Math.sin(2 * a) * x - Math.cos(2 * a) * y];
}
const M: [number, number] = [2.5, -1];
const M1 = reflexion(0, M);
const M2 = reflexion(Math.PI / 6, M1);
const arrondi = (p: [number, number]): [number, number] => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100];

const FR: Figure = {
  description: 'Deux droites D (horizontale) et D′ se coupent en O avec un angle de 30°. Le point M a pour image M₁ par la réflexion d’axe D, puis M₁ a pour image M′ par la réflexion d’axe D′. M′ est l’image de M par la rotation de centre O et d’angle 60°.',
  cadre: { x: [-0.8, 3.4], y: [-1.6, 2.4] },
  orthonorme: true,
  elements: [
    { k: 'droite', par: [0, 0], vers: [1, 0], nom: 'D', ton: 'gris' },
    { k: 'droite', par: [0, 0], vers: [c, s], nom: 'D′', ton: 'gris' },
    { k: 'segment', de: M, a: arrondi(M1), pointille: true, ton: 'second' },
    { k: 'segment', de: arrondi(M1), a: arrondi(M2), pointille: true, ton: 'second' },
    { k: 'point', en: [0, 0], nom: 'O' },
    { k: 'point', en: M, nom: 'M' },
    { k: 'point', en: arrondi(M1), nom: 'M₁' },
    { k: 'point', en: arrondi(M2), nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_SIMILITUDES_ISOMETRIES: Seance = {
  id: 'seance-maths-similitudes-isometries',
  titre: 'Les isométries du plan',
  subjectId: 'maths',
  objectif: 'Classer les isométries du plan et reconnaître la composée de deux réflexions.',
  objectifs: [
    'Savoir ce qu’est une isométrie, et distinguer déplacements et antidéplacements.',
    'Utiliser la parité du nombre de réflexions.',
    'Reconnaître la composée de deux réflexions.',
  ],
  chapterId: 'similitudes',
  notions: ['isometries'],
  competencyId: 'maths.similitudes.elements',
  sousChapitre: 'maths/similitudes/isometries-plan',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-classes': ['v-classes'],
    'q-parite': ['v-parite'],
    'q-angles': ['v-angles'],
    'q-pb-angle': ['v-pb-angle'],
    'q-pb-centre': ['v-pb-centre'],
    'q-pb-longueur': ['v-pb-longueur'],
    'q-pb-direction': ['v-pb-direction'],
  },
  limite: 'Les constructions à la règle et au compas se font sur papier : ici on vérifie la nature et les éléments des transformations.',

  deroule: [
    { kind: 'explication', id: 'e-classes' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-classes' },
    { kind: 'question', id: 'q-angles' },
    { kind: 'question', id: 'q-parite' },
    { kind: 'explication', id: 'e-reflexions' },
    { kind: 'question', id: 'q-pb-angle' },
    { kind: 'question', id: 'q-pb-centre' },
    { kind: 'question', id: 'q-pb-longueur' },
    { kind: 'question', id: 'q-pb-direction' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-d', titre: 'Deux axes sécants', texte: 'Les droites D et D′ se coupent en O, et l’angle orienté de D vers D′ mesure 30°. On compose la réflexion d’axe D, puis la réflexion d’axe D′.', figure: FR },
    { id: 'c-e', titre: 'Deux autres axes sécants', texte: 'Les droites Δ et Δ′ se coupent en P, et l’angle orienté de Δ vers Δ′ mesure 40°. On compose la réflexion d’axe Δ, puis la réflexion d’axe Δ′.' },
    { id: 'c-p', titre: 'Deux axes parallèles', texte: 'Les droites D et D′ sont parallèles et distantes de 3 cm. On compose la réflexion d’axe D, puis la réflexion d’axe D′.' },
    { id: 'c-q', titre: 'Deux autres axes parallèles', texte: 'Les droites Δ et Δ′ sont parallèles et distantes de 5 cm. On compose la réflexion d’axe Δ, puis la réflexion d’axe Δ′.' },
  ],

  explications: [
    {
      id: 'e-classes',
      titre: 'Conserver les distances',
      approches: [
        {
          titre: 'Les deux familles, et la parité',
          texte: 'Une isométrie conserve les distances : M′N′ = MN. Elle conserve aussi les angles géométriques, l’alignement et les aires.\n\nDéplacements (angles orientés conservés) : translations, rotations.\nAntidéplacements (angles orientés changés en leurs opposés) : réflexions, symétries glissées.\n\nParité : une réflexion change le signe des angles orientés (50° devient −50°). Deux réflexions le rétablissent : la composée de deux réflexions est un déplacement ; de trois, un antidéplacement.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une isométrie déplace une figure sans la déformer. Si elle ne la retourne pas (comme glisser ou tourner une feuille), c’est un déplacement. Si elle la retourne comme un miroir, c’est un antidéplacement.',
        },
      ],
      exemple: { enonce: 'Une réflexion suivie d’une rotation : quelle famille ?', etapes: ['Une rotation est la composée de deux réflexions.', 'En tout : 1 + 2 = 3 réflexions, un nombre impair.', 'C’est un antidéplacement : la figure est retournée.'] },
    },
    {
      id: 'e-reflexions',
      titre: 'Composer deux réflexions',
      approches: [
        {
          titre: 'Axes sécants ou parallèles',
          texte: 'Axes sécants en O, angle θ de D vers D′ : la réflexion d’axe D suivie de celle d’axe D′ est la rotation de centre O et d’angle 2θ.\n\nAxes parallèles distants de d : la composée est une translation dont le vecteur est perpendiculaire aux axes, orienté de D vers D′, et de longueur 2d.\n\nDans les deux cas, on DOUBLE : l’angle ou la distance.',
          figure: FR,
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux miroirs à la suite : la figure est retournée deux fois, donc remise à l’endroit. Si les miroirs se croisent, elle a tourné ; s’ils sont parallèles, elle a glissé.',
        },
      ],
      exemple: { enonce: 'Axes parallèles distants de 3 cm.', etapes: ['Les axes sont parallèles : la composée est une translation.', 'Longueur doublée : 2 × 3 = 6 cm.', 'Le vecteur est perpendiculaire aux axes, orienté du premier axe vers le second.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Classer',
          texte: 'Nombre pair de réflexions : déplacement (translation, rotation). Nombre impair : antidéplacement (réflexion, symétrie glissée).',
        },
        {
          titre: 'Composer',
          texte: 'Axes sécants d’angle θ : rotation d’angle 2θ autour du point commun. Axes parallèles distants de d : translation de longueur 2d, perpendiculaire aux axes.',
        },
      ],
      exemple: { enonce: 'Axes parallèles distants de 3 cm.', etapes: ['Translation.', 'Longueur 6 cm, perpendiculaire aux axes.'] },
    },
    {
      id: 'x-double',
      titre: 'On double l’angle et la distance',
      approches: [
        {
          titre: 'Sur la figure',
          texte: 'M et M₁ sont symétriques par rapport à D : l’angle de $\\vec{OM}$ à $\\vec{OM_{1}}$ est le double de l’angle entre $\\vec{OM}$ et D. Même chose de M₁ à M′ avec D′.\n\nAu total, l’angle de $\\vec{OM}$ à $\\vec{OM′}$ vaut deux fois l’angle de D à D′.',
          figure: FR,
        },
        {
          titre: 'Axes parallèles',
          texte: 'Un point à distance x de D passe à distance x de l’autre côté, puis la seconde réflexion le déplace encore : le déplacement total vaut 2d.',
        },
      ],
      exemple: { enonce: 'Angle de 40° entre les axes.', etapes: ['Rotation d’angle 80°.', 'Pas 40°.'] },
    },
    {
      id: 'x-classe',
      titre: 'Déplacement ou antidéplacement',
      approches: [
        {
          titre: 'Le test',
          texte: 'Regarder un angle orienté : s’il garde son signe, c’est un déplacement ; s’il change de signe, un antidéplacement.\n\nUne réflexion retourne la figure (comme un miroir) : elle change le signe.',
        },
        {
          titre: 'La parité',
          texte: 'Chaque réflexion change le signe une fois. Deux changements se compensent ; trois laissent un changement.',
        },
      ],
      exemple: { enonce: 'Rotation d’angle 90°, angle orienté de 30°.', etapes: ['L’image mesure encore 30°.', 'Déplacement.'] },
    },
  ],

  hypotheses: [
    { id: 'double', erreurId: 'maths.similitudes.reflexions-sans-double', libelle: 'tu as peut-être oublié de doubler l’angle ou la distance entre les axes', sondes: ['s-double'], explication: 'x-double', transferts: ['t-double'] },
    { id: 'classe', erreurId: 'maths.similitudes.deplacement-antideplacement', libelle: 'tu as peut-être confondu déplacement et antidéplacement', sondes: ['s-classe'], explication: 'x-classe', transferts: ['t-classe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-classes', 'v-definition'] },
      enonce: 'Une isométrie du plan est une transformation qui :',
      format: { kind: 'choix', choix: ['conserve les distances', 'conserve seulement l’alignement', 'multiplie les distances par 2', 'a toujours un point fixe'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Conserver l’alignement ne suffit pas : une homothétie le fait aussi, sans conserver les distances.' },
        { si: { choix: 2 }, texte: 'Multiplier par 2 change les distances : c’est une similitude, pas une isométrie.' },
        { si: { choix: 3 }, texte: 'Une translation n’a aucun point fixe et c’est pourtant une isométrie.' },
      ],
      retourJuste: 'Oui : M′N′ = MN.',
      retourFaux: 'Isométrie : pour tous M, N, M′N′ = MN.',
    },
    {
      id: 'q-classes',
      accompagnement: { nouveauxCas: ['v-definition', 'v-classes'] },
      enonce: 'Les déplacements du plan sont :',
      format: { kind: 'choix', choix: ['les translations et les rotations', 'les réflexions et les symétries glissées', 'les rotations et les réflexions', 'les homothéties'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'classes', contexte: 'deplacements' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }, { si: { choix: 2 }, hypotheses: ['classe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les réflexions retournent la figure : ce sont des antidéplacements.' },
        { si: { choix: 2 }, texte: 'Les réflexions ne sont pas des déplacements : elles changent le signe des angles.' },
        { si: { choix: 3 }, texte: 'Une homothétie de rapport ≠ ±1 change les distances.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Déplacements : translations et rotations. Les réflexions sont des antidéplacements.',
    },
    {
      id: 'q-angles',
      accompagnement: { nouveauxCas: ['v-parite', 'v-angles'] },
      enonce: 'Une réflexion transforme un angle orienté de mesure 50° en un angle orienté de mesure :',
      format: { kind: 'choix', choix: ['−50°', '50°', '100°', '130°'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'angles', contexte: 'reflexion' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une réflexion retourne la figure : l’angle orienté change de signe.' },
        { si: { choix: 2 }, texte: 'La mesure garde sa taille, seul le signe change : −50°.' },
        { si: { choix: 3 }, texte: 'Une réflexion ne modifie pas la taille de l’angle, seulement son sens.' },
      ],
      retourJuste: 'Oui : une réflexion change le signe des angles orientés.',
      retourFaux: 'Une réflexion est un antidéplacement : l’angle orienté devient son opposé.',
    },
    {
      id: 'q-parite',
      accompagnement: { nouveauxCas: ['v-angles', 'v-parite'] },
      enonce: 'La composée de deux réflexions est :',
      format: { kind: 'choix', choix: ['un déplacement', 'un antidéplacement', 'toujours une réflexion', 'une homothétie'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parite', contexte: 'deux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }, { si: { choix: 2 }, hypotheses: ['classe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux retournements se compensent : c’est un déplacement.' },
        { si: { choix: 2 }, texte: 'Deux réflexions donnent une rotation ou une translation, pas une réflexion.' },
        { si: { choix: 3 }, texte: 'Des réflexions conservent les distances : leur composée aussi.' },
      ],
      retourJuste: 'Oui : deux changements de signe se compensent.',
      retourFaux: 'Chaque réflexion change le signe des angles ; deux réflexions le rétablissent : déplacement.',
    },
    {
      id: 'q-pb-angle',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 'v-pb-angle'] },
      enonce: 'La composée est une rotation. Quelle est la mesure de son angle, en degrés ?',
      format: { kind: 'nombre', attendu: '60' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 'd' } },
      diagnostics: [{ si: { valeur: '30' }, hypotheses: ['double'] }],
      retourJuste: 'Oui : 2 × 30°.',
      retourFaux: 'Angle de la rotation = 2 × angle entre les axes = 60°.',
    },
    {
      id: 'q-pb-centre',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 'v-pb-centre'] },
      enonce: 'Quel est le centre de cette rotation ?',
      format: { kind: 'choix', choix: ['le point O', 'le point M', 'il n’y en a pas', 'un point de D différent de O'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'd' } },
      retourJuste: 'Oui : O est fixe par les deux réflexions.',
      retourFaux: 'O est sur les deux axes : il est fixe par chaque réflexion, donc par la composée.',
    },
    {
      id: 'q-pb-longueur',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-angle', 'v-pb-longueur'] },
      enonce: 'La composée est une translation. Quelle est la longueur de son vecteur, en cm ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 'p' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['double'] }],
      retourJuste: 'Oui : 2 × 3 cm.',
      retourFaux: 'Longueur = 2 × distance entre les axes = 6 cm.',
    },
    {
      id: 'q-pb-direction',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-pb-angle', 'v-pb-direction'] },
      enonce: 'Le vecteur de cette translation est :',
      format: { kind: 'choix', choix: ['perpendiculaire aux axes, orienté de D vers D′', 'parallèle aux axes', 'perpendiculaire aux axes, orienté de D′ vers D', 'nul'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'direction', contexte: 'p' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le vecteur est perpendiculaire aux axes et va de la première vers la seconde (longueur 2d).',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-classes', 't-double'] },
      enonce: 'Une isométrie transforme un triangle d’aire 12 cm² en un triangle d’aire :',
      format: { kind: 'choix', choix: ['12 cm²', '24 cm²', '6 cm²', 'cela dépend de l’isométrie'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'aire' } },
      retourJuste: 'Oui : les aires sont conservées.',
      retourFaux: 'Une isométrie conserve les distances, donc les aires.',
    },
    {
      id: 'v-classes',
      accompagnement: { nouveauxCas: ['v-definition', 't-classe'] },
      enonce: 'Les antidéplacements du plan sont :',
      format: { kind: 'choix', choix: ['les réflexions et les symétries glissées', 'les translations et les rotations', 'les rotations seulement', 'les symétries centrales'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'classes', contexte: 'antideplacements' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }, { si: { choix: 3 }, hypotheses: ['classe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Antidéplacements : réflexions et symétries glissées. Une symétrie centrale est une rotation d’angle 180°.',
    },
    {
      id: 'v-angles',
      accompagnement: { nouveauxCas: ['v-parite', 't-double'] },
      enonce: 'Une rotation d’angle 90° transforme un angle orienté de mesure 50° en un angle orienté de mesure :',
      format: { kind: 'choix', choix: ['50°', '−50°', '140°', '90°'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'angles', contexte: 'rotation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }],
      retourJuste: 'Oui : une rotation est un déplacement.',
      retourFaux: 'Une rotation conserve les angles orientés : 50° reste 50°.',
    },
    {
      id: 'v-parite',
      accompagnement: { nouveauxCas: ['v-angles', 't-classe'] },
      enonce: 'La composée de trois réflexions est :',
      format: { kind: 'choix', choix: ['un antidéplacement', 'un déplacement', 'une translation', 'une rotation'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parite', contexte: 'trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }, { si: { choix: 3 }, hypotheses: ['classe'] }],
      retourJuste: 'Oui : trois changements de signe en laissent un.',
      retourFaux: 'Nombre impair de réflexions : antidéplacement (réflexion ou symétrie glissée).',
    },
    {
      id: 'v-pb-angle',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-double'] },
      enonce: 'La composée est une rotation. Quelle est la mesure de son angle, en degrés ?',
      format: { kind: 'nombre', attendu: '80' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '40' }, hypotheses: ['double'] }],
      retourJuste: 'Oui.',
      retourFaux: '2 × 40° = 80°.',
    },
    {
      id: 'v-pb-centre',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-classe'] },
      enonce: 'Quel est le centre de cette rotation ?',
      format: { kind: 'choix', choix: ['le point P', 'un point de Δ′ différent de P', 'il n’y en a pas', 'le milieu entre les deux axes'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'centre', contexte: 'e' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le point commun P est fixe par les deux réflexions.',
    },
    {
      id: 'v-pb-longueur',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-angle', 't-double'] },
      enonce: 'La composée est une translation. Quelle est la longueur de son vecteur, en cm ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 'q' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['double'] }],
      retourJuste: 'Oui.',
      retourFaux: '2 × 5 cm = 10 cm.',
    },
    {
      id: 'v-pb-direction',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-pb-angle', 't-classe'] },
      enonce: 'Si l’on compose dans l’autre ordre (Δ′ d’abord, puis Δ), on obtient :',
      format: { kind: 'choix', choix: ['la translation de vecteur opposé', 'la même translation', 'une rotation', 'une réflexion'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'direction', contexte: 'q' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['classe'] }],
      retourJuste: 'Oui : le vecteur va maintenant de Δ′ vers Δ.',
      retourFaux: 'Le vecteur va de la première droite vers la seconde : en changeant l’ordre, il change de sens.',
    },

    // ─── Transferts ───
    {
      id: 't-double',
      enonce: 'Deux miroirs plans perpendiculaires (90°). Une réflexion dans l’un, puis dans l’autre, équivaut à une rotation d’angle :',
      format: { kind: 'choix', choix: ['180°', '90°'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['double'] }],
      retourJuste: 'Oui : c’est une symétrie centrale.',
      retourFaux: '2 × 90° = 180° : la symétrie de centre le point commun.',
    },
    {
      id: 't-classe',
      enonce: 'Une réflexion suivie d’une translation est :',
      format: { kind: 'choix', choix: ['un antidéplacement', 'un déplacement'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'parite', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe'] }],
      retourJuste: 'Oui : une translation compte pour deux réflexions, soit trois en tout.',
      retourFaux: 'Translation = deux réflexions ; avec la première, trois réflexions : antidéplacement.',
    },

    // ─── Sondes ───
    {
      id: 's-double',
      enonce: 'La composée de deux réflexions d’axes parallèles distants de d est une translation de longueur :',
      format: { kind: 'choix', choix: ['2d', 'd'], bonne: 0 },
      sonde: { hypothese: 'double', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On double la distance : 2d.',
    },
    {
      id: 's-classe',
      enonce: 'Une réflexion change-t-elle le signe des angles orientés ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'classe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : c’est un antidéplacement.',
      retourFaux: 'Une réflexion retourne la figure : les angles orientés changent de signe.',
    },
  ],
};
