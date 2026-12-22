import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Argument » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. L'argument est un ANGLE, défini à 2π près ; on le trouve par cos θ = a/|z|
 * et sin θ = b/|z| en regardant le quadrant, et l'argument d'un produit est la SOMME des arguments.
 * Les réponses sont demandées dans ]−π ; π] (argument principal) pour qu'une seule valeur soit juste.
 * Vérifications : src/tutor/complexes.test.ts (arguments recalculés par atan2).
 */

export const SEANCE_MATHS_CPLX_ARGUMENT: Seance = {
  id: 'seance-maths-cplx-argument',
  titre: 'L’argument d’un nombre complexe',
  subjectId: 'maths',
  objectif: 'Trouver un argument d’un nombre complexe non nul en tenant compte du quadrant, et calculer l’argument d’un produit.',
  objectifs: [
    'Savoir ce qu’est un argument (un angle).',
    'Le trouver avec cos θ et sin θ, en regardant le quadrant.',
    'Calculer l’argument d’un produit, d’un quotient, d’une puissance.',
  ],
  chapterId: 'complexes',
  notions: ['forme-exponentielle'],
  competencyId: 'maths.complexes.forme',
  sousChapitre: 'maths/complexes/argument',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-formules': ['v-formules'],
    'q-lecture': ['v-lecture'],
    'q-calcul': ['v-calcul'],
    'q-produit': ['v-produit'],
    'q-pb-quadrant': ['v-pb-quadrant'],
    'q-pb-argument': ['v-pb-argument'],
  },
  limite: 'Les réponses attendues sont dans ]−π ; π] ; sur papier, toute mesure à 2π près est juste.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-formules' },
    { kind: 'question', id: 'q-lecture' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-produit' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'question', id: 'q-pb-quadrant' },
    { kind: 'question', id: 'q-pb-argument' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-z', titre: 'Le nombre z', texte: 'On pose z = −√3 + i. Son module vaut |z| = $\\sqrt{3 + 1}$ = 2.' },
    { id: 'c-w', titre: 'Le nombre w', texte: 'On pose w = −1 − i. Son module vaut |w| = √2.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'L’argument est un angle',
      approches: [
        {
          titre: 'La définition, et comment le trouver',
          texte: 'Si M a pour affixe z ≠ 0, un argument de z est une mesure de l’angle orienté ($\\vec{u}$, $\\vec{OM}$). Il est défini à 2π près.\nExemples : arg(i) = π/2 ; arg(−3) = π ; arg(2) = 0.\n\nPour le trouver, avec z = a + ib et θ = arg z :\ncos θ = a / |z| et sin θ = b / |z|.\nIl faut les DEUX : le cosinus seul laisse deux angles possibles (θ et −θ).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le module dit à quelle distance est le point ; l’argument dit dans quelle direction, en tournant depuis l’axe des réels.\n\nUn point sur l’axe réel à droite : angle 0. En haut sur l’axe vertical : π/2. À gauche : π.',
        },
      ],
      exemple: { enonce: 'Argument de 1 + i.', etapes: ['|1 + i| = √2.', 'cos θ = 1/√2 = √2/2 et sin θ = √2/2.', 'L’angle dont le cosinus et le sinus valent √2/2 est π/4.', 'arg(1 + i) = π/4 (2π).'] },
    },
    {
      id: 'e-calculer',
      titre: 'Trouver le bon angle',
      approches: [
        {
          titre: 'Regarder le quadrant',
          texte: 'Pour −1 + i : |z| = √2, cos θ = −√2/2 et sin θ = √2/2.\nLe point est en haut à gauche (a < 0, b > 0) : θ est entre π/2 et π. C’est θ = 3π/4.\n\nPiège : la calculatrice donne arctan(b/a) = arctan(−1) = −π/4, qui est en bas à droite. C’est l’angle du point opposé. Toujours vérifier le quadrant avec les signes de a et b.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Place d’abord le point : quel quart du plan ? Ça te dit entre quelles valeurs est l’angle. Puis cherche l’angle connu (π/6, π/4, π/3…) qui va dans ce quart.',
        },
      ],
      exemple: { enonce: 'Argument de −√3 − i.', etapes: ['|z| = $\\sqrt{3 + 1}$ = 2.', 'cos θ = −√3/2 et sin θ = −1/2 : le point est en bas à gauche.', 'L’angle de ce quart avec ces valeurs est −5π/6.'] },
    },
    {
      id: 'e-produit',
      titre: 'Argument d’un produit',
      approches: [
        {
          titre: 'Les arguments s’ajoutent',
          texte: 'arg(z·z′) = arg z + arg z′ ;\narg(z/z′) = arg z − arg z′ ;\narg(zⁿ) = n·arg z ;\narg(z̄) = −arg z.\nTout cela à 2π près.\n\nPourquoi : multiplier deux complexes, c’est enchaîner deux rotations, et les angles s’ajoutent.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Multiplier par z, c’est tourner de l’angle de z. Tourner de π/3 puis de π/4, c’est tourner de π/3 + π/4.',
        },
      ],
      exemple: { enonce: 'arg z = π/3 et arg z′ = π/4 : arg(z·z′) ?', etapes: ['Les arguments s’ajoutent : π/3 + π/4.', 'Même dénominateur : 4π/12 + 3π/12 = 7π/12.', 'arg(z·z′) = 7π/12 (2π).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: '1. Calculer |z|. 2. Calculer cos θ = a/|z| et sin θ = b/|z|. 3. Reconnaître un angle connu en tenant compte des signes.\n\nSigne de a et de b : quadrant ; θ dans ]−π ; π] si on veut une seule valeur.',
        },
        {
          titre: 'Les règles',
          texte: 'arg(z·z′) = arg z + arg z′, arg(z/z′) = arg z − arg z′, arg(zⁿ) = n·arg z, arg(z̄) = −arg z, tous à 2π près.',
        },
      ],
      exemple: { enonce: 'Argument de −2i.', etapes: ['a = 0, b = −2 : le point est sur l’axe vertical, en bas.', 'arg(−2i) = −π/2 (2π).'] },
    },
    {
      id: 'x-quadrant',
      titre: 'arctan(b/a) ne suffit pas',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'arctan donne un angle entre −π/2 et π/2 : il ne voit que les points à droite (a > 0). Pour a < 0, il faut ajouter ou retirer π.\n\n−1 + i et 1 − i ont le même b/a = −1, mais des arguments 3π/4 et −π/4.',
        },
        {
          titre: 'La bonne méthode',
          texte: 'Utiliser cos θ et sin θ ensemble et vérifier sur un petit dessin où est le point.',
        },
      ],
      exemple: { enonce: 'Argument de −4.', etapes: ['Le point est sur l’axe réel, à gauche de O.', 'arg(−4) = π (arctan(0) = 0 serait faux).'] },
    },
    {
      id: 'x-produit',
      titre: 'Les arguments s’ajoutent',
      approches: [
        {
          titre: 'La règle',
          texte: 'Multiplier par z′ fait TOURNER d’un angle arg z′. Les rotations s’enchaînent : les angles s’ajoutent.\n\narg(z·z′) = arg z + arg z′, pas arg z × arg z′.',
        },
        {
          titre: 'Un exemple',
          texte: 'i × i = −1 : arg i = π/2 et π/2 + π/2 = π = arg(−1). Le produit (π/2)² = π²/4 n’est même pas un angle utile.',
        },
      ],
      exemple: { enonce: 'arg z = π/6 et arg z′ = 2π/3 : arg(z·z′) ?', etapes: ['π/6 + 4π/6 = 5π/6.'] },
    },
  ],

  hypotheses: [
    { id: 'quadrant', erreurId: 'maths.complexes.argument-quadrant', libelle: 'tu as peut-être pris arctan(b/a) sans regarder dans quel quadrant est le point', sondes: ['s-quadrant'], explication: 'x-quadrant', transferts: ['t-quadrant'] },
    { id: 'produit', erreurId: 'maths.complexes.argument-produit-multiplie', libelle: 'tu as peut-être multiplié les arguments au lieu de les ajouter', sondes: ['s-produit'], explication: 'x-produit', transferts: ['t-produit'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-formules', 'v-definition'] },
      enonce: 'M a pour affixe z ≠ 0. Un argument de z est une mesure de :',
      format: { kind: 'choix', choix: ['l’angle orienté ($\\vec{u}$, $\\vec{OM}$)', 'la longueur OM', 'l’angle orienté ($\\vec{OM}$, $\\vec{v}$)', 'la pente de la droite (OM)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-argument', contexte: 'angle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi la longueur OM : c’est le module. L’argument est un angle.' },
        { si: { choix: 2 }, texte: 'Tu as choisi l’angle avec $\\vec{v}$ : on part de l’axe des réels, $\\vec{u}$, et on va vers $\\vec{OM}$.' },
        { si: { choix: 3 }, texte: 'Tu as choisi la pente : la pente ne distingue pas un point de son opposé. L’argument, si.' },
      ],
      retourJuste: 'Oui : l’angle depuis l’axe des réels jusqu’à $\\vec{OM}$.',
      retourFaux: 'arg z mesure l’angle orienté ($\\vec{u}$, $\\vec{OM}$), à 2π près. La longueur OM est le module.',
    },
    {
      id: 'q-formules',
      accompagnement: { nouveauxCas: ['v-lecture', 'v-formules'] },
      enonce: 'z = a + ib ≠ 0 et θ = arg z. Quelles relations permettent de trouver θ ?',
      format: { kind: 'choix', choix: ['cos θ = a/|z| et sin θ = b/|z|', 'θ = arctan(b/a), toujours', 'cos θ = b/|z| et sin θ = a/|z|', 'θ = a/b'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formules-argument', contexte: 'cos-sin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quadrant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi arctan(b/a), toujours : ça se trompe de quadrant quand a < 0. Pour −1 + i, ça donne −π/4 au lieu de 3π/4.' },
        { si: { choix: 2 }, texte: 'Tu as inversé : le cosinus va avec la partie réelle a (horizontale), le sinus avec b (verticale).' },
        { si: { choix: 3 }, texte: 'Tu as choisi a/b : ce n’est pas un angle. On passe par cos θ et sin θ.' },
      ],
      retourJuste: 'Oui : les deux ensemble fixent l’angle.',
      retourFaux: 'cos θ = a/|z| et sin θ = b/|z|. arctan(b/a) ne donne le bon angle que si a > 0.',
    },
    {
      id: 'q-lecture',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-lecture'] },
      enonce: 'Quel est un argument de z = −3 ?',
      format: { kind: 'choix', choix: ['π', '0', '−3', 'π/2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-argument', contexte: '-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quadrant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 0 : c’est l’angle des réels POSITIFS. −3 est à gauche de O, angle π.' },
        { si: { choix: 2 }, texte: 'Tu as choisi −3 : c’est le nombre lui-même, pas un angle. Son module est 3, son argument π.' },
        { si: { choix: 3 }, texte: 'Tu as choisi π/2 : c’est la direction du haut (axe imaginaire). −3 est à gauche.' },
      ],
      retourJuste: 'Oui : le point est sur l’axe réel, à gauche de O.',
      retourFaux: 'Le point (−3 ; 0) est à gauche de O : l’angle depuis $\\vec{u}$ est un demi-tour, π. L’argument n’est pas un nombre de l’axe.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-produit', 'v-calcul'] },
      enonce: 'Donne l’argument de z = −1 + i qui appartient à ]−π ; π] (écris par exemple 2π/3).',
      format: { kind: 'expression', attendu: '3π/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-argument', contexte: '-1+i' } },
      diagnostics: [{ si: { valeur: '-π/4' }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui : cos θ = −√2/2 et sin θ = √2/2.',
      retourFaux: '|z| = √2, cos θ = −√2/2, sin θ = √2/2 : point en haut à gauche, θ = 3π/4.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-pb-quadrant', 'v-produit'] },
      enonce: 'arg z = π/3 et arg z′ = π/4. Donne l’argument de z·z′ qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '7π/12' },
      evaluation: { niveau: 'application', situation: { capacite: 'argument-produit', contexte: 'pi/3,pi/4' } },
      diagnostics: [{ si: { valeur: 'π^2/12' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : π/3 + π/4 = 7π/12.',
      retourFaux: 'arg(z·z′) = arg z + arg z′ = 4π/12 + 3π/12 = 7π/12.',
    },
    {
      id: 'q-pb-quadrant',
      contexte: 'c-z',
      accompagnement: { nouveauxCas: ['v-pb-argument', 'v-pb-quadrant'] },
      enonce: 'Où se trouve le point d’affixe z, et dans quel intervalle est son argument principal θ ?',
      format: { kind: 'choix', choix: ['En haut à gauche : π/2 < θ < π', 'En haut à droite : 0 < θ < π/2', 'En bas à gauche : −π < θ < −π/2', 'En bas à droite : −π/2 < θ < 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'quadrant', contexte: 'z' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui : partie réelle négative, partie imaginaire positive.',
      retourFaux: 'a = −√3 < 0 et b = 1 > 0 : le point est en haut à gauche, θ est entre π/2 et π.',
    },
    {
      id: 'q-pb-argument',
      contexte: 'c-z',
      accompagnement: { nouveauxCas: ['v-produit', 't-quadrant'] },
      enonce: 'Donne l’argument de z qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '5π/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-argument', contexte: 'z' } },
      diagnostics: [{ si: { valeur: '-π/6' }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui : cos θ = −√3/2 et sin θ = 1/2.',
      retourFaux: 'cos θ = −√3/2 et sin θ = 1/2 : θ = 5π/6. (arctan(1/(−√3)) = −π/6 donne le point opposé.)',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-lecture', 't-quadrant'] },
      enonce: 'L’argument d’un nombre complexe non nul est défini :',
      format: { kind: 'choix', choix: ['à 2π près', 'de façon unique', 'à π près', 'seulement si z est réel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-argument', contexte: 'modulo' } },
      retourJuste: 'Oui : on écrit arg z = θ (2π).',
      retourFaux: 'Un tour complet ne change pas le point : arg z est défini à 2π près.',
    },
    {
      id: 'v-formules',
      accompagnement: { nouveauxCas: ['v-calcul', 't-produit'] },
      enonce: 'Quelle règle est vraie pour z et z′ non nuls ?',
      format: { kind: 'choix', choix: ['arg(z / z′) = arg z − arg z′ (2π)', 'arg(z / z′) = arg z / arg z′', 'arg(z + z′) = arg z + arg z′ (2π)', 'arg(z̄) = arg z'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formules-argument', contexte: 'quotient' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }],
      retourJuste: 'Oui.',
      retourFaux: 'arg(z/z′) = arg z − arg z′. Pas de règle pour la somme ; arg(z̄) = −arg z.',
    },
    {
      id: 'v-lecture',
      accompagnement: { nouveauxCas: ['v-calcul', 't-quadrant'] },
      enonce: 'Quel est un argument de z = −2i ?',
      format: { kind: 'choix', choix: ['−π/2', 'π/2', '−2', 'π'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-argument', contexte: '-2i' } },
      retourJuste: 'Oui : le point est sur l’axe vertical, en bas.',
      retourFaux: 'Le point (0 ; −2) est sous O : l’angle depuis $\\vec{u}$ est −π/2.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-produit', 't-quadrant'] },
      enonce: 'Donne l’argument de z = −1 − i√3 qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '-2π/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-argument', contexte: '-1-i√3' } },
      diagnostics: [{ si: { valeur: 'π/3' }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui : cos θ = −1/2 et sin θ = −√3/2.',
      retourFaux: '|z| = 2, cos θ = −1/2, sin θ = −√3/2 : en bas à gauche, θ = −2π/3.',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-pb-quadrant', 't-produit'] },
      enonce: 'arg z = π/6 et arg z′ = 2π/3. Donne l’argument de z·z′ qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '5π/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'argument-produit', contexte: 'pi/6,2pi/3' } },
      diagnostics: [{ si: { valeur: 'π^2/9' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : π/6 + 4π/6 = 5π/6.',
      retourFaux: 'arg(z·z′) = π/6 + 2π/3 = π/6 + 4π/6 = 5π/6.',
    },
    {
      id: 'v-pb-quadrant',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-pb-argument', 't-quadrant'] },
      enonce: 'Où se trouve le point d’affixe w, et dans quel intervalle est son argument principal θ ?',
      format: { kind: 'choix', choix: ['En bas à gauche : −π < θ < −π/2', 'En haut à droite : 0 < θ < π/2', 'En haut à gauche : π/2 < θ < π', 'En bas à droite : −π/2 < θ < 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'quadrant', contexte: 'w' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'a = −1 < 0 et b = −1 < 0 : en bas à gauche, θ entre −π et −π/2.',
    },
    {
      id: 'v-pb-argument',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-produit', 't-quadrant'] },
      enonce: 'Donne l’argument de w qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '-3π/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-argument', contexte: 'w' } },
      diagnostics: [{ si: { valeur: 'π/4' }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui : cos θ = sin θ = −√2/2.',
      retourFaux: 'cos θ = −√2/2 et sin θ = −√2/2 : θ = −3π/4. (arctan(1) = π/4 donne le point opposé.)',
    },

    // ─── Transferts ───
    {
      id: 't-quadrant',
      enonce: 'Donne l’argument de z = −4 qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: 'π' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-argument', contexte: '-4' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['quadrant'] }],
      retourJuste: 'Oui.',
      retourFaux: '−4 est sur l’axe réel, à gauche de O : θ = π. arctan(0/(−4)) = 0 serait l’argument de 4.',
    },
    {
      id: 't-produit',
      enonce: 'arg z = π/2 et arg z′ = π/3. Donne l’argument de z·z′ qui appartient à ]−π ; π].',
      format: { kind: 'expression', attendu: '5π/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'argument-produit', contexte: 'pi/2,pi/3' } },
      diagnostics: [{ si: { valeur: 'π^2/6' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : π/2 + π/3 = 5π/6.',
      retourFaux: 'Les arguments s’ajoutent : 3π/6 + 2π/6 = 5π/6.',
    },

    // ─── Sondes ───
    {
      id: 's-quadrant',
      enonce: 'Pour z = −1 + i, arctan(b/a) = arctan(−1) = −π/4. Est-ce un argument de z ?',
      format: { kind: 'choix', choix: ['Non : le point est en haut à gauche, θ = 3π/4', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'quadrant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '−π/4 est l’argument de 1 − i, le point opposé. Pour −1 + i, θ = 3π/4.',
    },
    {
      id: 's-produit',
      enonce: 'arg(z·z′) est égal à :',
      format: { kind: 'choix', choix: ['arg z + arg z′ (2π)', 'arg z × arg z′'], bonne: 0 },
      sonde: { hypothese: 'produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les arguments s’ajoutent : arg(z·z′) = arg z + arg z′ (2π).',
    },
  ],
};
