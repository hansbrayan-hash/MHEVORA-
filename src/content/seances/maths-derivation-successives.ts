import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Dérivation, sous-chapitre « Dérivées successives » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Le cours n’évoque les dérivées successives qu’à travers f″ (convexité,
 * inflexion) : la séance définit f″ et f⁽ⁿ⁾, fait calculer des dérivées secondes et n-ièmes (polynômes,
 * exponentielles, sinus), et relie le signe de f″ à la convexité et aux points d’inflexion. Cours à compléter.
 * Erreurs suivies : chercher les points d’inflexion avec f′ au lieu de f″ ; oublier que le coefficient se
 * multiplie à chaque dérivation (e^(ax)).
 * Vérifications : src/tutor/derivation.test.ts.
 */

export const SEANCE_MATHS_DERIVATION_SUCCESSIVES: Seance = {
  id: 'seance-maths-derivation-successives',
  titre: 'Les dérivées successives',
  subjectId: 'maths',
  objectif: 'Calculer des dérivées secondes et n-ièmes, et utiliser le signe de f″ pour la convexité et les points d’inflexion.',
  objectifs: [
    'Calculer une dérivée seconde, puis n-ième.',
    'Repérer les motifs qui se répètent (e^{ax}, sin).',
    'Utiliser le signe de f″ : convexité et point d’inflexion.',
  ],
  chapterId: 'derivation',
  notions: ['derivee'],
  competencyId: 'maths.derivation.calcul',
  sousChapitre: 'maths/derivation/derivees-successives',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-convexe': ['v-convexe'],
    'q-inflexion': ['v-inflexion'],
    'q-cycle': ['v-cycle'],
    'q-seconde': ['v-seconde'],
    'q-nieme': ['v-nieme'],
    'q-pb-seconde': ['v-pb-seconde'],
    'q-pb-compter': ['v-pb-compter'],
  },
  limite: 'Les formules générales de f⁽ⁿ⁾ se conjecturent ici sur quelques dérivées ; leur démonstration par récurrence se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-seconde' },
    { kind: 'question', id: 'q-nieme' },
    { kind: 'question', id: 'q-cycle' },
    { kind: 'explication', id: 'e-convexite' },
    { kind: 'question', id: 'q-convexe' },
    { kind: 'question', id: 'q-inflexion' },
    { kind: 'question', id: 'q-pb-seconde' },
    { kind: 'question', id: 'q-pb-compter' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur ℝ par $f(x) = x^{4} − 6x^{2}$.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ par $g(x) = x^{4} − 2x^{2}$.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Dériver plusieurs fois',
      approches: [
        {
          titre: 'Notations, et motifs qui se répètent',
          texte: 'f″ est la dérivée de f′ (dérivée seconde). On continue : f⁽³⁾ = (f″)′, et f⁽ⁿ⁾ est la dérivée n-ième.\nf(x) = x³ + 2x² : f′(x) = 3x² + 4x, f″(x) = 6x + 4, f⁽³⁾(x) = 6, f⁽⁴⁾(x) = 0.\n\nMotifs :\n$e^{2x}$ : chaque dérivation multiplie par 2, donc ($e^{2x}$)⁽ⁿ⁾ = $2^{n}e^{2x}$.\nsin → cos → −sin → −cos → sin : le cycle dure 4 dérivations.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On dérive, puis on dérive le résultat, et ainsi de suite. Souvent, après deux ou trois fois, on voit un motif et on devine la suite.',
        },
      ],
      exemple: { enonce: 'f(x) = $e^{2x}$ : calcule f⁽³⁾(x).', etapes: ['f′(x) = 2$e^{2x}$ (on multiplie par u′ = 2).', 'f″(x) = 4$e^{2x}$, encore × 2.', 'f⁽³⁾(x) = 8$e^{2x}$ = $2^{3}e^{2x}$ : trois fois × 2.'] },
    },
    {
      id: 'e-convexite',
      titre: 'Le signe de f″',
      approches: [
        {
          titre: 'Convexité et inflexion',
          texte: 'Si f″ > 0 sur I, f′ est croissante : la courbe « tourne vers le haut ». Elle est CONVEXE, au-dessus de ses tangentes.\nSi f″ < 0, elle est CONCAVE, en dessous de ses tangentes.\n\nSi f″ s’annule en a EN CHANGEANT DE SIGNE, la courbe traverse sa tangente : c’est un point d’inflexion.\n\nRôles : f′ donne les variations et les extremums ; f″ donne la convexité et les inflexions.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Convexe : la courbe a la forme d’un bol qui retient l’eau. Concave : un bol retourné. Le point d’inflexion, c’est là où elle passe de l’un à l’autre.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ − 3x : point d’inflexion.', etapes: ['f′(x) = 3x² − 3 s’annule en −1 et 1 : ce sont des extremums, pas des inflexions.', 'f″(x) = 6x : négatif avant 0, positif après.', 'f″ change de signe en 0 : point d’inflexion d’abscisse 0.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les rôles',
          texte: 'f′ : variations et extremums. f″ : convexité et points d’inflexion.',
        },
        {
          titre: 'Les calculs',
          texte: '($e^{ax}$)⁽ⁿ⁾ = $a^{n}e^{ax}$. Un polynôme de degré d a sa dérivée (d + 1)-ième nulle. Les dérivées de sin et cos se répètent tous les 4 crans.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{4}$ − $6x^{2}$.', etapes: ['f″(x) = $12x^{2}$ − 12 = 12(x − 1)(x + 1).', 'Changement de signe en −1 et en 1.', 'Deux points d’inflexion.'] },
    },
    {
      id: 'x-inflexion',
      titre: 'f′ pour les extremums, f″ pour l’inflexion',
      approches: [
        {
          titre: 'Ne pas confondre',
          texte: 'Pour f(x) = $x^{3}$ − 3x : f′ s’annule en −1 et 1, où la courbe a un sommet et un creux (extremums). Mais la courbe change de courbure en 0, là où f″ = 6x change de signe.',
        },
        {
          titre: 'La règle',
          texte: 'Point d’inflexion : f″(a) = 0 ET f″ change de signe en a. On résout f″(x) = 0, pas f′(x) = 0.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ − $3x^{2}$.', etapes: ['f″(x) = 6x − 6, nulle en 1 avec changement de signe.', 'Inflexion en x = 1 (et non en 0 ou 2, zéros de f′).'] },
    },
    {
      id: 'x-coefficient',
      titre: 'Le coefficient se multiplie',
      approches: [
        {
          titre: 'Dérivée après dérivée',
          texte: '($e^{2x}$)′ = $2e^{2x}$. On dérive encore : ($2e^{2x}$)′ = 2 × $2e^{2x}$ = $4e^{2x}$. Le facteur 2 revient à CHAQUE dérivation : il se multiplie, il ne s’ajoute pas.',
        },
        {
          titre: 'La formule',
          texte: 'Après n dérivations : ($e^{ax}$)⁽ⁿ⁾ = $a^{n}e^{ax}$. Ni a seul, ni n × a.',
        },
      ],
      exemple: { enonce: '($e^{5x}$)″ ?', etapes: ['($e^{5x}$)′ = $5e^{5x}$.', '($e^{5x}$)″ = $25e^{5x}$.'] },
    },
  ],

  hypotheses: [
    { id: 'inflexion', erreurId: 'maths.derivation.inflexion-par-f-prime', libelle: 'tu as peut-être cherché les points d’inflexion avec f′ au lieu de f″', sondes: ['s-inflexion'], explication: 'x-inflexion', transferts: ['t-inflexion'] },
    { id: 'coefficient', erreurId: 'maths.derivation.derivee-n-coefficient', libelle: 'tu as peut-être oublié que le coefficient se multiplie à chaque dérivation', sondes: ['s-coefficient'], explication: 'x-coefficient', transferts: ['t-coefficient'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-convexe', 'v-definition'] },
      enonce: 'La dérivée seconde f″ de f est :',
      format: { kind: 'choix', choix: ['la dérivée de f′', 'le carré de f′', 'f′ multipliée par 2', 'la dérivée de f en 2'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-successives', contexte: 'seconde' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as élevé f′ au carré : « seconde » veut dire qu’on dérive une deuxième fois.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié par 2 : on dérive f′, on ne la double pas.' },
        { si: { choix: 3 }, texte: 'Tu as pris « en 2 » : le « seconde » parle du nombre de dérivations, pas d’un point.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'f″ = (f′)′ : on dérive une deuxième fois.',
    },
    {
      id: 'q-seconde',
      accompagnement: { nouveauxCas: ['v-convexe', 'v-seconde'] },
      enonce: 'f(x) = $x^{3} + 2x^{2}$. Donne f″(x).',
      format: { kind: 'expression', attendu: '6x+4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-seconde', contexte: 'polynome' } },
      retourJuste: 'Oui : f′(x) = $3x^{2}$ + 4x, puis f″(x) = 6x + 4.',
      retourFaux: 'f′(x) = $3x^{2}$ + 4x, puis on dérive encore : f″(x) = 6x + 4.',
    },
    {
      id: 'q-nieme',
      accompagnement: { nouveauxCas: ['v-cycle', 'v-nieme'] },
      enonce: 'f(x) = $e^{2x}$. Donne f⁽³⁾(x).',
      format: { kind: 'expression', attendu: '8exp(2x)' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-nieme', contexte: 'exp-2x' } },
      aide: 'Tu peux écrire e^(2x) ou exp(2x).',
      diagnostics: [{ si: { valeur: '2exp(2x)' }, hypotheses: ['coefficient'] }, { si: { valeur: '6exp(2x)' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : $2^{3}$ = 8.',
      retourFaux: 'Chaque dérivation multiplie par 2 : $2e^{2x}$, $4e^{2x}$, $8e^{2x}$.',
    },
    {
      id: 'q-cycle',
      accompagnement: { nouveauxCas: ['v-seconde', 'v-cycle'] },
      enonce: 'Que vaut la dérivée quatrième de sin x ?',
      format: { kind: 'choix', choix: ['sin x', '−sin x', 'cos x', '−cos x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cycle-trigo', contexte: 'sin-4' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu t’es arrêté à 2 dérivations : sin → cos → −sin. Il en faut 4 pour revenir à sin.' },
        { si: { choix: 2 }, texte: 'Tu t’es arrêté à 1 dérivation. Le cycle sin → cos → −sin → −cos → sin dure 4 crans.' },
        { si: { choix: 3 }, texte: 'Tu t’es arrêté à 3 dérivations. Une de plus ramène à sin.' },
      ],
      retourJuste: 'Oui : le cycle sin → cos → −sin → −cos → sin.',
      retourFaux: 'sin → cos → −sin → −cos → sin : après 4 dérivations on revient à sin x.',
    },
    {
      id: 'q-convexe',
      accompagnement: { nouveauxCas: ['v-cycle', 'v-convexe'] },
      enonce: 'f″(x) > 0 pour tout x de I. Que peut-on dire de la courbe de f sur I ?',
      format: { kind: 'choix', choix: ['Elle est convexe : au-dessus de ses tangentes', 'Elle est croissante', 'Elle est concave : en dessous de ses tangentes', 'Elle est au-dessus de l’axe des abscisses'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'convexite', contexte: 'positif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inflexion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu croissante : c’est f′ > 0 qui donnerait ça. f″ > 0 parle de la forme : convexe.' },
        { si: { choix: 2 }, texte: 'Tu as inversé : f″ > 0 donne une courbe convexe, au-dessus de ses tangentes.' },
        { si: { choix: 3 }, texte: 'Être au-dessus de l’axe, c’est f > 0. f″ parle de la courbure.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'f″ > 0 donne la convexité (courbe au-dessus de ses tangentes). C’est le signe de f′ qui donne les variations.',
    },
    {
      id: 'q-inflexion',
      accompagnement: { nouveauxCas: ['v-seconde', 'v-inflexion'] },
      enonce: 'f(x) = $x^{3} − 3x$. Quelle est l’abscisse du point d’inflexion de sa courbe ?',
      format: { kind: 'choix', choix: ['x = 0', 'x = −1 et x = 1', 'x = 3', 'Il n’y en a pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inflexion', contexte: 'x3-3x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inflexion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris les zéros de f′ : ce sont les extremums. L’inflexion vient de f″ = 6x, nulle en 0.' },
        { si: { choix: 2 }, texte: 'Tu as pris 3, un coefficient : il faut résoudre f″(x) = 6x = 0.' },
        { si: { choix: 3 }, texte: 'f″ = 6x change de signe en 0 : il y en a un.' },
      ],
      retourJuste: 'Oui : f″(x) = 6x change de signe en 0.',
      retourFaux: 'f″(x) = 6x s’annule en 0 en changeant de signe : inflexion en 0. −1 et 1 annulent f′ : ce sont les extremums.',
    },
    {
      id: 'q-pb-seconde',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-cycle', 'v-pb-seconde'] },
      enonce: 'Donne f″(x).',
      format: { kind: 'expression', attendu: '12x^2-12' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-seconde', contexte: 'f' } },
      retourJuste: 'Oui : f′(x) = $4x^{3}$ − 12x.',
      retourFaux: 'f′(x) = $4x^{3}$ − 12x, donc f″(x) = $12x^{2}$ − 12.',
    },
    {
      id: 'q-pb-compter',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-nieme', 't-inflexion'] },
      enonce: 'Combien la courbe de f a-t-elle de points d’inflexion ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'inflexion', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['inflexion'] }],
      retourJuste: 'Oui : en −1 et en 1.',
      retourFaux: 'f″(x) = 12(x − 1)(x + 1) change de signe en −1 et en 1 : deux points d’inflexion. (f′ s’annule trois fois, mais cela concerne les extremums.)',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-convexe', 't-coefficient'] },
      enonce: 'f⁽³⁾ désigne :',
      format: { kind: 'choix', choix: ['la dérivée de f″', 'f′ multipliée par 3', 'le cube de f', 'la dérivée de f en 3'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-successives', contexte: 'troisieme' } },
      retourJuste: 'Oui.',
      retourFaux: 'f⁽³⁾ = (f″)′ : la dérivée troisième.',
    },
    {
      id: 'v-seconde',
      accompagnement: { nouveauxCas: ['v-convexe', 't-inflexion'] },
      enonce: 'f(x) = $2x^{3} − x + 5$. Donne f″(x).',
      format: { kind: 'expression', attendu: '12x' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-seconde', contexte: 'polynome-bis' } },
      retourJuste: 'Oui.',
      retourFaux: 'f′(x) = $6x^{2}$ − 1, puis f″(x) = 12x.',
    },
    {
      id: 'v-nieme',
      accompagnement: { nouveauxCas: ['v-cycle', 't-coefficient'] },
      enonce: 'f(x) = $e^{3x}$. Donne f″(x).',
      format: { kind: 'expression', attendu: '9exp(3x)' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-nieme', contexte: 'exp-3x' } },
      aide: 'Tu peux écrire e^(3x) ou exp(3x).',
      diagnostics: [{ si: { valeur: '3exp(3x)' }, hypotheses: ['coefficient'] }, { si: { valeur: '6exp(3x)' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : $3^{2}$ = 9.',
      retourFaux: '$3e^{3x}$, puis 3 × $3e^{3x}$ = $9e^{3x}$.',
    },
    {
      id: 'v-cycle',
      accompagnement: { nouveauxCas: ['v-seconde', 't-inflexion'] },
      enonce: 'Que vaut la dérivée seconde de cos x ?',
      format: { kind: 'choix', choix: ['−cos x', 'cos x', 'sin x', '−sin x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cycle-trigo', contexte: 'cos-2' } },
      retourJuste: 'Oui : cos → −sin → −cos.',
      retourFaux: '(cos x)′ = −sin x, puis (−sin x)′ = −cos x.',
    },
    {
      id: 'v-convexe',
      accompagnement: { nouveauxCas: ['v-cycle', 't-inflexion'] },
      enonce: 'f″(x) < 0 pour tout x de I. Que peut-on dire de la courbe de f sur I ?',
      format: { kind: 'choix', choix: ['Elle est concave : en dessous de ses tangentes', 'Elle est décroissante', 'Elle est convexe', 'Elle est en dessous de l’axe des abscisses'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'convexite', contexte: 'negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inflexion'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f″ < 0 : concave. « Décroissante » se lit sur le signe de f′, pas de f″.',
    },
    {
      id: 'v-inflexion',
      accompagnement: { nouveauxCas: ['v-seconde', 't-coefficient'] },
      enonce: 'f(x) = $x^{3} − 6x^{2} + 9x$. Quelle est l’abscisse du point d’inflexion de sa courbe ?',
      format: { kind: 'choix', choix: ['x = 2', 'x = 1 et x = 3', 'x = 0', 'Il n’y en a pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inflexion', contexte: 'x3-6x2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inflexion'] }],
      retourJuste: 'Oui : f″(x) = 6x − 12.',
      retourFaux: 'f″(x) = 6x − 12 change de signe en 2. 1 et 3 annulent f′ (extremums).',
    },
    {
      id: 'v-pb-seconde',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-cycle', 't-coefficient'] },
      enonce: 'Donne g″(x).',
      format: { kind: 'expression', attendu: '12x^2-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-seconde', contexte: 'g' } },
      retourJuste: 'Oui.',
      retourFaux: 'g′(x) = $4x^{3}$ − 4x, donc g″(x) = $12x^{2}$ − 4.',
    },
    {
      id: 'v-pb-compter',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-nieme', 't-coefficient'] },
      enonce: 'Combien la courbe de g a-t-elle de points d’inflexion ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'inflexion', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['inflexion'] }],
      retourJuste: 'Oui : g″ change de signe en $−\\frac{1}{\\sqrt{3}}$ et $\\frac{1}{\\sqrt{3}}$.',
      retourFaux: 'g″(x) = $12x^{2}$ − 4 s’annule en changeant de signe en $±\\frac{1}{\\sqrt{3}}$ : deux points d’inflexion. (g′ s’annule en −1, 0 et 1.)',
    },

    // ─── Transferts ───
    {
      id: 't-inflexion',
      enonce: 'f(x) = $x^{3} − 3x^{2}$. Où la courbe a-t-elle un point d’inflexion ?',
      format: { kind: 'choix', choix: ['En x = 1', 'En x = 0 et x = 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inflexion', contexte: 'x3-3x2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inflexion'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f″(x) = 6x − 6 change de signe en 1. 0 et 2 annulent f′.',
    },
    {
      id: 't-coefficient',
      enonce: 'Que vaut la dérivée seconde de $e^{5x}$ ?',
      format: { kind: 'choix', choix: ['$25e^{5x}$', '$5e^{5x}$', '$10e^{5x}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-nieme', contexte: 'exp-5x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coefficient'] }, { si: { choix: 2 }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui.',
      retourFaux: '$5e^{5x}$, puis 5 × $5e^{5x}$ = $25e^{5x}$.',
    },

    // ─── Sondes ───
    {
      id: 's-inflexion',
      enonce: 'Pour trouver les points d’inflexion, on cherche où change de signe :',
      format: { kind: 'choix', choix: ['f″', 'f′'], bonne: 0 },
      sonde: { hypothese: 'inflexion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'C’est f″. Le changement de signe de f′ donne les extremums.',
    },
    {
      id: 's-coefficient',
      enonce: 'Que vaut la dérivée de $2e^{2x}$ ?',
      format: { kind: 'choix', choix: ['$4e^{2x}$', '$2e^{2x}$'], bonne: 0 },
      sonde: { hypothese: 'coefficient', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2 × 2.',
      retourFaux: '2 × ($e^{2x}$)′ = 2 × $2e^{2x}$ = $4e^{2x}$.',
    },
  ],
};
