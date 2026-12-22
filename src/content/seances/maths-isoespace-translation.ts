import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Isométries de l'espace, sous-chapitre « Translation » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Expression analytique x′ = x + a… ; aucun point invariant si →u ≠ →0 ;
 * antécédent ; composée de translations ; composée de deux réflexions de plans parallèles = translation de
 * vecteur normal, de longueur le double de la distance entre les plans.
 * Erreurs suivies : sens du vecteur (soustraire au lieu d'ajouter, ou l'inverse pour un antécédent) ; longueur d
 * au lieu de 2d pour la composée de réflexions.
 * Vérifications : src/tutor/isoespace.test.ts (images recalculées, composée de réflexions calculée).
 */

const FT: Figure = {
  description: 'Deux plans parallèles P et P′ vus par la tranche (deux droites verticales), distants de 2. M a pour image M₁ par la réflexion de plan P, puis M₁ a pour image M′ par la réflexion de plan P′. Le vecteur MM′ est perpendiculaire aux plans et mesure 4, le double de la distance entre les plans.',
  cadre: { x: [-1.5, 4.5], y: [-0.6, 2.4] },
  orthonorme: true,
  elements: [
    { k: 'droite', par: [0, 0], vers: [0, 1], nom: 'P' },
    { k: 'droite', par: [2, 0], vers: [2, 1], nom: 'P′' },
    { k: 'segment', de: [-0.6, 1.4], a: [0.6, 1.4], pointille: true, ton: 'gris' },
    { k: 'segment', de: [0.6, 1.4], a: [3.4, 1.4], pointille: true, ton: 'gris' },
    { k: 'vecteur', de: [-0.6, 0.5], a: [3.4, 0.5], nom: '→MM′', ton: 'accent' },
    { k: 'point', en: [-0.6, 1.4], nom: 'M' },
    { k: 'point', en: [0.6, 1.4], nom: 'M₁' },
    { k: 'point', en: [3.4, 1.4], nom: 'M′', ton: 'accent' },
  ],
};

export const SEANCE_MATHS_ISOESPACE_TRANSLATION: Seance = {
  id: 'seance-maths-isoespace-translation',
  titre: 'Translations de l’espace',
  subjectId: 'maths',
  objectif: 'Utiliser l’expression analytique d’une translation et reconnaître une translation comme composée de réflexions.',
  objectifs: [
    'Utiliser l’expression analytique d’une translation (image, antécédent).',
    'Composer deux translations.',
    'Reconnaître une translation comme composée de deux réflexions.',
  ],
  chapterId: 'isometries-espace',
  notions: ['isometries-espace'],
  competencyId: 'maths.isoespace.identifier',
  sousChapitre: 'maths/isometries-espace/translation',
  review: 'pending',
  variantes: {
    'q-expression': ['v-expression'],
    'q-invariant': ['v-invariant'],
    'q-composee': ['v-composee'],
    'q-reflexions': ['v-reflexions'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-z': ['v-pb-z'],
    'q-pb-antecedent': ['v-pb-antecedent'],
    'q-pb-plans': ['v-pb-plans'],
  },
  limite: 'Les figures de l’espace se tracent sur papier : ici on calcule les coordonnées.',

  deroule: [
    { kind: 'explication', id: 'e-translation' },
    { kind: 'question', id: 'q-expression' },
    { kind: 'question', id: 'q-invariant' },
    { kind: 'question', id: 'q-composee' },
    { kind: 'question', id: 'q-reflexions' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-z' },
    { kind: 'question', id: 'q-pb-antecedent' },
    { kind: 'question', id: 'q-pb-plans' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Une translation', texte: 'Dans un repère orthonormé, t est la translation de vecteur $\\vec{u}$(2 ; −1 ; 3).' },
    { id: 'c-b', titre: 'Une autre translation', texte: 'Dans un repère orthonormé, t est la translation de vecteur $\\vec{u}$(−3 ; 1 ; 2).' },
  ],

  explications: [
    {
      id: 'e-translation',
      titre: 'La translation de vecteur $\\vec{u}$',
      approches: [
        {
          titre: 'Définition, expression, réflexions',
          texte: 'M′ = t(M) signifie $\\vec{MM′}$ = $\\vec{u}$. Avec $\\vec{u}$(a ; b ; c) :\nx′ = x + a, y′ = y + b, z′ = z + c.\n\nSi $\\vec{u}$ ≠ $\\vec{0}$, aucun point n’est invariant (tout bouge du même vecteur). La composée de deux translations est la translation de vecteur somme.\n\nSi P et P′ sont parallèles, à la distance d, la réflexion de plan P suivie de celle de plan P′ est une translation : son vecteur est perpendiculaire aux plans, dirigé de P vers P′, de longueur 2d.',
          figure: FT,
        },
        {
          titre: 'Plus simplement',
          texte: 'Une translation fait glisser tout l’espace d’un même déplacement : on ajoute les mêmes nombres à chaque point. Deux miroirs parallèles font aussi glisser, du double de leur écart.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(1 ; 0 ; −2), M(3 ; 1 ; 1).', etapes: ['On ajoute a = 1 à x : 3 + 1 = 4.', 'On ajoute b = 0 à y et c = −2 à z : 1 et −1.', 'M′(4 ; 1 ; −1).'] },
    },
    {
      id: 'e-calcul',
      titre: 'Image et antécédent',
      approches: [
        {
          titre: 'Ajouter ou retrancher',
          texte: 'Pour l’image, on AJOUTE les coordonnées de $\\vec{u}$ à celles du point.\n\nPour trouver M connaissant M′ = t(M), on RETRANCHE : M = M′ − $\\vec{u}$. L’antécédent par t est l’image par la translation de vecteur −$\\vec{u}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Aller : on ajoute le vecteur. Revenir : on l’enlève.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(1 ; 0 ; −2), M′(0 ; 0 ; 0) : trouver M.', etapes: ['M′ = M + $\\vec{u}$, donc M = M′ − $\\vec{u}$.', 'M = (0 − 1 ; 0 − 0 ; 0 + 2).', 'M(−1 ; 0 ; 2). Contrôle : −1 + 1 = 0, 2 − 2 = 0.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Calculs',
          texte: 'Image : on ajoute $\\vec{u}$. Antécédent : on retranche $\\vec{u}$. Composée : vecteurs ajoutés.',
        },
        {
          titre: 'Réflexions',
          texte: 'Plans parallèles à la distance d : translation de vecteur normal, de longueur 2d, de P vers P′.',
        },
      ],
      exemple: { enonce: 'P : z = 0, puis P′ : z = 3.', etapes: ['Translation de vecteur (0 ; 0 ; 6).'] },
    },
    {
      id: 'x-sens',
      titre: 'Dans quel sens ?',
      approches: [
        {
          titre: 'Image ou antécédent',
          texte: '$\\vec{MM′}$ = $\\vec{u}$ se lit « de M vers M′ ». Pour l’image M′, on part de M et on ajoute $\\vec{u}$. Pour l’antécédent M, on part de M′ et on retranche $\\vec{u}$.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Calculer $\\vec{MM′}$ avec le résultat : on doit retrouver exactement $\\vec{u}$, et non −$\\vec{u}$.',
        },
      ],
      exemple: { enonce: '$\\vec{u}$(2 ; −1 ; 3), A(1 ; 0 ; −2).', etapes: ['A′(3 ; −1 ; 1).', '$\\vec{AA′}$ = (2 ; −1 ; 3) = $\\vec{u}$.'] },
    },
    {
      id: 'x-double',
      titre: 'Deux fois la distance',
      approches: [
        {
          titre: 'Sur la figure',
          texte: 'M est à la distance x de P : M₁ est de l’autre côté, à la distance x. Puis M′ est le symétrique de M₁ par rapport à P′. Au total, M a avancé de 2 × (distance entre P et P′), quelle que soit sa position.',
          figure: FT,
        },
        {
          titre: 'En coordonnées',
          texte: 'Réflexion de plan z = 0 : z ↦ −z. Réflexion de plan z = 2 : z ↦ 4 − z. Composée : z ↦ 4 − (−z) = z + 4.',
        },
      ],
      exemple: { enonce: 'Plans x = 0 puis x = 5.', etapes: ['x ↦ −x ↦ 10 + x.', 'Vecteur (10 ; 0 ; 0).'] },
    },
  ],

  hypotheses: [
    { id: 'sens', erreurId: 'maths.isoespace.translation-sens', libelle: 'tu as peut-être utilisé $\\vec{u}$ dans le mauvais sens', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'double', erreurId: 'maths.isoespace.reflexions-paralleles-distance', libelle: 'tu as peut-être pris la distance entre les plans au lieu du double', sondes: ['s-double'], explication: 'x-double', transferts: ['t-double'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-expression',
      accompagnement: { nouveauxCas: ['v-invariant', 'v-expression'] },
      enonce: 'L’expression analytique de la translation de vecteur $\\vec{u}$(a ; b ; c) est :',
      format: { kind: 'choix', choix: ['x′ = x + a, y′ = y + b, z′ = z + c', 'x′ = x − a, y′ = y − b, z′ = z − c', 'x′ = a − x, y′ = b − y, z′ = c − z', 'x′ = ax, y′ = by, z′ = cz'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'expression', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as retranché : ça, c’est l’antécédent. L’image ajoute u.' },
        { si: { choix: 2 }, texte: 'a − x renverse le point : c’est une symétrie, pas une translation.' },
        { si: { choix: 3 }, texte: 'Multiplier, c’est agrandir, pas faire glisser.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{MM′}$ = $\\vec{u}$ : x′ − x = a, donc x′ = x + a.',
    },
    {
      id: 'q-invariant',
      accompagnement: { nouveauxCas: ['v-expression', 'v-invariant'] },
      enonce: 'Les points invariants d’une translation de vecteur $\\vec{u}$ ≠ $\\vec{0}$ forment :',
      format: { kind: 'choix', choix: ['l’ensemble vide', 'une droite', 'un plan', 'tout l’espace'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariant', contexte: 'non-nul' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une droite de points fixes, c’est une rotation. Une translation non nulle déplace tout.' },
        { si: { choix: 2 }, texte: 'Un plan de points fixes, c’est une réflexion.' },
        { si: { choix: 3 }, texte: 'Tout l’espace fixe, c’est la translation de vecteur nul.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'M = M′ exigerait $\\vec{u}$ = $\\vec{0}$ : aucun point invariant.',
    },
    {
      id: 'q-composee',
      accompagnement: { nouveauxCas: ['v-reflexions', 'v-composee'] },
      enonce: 'La composée de la translation de vecteur $\\vec{v}$ suivie de la translation de vecteur $\\vec{u}$ est :',
      format: { kind: 'choix', choix: ['la translation de vecteur $\\vec{u}$ + $\\vec{v}$', 'la translation de vecteur $\\vec{u}$ − $\\vec{v}$', 'une rotation', 'l’identité'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'composee', contexte: 'deux-translations' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les déplacements s’ajoutent : u + v, pas u − v.' },
        { si: { choix: 2 }, texte: 'Deux glissements donnent un glissement, pas une rotation.' },
        { si: { choix: 3 }, texte: 'L’identité seulement si v = −u.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{MM′}$ = $\\vec{v}$ + $\\vec{u}$ : translation de vecteur somme.',
    },
    {
      id: 'q-reflexions',
      accompagnement: { nouveauxCas: ['v-composee', 'v-reflexions'] },
      enonce: 'P et P′ sont parallèles, à la distance d. La réflexion de plan P suivie de celle de plan P′ est une translation dont le vecteur :',
      format: { kind: 'choix', choix: ['est perpendiculaire aux plans et mesure 2d', 'est perpendiculaire aux plans et mesure d', 'est parallèle aux plans et mesure 2d', 'est nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reflexions', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['double'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La longueur est le DOUBLE de la distance entre les plans.' },
        { si: { choix: 2 }, texte: 'Le vecteur est perpendiculaire aux plans, pas parallèle.' },
        { si: { choix: 3 }, texte: 'Il est nul seulement si les plans sont confondus.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Vecteur normal, de longueur 2d.',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-plans', 'v-pb-x'] },
      enonce: 'A(1 ; 0 ; −2). Quelle est l’abscisse de son image A′ = t(A) ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : 1 + 2.',
      retourFaux: 'x′ = 1 + 2 = 3.',
    },
    {
      id: 'q-pb-z',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-z'] },
      enonce: 'A(1 ; 0 ; −2). Quelle est la cote de son image A′ = t(A) ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-z', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '-5' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : −2 + 3.',
      retourFaux: 'z′ = −2 + 3 = 1.',
    },
    {
      id: 'q-pb-antecedent',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-antecedent'] },
      enonce: 'B′(0 ; 4 ; 1) est l’image d’un point B par t. Quelle est l’abscisse de B ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'antecedent', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : 0 − 2.',
      retourFaux: 'B = B′ − $\\vec{u}$ : x = 0 − 2 = −2.',
    },
    {
      id: 'q-pb-plans',
      accompagnement: { nouveauxCas: ['v-pb-x', 'v-pb-plans'] },
      enonce: 'On applique la réflexion de plan z = 0, puis celle de plan z = 2. C’est une translation de vecteur (0 ; 0 ; k). Que vaut k ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'plans', contexte: 'z' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['double'] }],
      retourJuste: 'Oui : 2 × 2.',
      retourFaux: 'z ↦ −z ↦ 4 − (−z) = z + 4 : k = 4.',
    },

    // ─── Variantes ───
    {
      id: 'v-expression',
      accompagnement: { nouveauxCas: ['v-invariant', 't-sens'] },
      enonce: 'La translation qui envoie O sur Ω(1 ; −2 ; 4) associe à M(x ; y ; z) le point :',
      format: { kind: 'choix', choix: ['(x + 1 ; y − 2 ; z + 4)', '(x − 1 ; y + 2 ; z − 4)', '(1 − x ; −2 − y ; 4 − z)', '(x ; y ; z)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'expression', contexte: 'omega' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : $\\vec{u}$ = $\\vec{O}$Ω.',
      retourFaux: 'Le vecteur est $\\vec{O}$Ω(1 ; −2 ; 4), qu’on ajoute.',
    },
    {
      id: 'v-invariant',
      accompagnement: { nouveauxCas: ['v-expression', 't-double'] },
      enonce: 'La translation de vecteur nul est :',
      format: { kind: 'choix', choix: ['l’identité', 'une symétrie centrale', 'une réflexion', 'un demi-tour'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'invariant', contexte: 'nul' } },
      retourJuste: 'Oui : tous les points sont invariants.',
      retourFaux: '$\\vec{MM′}$ = $\\vec{0}$ : M′ = M pour tout M.',
    },
    {
      id: 'v-composee',
      accompagnement: { nouveauxCas: ['v-reflexions', 't-sens'] },
      enonce: 'La translation de vecteur $\\vec{u}$ suivie de la translation de vecteur −$\\vec{u}$ est :',
      format: { kind: 'choix', choix: ['l’identité', 'la translation de vecteur 2$\\vec{u}$', 'une symétrie centrale', 'une réflexion'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'composee', contexte: 'opposes' } },
      retourJuste: 'Oui : $\\vec{u}$ − $\\vec{u}$ = $\\vec{0}$.',
      retourFaux: 'Vecteur somme $\\vec{u}$ + (−$\\vec{u}$) = $\\vec{0}$ : identité.',
    },
    {
      id: 'v-reflexions',
      accompagnement: { nouveauxCas: ['v-composee', 't-double'] },
      enonce: 'On applique la réflexion de plan z = 0, puis celle de plan z = 3. La longueur du vecteur de la translation obtenue est :',
      format: { kind: 'choix', choix: ['6', '3', '0', '9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reflexions', contexte: 'longueur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['double'] }],
      retourJuste: 'Oui : 2 × 3.',
      retourFaux: 'Le double de la distance entre les plans : 6.',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-plans', 't-sens'] },
      enonce: 'A(2 ; 2 ; 0). Quelle est l’abscisse de son image A′ = t(A) ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : 2 − 3.',
      retourFaux: 'x′ = 2 + (−3) = −1.',
    },
    {
      id: 'v-pb-z',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-double'] },
      enonce: 'A(2 ; 2 ; 0). Quelle est la cote de son image A′ = t(A) ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'image-z', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : 0 + 2.',
      retourFaux: 'z′ = 0 + 2 = 2.',
    },
    {
      id: 'v-pb-antecedent',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-sens'] },
      enonce: 'B′(1 ; 0 ; 5) est l’image d’un point B par t. Quelle est l’abscisse de B ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'antecedent', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : 1 − (−3).',
      retourFaux: 'B = B′ − $\\vec{u}$ : x = 1 + 3 = 4.',
    },
    {
      id: 'v-pb-plans',
      accompagnement: { nouveauxCas: ['v-pb-x', 't-double'] },
      enonce: 'On applique la réflexion de plan x = 1, puis celle de plan x = 4. C’est une translation de vecteur (k ; 0 ; 0). Que vaut k ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'plans', contexte: 'x' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['double'] }],
      retourJuste: 'Oui : 2 × 3.',
      retourFaux: 'x ↦ 2 − x ↦ 8 − (2 − x) = x + 6 : k = 6.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Image de l’origine O par la translation de vecteur $\\vec{u}$(1 ; 2 ; 3) :',
      format: { kind: 'choix', choix: ['(1 ; 2 ; 3)', '(−1 ; −2 ; −3)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'image-x', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{OO′}$ = $\\vec{u}$ : O′(1 ; 2 ; 3).',
    },
    {
      id: 't-double',
      enonce: 'Réflexion de plan x = 0, puis réflexion de plan x = 5 : c’est la translation de vecteur :',
      format: { kind: 'choix', choix: ['(10 ; 0 ; 0)', '(5 ; 0 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'plans', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['double'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x ↦ −x ↦ 10 + x.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Si M′ est l’image de M par la translation de vecteur $\\vec{u}$ :',
      format: { kind: 'choix', choix: ['$\\vec{MM′}$ = $\\vec{u}$', '$\\vec{M}$′M = $\\vec{u}$'], bonne: 0 },
      sonde: { hypothese: 'sens', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '$\\vec{MM′}$ = $\\vec{u}$.',
    },
    {
      id: 's-double',
      enonce: 'Deux réflexions de plans parallèles : la longueur du vecteur de translation est … fois la distance entre les plans.',
      format: { kind: 'choix', choix: ['2', '1'], bonne: 0 },
      sonde: { hypothese: 'double', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2 fois.',
    },
  ],
};
