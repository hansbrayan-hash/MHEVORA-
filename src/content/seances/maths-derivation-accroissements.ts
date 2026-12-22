import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Dérivation, sous-chapitre « Théorème et inégalité des accroissements finis » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. TAF (existence de c, sans formule pour c), hypothèses, interprétation
 * géométrique ; IAF sous ses deux formes (m ≤ f′ ≤ M et |f′| ≤ M).
 * COURS PARTIEL : la leçon maths-derivation énonce l’IAF mais pas le TAF ; l’énoncé du TAF est donné ici dans
 * l’explication e-taf et doit être ajouté au cours après relecture.
 * Erreurs suivies : croire que c est le milieu de [a ; b] ; majorer |f′| par sa valeur en un seul point.
 * Vérifications : src/tutor/derivation.test.ts.
 */

export const SEANCE_MATHS_DERIVATION_ACCROISSEMENTS: Seance = {
  id: 'seance-maths-derivation-accroissements',
  titre: 'Les accroissements finis',
  subjectId: 'maths',
  objectif: 'Énoncer et appliquer le théorème et l’inégalité des accroissements finis pour encadrer un écart de valeurs.',
  objectifs: [
    'Énoncer le théorème des accroissements finis et ses hypothèses.',
    'Énoncer l’inégalité des accroissements finis.',
    'Majorer |f′| sur un intervalle pour encadrer un écart f(b) − f(a).',
  ],
  chapterId: 'derivation',
  notions: ['derivee'],
  competencyId: 'maths.derivation.calcul',
  sousChapitre: 'maths/derivation/theoreme-inegalite-accroissements-finis',
  review: 'pending',
  variantes: {
    'q-taf': ['v-taf'],
    'q-iaf': ['v-iaf'],
    'q-hyp': ['v-hyp'],
    'q-c': ['v-c'],
    'q-sin': ['v-sin'],
    'q-borne': ['v-borne'],
    'q-pb-majorant': ['v-pb-majorant'],
    'q-pb-encadrer': ['v-pb-encadrer'],
  },
  limite: 'Les démonstrations utilisant le TAF se rédigent sur papier : ici on vérifie l’énoncé, les hypothèses et les calculs de bornes.',

  deroule: [
    { kind: 'explication', id: 'e-taf' },
    { kind: 'question', id: 'q-taf' },
    { kind: 'question', id: 'q-hyp' },
    { kind: 'question', id: 'q-c' },
    { kind: 'explication', id: 'e-iaf' },
    { kind: 'question', id: 'q-iaf' },
    { kind: 'question', id: 'q-sin' },
    { kind: 'question', id: 'q-borne' },
    { kind: 'question', id: 'q-pb-majorant' },
    { kind: 'question', id: 'q-pb-encadrer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'Encadrer un écart', texte: 'f est définie sur [2 ; 2,5] par $f(x) = \\frac{1}{x}$. On veut majorer |f(2,5) − f(2)| sans calculer f(2,5).' },
    { id: 'c-g', titre: 'Encadrer une racine', texte: 'g est définie sur [1 ; 1,21] par $g(x) = \\sqrt{x}$. On veut majorer |g(1,21) − g(1)| sans calculer $\\sqrt{1,21}$.' },
  ],

  explications: [
    {
      id: 'e-taf',
      titre: 'Le théorème des accroissements finis',
      approches: [
        {
          titre: 'L’énoncé, et ce qu’il veut dire',
          texte: 'Si f est continue sur [a ; b] et dérivable sur ]a ; b[, alors il existe au moins un réel c dans ]a ; b[ tel que :\nf(b) − f(a) = f′(c)(b − a).\n\nSur le dessin : la corde de A(a ; f(a)) à B(b ; f(b)) a pour pente $\\frac{f(b) − f(a)}{b − a}$. En au moins un point, la tangente est parallèle à cette corde.\n\nLe théorème dit que c EXISTE, pas où il est : en général, ce n’est pas le milieu.\nSans dérivabilité, il peut échouer : |x| sur [−1 ; 1] a un coin en 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si tu fais 120 km en 2 heures, ta vitesse moyenne est 60 km/h. À un moment au moins, ton compteur a affiché exactement 60 km/h.',
        },
      ],
      exemple: { enonce: 'f(x) = $\\frac{1}{x}$ sur [1 ; 4]. Trouve c.', etapes: ['Pente de la corde : (f(4) − f(1))/(4 − 1) = (1/4 − 1)/3 = −1/4.', 'On cherche c avec f′(c) = $−\\frac{1}{c^{2}}$ = −1/4, donc c² = 4.', 'c = 2, dans ]1 ; 4[ (le milieu serait 2,5).'] },
    },
    {
      id: 'e-iaf',
      titre: 'L’inégalité des accroissements finis',
      approches: [
        {
          titre: 'Les deux formes, et le choix de M',
          texte: 'Si m ≤ f′(x) ≤ M pour tout x de [a ; b], alors :\nm(b − a) ≤ f(b) − f(a) ≤ M(b − a).\n\nSi |f′(x)| ≤ M pour tout x d’un intervalle I, alors pour tous a, b de I :\n|f(b) − f(a)| ≤ M|b − a|.\n\nM doit majorer |f′| sur TOUT l’intervalle : on étudie |f′| (souvent monotone) et on prend sa plus grande valeur. Une valeur en un seul point ne suffit pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si ta vitesse ne dépasse jamais 90 km/h, en 2 heures tu as fait au plus 180 km. Ici, la « vitesse » est f′ et la « durée » est b − a.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ sur [1 ; 2] : encadre f(2) − f(1).', etapes: ['f′(x) = 3x² est croissante sur [1 ; 2] : elle va de 3 à 12.', 'IAF avec m = 3, M = 12 et b − a = 1 : 3 ≤ f(2) − f(1) ≤ 12.', 'Contrôle : f(2) − f(1) = 8 − 1 = 7, bien entre 3 et 12.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'TAF',
          texte: 'Hypothèses : continue sur [a ; b], dérivable sur ]a ; b[. Conclusion : un c existe, sans formule générale. Sans dérivabilité (|x| en 0), la conclusion peut être fausse.',
        },
        {
          titre: 'IAF',
          texte: '1. Calculer f′. 2. Majorer |f′| sur tout l’intervalle (plus grande valeur). 3. Multiplier par la longueur |b − a|.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ sur [1 ; 2].', etapes: ['f′(x) = $3x^{2}$ va de 3 à 12.', '3 ≤ f(2) − f(1) ≤ 12 ; en effet f(2) − f(1) = 7.'] },
    },
    {
      id: 'x-milieu',
      titre: 'c n’est pas le milieu',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: 'f(x) = $\\sqrt{x}$ sur [0 ; 4] : la corde a pour pente 2/4 = 1/2. $\\frac{1}{2\\sqrt{c}}$ = 1/2 donne c = 1, alors que le milieu est 2.\n\nPour une parabole, c est le milieu : c’est un cas particulier, pas une règle.',
        },
        {
          titre: 'Ce que dit le théorème',
          texte: 'Il garantit l’existence de c, rien de plus. Pour trouver c, il faut résoudre f′(c) = pente de la corde.',
        },
      ],
      exemple: { enonce: 'f(x) = $\\frac{1}{x}$ sur [1 ; 9].', etapes: ['Pente : (1/9 − 1)/8 = −1/9.', '$c^{2}$ = 9, c = 3 (milieu : 5).'] },
    },
    {
      id: 'x-ponctuelle',
      titre: 'Majorer sur tout l’intervalle',
      approches: [
        {
          titre: 'Ce qui se passe',
          texte: 'f(x) = 1/x sur [2 ; 2,5] : |f′(x)| = $\\frac{1}{x^{2}}$ décroît de 0,25 à 0,16. Prendre M = 0,16 (valeur en 2,5) donne |f(2,5) − f(2)| ≤ 0,08, ce qui est FAUX : l’écart vaut 0,1.\n\nAvec M = 0,25, on obtient 0,125 : c’est juste.',
        },
        {
          titre: 'La méthode',
          texte: 'Étudier |f′| sur l’intervalle, repérer où il est le plus grand, et prendre cette valeur.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{2}$ sur [−3 ; 1].', etapes: ['|f′(x)| = |2x| ≤ 6 (atteint en −3).', 'f′(1) = 2 ne majore pas |f′| sur l’intervalle.'] },
    },
  ],

  hypotheses: [
    { id: 'milieu', erreurId: 'maths.derivation.taf-c-milieu', libelle: 'tu as peut-être cru que le réel c du théorème est le milieu de l’intervalle', sondes: ['s-milieu'], explication: 'x-milieu', transferts: ['t-milieu'] },
    { id: 'ponctuelle', erreurId: 'maths.derivation.iaf-borne-ponctuelle', libelle: 'tu as peut-être pris la valeur de la dérivée en un seul point au lieu de son maximum sur l’intervalle', sondes: ['s-ponctuelle'], explication: 'x-ponctuelle', transferts: ['t-ponctuelle'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-taf',
      accompagnement: { nouveauxCas: ['v-iaf', 'v-taf'] },
      enonce: 'f est continue sur [a ; b] et dérivable sur ]a ; b[. Le théorème des accroissements finis affirme :',
      format: { kind: 'choix', choix: ['il existe c dans ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a)', 'f(b) − f(a) = f′($\\frac{a + b}{2}$)(b − a)', 'f(b) − f(a) = f′(a)(b − a)', 'f′(c) = 0 pour un c dans ]a ; b['], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-taf', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris le milieu : le théorème dit que c existe, pas qu’il est au milieu. Pour 1/x sur [1 ; 4], c = 2 et non 2,5.' },
        { si: { choix: 2 }, texte: 'Tu as pris f′(a) : la pente au bord n’est pas, en général, celle de la corde.' },
        { si: { choix: 3 }, texte: 'Tu as choisi f′(c) = 0 : c’est le cas particulier où f(a) = f(b).' },
      ],
      retourJuste: 'Oui : c existe, sans formule.',
      retourFaux: 'Il existe AU MOINS un c dans ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a). Le théorème ne dit pas où est c.',
    },
    {
      id: 'q-hyp',
      accompagnement: { nouveauxCas: ['v-c', 'v-hyp'] },
      enonce: 'Sur [−1 ; 1], à laquelle de ces fonctions le théorème des accroissements finis ne s’applique-t-il PAS ?',
      format: { kind: 'choix', choix: ['x ↦ |x|', 'x ↦ $x^{3}$', 'x ↦ cos x', 'x ↦ $e^{x}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypotheses-taf', contexte: 'valeur-absolue' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'x³ est dérivable partout : le théorème s’applique. Cherche une fonction avec un coin.' },
        { si: { choix: 2 }, texte: 'cos est dérivable partout : le théorème s’applique. |x| a un coin en 0.' },
        { si: { choix: 3 }, texte: '$e^{x}$ est dérivable partout : le théorème s’applique. |x|, elle, n’est pas dérivable en 0.' },
      ],
      retourJuste: 'Oui : |x| n’est pas dérivable en 0.',
      retourFaux: '|x| n’est pas dérivable en 0, qui est dans ]−1 ; 1[. D’ailleurs la corde est horizontale (|1| − |−1| = 0) mais aucune tangente ne l’est.',
    },
    {
      id: 'q-c',
      accompagnement: { nouveauxCas: ['v-sin', 'v-c'] },
      enonce: 'f(x) = $\\frac{1}{x}$ sur [1 ; 4]. Trouve le réel c de ]1 ; 4[ donné par le théorème des accroissements finis.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trouver-c', contexte: 'inverse' } },
      diagnostics: [{ si: { valeur: '2.5' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $−\\frac{1}{c^{2}}$ = −1/4.',
      retourFaux: 'Pente de la corde : (1/4 − 1)/3 = −1/4. On résout $−\\frac{1}{c^{2}}$ = −1/4 : c = 2. Le milieu 2,5 ne convient pas.',
    },
    {
      id: 'q-iaf',
      accompagnement: { nouveauxCas: ['v-taf', 'v-iaf'] },
      enonce: 'Si m ≤ f′(x) ≤ M pour tout x de [a ; b], l’inégalité des accroissements finis donne :',
      format: { kind: 'choix', choix: ['m(b − a) ≤ f(b) − f(a) ≤ M(b − a)', 'm ≤ f(b) − f(a) ≤ M', 'f(a) ≤ f(b)', 'm(b − a) ≤ f′(b) − f′(a) ≤ M(b − a)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-iaf', contexte: 'encadrement' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié de multiplier par la longueur b − a : la vitesse fois la durée.' },
        { si: { choix: 2 }, texte: 'Tu as choisi f(a) ≤ f(b) : c’est vrai seulement si f′ ≥ 0.' },
        { si: { choix: 3 }, texte: 'Tu as encadré f′(b) − f′(a) : l’IAF encadre l’écart des valeurs de f, pas de f′.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On multiplie l’encadrement de f′ par la longueur b − a : m(b − a) ≤ f(b) − f(a) ≤ M(b − a).',
    },
    {
      id: 'q-sin',
      accompagnement: { nouveauxCas: ['v-borne', 'v-sin'] },
      enonce: 'Pour tous réels a et b, l’inégalité des accroissements finis appliquée à sin donne :',
      format: { kind: 'choix', choix: ['|sin b − sin a| ≤ |b − a|', '|sin b − sin a| ≤ |cos b − cos a|', '|sin b − sin a| ≤ 1', 'sin b − sin a = b − a'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'iaf-trigo', contexte: 'sin' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis les cosinus à droite : l’IAF donne M|b − a|, avec M = 1 car |cos| ≤ 1.' },
        { si: { choix: 2 }, texte: 'Tu as écrit ≤ 1 : c’est vrai mais ce n’est pas l’IAF. Elle donne |b − a|, souvent bien plus précis.' },
        { si: { choix: 3 }, texte: 'Tu as écrit une égalité : sin(π) − sin(0) = 0, alors que π − 0 = π.' },
      ],
      retourJuste: 'Oui : |cos| ≤ 1.',
      retourFaux: '(sin)′ = cos et |cos x| ≤ 1 : avec M = 1, |sin b − sin a| ≤ |b − a|.',
    },
    {
      id: 'q-borne',
      accompagnement: { nouveauxCas: ['v-sin', 'v-borne'] },
      enonce: 'f(x) = $x^{3}$ sur [1 ; 2]. Donne le plus petit réel M tel que |f′(x)| ≤ M pour tout x de [1 ; 2].',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorer-derivee', contexte: 'cube' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : f′(2) = 12 est le maximum.',
      retourFaux: 'f′(x) = $3x^{2}$ croît de 3 à 12 sur [1 ; 2] : M = 12. f′(1) = 3 est le minimum, pas un majorant.',
    },
    {
      id: 'q-pb-majorant',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-hyp', 'v-pb-majorant'] },
      enonce: 'Donne le plus petit réel M tel que |f′(x)| ≤ M pour tout x de [2 ; 2,5].',
      format: { kind: 'nombre', attendu: '1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorer-derivee', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '4/25' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : |f′| est maximal en 2.',
      retourFaux: '|f′(x)| = $\\frac{1}{x^{2}}$ décroît sur [2 ; 2,5] : son maximum est en 2, M = 1/4. (0,16 est sa valeur en 2,5.)',
    },
    {
      id: 'q-pb-encadrer',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-c', 't-ponctuelle'] },
      enonce: 'En déduire le majorant de |f(2,5) − f(2)| donné par l’inégalité des accroissements finis.',
      format: { kind: 'nombre', attendu: '0.125' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer-iaf', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '0.08' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : 1/4 × 0,5. L’écart réel, 0,1, est bien plus petit.',
      retourFaux: '|f(2,5) − f(2)| ≤ M × 0,5 = 0,25 × 0,5 = 0,125. Avec 0,16 on trouverait 0,08 : c’est faux, car l’écart vaut 0,1.',
    },

    // ─── Variantes ───
    {
      id: 'v-taf',
      accompagnement: { nouveauxCas: ['v-iaf', 't-milieu'] },
      enonce: 'Géométriquement, le théorème des accroissements finis affirme qu’il existe un point de la courbe où la tangente est :',
      format: { kind: 'choix', choix: ['parallèle à la corde (AB)', 'parallèle à la corde, au point d’abscisse $\\frac{a + b}{2}$', 'horizontale', 'perpendiculaire à (AB)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-taf', contexte: 'geometrique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f′(c) est la pente de la corde : la tangente en c est parallèle à (AB). L’abscisse c n’est pas forcément le milieu.',
    },
    {
      id: 'v-hyp',
      accompagnement: { nouveauxCas: ['v-sin', 't-milieu'] },
      enonce: 'Sur [0 ; 2], à laquelle de ces fonctions le théorème des accroissements finis ne s’applique-t-il PAS ?',
      format: { kind: 'choix', choix: ['x ↦ |x − 1|', 'x ↦ $x^{2}$', 'x ↦ sin x', 'x ↦ $\\sqrt{x + 1}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypotheses-taf', contexte: 'valeur-absolue-decalee' } },
      retourJuste: 'Oui : pas dérivable en 1.',
      retourFaux: '|x − 1| n’est pas dérivable en 1, qui est dans ]0 ; 2[.',
    },
    {
      id: 'v-c',
      accompagnement: { nouveauxCas: ['v-borne', 't-milieu'] },
      enonce: 'f(x) = $\\frac{1}{x}$ sur [1 ; 9]. Trouve le réel c de ]1 ; 9[ donné par le théorème des accroissements finis.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trouver-c', contexte: 'inverse-bis' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pente : (1/9 − 1)/8 = −1/9. $c^{2}$ = 9, c = 3. Le milieu 5 ne convient pas.',
    },
    {
      id: 'v-iaf',
      accompagnement: { nouveauxCas: ['v-taf', 't-ponctuelle'] },
      enonce: 'Si |f′(x)| ≤ M pour tout x d’un intervalle I, alors pour tous a et b de I :',
      format: { kind: 'choix', choix: ['|f(b) − f(a)| ≤ M|b − a|', '|f(b) − f(a)| ≤ M', '|f(b) − f(a)| ≥ M|b − a|', '|f′(b) − f′(a)| ≤ M|b − a|'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-iaf', contexte: 'valeur-absolue' } },
      retourJuste: 'Oui.',
      retourFaux: 'Forme avec valeur absolue : |f(b) − f(a)| ≤ M|b − a|.',
    },
    {
      id: 'v-sin',
      accompagnement: { nouveauxCas: ['v-borne', 't-ponctuelle'] },
      enonce: 'Pour tous réels a et b, l’inégalité des accroissements finis appliquée à cos donne :',
      format: { kind: 'choix', choix: ['|cos b − cos a| ≤ |b − a|', '|cos b − cos a| ≤ |sin b − sin a|', '|cos b − cos a| ≤ 1', 'cos b − cos a = a − b'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'iaf-trigo', contexte: 'cos' } },
      retourJuste: 'Oui.',
      retourFaux: '(cos)′ = −sin et |−sin x| ≤ 1 : |cos b − cos a| ≤ |b − a|.',
    },
    {
      id: 'v-borne',
      accompagnement: { nouveauxCas: ['v-c', 't-ponctuelle'] },
      enonce: 'f(x) = $x^{2}$ sur [−3 ; 1]. Donne le plus petit réel M tel que |f′(x)| ≤ M pour tout x de [−3 ; 1].',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorer-derivee', contexte: 'carre' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : atteint en −3.',
      retourFaux: '|f′(x)| = |2x| est maximal en −3 : M = 6. f′(1) = 2 ne majore pas |f′| sur l’intervalle.',
    },
    {
      id: 'v-pb-majorant',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-hyp', 't-ponctuelle'] },
      enonce: 'Donne le plus petit réel M tel que |g′(x)| ≤ M pour tout x de [1 ; 1,21].',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorer-derivee', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '5/11' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : maximal en 1.',
      retourFaux: 'g′(x) = $\\frac{1}{2\\sqrt{x}}$ décroît : son maximum est g′(1) = 1/2. (5/11 est sa valeur en 1,21.)',
    },
    {
      id: 'v-pb-encadrer',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-c', 't-milieu'] },
      enonce: 'En déduire le majorant de |g(1,21) − g(1)| donné par l’inégalité des accroissements finis.',
      format: { kind: 'nombre', attendu: '0.105' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer-iaf', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '21/220' }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : 1/2 × 0,21. L’écart réel vaut 0,1.',
      retourFaux: '|g(1,21) − g(1)| ≤ 1/2 × 0,21 = 0,105. Avec 5/11, on obtiendrait environ 0,095 : faux, l’écart vaut 0,1.',
    },

    // ─── Transferts ───
    {
      id: 't-milieu',
      enonce: 'f(x) = $\\sqrt{x}$ sur [0 ; 4]. Quel est le réel c donné par le théorème des accroissements finis ?',
      format: { kind: 'choix', choix: ['1', '2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'trouver-c', contexte: 'racine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $\\frac{1}{2\\sqrt{c}}$ = 1/2.',
      retourFaux: 'Pente de la corde : 2/4 = 1/2. $\\frac{1}{2\\sqrt{c}}$ = 1/2 donne c = 1, pas le milieu 2.',
    },
    {
      id: 't-ponctuelle',
      enonce: 'f(x) = $e^{x}$ sur [0 ; 1]. Quel est le plus petit M tel que |f′(x)| ≤ M sur [0 ; 1] ?',
      format: { kind: 'choix', choix: ['e', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'majorer-derivee', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ponctuelle'] }],
      retourJuste: 'Oui : $e^{x}$ croît, maximum en 1.',
      retourFaux: 'f′ = $e^{x}$ croît de 1 à e : M = e. 1 est la valeur en 0 seulement.',
    },

    // ─── Sondes ───
    {
      id: 's-milieu',
      enonce: 'Le théorème des accroissements finis donne-t-il la valeur de c ?',
      format: { kind: 'choix', choix: ['Non, seulement son existence', 'Oui, c est le milieu de [a ; b]'], bonne: 0 },
      sonde: { hypothese: 'milieu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il affirme seulement que c existe.',
    },
    {
      id: 's-ponctuelle',
      enonce: 'f′(x) = 2x sur [1 ; 3]. Pour majorer |f′| sur tout [1 ; 3], quelle valeur prendre ?',
      format: { kind: 'choix', choix: ['6', '2'], bonne: 0 },
      sonde: { hypothese: 'ponctuelle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la plus grande.',
      retourFaux: 'Il faut la plus grande valeur sur l’intervalle : f′(3) = 6.',
    },
  ],
};
