import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Équations différentielles, sous-chapitre « Équations linéaires du 1er ordre » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. y′ = ay (Ceᵃˣ), y′ = ay + b (Ceᵃˣ − b/a), solution constante, mise sous la forme
 * y′ = ay + b d'une équation écrite autrement.
 * Erreurs suivies : signe de la solution constante (b/a au lieu de −b/a) ; coefficient a mal lu (y′ + 2y = 6 : a = 2).
 * Vérifications : src/tutor/equadiff.test.ts.
 */

export const SEANCE_MATHS_EQUADIFF_PREMIER_ORDRE: Seance = {
  id: 'seance-maths-equadiff-premier-ordre',
  titre: 'Équations du premier ordre',
  subjectId: 'maths',
  objectif: 'Résoudre les équations y′ = ay et y′ = ay + b, après les avoir mises sous cette forme.',
  objectifs: [
    'Résoudre y′ = ay.',
    'Mettre une équation sous la forme y′ = ay + b.',
    'Résoudre y′ = ay + b avec la solution constante.',
  ],
  chapterId: 'equa-diff',
  notions: ['equa-diff'],
  competencyId: 'maths.equadiff.resoudre',
  sousChapitre: 'maths/equa-diff/equations-lineaires-1er-ordre',
  review: 'pending',
  variantes: {
    'q-sol-ay': ['v-sol-ay'],
    'q-sol-ayb': ['v-sol-ayb'],
    'q-verifier': ['v-verifier'],
    'q-constante': ['v-constante'],
    'q-particuliere': ['v-particuliere'],
    'q-ecrire': ['v-ecrire'],
    'q-pb-a': ['v-pb-a'],
    'q-pb-particuliere': ['v-pb-particuliere'],
  },
  limite: 'La résolution complète se rédige sur papier : ici on vérifie la forme, la solution constante et les solutions.',

  deroule: [
    { kind: 'explication', id: 'e-ay' },
    { kind: 'question', id: 'q-sol-ay' },
    { kind: 'question', id: 'q-verifier' },
    { kind: 'question', id: 'q-ecrire' },
    { kind: 'explication', id: 'e-ayb' },
    { kind: 'question', id: 'q-sol-ayb' },
    { kind: 'question', id: 'q-constante' },
    { kind: 'question', id: 'q-particuliere' },
    { kind: 'question', id: 'q-pb-a' },
    { kind: 'question', id: 'q-pb-particuliere' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Une équation à remettre en forme', texte: '(E) : y′ + 2y = 6, où y est une fonction dérivable sur ℝ.' },
    { id: 'c-f', titre: 'Une autre équation à remettre en forme', texte: '(F) : 2y′ − y = 4, où y est une fonction dérivable sur ℝ.' },
  ],

  explications: [
    {
      id: 'e-ay',
      titre: 'L’équation y′ = ay',
      approches: [
        {
          titre: 'Les solutions, et comment lire a',
          texte: 'Les solutions sur ℝ de y′ = ay sont les fonctions y(x) = $Ce^{ax}$, C réel.\nContrôle : $(Ce^{ax})′$ = $aCe^{ax}$ = a × y.\n\nIl faut d’abord ISOLER y′ pour lire a :\ny′ − 4y = 0 s’écrit y′ = 4y : a = 4.\ny′ + 3y = 0 s’écrit y′ = −3y : a = −3 (le signe change en passant de l’autre côté).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une fonction dont la dérivée est proportionnelle à elle-même, c’est une exponentielle. Le nombre a se retrouve dans l’exposant, et C est un nombre libre.',
        },
      ],
      exemple: { enonce: 'Résous y′ + 3y = 0.', etapes: ['On isole y′ : y′ = −3y, donc a = −3.', 'Solutions : y(x) = $Ce^{−3x}$, C réel.', 'Contrôle : y′ = −3$Ce^{−3x}$ = −3y.'] },
    },
    {
      id: 'e-ayb',
      titre: 'L’équation y′ = ay + b',
      approches: [
        {
          titre: 'La solution constante, puis toutes les solutions',
          texte: 'D’abord, une solution constante y = k : alors y′ = 0, donc 0 = ak + b, d’où k = $−\\frac{b}{a}$ (a ≠ 0).\n\nEnsuite, toutes les solutions : la solution constante plus les solutions de y′ = ay :\ny(x) = $Ce^{ax} − \\frac{b}{a}$, C réel.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On cherche d’abord le nombre qui « tient tout seul » (dérivée nulle). Puis on lui ajoute la famille des exponentielles $Ce^{ax}$.',
        },
      ],
      exemple: { enonce: 'Résous y′ = 3y − 6.', etapes: ['On lit a = 3 et b = −6.', 'Solution constante : 0 = 3k − 6, donc k = 2.', 'Solutions : y(x) = $Ce^{3x}$ + 2, C réel.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Méthode',
          texte: '1. Isoler y′ : y′ = ay + b.\n2. Solution constante : $−\\frac{b}{a}$.\n3. Solutions : $Ce^{ax} − \\frac{b}{a}$.',
        },
        {
          titre: 'Contrôle',
          texte: 'Remplacer la solution constante dans l’équation : y′ = 0 doit donner 0 = ak + b.',
        },
      ],
      exemple: { enonce: 'y′ + 2y = 6.', etapes: ['y′ = −2y + 6.', 'k = 3.', 'y(x) = $Ce^{−2x}$ + 3.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe de la solution constante',
      approches: [
        {
          titre: 'Refaire le calcul',
          texte: 'Avec y = k : 0 = ak + b, donc ak = −b et k = $−\\frac{b}{a}$. Le signe « moins » vient de ce passage.\n\ny′ = 4y − 12 : k = $−\\frac{−12}{4}$ = 3.',
        },
        {
          titre: 'Vérifier en remplaçant',
          texte: 'k = 3 dans y′ = 4y − 12 : 0 = 12 − 12. Juste. Avec k = −3 : 0 = −12 − 12 = −24. Faux.',
        },
      ],
      exemple: { enonce: 'y′ = −2y + 5.', etapes: ['0 = −2k + 5.', 'k = $\\frac{5}{2}$.'] },
    },
    {
      id: 'x-forme',
      titre: 'Isoler y′ avant de lire a',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Dans y′ + 2y = 6, le « + 2 » est à gauche. En isolant y′ : y′ = −2y + 6. Donc a = −2, pas 2.\n\nDe même, 2y′ − y = 4 donne y′ = $\\frac{1}{2}$y + 2 : il faut aussi diviser par 2.',
        },
        {
          titre: 'Les conséquences',
          texte: 'Avec a = 2 au lieu de −2, on écrirait $Ce^{2x}$ au lieu de $Ce^{−2x}$ : des solutions qui explosent au lieu de tendre vers 3.',
        },
      ],
      exemple: { enonce: 'y′ + 5y = 10.', etapes: ['y′ = −5y + 10.', 'a = −5, b = 10.'] },
    },
  ],

  hypotheses: [
    { id: 'signe', erreurId: 'maths.equa-diff.constante-signe', libelle: 'tu as peut-être pris b sur a au lieu de moins b sur a pour la solution constante', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'forme', erreurId: 'maths.equa-diff.a-mal-lu', libelle: 'tu as peut-être lu le coefficient a sans isoler y prime', sondes: ['s-forme'], explication: 'x-forme', transferts: ['t-forme'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-sol-ay',
      accompagnement: { nouveauxCas: ['v-verifier', 'v-sol-ay'] },
      enonce: 'Les solutions sur ℝ de y′ = ay (a réel) sont les fonctions :',
      format: { kind: 'choix', choix: ['x ↦ $Ce^{ax}$, C réel', 'x ↦ $e^{ax}$ + C, C réel', 'x ↦ $aCe^{x}$, C réel', 'x ↦ Cax, C réel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'solutions-ay', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as ajouté C : la constante MULTIPLIE l’exponentielle. ($e^{ax}$ + C)′ = a$e^{ax}$, qui n’est pas a × y.' },
        { si: { choix: 2 }, texte: 'Le a doit être dans l’exposant : (aC$e^{x}$)′ = aC$e^{x}$, ce qui donne y′ = y, pas ay.' },
        { si: { choix: 3 }, texte: '(Cax)′ = Ca, qui n’est pas a × Cax.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$(Ce^{ax})′$ = a × $Ce^{ax}$ : ce sont les fonctions $Ce^{ax}$.',
    },
    {
      id: 'q-verifier',
      accompagnement: { nouveauxCas: ['v-sol-ay', 'v-verifier'] },
      enonce: 'Laquelle de ces fonctions est solution de y′ = −3y ?',
      format: { kind: 'choix', choix: ['$5e^{−3x}$', '$e^{3x}$', '$−3e^{x}$', '$e^{−3x}$ + 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'verifier', contexte: 'moins-trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['forme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '($e^{3x}$)′ = 3$e^{3x}$ : c’est y′ = 3y, mauvais signe.' },
        { si: { choix: 2 }, texte: '(−3$e^{x}$)′ = −3$e^{x}$ = y, donc y′ = y, pas −3y.' },
        { si: { choix: 3 }, texte: 'Le +1 gêne : y′ = −3$e^{−3x}$, mais −3y = −3$e^{−3x}$ − 3.' },
      ],
      retourJuste: 'Oui : sa dérivée vaut $−15e^{−3x}$ = −3 × $5e^{−3x}$.',
      retourFaux: 'On dérive et on compare : $(5e^{−3x})′$ = $−15e^{−3x}$ = −3 × $5e^{−3x}$.',
    },
    {
      id: 'q-ecrire',
      accompagnement: { nouveauxCas: ['v-sol-ay', 'v-ecrire'] },
      enonce: 'Les solutions de y′ − 4y = 0 sont :',
      format: { kind: 'choix', choix: ['$Ce^{4x}$', '$Ce^{−4x}$', '4C', '$Ce^{x}$ − 4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-ay', contexte: 'quatre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['forme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as gardé le signe moins : en isolant y′, y′ = 4y, donc a = 4.' },
        { si: { choix: 2 }, texte: '4C est une constante : sa dérivée est 0, pas 4 × 4C.' },
        { si: { choix: 3 }, texte: 'Le 4 doit être dans l’exposant : y = $Ce^{4x}$.' },
      ],
      retourJuste: 'Oui : y′ = 4y.',
      retourFaux: 'y′ − 4y = 0 s’écrit y′ = 4y : a = 4.',
    },
    {
      id: 'q-sol-ayb',
      accompagnement: { nouveauxCas: ['v-ecrire', 'v-sol-ayb'] },
      enonce: 'Pour a ≠ 0, les solutions de y′ = ay + b sont :',
      format: { kind: 'choix', choix: ['$Ce^{ax} − \\frac{b}{a}$', '$Ce^{ax} + \\frac{b}{a}$', '$Ce^{ax}$ + b', '$Ce^{bx} − a$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'solutions-ayb', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le signe moins : 0 = ak + b donne k = −b/a.' },
        { si: { choix: 2 }, texte: 'La constante n’est pas b mais −b/a : il faut 0 = ak + b.' },
        { si: { choix: 3 }, texte: 'Tu as échangé a et b : l’exposant est ax.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La solution constante est $−\\frac{b}{a}$ : y = $Ce^{ax} − \\frac{b}{a}$.',
    },
    {
      id: 'q-constante',
      accompagnement: { nouveauxCas: ['v-sol-ayb', 'v-constante'] },
      enonce: 'Pourquoi la fonction constante y = k est-elle solution de y′ = ay + b quand k = $−\\frac{b}{a}$ ?',
      format: { kind: 'choix', choix: ['Parce que y′ = 0, et 0 = ak + b donne k = $−\\frac{b}{a}$', 'Parce qu’une constante est toujours solution', 'Parce que k = $\\frac{b}{a}$ annule y′', 'Parce que $e^{0}$ = 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constante', contexte: 'justifier' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une constante n’est pas toujours solution : il faut 0 = ak + b, ce qui fixe k.' },
        { si: { choix: 2 }, texte: 'Une constante a toujours y′ = 0. C’est l’équation 0 = ak + b qui donne k = −b/a.' },
        { si: { choix: 3 }, texte: 'L’exponentielle n’intervient pas : on cherche une constante, dont la dérivée est 0.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une constante a une dérivée nulle : 0 = ak + b, donc k = $−\\frac{b}{a}$.',
    },
    {
      id: 'q-particuliere',
      accompagnement: { nouveauxCas: ['v-constante', 'v-particuliere'] },
      enonce: 'Quelle est la solution constante de y′ = 3y − 6 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'trois' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 0 = 6 − 6.',
      retourFaux: '0 = 3k − 6 donne k = 2.',
    },
    {
      id: 'q-pb-a',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-particuliere', 'v-pb-a'] },
      enonce: 'Écrite sous la forme y′ = ay + b, quelle est la valeur de a ?',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-a', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['forme'] }],
      retourJuste: 'Oui : y′ = −2y + 6.',
      retourFaux: 'On isole y′ : y′ = −2y + 6, donc a = −2.',
    },
    {
      id: 'q-pb-particuliere',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-constante', 't-forme'] },
      enonce: 'Quelle est la solution constante de (E) ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'e' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['signe', 'forme'] }],
      retourJuste: 'Oui : 0 + 2 × 3 = 6.',
      retourFaux: 'y = k : 2k = 6, k = 3. Les solutions sont $Ce^{−2x}$ + 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-sol-ay',
      accompagnement: { nouveauxCas: ['v-verifier', 't-signe'] },
      enonce: 'Les solutions sur ℝ de y′ = −y sont :',
      format: { kind: 'choix', choix: ['$Ce^{−x}$, C réel', '$Ce^{x}$, C réel', '−Cx, C réel', '$e^{−x}$ + C, C réel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'solutions-ay', contexte: 'moins-un' } },
      retourJuste: 'Oui.',
      retourFaux: 'a = −1 : y = $Ce^{−x}$.',
    },
    {
      id: 'v-verifier',
      accompagnement: { nouveauxCas: ['v-sol-ay', 't-forme'] },
      enonce: 'Laquelle de ces fonctions est solution de y′ = $\\frac{1}{2}$y ?',
      format: { kind: 'choix', choix: ['$7e^{x/2}$', '$e^{2x}$', '$\\frac{1}{2}e^{x}$', '$e^{x/2}$ − 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'verifier', contexte: 'demi' } },
      retourJuste: 'Oui.',
      retourFaux: '$(7e^{x/2})′$ = $\\frac{7}{2}e^{x/2}$ = $\\frac{1}{2}$ × $7e^{x/2}$.',
    },
    {
      id: 'v-ecrire',
      accompagnement: { nouveauxCas: ['v-sol-ay', 't-signe'] },
      enonce: 'Les solutions de y′ + 3y = 0 sont :',
      format: { kind: 'choix', choix: ['$Ce^{−3x}$', '$Ce^{3x}$', '−3C', '$Ce^{x}$ + 3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-ay', contexte: 'trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['forme'] }],
      retourJuste: 'Oui : y′ = −3y.',
      retourFaux: 'y′ + 3y = 0 s’écrit y′ = −3y : a = −3.',
    },
    {
      id: 'v-sol-ayb',
      accompagnement: { nouveauxCas: ['v-ecrire', 't-forme'] },
      enonce: 'Les solutions de y′ = 2y + 8 sont :',
      format: { kind: 'choix', choix: ['$Ce^{2x}$ − 4', '$Ce^{2x}$ + 4', '$Ce^{2x}$ + 8', '$Ce^{8x}$ − 2'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'solutions-ayb', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : $−\\frac{8}{2}$ = −4.',
      retourFaux: 'k = $−\\frac{8}{2}$ = −4.',
    },
    {
      id: 'v-constante',
      accompagnement: { nouveauxCas: ['v-sol-ayb', 't-signe'] },
      enonce: 'On cherche une solution constante y = k de y′ = −5y + 10. Quelle égalité doit vérifier k ?',
      format: { kind: 'choix', choix: ['0 = −5k + 10', 'k = −5k + 10', '0 = 5k + 10', 'k′ = −5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constante', contexte: 'egalite' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : y′ = 0, d’où k = 2.',
      retourFaux: 'La dérivée d’une constante est nulle : 0 = −5k + 10.',
    },
    {
      id: 'v-particuliere',
      accompagnement: { nouveauxCas: ['v-constante', 't-forme'] },
      enonce: 'Quelle est la solution constante de y′ = −2y + 5 ?',
      format: { kind: 'nombre', attendu: '5/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'moins-deux' } },
      diagnostics: [{ si: { valeur: '-5/2' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: '0 = −2k + 5 donne k = $\\frac{5}{2}$.',
    },
    {
      id: 'v-pb-a',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-particuliere', 't-signe'] },
      enonce: 'Écrite sous la forme y′ = ay + b, quelle est la valeur de a ?',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-a', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '-1/2' }, hypotheses: ['forme'] }, { si: { valeur: '1' }, hypotheses: ['forme'] }],
      retourJuste: 'Oui : y′ = $\\frac{1}{2}$y + 2.',
      retourFaux: '2y′ = y + 4, donc y′ = $\\frac{1}{2}$y + 2 : a = $\\frac{1}{2}$.',
    },
    {
      id: 'v-pb-particuliere',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-constante', 't-forme'] },
      enonce: 'Quelle est la solution constante de (F) ?',
      format: { kind: 'nombre', attendu: '-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['signe', 'forme'] }],
      retourJuste: 'Oui : 0 − (−4) = 4.',
      retourFaux: 'y = k : −k = 4, k = −4.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'Quelle est la solution constante de y′ = 4y − 12 ?',
      format: { kind: 'choix', choix: ['3', '−3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 0 = 12 − 12.',
      retourFaux: '0 = 4k − 12 : k = 3.',
    },
    {
      id: 't-forme',
      enonce: 'L’équation y′ + 5y = 10 s’écrit y′ = ay + b avec :',
      format: { kind: 'choix', choix: ['a = −5', 'a = 5'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-a', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['forme'] }],
      retourJuste: 'Oui : y′ = −5y + 10.',
      retourFaux: 'y′ = −5y + 10 : a = −5.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'La constante k = −2 est-elle solution de y′ = y + 2 ?',
      format: { kind: 'choix', choix: ['Oui : 0 = −2 + 2', 'Non'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : k = $−\\frac{b}{a}$ = −2.',
      retourFaux: 'y′ = 0 et y + 2 = 0 : oui.',
    },
    {
      id: 's-forme',
      enonce: 'y′ + 2y = 6 s’écrit :',
      format: { kind: 'choix', choix: ['y′ = −2y + 6', 'y′ = 2y + 6'], bonne: 0 },
      sonde: { hypothese: 'forme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On passe 2y à droite : y′ = −2y + 6.',
    },
  ],
};
