import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsSimilitudes: Lesson = {
  id: 'maths-similitudes',
  subjectId: 'maths',
  chapterId: 'similitudes',
  notionIds: ['isometries', 'similitudes'],
  chapter: 'Similitudes planes',
  notion: 'Isométries du plan (déplacements, antidéplacements), composition de réflexions, similitudes directes et indirectes, écriture complexe',
  title: 'Isométries et similitudes planes',
  minutes: 55,
  review: 'pending',
  objectives: [
    'classer les isométries du plan : déplacements et antidéplacements',
    'composer deux réflexions',
    'reconnaître une similitude directe à partir de son écriture complexe',
    'déterminer le centre, le rapport et l’angle d’une similitude directe',
    'trouver la similitude directe qui envoie deux points sur deux points donnés',
  ],
  blocks: [
    { type: 'note', kind: 'remarque', text: 'Dans ce cours, la flèche placée devant un nom indique un vecteur : →u est le vecteur u. Le plan est muni d’un repère orthonormé direct et z̄ désigne le conjugué de z.' },

    { type: 'section', title: 'Isométries du plan' },
    { type: 'definition', term: 'Isométrie', text: 'Une isométrie est une transformation du plan qui conserve les distances : pour tous points M et N, d’images M′ et N′, on a M′N′ = MN. Elle conserve aussi l’alignement, les angles géométriques, le parallélisme et les aires.' },
    {
      type: 'list', items: [
        'Déplacements (conservent les angles orientés) : translations et rotations.',
        'Antidéplacements (changent le signe des angles orientés) : réflexions (symétries orthogonales) et symétries glissées.',
      ],
    },
    { type: 'property', kind: 'theoreme', title: 'Composée de deux réflexions', text: 'Soient deux réflexions d’axes D et D′. Si D et D′ sont parallèles, leur composée est une translation dont le vecteur, perpendiculaire aux axes, a pour longueur le double de la distance entre les axes. Si D et D′ se coupent en O avec un angle θ, leur composée est une rotation de centre O et d’angle 2θ.' },
    { type: 'property', kind: 'propriete', title: 'Décomposition', text: 'Tout déplacement est la composée de deux réflexions ; tout antidéplacement est une réflexion ou la composée de trois réflexions.' },

    { type: 'section', title: 'Similitudes directes' },
    { type: 'definition', term: 'Similitude', text: 'Une similitude de rapport k > 0 multiplie toutes les distances par k : M′N′ = k·MN. Elle est directe si elle conserve les angles orientés, indirecte si elle les change en leurs opposés.' },
    { type: 'property', kind: 'theoreme', title: 'Écriture complexe', text: 'Une transformation est une similitude directe si et seulement si son écriture complexe est de la forme :', formula: 'z′ = az + b, avec a ≠ 0' },
    {
      type: 'list', items: [
        'Si a = 1 : c’est la translation de vecteur d’affixe b.',
        'Si a ≠ 1 : elle a un unique point fixe, le centre Ω, d’affixe ω = b/(1 − a).',
        'Son rapport est k = |a| et son angle est θ = arg a.',
        'Forme réduite : z′ − ω = a(z − ω).',
      ],
    },
    { type: 'property', kind: 'propriete', title: 'Décomposition canonique', text: 'Une similitude directe de centre Ω, de rapport k et d’angle θ est la composée (dans un ordre quelconque) de l’homothétie de centre Ω et de rapport k et de la rotation de centre Ω et d’angle θ.' },
    {
      type: 'example', title: 'Éléments caractéristiques', statement: 'Détermine la nature et les éléments de s : z′ = (1 + i)z + 2.',
      steps: ['a = 1 + i ≠ 1 : similitude directe de centre Ω.', 'k = |1 + i| = √2 et θ = arg(1 + i) = π/4.', 'ω = 2/(1 − (1 + i)) = 2/(−i) = 2i.', 'Vérification : (1 + i)(2i) + 2 = 2i − 2 + 2 = 2i.'],
      result: 's est la similitude directe de centre Ω(2i), de rapport √2 et d’angle π/4.',
    },
    { type: 'property', kind: 'theoreme', title: 'Existence et unicité', text: 'Si A ≠ B et A′ ≠ B′, il existe une unique similitude directe qui transforme A en A′ et B en B′. Son coefficient est :', formula: 'a = (z_B′ − z_A′) / (z_B − z_A)' },
    {
      type: 'example', title: 'Trouver une similitude', statement: 'Trouve la similitude directe s qui envoie A(0) sur A′(1) et B(1) sur B′(1 + 2i).',
      steps: ['a = ((1 + 2i) − 1)/(1 − 0) = 2i.', 's(A) = A′ donne 2i × 0 + b = 1, donc b = 1 : z′ = 2iz + 1.', 'k = |2i| = 2, θ = π/2, ω = 1/(1 − 2i) = (1 + 2i)/5.'],
      result: 's : z′ = 2iz + 1, de centre (1 + 2i)/5, de rapport 2 et d’angle π/2.',
    },
    { type: 'property', kind: 'propriete', title: 'Composée', text: 'La composée de deux similitudes directes de rapports k et k′ et d’angles θ et θ′ est une similitude directe de rapport kk′ et d’angle θ + θ′.' },

    { type: 'section', title: 'Similitudes indirectes' },
    { type: 'property', kind: 'theoreme', title: 'Écriture complexe', text: 'Les similitudes indirectes ont une écriture complexe de la forme :', formula: 'z′ = a z̄ + b, avec a ≠ 0' },
    { type: 'list', items: ['Le rapport est |a|.', 'Si |a| = 1, c’est un antidéplacement : une réflexion ou une symétrie glissée.', 'Si |a| ≠ 1, elle a un unique point fixe Ω et c’est la composée d’une homothétie de centre Ω et d’une réflexion d’axe passant par Ω.'] },
    { type: 'note', kind: 'attention', text: 'Les similitudes indirectes ne transforment pas un angle orienté en lui-même : l’angle de (→u, →v) devient son opposé. On ne parle donc pas de « l’angle » d’une similitude indirecte.' },

    {
      type: 'summary', items: [
        'Isométries : déplacements (translations, rotations) et antidéplacements (réflexions, symétries glissées).',
        'Deux réflexions : axes parallèles ⇒ translation ; axes sécants avec un angle θ ⇒ rotation d’angle 2θ.',
        'Similitude directe : z′ = az + b, rapport |a|, angle arg a, centre ω = b/(1 − a).',
        'Deux points et leurs images déterminent une unique similitude directe.',
        'Similitude indirecte : z′ = a z̄ + b.',
      ],
    },
  ],
};
