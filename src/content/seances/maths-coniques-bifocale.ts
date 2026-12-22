import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Coniques, sous-chapitre « Définition bifocale » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Ellipse : MF + MF′ = 2a (grand axe) ; hyperbole : |MF − MF′| = 2a ;
 * distance focale FF′ = 2c ; construction du jardinier.
 * Erreurs suivies : a ou 2c pris à la place de 2a ; somme utilisée pour l'hyperbole.
 * Vérifications : src/tutor/coniques.test.ts (distances aux foyers calculées sur des points des courbes).
 */

const FB: Figure = {
  description: 'Ellipse d’équation x²/25 + y²/9 = 1, de foyers F(4 ; 0) et F′(−4 ; 0). Le point M(3 ; 2,4) de l’ellipse est relié aux deux foyers : MF = 2,6 et MF′ = 7,4, de somme 10, la longueur du grand axe.',
  cadre: { x: [-6, 6], y: [-4, 4] },
  axes: true,
  orthonorme: true,
  elements: [
    { k: 'parametree', x: '5*cos(t)', y: '3*sin(t)', de: 0, a: 6.2832 },
    { k: 'segment', de: [3, 2.4], a: [4, 0], ton: 'accent' },
    { k: 'segment', de: [3, 2.4], a: [-4, 0], ton: 'accent' },
    { k: 'point', en: [4, 0], nom: 'F', ton: 'accent' },
    { k: 'point', en: [-4, 0], nom: 'F′', ton: 'accent' },
    { k: 'point', en: [3, 2.4], nom: 'M' },
  ],
};

export const SEANCE_MATHS_CONIQUES_BIFOCALE: Seance = {
  id: 'seance-maths-coniques-bifocale',
  titre: 'La définition bifocale',
  subjectId: 'maths',
  objectif: 'Utiliser la somme ou la différence des distances aux foyers d’une ellipse ou d’une hyperbole.',
  objectifs: [
    'Connaître la définition bifocale de l’ellipse (somme) et de l’hyperbole (différence).',
    'Calculer une distance à un foyer.',
    'Calculer la distance focale.',
  ],
  chapterId: 'coniques',
  notions: ['coniques'],
  competencyId: 'maths.coniques.elements',
  sousChapitre: 'maths/coniques/definition-bifocale',
  review: 'pending',
  variantes: {
    'q-ellipse': ['v-ellipse'],
    'q-hyperbole': ['v-hyperbole'],
    'q-focale': ['v-focale'],
    'q-jardinier': ['v-jardinier'],
    'q-pb-somme': ['v-pb-somme'],
    'q-pb-autre': ['v-pb-autre'],
    'q-pb-hyper': ['v-pb-hyper'],
    'q-pb-distance': ['v-pb-distance'],
  },
  limite: 'La construction du jardinier se fait avec une ficelle et deux punaises : ici on vérifie les relations et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-somme' },
    { kind: 'question', id: 'q-ellipse' },
    { kind: 'question', id: 'q-hyperbole' },
    { kind: 'question', id: 'q-focale' },
    { kind: 'question', id: 'q-jardinier' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-somme' },
    { kind: 'question', id: 'q-pb-autre' },
    { kind: 'question', id: 'q-pb-distance' },
    { kind: 'question', id: 'q-pb-hyper' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Une ellipse', texte: 'L’ellipse E a pour équation x²/25 + y²/9 = 1, et pour foyers F et F′. M est un point de E.' },
    { id: 'c-f', titre: 'Une autre ellipse', texte: 'L’ellipse E a pour équation x²/169 + y²/25 = 1, et pour foyers F et F′. M est un point de E.' },
    { id: 'c-h', titre: 'Une hyperbole', texte: 'L’hyperbole H a pour équation x²/9 − y²/16 = 1, et pour foyers F et F′. M est un point de la branche de H la plus proche de F′.' },
    { id: 'c-k', titre: 'Une autre hyperbole', texte: 'L’hyperbole H a pour équation x²/16 − y²/9 = 1, et pour foyers F et F′. M est un point de la branche de H la plus proche de F′.' },
  ],

  explications: [
    {
      id: 'e-somme',
      titre: 'Deux foyers, une distance constante',
      approches: [
        {
          titre: 'Ellipse : somme ; hyperbole : différence',
          texte: 'Pour tout point M de l’ellipse x²/a² + y²/b² = 1 (a > b), de foyers F et F′ :\nMF + MF′ = 2a, la longueur du grand axe.\nRéciproquement, l’ensemble des M tels que MF + MF′ = 2a (avec 2a > FF′) est une ellipse. Pourquoi 2a > FF′ : dans le triangle MFF′, MF + MF′ > FF′.\n\nPour tout point M de l’hyperbole x²/a² − y²/b² = 1 :\n|MF − MF′| = 2a. C’est une DIFFÉRENCE, en valeur absolue : la somme n’est pas constante.',
          figure: FB,
        },
        {
          titre: 'Plus simplement',
          texte: 'Le jardinier attache une corde à deux piquets et la tend avec un bâton : la longueur totale (MF + MF′) ne change jamais, il trace une ellipse.',
        },
      ],
      exemple: { enonce: 'M(3 ; 2,4) sur x²/25 + y²/9 = 1.', etapes: ['a² = 25, donc a = 5 et 2a = 10.', 'On mesure MF = 2,6 et MF′ = 7,4.', 'MF + MF′ = 10 = 2a : la somme est bien la longueur du grand axe.'] },
    },
    {
      id: 'e-calcul',
      titre: 'Calculer une distance au foyer',
      approches: [
        {
          titre: 'La méthode, et la distance focale',
          texte: 'Lire a dans l’équation réduite (a² sous x²).\nEllipse : MF′ = 2a − MF.\nHyperbole : MF et MF′ diffèrent de 2a ; sur la branche proche de F′, MF′ = MF − 2a.\n\nDistance focale : FF′ = 2c, avec c² = a² − b² (ellipse) ou c² = a² + b² (hyperbole).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si on connaît une des deux distances, l’autre s’obtient avec 2a : on la retire (ellipse) ou on fait la différence (hyperbole).',
        },
      ],
      exemple: { enonce: 'x²/25 + y²/9 = 1, MF = 3 : MF′ et FF′.', etapes: ['a = 5, donc 2a = 10 : MF′ = 10 − 3 = 7.', 'c² = 25 − 9 = 16, donc c = 4.', 'FF′ = 2c = 8.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'Ellipse : MF + MF′ = 2a. Hyperbole : |MF − MF′| = 2a. Dans les deux cas, 2a est la distance entre les deux sommets de l’axe focal.',
        },
        {
          titre: 'Les longueurs',
          texte: 'FF′ = 2c. Ellipse : c² = a² − b². Hyperbole : c² = a² + b².',
        },
      ],
      exemple: { enonce: 'x²/9 − y²/16 = 1, M proche de F′, MF = 10.', etapes: ['2a = 6.', 'MF′ = 10 − 6 = 4.'] },
    },
    {
      id: 'x-deux-a',
      titre: 'La somme vaut 2a',
      approches: [
        {
          titre: 'Au sommet',
          texte: 'Prendre M au sommet A(a ; 0) de l’ellipse : MF = a − c et MF′ = a + c. Leur somme vaut 2a, pas a, et pas 2c.',
        },
        {
          titre: 'Le contrôle',
          texte: '2a est la longueur du grand axe. Pour x²/25 + y²/9 = 1, le grand axe va de −5 à 5 : 10.',
        },
      ],
      exemple: { enonce: 'Grand axe de 12 cm.', etapes: ['MF + MF′ = 12 cm.'] },
    },
    {
      id: 'x-difference',
      titre: 'Hyperbole : une différence',
      approches: [
        {
          titre: 'Au sommet',
          texte: 'Au sommet A(a ; 0) de l’hyperbole : MF = c − a et MF′ = c + a. Leur différence vaut 2a ; leur somme vaut 2c et change dès que M bouge.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Une distance est positive : si la formule donne MF′ négatif, on a utilisé la somme au lieu de la différence.',
        },
      ],
      exemple: { enonce: 'x²/9 − y²/16 = 1, MF = 10.', etapes: ['Somme : 6 − 10 = −4, impossible.', 'Différence : MF′ = 4.'] },
    },
  ],

  hypotheses: [
    { id: 'deux-a', erreurId: 'maths.coniques.bifocale-deux-a', libelle: 'tu as peut-être pris a ou 2c au lieu de 2a', sondes: ['s-deux-a'], explication: 'x-deux-a', transferts: ['t-deux-a'] },
    { id: 'somme', erreurId: 'maths.coniques.bifocale-somme-hyperbole', libelle: 'tu as peut-être utilisé la somme des distances pour une hyperbole', sondes: ['s-somme'], explication: 'x-difference', transferts: ['t-somme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ellipse',
      accompagnement: { nouveauxCas: ['v-hyperbole', 'v-ellipse'] },
      enonce: 'Pour tout point M de l’ellipse x²/a² + y²/b² = 1 (a > b), de foyers F et F′ :',
      format: { kind: 'choix', choix: ['MF + MF′ = 2a', 'MF + MF′ = a', 'MF + MF′ = 2c', '|MF − MF′| = 2a'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relation-ellipse', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-a'] }, { si: { choix: 2 }, hypotheses: ['deux-a'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le 2 : la somme vaut 2a, la longueur du grand axe.' },
        { si: { choix: 2 }, texte: '2c est la distance entre les foyers, plus petite que la somme.' },
        { si: { choix: 3 }, texte: 'La différence, c’est pour l’hyperbole. Pour l’ellipse, c’est la SOMME.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ellipse : MF + MF′ = 2a, la longueur du grand axe.',
    },
    {
      id: 'q-hyperbole',
      accompagnement: { nouveauxCas: ['v-ellipse', 'v-hyperbole'] },
      enonce: 'Pour tout point M de l’hyperbole x²/a² − y²/b² = 1, de foyers F et F′ :',
      format: { kind: 'choix', choix: ['|MF − MF′| = 2a', 'MF + MF′ = 2a', 'MF + MF′ = 2c', 'MF × MF′ = a²'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relation-hyperbole', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }, { si: { choix: 2 }, hypotheses: ['somme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La somme constante, c’est l’ellipse. L’hyperbole a une DIFFÉRENCE constante.' },
        { si: { choix: 2 }, texte: '2c est la distance focale, pas la différence des distances.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas un produit : c’est |MF − MF′| = 2a.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Hyperbole : |MF − MF′| = 2a.',
    },
    {
      id: 'q-focale',
      accompagnement: { nouveauxCas: ['v-jardinier', 'v-focale'] },
      enonce: 'Pourquoi, dans une ellipse, a-t-on toujours 2a > FF′ ?',
      format: { kind: 'choix', choix: ['Dans le triangle MFF′, MF + MF′ > FF′', 'Parce que a > b', 'Parce que les foyers sont sur l’ellipse', 'Ce n’est pas toujours vrai'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inegalite', contexte: 'triangle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'a > b ne parle pas des foyers. C’est l’inégalité triangulaire dans MFF′.' },
        { si: { choix: 2 }, texte: 'Les foyers sont à l’intérieur de l’ellipse, pas dessus.' },
        { si: { choix: 3 }, texte: 'C’est toujours vrai : dans le triangle MFF′, MF + MF′ > FF′.' },
      ],
      retourJuste: 'Oui : inégalité triangulaire.',
      retourFaux: 'MF + MF′ = 2a et, dans le triangle MFF′, MF + MF′ > FF′ = 2c.',
    },
    {
      id: 'q-jardinier',
      accompagnement: { nouveauxCas: ['v-focale', 'v-jardinier'] },
      enonce: 'Un jardinier plante deux piquets distants de 6 m et y attache une corde de 10 m. En tendant la corde avec un bâton, il trace :',
      format: { kind: 'choix', choix: ['une ellipse de grand axe 10 m', 'une ellipse de grand axe 5 m', 'un cercle de rayon 5 m', 'une hyperbole'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'construction', contexte: 'jardinier' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-a'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La longueur de la corde est MF + MF′ = 2a = 10 : le grand axe mesure 10 m.' },
        { si: { choix: 2 }, texte: 'Les deux piquets sont distincts : ce n’est pas un cercle.' },
        { si: { choix: 3 }, texte: 'La somme est constante : ellipse, pas hyperbole.' },
      ],
      retourJuste: 'Oui : MF + MF′ = 10 = 2a.',
      retourFaux: 'La somme des distances aux piquets reste 10 m : ellipse avec 2a = 10.',
    },
    {
      id: 'q-pb-somme',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-distance', 'v-pb-somme'] },
      enonce: 'Que vaut MF + MF′ ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['deux-a'] }, { si: { valeur: '8' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 2 × 5.',
      retourFaux: 'a² = 25, a = 5 : MF + MF′ = 2a = 10.',
    },
    {
      id: 'q-pb-autre',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-pb-distance', 'v-pb-autre'] },
      enonce: 'On suppose MF = 3. Que vaut MF′ ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'autre-distance', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 10 − 3.',
      retourFaux: 'MF′ = 2a − MF = 10 − 3 = 7.',
    },
    {
      id: 'q-pb-distance',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-pb-somme', 'v-pb-distance'] },
      enonce: 'Que vaut la distance focale FF′ ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'focale', contexte: 'h' } },
      retourJuste: 'Oui : c = √(9 + 16) = 5.',
      retourFaux: 'Hyperbole : c² = a² + b² = 25, c = 5, FF′ = 2c = 10.',
    },
    {
      id: 'q-pb-hyper',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-pb-autre', 'v-pb-hyper'] },
      enonce: 'On suppose MF = 10. Que vaut MF′ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'hyperbole', contexte: 'h' } },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['somme'] }, { si: { valeur: '7' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 10 − 6.',
      retourFaux: '2a = 6 et M est plus près de F′ : MF′ = MF − 2a = 4.',
    },

    // ─── Variantes ───
    {
      id: 'v-ellipse',
      accompagnement: { nouveauxCas: ['v-hyperbole', 't-deux-a'] },
      enonce: 'Dans la définition bifocale d’une ellipse, la constante MF + MF′ est égale :',
      format: { kind: 'choix', choix: ['à la longueur du grand axe', 'à la longueur du petit axe', 'à la distance entre les foyers', 'au demi-grand axe'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relation-ellipse', contexte: 'grand-axe' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['deux-a'] }, { si: { choix: 3 }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 2a.',
      retourFaux: 'MF + MF′ = 2a, la longueur du grand axe.',
    },
    {
      id: 'v-hyperbole',
      accompagnement: { nouveauxCas: ['v-ellipse', 't-somme'] },
      enonce: 'Pour une hyperbole de foyers F et F′, laquelle de ces quantités est la même pour tous ses points M ?',
      format: { kind: 'choix', choix: ['|MF − MF′|', 'MF + MF′', 'MF × MF′', 'MF'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relation-hyperbole', contexte: 'constante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : elle vaut 2a.',
      retourFaux: 'C’est la valeur absolue de la différence qui est constante.',
    },
    {
      id: 'v-focale',
      accompagnement: { nouveauxCas: ['v-jardinier', 't-somme'] },
      enonce: 'Pourquoi, dans une hyperbole, a-t-on toujours 2a < FF′ ?',
      format: { kind: 'choix', choix: ['Dans le triangle MFF′, |MF − MF′| < FF′', 'Parce que a < b', 'Parce que les foyers sont entre les sommets', 'Ce n’est pas toujours vrai'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inegalite', contexte: 'hyperbole' } },
      retourJuste: 'Oui.',
      retourFaux: 'Inégalité triangulaire : |MF − MF′| < FF′, donc 2a < 2c.',
    },
    {
      id: 'v-jardinier',
      accompagnement: { nouveauxCas: ['v-focale', 't-deux-a'] },
      enonce: 'On veut tracer au cordeau une ellipse de grand axe 8 m et de distance focale 4 m. Il faut :',
      format: { kind: 'choix', choix: ['deux piquets distants de 4 m et une corde de 8 m', 'deux piquets distants de 8 m et une corde de 4 m', 'deux piquets distants de 4 m et une corde de 4 m', 'un piquet et une corde de 4 m'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'construction', contexte: 'planifier' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : FF′ = 4, corde = 2a = 8.',
      retourFaux: 'Les piquets sont les foyers (4 m) ; la corde mesure 2a = 8 m.',
    },
    {
      id: 'v-pb-somme',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-distance', 't-deux-a'] },
      enonce: 'Que vaut MF + MF′ ?',
      format: { kind: 'nombre', attendu: '26' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '13' }, hypotheses: ['deux-a'] }, { si: { valeur: '24' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui.',
      retourFaux: 'a = 13 : MF + MF′ = 26.',
    },
    {
      id: 'v-pb-autre',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-distance', 't-somme'] },
      enonce: 'On suppose MF = 8. Que vaut MF′ ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'application', situation: { capacite: 'autre-distance', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 26 − 8.',
      retourFaux: 'MF′ = 26 − 8 = 18.',
    },
    {
      id: 'v-pb-distance',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-pb-somme', 't-somme'] },
      enonce: 'Que vaut la distance focale FF′ ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'focale', contexte: 'k' } },
      retourJuste: 'Oui.',
      retourFaux: 'c² = 16 + 9 = 25, c = 5, FF′ = 10.',
    },
    {
      id: 'v-pb-hyper',
      contexte: 'c-k',
      accompagnement: { nouveauxCas: ['v-pb-autre', 't-deux-a'] },
      enonce: 'On suppose MF = 11. Que vaut MF′ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'hyperbole', contexte: 'k' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['somme'] }, { si: { valeur: '7' }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui : 11 − 8.',
      retourFaux: '2a = 8 : MF′ = 11 − 8 = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-deux-a',
      enonce: 'Une ellipse a un grand axe de 12 cm. Pour un point M de l’ellipse, MF + MF′ vaut :',
      format: { kind: 'choix', choix: ['12 cm', '6 cm'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'somme', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-a'] }],
      retourJuste: 'Oui.',
      retourFaux: 'MF + MF′ = 2a = longueur du grand axe = 12 cm.',
    },
    {
      id: 't-somme',
      enonce: 'Pour les points M d’une hyperbole de foyers F et F′, la somme MF + MF′ :',
      format: { kind: 'choix', choix: ['change selon le point M', 'est la même pour tous les points'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'relation-hyperbole', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme'] }],
      retourJuste: 'Oui : c’est la différence qui est constante.',
      retourFaux: 'Seule |MF − MF′| est constante ; la somme grandit quand M s’éloigne.',
    },

    // ─── Sondes ───
    {
      id: 's-deux-a',
      enonce: 'Au sommet A(a ; 0) d’une ellipse, MF = a − c et MF′ = a + c. Leur somme vaut :',
      format: { kind: 'choix', choix: ['2a', 'a'], bonne: 0 },
      sonde: { hypothese: 'deux-a', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '(a − c) + (a + c) = 2a.',
    },
    {
      id: 's-somme',
      enonce: 'La définition bifocale de l’hyperbole porte sur :',
      format: { kind: 'choix', choix: ['la différence des distances aux foyers', 'la somme des distances aux foyers'], bonne: 0 },
      sonde: { hypothese: 'somme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Hyperbole : |MF − MF′| = 2a.',
    },
  ],
};
