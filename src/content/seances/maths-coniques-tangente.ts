import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Coniques, sous-chapitre « Tangente » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * COURS PARTIEL : le cours `maths-coniques` ne traite pas la tangente ; les explications de cette séance portent
 * le contenu (règle du dédoublement) et doivent être relues avec une attention particulière.
 * Type de savoir : objet géométrique. Tangente en M₀(x₀ ; y₀) : x x₀/a² + y y₀/b² = 1 (ellipse),
 * x x₀/a² − y y₀/b² = 1 (hyperbole), y y₀ = p(x + x₀) (parabole y² = 2px) ; tangentes aux sommets.
 * Erreurs suivies : signe de l'autre conique ; 2p au lieu de p pour la parabole.
 * Vérifications : src/tutor/coniques.test.ts (pentes comparées à la dérivée de la courbe, contact simple vérifié).
 */

const FT: Figure = {
  description: 'Ellipse d’équation x²/4 + y²/3 = 1 et sa tangente au point M₀(1 ; 1,5) : la droite d’équation x/4 + y/2 = 1, soit y = 2 − x/2. Elle touche l’ellipse en M₀ seulement.',
  cadre: { x: [-2.6, 4.4], y: [-2.2, 2.8] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '2*cos(t)', y: '1.732*sin(t)', de: 0, a: 6.2832 },
    { k: 'droite', par: [0, 2], vers: [4, 0], ton: 'accent', nom: 'T' },
    { k: 'point', en: [1, 1.5], nom: 'M₀', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_CONIQUES_TANGENTE: Seance = {
  id: 'seance-maths-coniques-tangente',
  titre: 'La tangente à une conique',
  subjectId: 'maths',
  objectif: 'Écrire l’équation de la tangente à une conique en un de ses points.',
  objectifs: [
    'Écrire la tangente à une ellipse ou une hyperbole (dédoublement).',
    'Écrire la tangente à une parabole.',
    'Contrôler le résultat (point de contact, sommets, pente).',
  ],
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/tangente',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-regle': ['v-regle'],
    'q-sommet': ['v-sommet'],
    'q-contact': ['v-contact'],
    'q-pb-pente': ['v-pb-pente'],
    'q-pb-ordonnee': ['v-pb-ordonnee'],
    'q-hyper': ['v-hyper'],
    'q-parabole': ['v-parabole'],
  },
  limite: 'La démonstration de la règle du dédoublement (par la dérivée ou un paramétrage) se fait sur papier : ici on l’applique.',

  deroule: [
    { kind: 'explication', id: 'e-regle' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-regle' },
    { kind: 'question', id: 'q-sommet' },
    { kind: 'question', id: 'q-contact' },
    { kind: 'explication', id: 'e-appliquer' },
    { kind: 'question', id: 'q-pb-pente' },
    { kind: 'question', id: 'q-pb-ordonnee' },
    { kind: 'question', id: 'q-hyper' },
    { kind: 'question', id: 'q-parabole' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Une ellipse', texte: 'L’ellipse E a pour équation x²/18 + y²/2 = 1. Le point M₀(3 ; 1) est sur E (9/18 + 1/2 = 1). T est la tangente à E en M₀.' },
    { id: 'c-f', titre: 'Une autre ellipse', texte: 'L’ellipse E a pour équation x²/12 + y²/4 = 1. Le point M₀(3 ; 1) est sur E (9/12 + 1/4 = 1). T est la tangente à E en M₀.' },
  ],

  explications: [
    {
      id: 'e-regle',
      titre: 'La règle du dédoublement',
      approches: [
        {
          titre: 'Ellipse, hyperbole, parabole',
          texte: 'En M₀(x₀ ; y₀) de la conique, on remplace x² par x x₀ et y² par y y₀ :\nellipse : tangente x x₀/a² + y y₀/b² = 1 ;\nhyperbole : tangente x x₀/a² − y y₀/b² = 1 (le signe est conservé).\n\nParabole y² = 2px : on remplace y² par y y₀ et 2x par x + x₀. Tangente : y y₀ = p(x + x₀) (et non 2p(x + x₀)).\n\nContrôle : en un sommet, la tangente est perpendiculaire à l’axe. En (a ; 0), la tangente à l’ellipse est x = a.',
          figure: FT,
        },
        {
          titre: 'Plus simplement',
          texte: 'On « coupe en deux » chaque carré : un des deux x devient x₀, l’autre reste x. Le point M₀ vérifie alors l’équation, puisqu’il est sur la conique.',
        },
      ],
      exemple: { enonce: 'x²/4 + y²/3 = 1 en M₀(1 ; 1,5).', etapes: ['On dédouble : x × 1/4 + y × 1,5/3 = 1.', 'Soit x/4 + y/2 = 1, donc y = 2 − x/2.', 'Contrôle : en x = 1, y = 1,5. M₀ est bien sur la droite.'] },
    },
    {
      id: 'e-appliquer',
      titre: 'Appliquer et contrôler',
      approches: [
        {
          titre: 'Calculer la pente, puis contrôler',
          texte: 'On écrit la tangente par dédoublement, puis on l’écrit sous la forme y = mx + p pour lire la pente.\n\nContrôle 1 : M₀ est sur la tangente (remplacer x par x₀ et y par y₀ redonne 1).\nContrôle 2 : au sommet O de y² = 2px, la tangente est l’axe (Oy). On peut aussi comparer la pente avec la dérivée.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une fois l’équation trouvée, on isole y pour lire la pente, et on vérifie que le point de contact est dessus.',
        },
      ],
      exemple: { enonce: 'y² = 4x en M₀(1 ; 2).', etapes: ['2p = 4, donc p = 2.', 'Dédoublement : y × 2 = 2(x + 1).', 'y = x + 1 : pente 1. Contrôle : en x = 1, y = 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'Ellipse : x x₀/a² + y y₀/b² = 1. Hyperbole : x x₀/a² − y y₀/b² = 1. Parabole y² = 2px : y y₀ = p(x + x₀).',
        },
        {
          titre: 'Les contrôles',
          texte: 'M₀ vérifie l’équation de la tangente. Aux sommets, tangente perpendiculaire à l’axe.',
        },
      ],
      exemple: { enonce: 'x²/4 − y²/3 = 1 en M₀(4 ; 3).', etapes: ['4x/4 − 3y/3 = 1.', 'x − y = 1 : pente 1.'] },
    },
    {
      id: 'x-signe',
      titre: 'Garder le signe de l’équation',
      approches: [
        {
          titre: 'Le piège',
          texte: 'La règle remplace x² par x x₀ et y² par y y₀ SANS toucher aux signes. Pour l’hyperbole, le signe − reste : x x₀/a² − y y₀/b² = 1.\n\nMettre un + (formule de l’ellipse) change le signe de la pente.',
        },
        {
          titre: 'Le contrôle',
          texte: 'La tangente doit contenir M₀ : avec le mauvais signe, x₀²/a² + y₀²/b² ne vaut pas 1 pour un point de l’hyperbole.',
        },
      ],
      exemple: { enonce: 'x²/4 − y²/3 = 1 en (4 ; 3).', etapes: ['Bon signe : x − y = 1.', 'Avec + : x + y = 1, qui ne passe pas par (4 ; 3).'] },
    },
    {
      id: 'x-2p',
      titre: 'Parabole : p(x + x₀), pas 2p(x + x₀)',
      approches: [
        {
          titre: 'D’où vient p',
          texte: 'Dans y² = 2px, le terme 2px s’écrit p × 2x, et 2x se dédouble en x + x₀ : on obtient p(x + x₀).\n\nGarder 2p double la pente.',
        },
        {
          titre: 'Le contrôle',
          texte: 'En M₀ : y₀ × y₀ = p(x₀ + x₀) = 2p x₀, l’équation de la parabole. Avec 2p, on obtiendrait 4p x₀ ≠ y₀².',
        },
      ],
      exemple: { enonce: 'y² = 4x en (1 ; 2).', etapes: ['p = 2 : 2y = 2(x + 1), pente 1.', 'Avec 2p : 2y = 4(x + 1), pente 2, faux.'] },
    },
  ],

  hypotheses: [
    { id: 'signe', erreurId: 'maths.coniques.tangente-signe', libelle: 'tu as peut-être utilisé le signe de l’autre conique dans la formule de la tangente', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'deux-p', erreurId: 'maths.coniques.tangente-parabole-2p', libelle: 'tu as peut-être écrit 2p(x + x₀) au lieu de p(x + x₀) pour la parabole', sondes: ['s-2p'], explication: 'x-2p', transferts: ['t-2p'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-regle', 'v-formule'] },
      enonce: 'La tangente à l’ellipse x²/a² + y²/b² = 1 en son point M₀(x₀ ; y₀) a pour équation :',
      format: { kind: 'choix', choix: ['x x₀/a² + y y₀/b² = 1', 'x x₀/a² − y y₀/b² = 1', 'x₀²/a² + y₀²/b² = 1', 'x/a + y/b = 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'ellipse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe moins, c’est pour l’hyperbole. L’ellipse garde le +.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas une droite : il faut x et y, pas seulement x₀ et y₀.' },
        { si: { choix: 3 }, texte: 'x/a + y/b = 1 ne passe pas par M₀ en général.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ellipse : x x₀/a² + y y₀/b² = 1.',
    },
    {
      id: 'q-regle',
      accompagnement: { nouveauxCas: ['v-formule', 'v-regle'] },
      enonce: 'Dans la règle du dédoublement en M₀(x₀ ; y₀), le terme x² est remplacé par :',
      format: { kind: 'choix', choix: ['x x₀', 'x₀²', '2x x₀', 'x + x₀'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle', contexte: 'carre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'x₀² est un nombre : la tangente doit contenir x.' },
        { si: { choix: 2 }, texte: 'Pas de 2 : x² devient x × x₀.' },
        { si: { choix: 3 }, texte: 'x + x₀ remplace 2x (pour la parabole), pas x².' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'x² devient x x₀ (et y² devient y y₀).',
    },
    {
      id: 'q-sommet',
      accompagnement: { nouveauxCas: ['v-contact', 'v-sommet'] },
      enonce: 'La tangente à l’ellipse x²/a² + y²/b² = 1 en son sommet (a ; 0) est :',
      format: { kind: 'choix', choix: ['la droite x = a', 'la droite y = 0', 'la droite y = a', 'la droite y = x − a'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sommet', contexte: 'ellipse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'y = 0 est l’axe lui-même : il traverse l’ellipse.' },
        { si: { choix: 2 }, texte: 'Au sommet (a ; 0), la tangente est verticale : x = a.' },
        { si: { choix: 3 }, texte: 'Dédoublement en (a ; 0) : x × a/a² = 1, donc x = a.' },
      ],
      retourJuste: 'Oui : x × a/a² + 0 = 1, soit x = a.',
      retourFaux: 'Dédoublement en (a ; 0) : x a/a² = 1, donc x = a, perpendiculaire à l’axe.',
    },
    {
      id: 'q-contact',
      accompagnement: { nouveauxCas: ['v-sommet', 'v-contact'] },
      enonce: 'Pourquoi le point M₀ est-il bien sur la droite x x₀/a² + y y₀/b² = 1 ?',
      format: { kind: 'choix', choix: ['En remplaçant (x ; y) par (x₀ ; y₀), on obtient x₀²/a² + y₀²/b² = 1, vrai car M₀ est sur l’ellipse', 'Parce que la droite passe par l’origine', 'Parce que x₀ = a', 'Ce n’est pas toujours vrai'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'contact', contexte: 'verification' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La tangente ne passe pas par l’origine en général.' },
        { si: { choix: 2 }, texte: 'M₀ est un point quelconque : x₀ n’est pas forcément a.' },
        { si: { choix: 3 }, texte: 'C’est toujours vrai : remplacer (x ; y) par (x₀ ; y₀) redonne l’équation de l’ellipse en M₀.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On remplace x par x₀ et y par y₀ : on retrouve l’équation de l’ellipse, vérifiée par M₀.',
    },
    {
      id: 'q-pb-pente',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-parabole', 'v-pb-pente'] },
      enonce: 'Quel est le coefficient directeur de T ?',
      format: { kind: 'nombre', attendu: '-1/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'pente', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '1/3' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : y = 2 − x/3.',
      retourFaux: '3x/18 + y/2 = 1, soit x/6 + y/2 = 1, donc y = 2 − x/3 : pente −1/3.',
    },
    {
      id: 'q-pb-ordonnee',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-parabole', 'v-pb-ordonnee'] },
      enonce: 'En quel point T coupe-t-elle l’axe des ordonnées ? Donne son ordonnée.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x = 0 donne y/2 = 1.',
      retourFaux: 'Avec x = 0 : y/2 = 1, donc y = 2.',
    },
    {
      id: 'q-hyper',
      accompagnement: { nouveauxCas: ['v-pb-pente', 'v-hyper'] },
      enonce: 'Le point M₀(4 ; 3) est sur l’hyperbole x²/4 − y²/3 = 1. Quel est le coefficient directeur de la tangente en M₀ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'hyperbole', contexte: 'quatre-trois' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x − y = 1.',
      retourFaux: '4x/4 − 3y/3 = 1, soit x − y = 1 : y = x − 1, pente 1.',
    },
    {
      id: 'q-parabole',
      accompagnement: { nouveauxCas: ['v-pb-pente', 'v-parabole'] },
      enonce: 'Le point M₀(1 ; 2) est sur la parabole y² = 4x. Quel est le coefficient directeur de la tangente en M₀ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'parabole', contexte: 'quatre' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['deux-p'] }],
      retourJuste: 'Oui : y = x + 1.',
      retourFaux: '2p = 4, p = 2 : 2y = 2(x + 1), soit y = x + 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-regle', 't-signe'] },
      enonce: 'La tangente à l’hyperbole x²/a² − y²/b² = 1 en son point M₀(x₀ ; y₀) a pour équation :',
      format: { kind: 'choix', choix: ['x x₀/a² − y y₀/b² = 1', 'x x₀/a² + y y₀/b² = 1', 'x x₀/a² − y y₀/b² = 0', 'y = (b/a)x'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'hyperbole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Hyperbole : x x₀/a² − y y₀/b² = 1 (le signe − est conservé).',
    },
    {
      id: 'v-regle',
      accompagnement: { nouveauxCas: ['v-formule', 't-2p'] },
      enonce: 'La tangente à la parabole y² = 2px en M₀(x₀ ; y₀) a pour équation :',
      format: { kind: 'choix', choix: ['y y₀ = p(x + x₀)', 'y y₀ = 2p(x + x₀)', 'y y₀ = 2p x x₀', 'y = 2p x₀'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle', contexte: 'parabole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-p'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y² devient y y₀ et 2x devient x + x₀ : y y₀ = p(x + x₀).',
    },
    {
      id: 'v-sommet',
      accompagnement: { nouveauxCas: ['v-contact', 't-2p'] },
      enonce: 'La tangente à la parabole y² = 2px en son sommet O est :',
      format: { kind: 'choix', choix: ['l’axe des ordonnées', 'l’axe des abscisses', 'la directrice', 'la droite y = x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sommet', contexte: 'parabole' } },
      retourJuste: 'Oui : y × 0 = p(x + 0) donne x = 0.',
      retourFaux: 'En O : 0 = p(x + 0), donc x = 0, l’axe (Oy), perpendiculaire à l’axe de la parabole.',
    },
    {
      id: 'v-contact',
      accompagnement: { nouveauxCas: ['v-sommet', 't-signe'] },
      enonce: 'La droite y y₀ = p(x + x₀) passe-t-elle par M₀(x₀ ; y₀), point de la parabole y² = 2px ?',
      format: { kind: 'choix', choix: ['Oui : on obtient y₀² = 2p x₀, vrai pour M₀', 'Non, jamais', 'Seulement si x₀ = 0', 'Seulement si p = 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'contact', contexte: 'parabole' } },
      retourJuste: 'Oui.',
      retourFaux: 'y₀ × y₀ = p(x₀ + x₀) = 2p x₀ : c’est l’équation de la parabole en M₀.',
    },
    {
      id: 'v-pb-pente',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-parabole', 't-signe'] },
      enonce: 'Quel est le coefficient directeur de T ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'pente', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : y = 4 − x.',
      retourFaux: '3x/12 + y/4 = 1, soit x + y = 4 : pente −1.',
    },
    {
      id: 'v-pb-ordonnee',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-parabole', 't-2p'] },
      enonce: 'En quel point T coupe-t-elle l’axe des ordonnées ? Donne son ordonnée.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x = 0 : y/4 = 1, y = 4.',
    },
    {
      id: 'v-hyper',
      accompagnement: { nouveauxCas: ['v-pb-pente', 't-signe'] },
      enonce: 'Le point M₀(5 ; 8/3) est sur l’hyperbole x²/9 − y²/4 = 1. Quel est le coefficient directeur de la tangente en M₀ ?',
      format: { kind: 'nombre', attendu: '5/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'hyperbole', contexte: 'neuf-quatre' } },
      diagnostics: [{ si: { valeur: '-5/6' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: '5x/9 − (8/3)y/4 = 1, soit 5x/9 − 2y/3 = 1 : y = 5x/6 − 3/2.',
    },
    {
      id: 'v-parabole',
      accompagnement: { nouveauxCas: ['v-pb-pente', 't-2p'] },
      enonce: 'Le point M₀(8 ; 8) est sur la parabole y² = 8x. Quel est le coefficient directeur de la tangente en M₀ ?',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'parabole', contexte: 'huit' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['deux-p'] }],
      retourJuste: 'Oui : y = x/2 + 4.',
      retourFaux: 'p = 4 : 8y = 4(x + 8), soit y = x/2 + 4.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'La tangente à l’hyperbole x² − y² = 1 au point (1 ; 0) est :',
      format: { kind: 'choix', choix: ['la droite x = 1', 'la droite x + y = 1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'formule', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x × 1 − y × 0 = 1.',
      retourFaux: 'x x₀ − y y₀ = 1 avec (1 ; 0) : x = 1.',
    },
    {
      id: 't-2p',
      enonce: 'Le point (2 ; 2) est sur la parabole y² = 2x (p = 1). La tangente en ce point est :',
      format: { kind: 'choix', choix: ['2y = x + 2', '2y = 2(x + 2)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'parabole', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-p'] }],
      retourJuste: 'Oui : y y₀ = p(x + x₀) avec p = 1.',
      retourFaux: 'p = 1 : 2y = 1 × (x + 2).',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'La règle du dédoublement modifie-t-elle les signes de l’équation de la conique ?',
      format: { kind: 'choix', choix: ['Non, ils sont conservés', 'Oui, on met toujours +'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les signes sont conservés : − pour l’hyperbole.',
    },
    {
      id: 's-2p',
      enonce: 'Dans y² = 2px, 2x devient x + x₀. Le terme 2px devient donc :',
      format: { kind: 'choix', choix: ['p(x + x₀)', '2p(x + x₀)'], bonne: 0 },
      sonde: { hypothese: 'deux-p', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2px = p × 2x devient p(x + x₀).',
    },
  ],
};
