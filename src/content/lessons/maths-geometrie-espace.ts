import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsGeometrieEspace: Lesson = {
  id: 'maths-geometrie-espace',
  subjectId: 'maths',
  chapterId: 'geometrie-espace',
  notionIds: ['produit-vectoriel', 'droites-plans'],
  chapter: 'Géométrie vectorielle et analytique de l’espace',
  notion: 'Produit scalaire, produit vectoriel, produit mixte, équations de plans et de droites, distances, sphères',
  title: 'Géométrie vectorielle et analytique de l’espace',
  minutes: 55,
  review: 'pending',
  objectives: [
    'calculer un produit scalaire, un produit vectoriel et un produit mixte',
    'calculer une aire et un volume avec ces produits',
    'écrire une équation cartésienne de plan et une représentation paramétrique de droite',
    'étudier les positions relatives de droites et de plans',
    'calculer la distance d’un point à un plan',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →AB est le vecteur AB. L’espace est muni d’un repère orthonormé direct (O ; →i, →j, →k).' },

    { type: 'section', title: 'Produit scalaire' },
    { type: 'formula', formula: '→u·→v = xx′ + yy′ + zz′      ‖→u‖ = √(x² + y² + z²)', caption: 'Pour →u(x ; y ; z) et →v(x′ ; y′ ; z′)' },
    { type: 'property', kind: 'propriete', title: 'Orthogonalité', text: '→u et →v sont orthogonaux si et seulement si →u·→v = 0.' },

    { type: 'section', title: 'Produit vectoriel' },
    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'definition', term: 'Base directe', text: 'Une base (→u, →v, →w) de l’espace est directe si, avec la main droite, le pouce suit →u, l’index →v et le majeur →w ; sinon elle est indirecte. Le repère usuel (O ; →i, →j, →k) est choisi direct.' },
    { type: 'list', items: ['Échanger deux vecteurs change l’orientation : (→j, →i, →k) est indirecte.', 'Remplacer un vecteur par son opposé la change aussi : (→i, →j, −→k) est indirecte.', 'Une permutation circulaire la conserve : (→j, →k, →i) est directe.'] },
    { type: 'definition', term: 'Produit vectoriel', text: 'Le produit vectoriel →u ∧ →v est le vecteur orthogonal à →u et à →v, tel que (→u, →v, →u ∧ →v) soit direct, et de norme ‖→u‖·‖→v‖·|sin θ|, où θ est l’angle entre →u et →v.' },
    { type: 'formula', formula: '→u ∧ →v = (yz′ − zy′ ; zx′ − xz′ ; xy′ − yx′)', caption: 'En coordonnées' },
    {
      type: 'list', items: [
        '→u ∧ →v = →0 si et seulement si →u et →v sont colinéaires.',
        '→v ∧ →u = −(→u ∧ →v) : le produit vectoriel est antisymétrique.',
        'L’aire du triangle ABC vaut ½‖→AB ∧ →AC‖.',
      ],
    },
    { type: 'definition', term: 'Produit mixte', text: 'Le produit mixte de trois vecteurs est le réel [→u, →v, →w] = (→u ∧ →v)·→w. Il est nul si et seulement si les trois vecteurs sont coplanaires.' },
    { type: 'property', kind: 'propriete', title: 'Volumes', text: 'Le volume du parallélépipède construit sur →AB, →AC, →AD vaut |[→AB, →AC, →AD]| ; celui du tétraèdre ABCD vaut :', formula: 'V = (1/6) |[→AB, →AC, →AD]|' },
    {
      type: 'example', title: 'Aire et volume', statement: 'A(1 ; 0 ; 0), B(0 ; 2 ; 0), C(0 ; 0 ; 3) et O l’origine. Calcule l’aire du triangle ABC et le volume du tétraèdre OABC.',
      steps: [
        '→AB(−1 ; 2 ; 0) et →AC(−1 ; 0 ; 3).',
        '→AB ∧ →AC = (2 × 3 − 0 × 0 ; 0 × (−1) − (−1) × 3 ; (−1) × 0 − 2 × (−1)) = (6 ; 3 ; 2).',
        '‖→AB ∧ →AC‖ = √(36 + 9 + 4) = 7, donc l’aire vaut 7/2.',
        '→AO(−1 ; 0 ; 0) : [→AB, →AC, →AO] = (6 ; 3 ; 2)·(−1 ; 0 ; 0) = −6.',
      ],
      result: 'Aire de ABC = 3,5 u.a. ; volume de OABC = 6/6 = 1 u.v.',
    },

    { type: 'section', title: 'Plans et droites' },
    { type: 'property', kind: 'propriete', title: 'Équation cartésienne d’un plan', text: 'Le plan passant par A et de vecteur normal →n(a ; b ; c) a une équation de la forme ax + by + cz + d = 0. Un vecteur normal au plan (ABC) est →AB ∧ →AC.' },
    { type: 'property', kind: 'propriete', title: 'Représentation paramétrique d’une droite', text: 'La droite passant par A(x_A ; y_A ; z_A) et dirigée par →u(α ; β ; γ) est l’ensemble des points :', formula: 'x = x_A + tα,  y = y_A + tβ,  z = z_A + tγ  (t réel)' },
    {
      type: 'list', items: [
        'Deux plans sont parallèles si leurs vecteurs normaux sont colinéaires ; sinon, ils se coupent selon une droite dirigée par →n ∧ →n′.',
        'Une droite de vecteur directeur →u est parallèle au plan de normale →n si →u·→n = 0, et perpendiculaire au plan si →u et →n sont colinéaires.',
        'Deux droites de l’espace peuvent être sécantes, parallèles ou non coplanaires.',
      ],
    },
    {
      type: 'example', title: 'Plan passant par trois points', statement: 'Donne une équation du plan (ABC) de l’exemple précédent.',
      steps: ['→n = →AB ∧ →AC = (6 ; 3 ; 2), donc 6x + 3y + 2z + d = 0.', 'A(1 ; 0 ; 0) est dans le plan : 6 + d = 0, d = −6.', 'Vérification : B donne 6 − 6 = 0 et C donne 6 − 6 = 0.'],
      result: '(ABC) : 6x + 3y + 2z − 6 = 0.',
    },

    { type: 'section', title: 'Distances et sphères' },
    { type: 'property', kind: 'propriete', title: 'Distance d’un point à un plan', text: 'Distance de M(x₀ ; y₀ ; z₀) au plan ax + by + cz + d = 0 :', formula: 'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)' },
    { type: 'property', kind: 'propriete', title: 'Distance d’un point à une droite', text: 'Distance de M à la droite passant par A et dirigée par →u :', formula: 'd = ‖→AM ∧ →u‖ / ‖→u‖' },
    {
      type: 'example', title: 'Vérifier par deux méthodes', statement: 'Calcule la distance de O au plan (ABC) : 6x + 3y + 2z − 6 = 0.',
      steps: ['d = |−6| / √(36 + 9 + 4) = 6/7.', 'Contrôle : V = (1/3) × aire(ABC) × d = (1/3) × 3,5 × 6/7 = 1, comme trouvé avec le produit mixte.'],
      result: 'd = 6/7.',
    },
    { type: 'definition', term: 'Sphère', text: 'La sphère de centre Ω(a ; b ; c) et de rayon R a pour équation (x − a)² + (y − b)² + (z − c)² = R². Un plan à distance d de Ω coupe la sphère selon un cercle si d < R, lui est tangent si d = R, et ne la coupe pas si d > R.' },

    {
      type: 'summary', items: [
        '→u ∧ →v est orthogonal à →u et →v ; nul si et seulement s’ils sont colinéaires.',
        'Aire du triangle = ½‖→AB ∧ →AC‖ ; volume du tétraèdre = (1/6)|produit mixte|.',
        'Plan : ax + by + cz + d = 0 avec →n(a ; b ; c) ; normale à (ABC) : →AB ∧ →AC.',
        'Droite : représentation paramétrique avec un point et un vecteur directeur.',
        'Distance à un plan : |ax₀ + by₀ + cz₀ + d| / ‖→n‖.',
      ],
    },
  ],
};
