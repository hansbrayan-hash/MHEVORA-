import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Similitudes planes, sous-chapitre « Similitudes directes et indirectes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Similitude de rapport k (distances × k, aires × k²) ; directe (angles
 * orientés conservés, centre, rapport, angle) ou indirecte (angles changés en leurs opposés, pas d'angle) ;
 * décomposition canonique (homothétie et rotation de même centre) ; composée (rapports multipliés, angles ajoutés).
 * Erreurs suivies : aire multipliée par k au lieu de k² ; angle attribué à une similitude indirecte (erreur du
 * catalogue maths.similitudes.angle-indirecte).
 * Vérifications : src/tutor/similitudes.test.ts (images calculées avec z′ = az + b, aires par la formule du lacet).
 */

/** Triangle de la figure et son image par la similitude de centre O, de rapport 2 et d'angle 90° : z′ = 2iz. */
export const TRIANGLE_SIMILITUDE: [number, number][] = [[1, 0], [2, 0], [1, 1]];
const image = ([x, y]: [number, number]): [number, number] => [-2 * y, 2 * x];
const [A, B, C] = TRIANGLE_SIMILITUDE;
const [A2, B2, C2] = TRIANGLE_SIMILITUDE.map(image);

const FS: Figure = {
  description: 'Repère orthonormé de centre O. Le triangle ABC, avec A(1 ; 0), B(2 ; 0), C(1 ; 1), a pour image le triangle A′B′C′, avec A′(0 ; 2), B′(0 ; 4), C′(−2 ; 2), par la similitude directe de centre O, de rapport 2 et d’angle 90°. Les côtés sont deux fois plus longs ; l’aire passe de 0,5 à 2.',
  cadre: { x: [-2.8, 2.8], y: [-0.8, 4.6] },
  orthonorme: true,
  axes: true,
  elements: [
    { k: 'polygone', sommets: [A, B, C], ton: 'second' },
    { k: 'polygone', sommets: [A2, B2, C2], ton: 'accent' },
    { k: 'point', en: [0, 0], nom: 'O' },
    { k: 'point', en: A, nom: 'A' },
    { k: 'point', en: B, nom: 'B' },
    { k: 'point', en: C, nom: 'C' },
    { k: 'point', en: A2, nom: 'A′' },
    { k: 'point', en: B2, nom: 'B′' },
    { k: 'point', en: C2, nom: 'C′' },
  ],
};

export const SEANCE_MATHS_SIMILITUDES_DIRECTES_INDIRECTES: Seance = {
  id: 'seance-maths-similitudes-directes-indirectes',
  titre: 'Similitudes directes et indirectes',
  subjectId: 'maths',
  objectif: 'Reconnaître une similitude directe ou indirecte et utiliser ses éléments caractéristiques.',
  objectifs: [
    'Savoir ce qu’est une similitude de rapport k, directe ou indirecte.',
    'Connaître les éléments d’une similitude directe.',
    'Calculer longueurs, aires, et composées.',
  ],
  chapterId: 'similitudes',
  notions: ['similitudes'],
  competencyId: 'maths.similitudes.elements',
  sousChapitre: 'maths/similitudes/similitudes-directes-indirectes',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-sens': ['v-sens'],
    'q-indirecte': ['v-indirecte'],
    'q-decomposition': ['v-decomposition'],
    'q-composee': ['v-composee'],
    'q-pb-longueur': ['v-pb-longueur'],
    'q-pb-aire': ['v-pb-aire'],
    'q-pb-angle': ['v-pb-angle'],
  },
  limite: 'La construction de l’image d’une figure se fait sur papier : ici on vérifie les éléments et leurs effets.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'question', id: 'q-indirecte' },
    { kind: 'question', id: 'q-decomposition' },
    { kind: 'explication', id: 'e-effets' },
    { kind: 'question', id: 'q-composee' },
    { kind: 'question', id: 'q-pb-longueur' },
    { kind: 'question', id: 'q-pb-aire' },
    { kind: 'question', id: 'q-pb-angle' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-s', titre: 'Une similitude directe', texte: 's est la similitude directe de centre Ω, de rapport 3 et d’angle 90°. Le triangle ABC a pour image A′B′C′. On sait que AB = 2 cm, que l’aire de ABC vaut 5 cm² et que M est un point tel que ΩM = 1,5 cm.' },
    { id: 'c-t', titre: 'Une autre similitude directe', texte: 's est la similitude directe de centre Ω, de rapport 2 et d’angle 60°. Le triangle ABC a pour image A′B′C′. On sait que AB = 5 cm, que l’aire de ABC vaut 7 cm² et que M est un point tel que ΩM = 4 cm.' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Multiplier les distances par k',
      approches: [
        {
          titre: 'Définition et éléments',
          texte: 'Une similitude de rapport k > 0 multiplie toutes les distances par k : M′N′ = k × MN.\nDirecte : elle conserve les angles orientés. Indirecte : elle les change en leurs opposés (−θ).\n\nUne similitude directe qui n’est pas une translation a un centre Ω, un rapport k et un angle θ : c’est l’homothétie de centre Ω et de rapport k composée avec la rotation de centre Ω et d’angle θ.\n\nUne similitude indirecte a un rapport, mais PAS d’angle.',
          figure: FS,
        },
        {
          titre: 'Plus simplement',
          texte: 'Une similitude agrandit (ou rétrécit) une figure sans la déformer. Directe : on agrandit et on tourne. Indirecte : on agrandit et on retourne comme dans un miroir.',
        },
      ],
      exemple: { enonce: 'Centre O, rapport 2, angle 90° : image de A(1 ; 0).', etapes: ['On agrandit : OA′ = 2 × OA = 2.', 'On tourne de 90° autour de O : A′ est sur l’axe vertical.', 'A′(0 ; 2).'] },
    },
    {
      id: 'e-effets',
      titre: 'Longueurs, aires, composées',
      approches: [
        {
          titre: 'Aires et composées',
          texte: 'Les longueurs sont multipliées par k, donc les aires par k² (une aire, c’est longueur × longueur).\nSur la figure, k = 2 : le triangle d’aire 0,5 devient un triangle d’aire 2, quatre fois plus grand.\n\nComposée : deux similitudes directes de rapports k et k′ et d’angles θ et θ′ donnent une similitude directe de rapport k × k′ et d’angle θ + θ′.',
          figure: FS,
        },
        {
          titre: 'Plus simplement',
          texte: 'Agrandir par 2 dans les deux directions multiplie la surface par 4. Et enchaîner deux similitudes : on multiplie les agrandissements, on ajoute les rotations.',
        },
      ],
      exemple: { enonce: 'Rapport 3, aire de départ 5 cm².', etapes: ['Les longueurs sont × 3.', 'Les aires sont × 3² = 9.', 'Aire de l’image : 5 × 9 = 45 cm².'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Effets',
          texte: 'Rapport k : longueurs × k, aires × k². Directe : angles orientés conservés. Indirecte : angles orientés changés en leurs opposés, pas d’angle.',
        },
        {
          titre: 'Éléments',
          texte: 'Directe : centre, rapport, angle (homothétie et rotation de même centre). Composée : rapports multipliés, angles ajoutés.',
        },
      ],
      exemple: { enonce: 'Rapports 2 et 3, angles 30° et 60°.', etapes: ['Rapport 6.', 'Angle 90°.'] },
    },
    {
      id: 'x-aire',
      titre: 'Les aires sont multipliées par k²',
      approches: [
        {
          titre: 'Un carré',
          texte: 'Un carré de côté 1 et d’aire 1. Avec k = 3, son image est un carré de côté 3 : aire 9, pas 3.\n\nL’aire est un produit de deux longueurs : chacune est multipliée par k.',
        },
        {
          titre: 'Sur la figure',
          texte: 'k = 2 : l’aire passe de 0,5 à 2, soit × 4 = 2².',
          figure: FS,
        },
      ],
      exemple: { enonce: 'Rapport 2, aire 7 cm².', etapes: ['7 × 4 = 28 cm².'] },
    },
    {
      id: 'x-angle',
      titre: 'Une similitude indirecte n’a pas d’angle',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'Une similitude indirecte change tout angle orienté en son opposé. Aucun angle θ ne décrit ce qu’elle fait à →ΩM : il dépend du point M.\n\nOn donne son rapport (et son centre s’il existe), pas d’angle.',
        },
        {
          titre: 'Repérer',
          texte: 'Écriture z′ = az + b : directe, angle arg a. Écriture z′ = a z̄ + b : indirecte, rapport |a| seulement.',
        },
      ],
      exemple: { enonce: 's : z′ = 2 z̄.', etapes: ['Indirecte (z̄).', 'Rapport 2, pas d’angle.'] },
    },
  ],

  hypotheses: [
    { id: 'aire', erreurId: 'maths.similitudes.aire-rapport', libelle: 'tu as peut-être multiplié l’aire par k au lieu de k²', sondes: ['s-aire'], explication: 'x-aire', transferts: ['t-aire'] },
    { id: 'angle', erreurId: 'maths.similitudes.angle-indirecte', libelle: 'tu as peut-être attribué un angle à une similitude indirecte', sondes: ['s-angle'], explication: 'x-angle', transferts: ['t-angle'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-sens', 'v-definition'] },
      enonce: 'Une similitude de rapport k :',
      format: { kind: 'choix', choix: ['multiplie toutes les distances par k', 'ajoute k à toutes les distances', 'conserve les distances', 'multiplie les distances par k²'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'distances' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une similitude MULTIPLIE les distances, elle n’ajoute pas.' },
        { si: { choix: 2 }, texte: 'Conserver les distances, c’est le cas k = 1 seulement (isométrie).' },
        { si: { choix: 3 }, texte: 'Ce sont les AIRES qui sont multipliées par k², pas les distances.' },
      ],
      retourJuste: 'Oui : M′N′ = k × MN.',
      retourFaux: 'Définition : M′N′ = k × MN pour tous points M et N.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-definition', 'v-sens'] },
      enonce: 'Une similitude indirecte transforme un angle orienté de mesure θ en un angle orienté de mesure :',
      format: { kind: 'choix', choix: ['−θ', 'θ', '2θ', 'θ + arg a'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens', contexte: 'indirecte' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'θ inchangé, c’est une similitude DIRECTE.' },
        { si: { choix: 2 }, texte: 'Une similitude ne double pas les angles.' },
        { si: { choix: 3 }, texte: 'arg a sert à l’angle d’une similitude directe.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Indirecte : les angles orientés deviennent leurs opposés.',
    },
    {
      id: 'q-indirecte',
      accompagnement: { nouveauxCas: ['v-decomposition', 'v-indirecte'] },
      enonce: 'Peut-on parler de l’angle d’une similitude indirecte ?',
      format: { kind: 'choix', choix: ['Non : elle change les angles orientés en leurs opposés', 'Oui : c’est l’argument de a', 'Oui : c’est toujours π', 'Oui : c’est l’angle entre ses deux axes'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indirecte', contexte: 'angle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }, { si: { choix: 2 }, hypotheses: ['angle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’argument de a est l’angle d’une similitude DIRECTE.' },
        { si: { choix: 2 }, texte: 'Une indirecte n’a pas d’angle : elle retourne les angles orientés.' },
        { si: { choix: 3 }, texte: 'Une indirecte n’a pas d’angle de similitude.' },
      ],
      retourJuste: 'Oui : aucun angle ne la décrit.',
      retourFaux: 'Une similitude indirecte n’a pas d’angle : elle a un rapport, et un centre si ce n’est pas un antidéplacement.',
    },
    {
      id: 'q-decomposition',
      accompagnement: { nouveauxCas: ['v-indirecte', 'v-decomposition'] },
      enonce: 'La similitude directe de centre Ω, de rapport k et d’angle θ est la composée :',
      format: { kind: 'choix', choix: ['de l’homothétie de centre Ω et de rapport k et de la rotation de centre Ω et d’angle θ', 'de deux homothéties de rapports k et θ', 'd’une translation et d’une réflexion', 'de deux rotations d’angle θ'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'decomposition', contexte: 'canonique' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'θ est un angle, pas un rapport d’homothétie.' },
        { si: { choix: 2 }, texte: 'Une réflexion rendrait la similitude indirecte.' },
        { si: { choix: 3 }, texte: 'Deux rotations conservent les distances : il manque l’agrandissement k.' },
      ],
      retourJuste: 'Oui, dans un ordre quelconque.',
      retourFaux: 'Décomposition canonique : homothétie (Ω, k) et rotation (Ω, θ), qui commutent.',
    },
    {
      id: 'q-composee',
      accompagnement: { nouveauxCas: ['v-pb-aire', 'v-composee'] },
      enonce: 's₁ est une similitude directe de rapport 2 et d’angle 60°, s₂ une similitude directe de rapport 3 et d’angle 30°. Quel est le rapport de s₂ ∘ s₁ ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'deux-trois' } },
      retourJuste: 'Oui : 2 × 3 ; et l’angle vaut 90°.',
      retourFaux: 'Les rapports se multiplient : 2 × 3 = 6.',
    },
    {
      id: 'q-pb-longueur',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-aire', 'v-pb-longueur'] },
      enonce: 'Quelle est la longueur A′B′, en cm ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 's' } },
      retourJuste: 'Oui : 3 × 2.',
      retourFaux: 'A′B′ = k × AB = 3 × 2 = 6 cm.',
    },
    {
      id: 'q-pb-aire',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 'v-pb-aire'] },
      enonce: 'Quelle est l’aire du triangle A′B′C′, en cm² ?',
      format: { kind: 'nombre', attendu: '45' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 's' } },
      diagnostics: [{ si: { valeur: '15' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : 5 × 3².',
      retourFaux: 'Aire × k² = 5 × 9 = 45 cm².',
    },
    {
      id: 'q-pb-angle',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 'v-pb-angle'] },
      enonce: 'M′ est l’image de M. Quelle est la mesure, en degrés, de l’angle orienté de →ΩM à →ΩM′ ?',
      format: { kind: 'nombre', attendu: '90' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 's' } },
      retourJuste: 'Oui : c’est l’angle de la similitude.',
      retourFaux: 'Pour une similitude directe de centre Ω, l’angle de →ΩM à →ΩM′ est l’angle θ = 90°.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-sens', 't-aire'] },
      enonce: 'Une isométrie est une similitude de rapport :',
      format: { kind: 'choix', choix: ['1', '0', '2', 'quelconque'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'isometrie' } },
      retourJuste: 'Oui : elle conserve les distances.',
      retourFaux: 'Conserver les distances, c’est les multiplier par 1.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-definition', 't-angle'] },
      enonce: 'Une similitude directe transforme un angle orienté de mesure θ en un angle orienté de mesure :',
      format: { kind: 'choix', choix: ['θ', '−θ', 'kθ', '2θ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens', contexte: 'directe' } },
      retourJuste: 'Oui.',
      retourFaux: 'Directe : les angles orientés sont conservés.',
    },
    {
      id: 'v-indirecte',
      accompagnement: { nouveauxCas: ['v-decomposition', 't-aire'] },
      enonce: 's est une similitude indirecte de rapport 2, de centre Ω. Ses éléments caractéristiques sont :',
      format: { kind: 'choix', choix: ['le centre Ω et le rapport 2 (pas d’angle)', 'le centre Ω, le rapport 2 et l’angle π', 'le centre Ω, le rapport 2 et l’angle 0', 'le rapport 2 seulement, sans centre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indirecte', contexte: 'elements' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }, { si: { choix: 2 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Une similitude indirecte de rapport différent de 1 a un centre et un rapport, pas d’angle.',
    },
    {
      id: 'v-decomposition',
      accompagnement: { nouveauxCas: ['v-indirecte', 't-angle'] },
      enonce: 'L’homothétie de centre Ω et de rapport 2, suivie de la rotation de centre Ω et d’angle 90°, est :',
      format: { kind: 'choix', choix: ['la similitude directe de centre Ω, de rapport 2 et d’angle 90°', 'une similitude indirecte de rapport 2', 'une rotation d’angle 180°', 'une homothétie de rapport −2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'decomposition', contexte: 'reconstituer' } },
      retourJuste: 'Oui.',
      retourFaux: 'Homothétie et rotation de même centre forment une similitude directe de ce centre.',
    },
    {
      id: 'v-composee',
      accompagnement: { nouveauxCas: ['v-pb-aire', 't-aire'] },
      enonce: 's₁ est une similitude directe de rapport 1/2 et d’angle 45°, s₂ une similitude directe de rapport 4 et d’angle 45°. Quel est le rapport de s₂ ∘ s₁ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'demi-quatre' } },
      retourJuste: 'Oui ; l’angle vaut 90°.',
      retourFaux: '1/2 × 4 = 2.',
    },
    {
      id: 'v-pb-longueur',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-aire', 't-angle'] },
      enonce: 'Quelle est la longueur A′B′, en cm ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'longueur', contexte: 't' } },
      retourJuste: 'Oui.',
      retourFaux: '2 × 5 = 10 cm.',
    },
    {
      id: 'v-pb-aire',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-aire'] },
      enonce: 'Quelle est l’aire du triangle A′B′C′, en cm² ?',
      format: { kind: 'nombre', attendu: '28' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 't' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : 7 × 2².',
      retourFaux: '7 × 4 = 28 cm².',
    },
    {
      id: 'v-pb-angle',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-pb-longueur', 't-angle'] },
      enonce: 'M′ est l’image de M. Quelle est la mesure, en degrés, de l’angle orienté de →ΩM à →ΩM′ ?',
      format: { kind: 'nombre', attendu: '60' },
      evaluation: { niveau: 'application', situation: { capacite: 'angle', contexte: 't' } },
      retourJuste: 'Oui ; et ΩM′ = 2 × 4 = 8 cm.',
      retourFaux: 'Pour une similitude directe de centre Ω, l’angle de →ΩM à →ΩM′ est son angle : 60°.',
    },

    // ─── Transferts ───
    {
      id: 't-aire',
      enonce: 'On agrandit une photo en multipliant ses dimensions par 3. Son aire est multipliée par :',
      format: { kind: 'choix', choix: ['9', '3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'aire', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : 3².',
      retourFaux: 'Longueur et largeur sont multipliées par 3 : l’aire par 9.',
    },
    {
      id: 't-angle',
      enonce: 'La similitude s : z′ = 2 z̄ est indirecte. Pour la décrire, on donne :',
      format: { kind: 'choix', choix: ['son centre O et son rapport 2', 'son centre O, son rapport 2 et son angle 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'indirecte', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['angle'] }],
      retourJuste: 'Oui : pas d’angle pour une indirecte.',
      retourFaux: 'Indirecte : centre et rapport, mais pas d’angle.',
    },

    // ─── Sondes ───
    {
      id: 's-aire',
      enonce: 'Un carré de côté 1 a pour image, par une similitude de rapport 2, un carré d’aire :',
      format: { kind: 'choix', choix: ['4', '2'], bonne: 0 },
      sonde: { hypothese: 'aire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : côté 2, aire 4.',
      retourFaux: 'Côté 2, donc aire 2 × 2 = 4.',
    },
    {
      id: 's-angle',
      enonce: 'Une similitude indirecte transforme l’angle orienté ($\\vec{u}$, $\\vec{v}$) en :',
      format: { kind: 'choix', choix: ['son opposé', 'lui-même plus un angle fixe'], bonne: 0 },
      sonde: { hypothese: 'angle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : c’est pour cela qu’elle n’a pas d’angle.',
      retourFaux: 'Elle le change en son opposé ; aucun angle fixe ne la décrit.',
    },
  ],
};
