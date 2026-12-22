import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsConiques: Lesson = {
  id: 'maths-coniques',
  subjectId: 'maths',
  chapterId: 'coniques',
  notionIds: ['coniques'],
  chapter: 'Coniques',
  notion: 'Définition par foyer, directrice et excentricité, parabole, ellipse, hyperbole, équations réduites, éléments caractéristiques',
  title: 'Coniques',
  minutes: 50,
  review: 'pending',
  objectives: [
    'connaître la définition d’une conique par foyer, directrice et excentricité',
    'reconnaître une conique à partir de son équation',
    'réduire une équation en complétant les carrés',
    'déterminer les éléments caractéristiques : centre, sommets, foyers, directrices, asymptotes',
  ],
  blocks: [
    { type: 'section', title: 'Définition par foyer et directrice' },
    { type: 'definition', term: 'Conique', text: 'Soient une droite D, un point F non situé sur D et un réel e > 0. La conique de foyer F, de directrice D et d’excentricité e est l’ensemble des points M tels que MF = e × MH, où H est le projeté orthogonal de M sur D.' },
    { type: 'list', items: ['e = 1 : parabole.', 'e < 1 : ellipse.', 'e > 1 : hyperbole.'] },
    { type: 'note', kind: 'remarque', text: 'L’axe focal est la droite passant par F et perpendiculaire à D : c’est un axe de symétrie de la conique.' },

    { type: 'section', title: 'La parabole' },
    { type: 'property', kind: 'propriete', title: 'Équation réduite', text: 'Dans un repère bien choisi, une parabole a pour équation y² = 2px (p > 0). Son sommet est l’origine, son foyer F(p/2 ; 0) et sa directrice la droite x = −p/2.' },
    {
      type: 'example', title: 'Éléments d’une parabole', statement: 'Donne le foyer et la directrice de la parabole y² = 8x.',
      steps: ['2p = 8, donc p = 4.', 'p/2 = 2.'],
      result: 'Foyer F(2 ; 0), directrice x = −2.',
    },

    { type: 'section', title: 'L’ellipse' },
    { type: 'property', kind: 'propriete', title: 'Équation réduite', text: 'Avec a > b > 0 et c = √(a² − b²) :', formula: 'x²/a² + y²/b² = 1' },
    {
      type: 'list', items: [
        'Centre O, sommets (±a ; 0) et (0 ; ±b) ; grand axe 2a, petit axe 2b.',
        'Foyers F(c ; 0) et F′(−c ; 0) ; excentricité e = c/a < 1.',
        'Directrices x = a²/c et x = −a²/c.',
        'Définition bifocale : pour tout point M de l’ellipse, MF + MF′ = 2a.',
      ],
    },
    {
      type: 'example', title: 'Ellipse', statement: 'Détermine les éléments de l’ellipse 9x² + 25y² = 225.',
      steps: ['On divise par 225 : x²/25 + y²/9 = 1, donc a = 5 et b = 3.', 'c = √(25 − 9) = 4 ; e = 4/5.', 'Directrices : x = ±25/4.'],
      result: 'Foyers (±4 ; 0), sommets (±5 ; 0) et (0 ; ±3), excentricité 4/5.',
    },
    { type: 'note', kind: 'remarque', text: 'Le cercle x² + y² = a² est le cas a = b ; il n’a ni foyer distinct du centre ni directrice, et on lui attribue l’excentricité 0.' },

    { type: 'section', title: 'L’hyperbole' },
    { type: 'property', kind: 'propriete', title: 'Équation réduite', text: 'Avec a > 0, b > 0 et c = √(a² + b²) :', formula: 'x²/a² − y²/b² = 1' },
    {
      type: 'list', items: [
        'Centre O, sommets (±a ; 0).',
        'Foyers (±c ; 0) ; excentricité e = c/a > 1 ; directrices x = ±a²/c.',
        'Asymptotes : y = (b/a)x et y = −(b/a)x.',
        'Définition bifocale : pour tout point M de l’hyperbole, |MF − MF′| = 2a.',
      ],
    },
    {
      type: 'example', title: 'Compléter les carrés', statement: 'Reconnais la courbe d’équation x² − 4y² − 2x − 8y − 7 = 0.',
      steps: [
        'x² − 2x = (x − 1)² − 1 et −4y² − 8y = −4(y + 1)² + 4.',
        'L’équation devient (x − 1)² − 4(y + 1)² = 4, soit (x − 1)²/4 − (y + 1)² = 1.',
        'Dans le repère de centre Ω(1 ; −1) : X²/4 − Y² = 1, avec a = 2, b = 1 et c = √5.',
        'Asymptotes : Y = ±X/2, soit y + 1 = ±(x − 1)/2.',
      ],
      result: 'Hyperbole de centre Ω(1 ; −1), d’excentricité √5/2, de foyers (1 ± √5 ; −1).',
    },

    { type: 'section', title: 'Reconnaître une conique' },
    {
      type: 'method', title: 'Équation Ax² + By² + Cx + Dy + E = 0', steps: [
        'Compléter les carrés en x et en y.',
        'A et B de même signe : ellipse (ou cercle si A = B), un point ou l’ensemble vide.',
        'A et B de signes contraires : hyperbole ou deux droites sécantes.',
        'A = 0 ou B = 0 (un seul carré) : parabole ou cas dégénéré.',
        'Revenir aux coordonnées de départ pour donner les éléments.',
      ],
    },
    // Complément de la phase I (sous-chapitre au cours absent ou partiel) : rédigé par MHÉVORA, à relire.
    { type: 'property', kind: 'propriete', title: 'Tangente en un point M₀(x₀ ; y₀) de la conique', text: 'Règle du dédoublement : on remplace x² par x·x₀, y² par y·y₀ et 2x par x + x₀, sans changer les signes.', formula: 'Ellipse x²/a² + y²/b² = 1 : x·x₀/a² + y·y₀/b² = 1\nHyperbole x²/a² − y²/b² = 1 : x·x₀/a² − y·y₀/b² = 1\nParabole y² = 2px : y·y₀ = p(x + x₀)' },
    {
      type: 'example', title: 'Tangente à une ellipse', statement: 'E : x²/18 + y²/2 = 1. Vérifie que M₀(3 ; 1) est sur E et donne la tangente en M₀.',
      steps: ['9/18 + 1/2 = 1 : M₀ est bien sur E.', 'Dédoublement : 3x/18 + 1·y/2 = 1, soit x/6 + y/2 = 1.'],
      result: 'T : x + 3y = 6.',
    },
    { type: 'property', kind: 'propriete', title: 'Représentations paramétriques', text: 'Chaque point de la conique s’écrit avec un seul paramètre t :', formula: 'Ellipse : x = a cos t, y = b sin t (t ∈ [0 ; 2π[)\nHyperbole : x = a / cos t, y = b tan t (cos t ≠ 0)\nParabole y² = 2px : x = t²/(2p), y = t' },
    { type: 'note', kind: 'attention', text: 'Pour une ellipse, t n’est pas l’angle (Ox, OM) : c’est celui du point du cercle de centre O et de rayon a qui a la même abscisse que M. Les deux coïncident seulement pour un cercle (a = b).' },

    {
      type: 'summary', items: [
        'MF = e × MH : parabole si e = 1, ellipse si e < 1, hyperbole si e > 1.',
        'Parabole y² = 2px : foyer (p/2 ; 0), directrice x = −p/2.',
        'Ellipse x²/a² + y²/b² = 1 : c² = a² − b², MF + MF′ = 2a.',
        'Hyperbole x²/a² − y²/b² = 1 : c² = a² + b², asymptotes y = ±(b/a)x.',
        'Dans tous les cas : e = c/a et directrices x = ±a²/c (ellipse, hyperbole).',
      ],
    },
  ],
};
