import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsBarycentres: Lesson = {
  id: 'maths-barycentres',
  subjectId: 'maths',
  chapterId: 'barycentres',
  notionIds: ['barycentre'],
  chapter: 'Barycentres et lignes de niveau',
  notion: 'Barycentre de points pondérés, réduction de sommes vectorielles, lignes de niveau',
  title: 'Barycentres et lignes de niveau',
  minutes: 45,
  review: 'pending',
  objectives: [
    'construire le barycentre de points pondérés',
    'réduire une somme vectorielle αMA + βMB + γMC',
    'utiliser l’associativité du barycentre',
    'déterminer les lignes de niveau usuelles : MA² + MB², MA² − MB², produit scalaire, MA/MB',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →AB est le vecteur AB.' },

    { type: 'section', title: 'Barycentre de points pondérés' },
    { type: 'definition', term: 'Barycentre', text: 'Soient des points A, B, C affectés des coefficients α, β, γ avec α + β + γ ≠ 0. Il existe un unique point G tel que α→GA + β→GB + γ→GC = →0 : c’est le barycentre du système {(A, α) ; (B, β) ; (C, γ)}.' },
    { type: 'property', kind: 'propriete', title: 'Position et coordonnées', text: 'Pour tout point O :', formula: '→OG = (α→OA + β→OB + γ→OC) / (α + β + γ)\nx_G = (αx_A + βx_B + γx_C) / (α + β + γ)' },
    { type: 'list', items: ['Le barycentre ne change pas si on multiplie tous les coefficients par un même réel non nul.', 'Avec des coefficients égaux, G est l’isobarycentre : le milieu pour deux points, le centre de gravité pour trois points.', 'Le barycentre de deux points distincts est sur la droite qui les joint.'] },
    { type: 'property', kind: 'theoreme', title: 'Associativité', text: 'On ne change pas le barycentre en remplaçant plusieurs points par leur barycentre partiel, affecté de la somme de leurs coefficients (si elle n’est pas nulle).' },
    {
      type: 'example', title: 'Construire un barycentre', statement: 'G est le barycentre de {(A, 1) ; (B, 1) ; (C, 2)}. Place G.',
      steps: ['Soit I le milieu de [AB] : c’est le barycentre de {(A, 1) ; (B, 1)}, affecté du coefficient 2.', 'Par associativité, G est le barycentre de {(I, 2) ; (C, 2)}.'],
      result: 'G est le milieu du segment [IC].',
    },

    { type: 'section', title: 'Réduction de sommes vectorielles' },
    { type: 'property', kind: 'propriete', title: 'Somme des coefficients non nulle', text: 'Si α + β + γ ≠ 0 et si G est le barycentre, pour tout point M :', formula: 'α→MA + β→MB + γ→MC = (α + β + γ)→MG' },
    { type: 'property', kind: 'propriete', title: 'Somme des coefficients nulle', text: 'Si α + β + γ = 0, le vecteur α→MA + β→MB + γ→MC ne dépend pas de M : c’est un vecteur constant, que l’on calcule en prenant M = A par exemple.' },
    { type: 'property', kind: 'theoreme', title: 'Fonction scalaire de Leibniz', text: 'Si α + β ≠ 0 et G est le barycentre de {(A, α) ; (B, β)}, pour tout point M :', formula: 'αMA² + βMB² = (α + β)MG² + αGA² + βGB²' },

    { type: 'section', title: 'Lignes de niveau' },
    { type: 'definition', term: 'Ligne de niveau', text: 'La ligne de niveau k d’une fonction f qui associe un nombre à chaque point M est l’ensemble des points M tels que f(M) = k.' },
    {
      type: 'list', items: [
        'M ↦ αMA² + βMB² (α + β ≠ 0) : un cercle de centre G, un point ou l’ensemble vide.',
        'M ↦ MA² − MB² = 2→IM·→AB, où I est le milieu de [AB] : une droite perpendiculaire à (AB).',
        'M ↦ →MA·→MB = MI² − AB²/4 : un cercle de centre I, un point ou l’ensemble vide.',
        'M ↦ MA/MB (k > 0, k ≠ 1) : un cercle de diamètre [GH], où G et H sont les barycentres de {(A, 1) ; (B, k)} et {(A, 1) ; (B, −k)}. Pour k = 1 : la médiatrice de [AB].',
      ],
    },
    {
      type: 'example', title: 'Somme de carrés', statement: 'AB = 4 et I est le milieu de [AB]. Détermine l’ensemble des points M tels que MA² + MB² = 26.',
      steps: ['Leibniz avec α = β = 1 : MA² + MB² = 2MI² + IA² + IB² = 2MI² + 8.', '2MI² + 8 = 26 donne MI² = 9.'],
      result: 'C’est le cercle de centre I et de rayon 3.',
    },
    {
      type: 'example', title: 'Différence de carrés', statement: 'Même figure. Détermine l’ensemble des points M tels que MA² − MB² = 8.',
      steps: ['MA² − MB² = 2→IM·→AB = 8, donc →IM·→AB = 4.', 'Si H est le projeté de M sur (AB), →IM·→AB = →IH·→AB. Comme AB = 4, H est sur [IB] avec IH = 1.'],
      result: 'C’est la droite perpendiculaire à (AB) passant par le point H de [IB] tel que IH = 1.',
    },
    { type: 'note', kind: 'astuce', text: 'Pour une ligne de niveau, commence toujours par réduire l’expression avec un barycentre ou le milieu I : la nature de l’ensemble apparaît alors directement.' },

    {
      type: 'summary', items: [
        'G barycentre : α→GA + β→GB + γ→GC = →0, avec α + β + γ ≠ 0.',
        'α→MA + β→MB + γ→MC = (α + β + γ)→MG ; vecteur constant si la somme des coefficients est nulle.',
        'Associativité : remplacer un groupe de points par son barycentre partiel.',
        'αMA² + βMB² ⇒ cercle ; MA² − MB² ⇒ droite ⊥ (AB) ; →MA·→MB ⇒ cercle de centre I ; MA/MB = k ⇒ cercle ou médiatrice.',
      ],
    },
  ],
};
