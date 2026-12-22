import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Calcul d'aires et de volumes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Aire entre une courbe et l'axe (découpage selon le signe), aire entre deux
 * courbes, conversion en cm², volume d'un solide de révolution V = π∫f².
 * Erreurs suivies : intégrale prise pour une aire (erreur existante maths.integrales.integrale-aire, complétée) ;
 * volume calculé sans élever f au carré.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_AIRES_VOLUMES: Seance = {
  id: 'seance-maths-integrales-aires-volumes',
  titre: 'Calculer des aires et des volumes',
  subjectId: 'maths',
  objectif: 'Calculer une aire en tenant compte du signe et de l’unité, et le volume d’un solide de révolution.',
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/calcul-aires-volumes',
  review: 'pending',
  variantes: {
    'q-aire-formule': ['v-aire-formule'],
    'q-volume-formule': ['v-volume-formule'],
    'q-negative': ['v-negative'],
    'q-unite': ['v-unite'],
    'q-entre-courbes': ['v-entre-courbes'],
    'q-volume': ['v-volume'],
    'q-pb-morceau': ['v-pb-morceau'],
    'q-pb-aire': ['v-pb-aire'],
  },
  limite: 'Les figures se tracent sur papier ; les volumes s’écrivent par exemple 8pi ou 2pi/3.',

  deroule: [
    { kind: 'explication', id: 'e-aire' },
    { kind: 'question', id: 'q-aire-formule' },
    { kind: 'question', id: 'q-negative' },
    { kind: 'question', id: 'q-entre-courbes' },
    { kind: 'question', id: 'q-unite' },
    { kind: 'question', id: 'q-pb-morceau' },
    { kind: 'question', id: 'q-pb-aire' },
    { kind: 'explication', id: 'e-volume' },
    { kind: 'question', id: 'q-volume-formule' },
    { kind: 'question', id: 'q-volume' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Une courbe qui traverse l’axe', texte: 'f(x) = $x^{2} − 1$ sur [0 ; 2]. f est négative sur [0 ; 1] et positive sur [1 ; 2]. On cherche l’aire, en u.a., du domaine compris entre la courbe, l’axe des abscisses et les droites x = 0 et x = 2.' },
    { id: 'c-b', titre: 'Une autre courbe qui traverse l’axe', texte: 'g(x) = x(x − 3) sur [0 ; 4]. g est négative sur [0 ; 3] et positive sur [3 ; 4]. On cherche l’aire, en u.a., du domaine compris entre la courbe, l’axe des abscisses et les droites x = 0 et x = 4.' },
  ],

  explications: [
    {
      id: 'e-aire',
      titre: 'Aire et intégrale',
      approches: [
        {
          titre: 'Le signe',
          texte: 'Si f ≥ 0 sur [a ; b], l’aire sous la courbe est $\\int_{a}^{b} f$. Si f ≤ 0, c’est $−\\int_{a}^{b} f$. Si f change de signe, on découpe et on additionne des aires POSITIVES.\n\nUne intégrale peut être négative, une aire jamais.',
        },
        {
          titre: 'Entre deux courbes, et unités',
          texte: 'Si f ≥ g sur [a ; b], l’aire entre les courbes est $\\int_{a}^{b} (f − g)$ : « haut moins bas ».\n\nL’unité d’aire (u.a.) est l’aire du rectangle unité. Si l’unité vaut 2 cm sur chaque axe, 1 u.a. = 4 cm².',
        },
      ],
      exemple: { enonce: 'Aire entre y = x et y = $x^{2}$ sur [0 ; 1].', etapes: ['Sur [0 ; 1], x ≥ $x^{2}$.', 'A = $\\int_{0}^{1} (x − x^{2})\\,dx$ = $\\frac{1}{2} − \\frac{1}{3}$ = $\\frac{1}{6}$ u.a.'] },
    },
    {
      id: 'e-volume',
      titre: 'Volume d’un solide de révolution',
      approches: [
        {
          titre: 'La formule',
          texte: 'En tournant autour de l’axe des abscisses, la courbe de f sur [a ; b] engendre un solide de volume :\nV = $\\pi\\int_{a}^{b} f(x)^{2}\\,dx$.',
        },
        {
          titre: 'D’où vient le carré',
          texte: 'La section du solide à l’abscisse x est un disque de rayon |f(x)|, d’aire $\\pi f(x)^{2}$. Le volume additionne ces aires de disques.',
        },
      ],
      exemple: { enonce: 'y = $\\sqrt{x}$ sur [0 ; 4].', etapes: ['V = $\\pi\\int_{0}^{4} x\\,dx$.', '= π × 8 = 8π.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Aires',
          texte: 'Étudier le signe, découper, prendre « haut moins bas », puis convertir dans l’unité demandée.',
        },
        {
          titre: 'Volumes',
          texte: 'V = $\\pi\\int_{a}^{b} f^{2}$ : π ET le carré.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{2} − 1$ sur [0 ; 2].', etapes: ['Sur [0 ; 1] : $−\\int_{0}^{1} f$ = $\\frac{2}{3}$.', 'Sur [1 ; 2] : $\\int_{1}^{2} f$ = $\\frac{4}{3}$.', 'Aire : 2 u.a.'] },
    },
    {
      id: 'x-aire',
      titre: 'Une intégrale n’est pas toujours une aire',
      approches: [
        {
          titre: 'Les compensations',
          texte: '$\\int_{0}^{2} (x^{2} − 1)\\,dx$ = $\\frac{2}{3}$ : la partie négative ($−\\frac{2}{3}$) compense une partie de la partie positive ($\\frac{4}{3}$). L’aire, elle, additionne : $\\frac{2}{3}$ + $\\frac{4}{3}$ = 2.',
        },
        {
          titre: 'Les unités',
          texte: 'Une aire se donne avec son unité. Si l’unité graphique est 2 cm, 3 u.a. = 3 × 4 = 12 cm², et non 6 cm².',
        },
      ],
      exemple: { enonce: 'Aire entre sin et l’axe sur [π ; 2π].', etapes: ['sin ≤ 0 sur [π ; 2π].', 'A = $−\\int_{\\pi}^{2\\pi} \\sin x\\,dx$ = 2.'] },
    },
    {
      id: 'x-volume',
      titre: 'Le carré dans la formule du volume',
      approches: [
        {
          titre: 'Pourquoi f²',
          texte: 'Chaque tranche est un disque de rayon f(x) : son aire est $\\pi f(x)^{2}$, pas $\\pi f(x)$.\n\nPour y = 2 sur [0 ; 3], on obtient un cylindre de rayon 2 et de hauteur 3 : V = π × 4 × 3 = 12π.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Retrouver le volume d’un cylindre (πR²h) ou d’un cône ($\\frac{1}{3}$πR²h) avec la formule.',
        },
      ],
      exemple: { enonce: 'Cône : y = $\\frac{x}{2}$ sur [0 ; 2].', etapes: ['V = $\\pi\\int_{0}^{2} \\frac{x^{2}}{4}\\,dx$ = $\\frac{2\\pi}{3}$.', '$\\frac{1}{3}$π × $1^{2}$ × 2 = $\\frac{2\\pi}{3}$ : c’est bien un cône.'] },
    },
  ],

  hypotheses: [
    { id: 'aire', erreurId: 'maths.integrales.integrale-aire', libelle: 'tu as peut-être donné l’intégrale comme une aire, sans tenir compte du signe ou de l’unité', sondes: ['s-aire'], explication: 'x-aire', transferts: ['t-aire'] },
    { id: 'volume', erreurId: 'maths.integrales.volume-sans-carre', libelle: 'tu as peut-être oublié d’élever f au carré dans le calcul du volume', sondes: ['s-volume'], explication: 'x-volume', transferts: ['t-volume'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-aire-formule',
      accompagnement: { nouveauxCas: ['v-volume-formule', 'v-aire-formule'] },
      enonce: 'f ≥ g sur [a ; b]. L’aire du domaine compris entre les deux courbes et les droites x = a et x = b est :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{b} (f − g)$', '$\\int_{a}^{b} (g − f)$', '$\\int_{a}^{b} f × \\int_{a}^{b} g$', '$(\\int_{a}^{b} f)^{2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'aire-formule', contexte: 'f-au-dessus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : haut moins bas.',
      retourFaux: '« Haut moins bas » : $\\int_{a}^{b} (f − g)$, positive puisque f ≥ g.',
    },
    {
      id: 'q-negative',
      accompagnement: { nouveauxCas: ['v-aire-formule', 'v-negative'] },
      enonce: 'f est négative sur [a ; b]. L’aire entre sa courbe et l’axe des abscisses est :',
      format: { kind: 'choix', choix: ['$−\\int_{a}^{b} f$', '$\\int_{a}^{b} f$', '0', 'On ne peut pas la calculer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'negative' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : l’intégrale est négative, l’aire est son opposé.',
      retourFaux: '$\\int_{a}^{b} f$ ≤ 0 ; l’aire est positive : $−\\int_{a}^{b} f$.',
    },
    {
      id: 'q-entre-courbes',
      accompagnement: { nouveauxCas: ['v-negative', 'v-entre-courbes'] },
      enonce: 'Calcule l’aire (u.a.) entre y = x et y = $x^{2}$ sur [0 ; 1].',
      format: { kind: 'nombre', attendu: '1/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'entre-courbes', contexte: 'x-x2' } },
      diagnostics: [{ si: { valeur: '-1/6' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x ≥ $x^{2}$ sur [0 ; 1] : $\\int_{0}^{1} (x − x^{2})\\,dx$ = $\\frac{1}{6}$.',
    },
    {
      id: 'q-unite',
      accompagnement: { nouveauxCas: ['v-entre-courbes', 'v-unite'] },
      enonce: 'Dans un repère où l’unité vaut 2 cm sur chaque axe, une aire vaut 3 u.a. Combien cela fait-il en cm² ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'unite', contexte: 'deux-cm' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['aire'] }, { si: { valeur: '3' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : 1 u.a. = 2 × 2 = 4 cm².',
      retourFaux: '1 u.a. = 2 cm × 2 cm = 4 cm², donc 3 u.a. = 12 cm².',
    },
    {
      id: 'q-pb-morceau',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-entre-courbes', 'v-pb-morceau'] },
      enonce: 'Calcule l’aire (u.a.) de la partie située sur [0 ; 1].',
      format: { kind: 'nombre', attendu: '2/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'morceau', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '-2/3' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : $−\\int_{0}^{1} (x^{2} − 1)\\,dx$.',
      retourFaux: 'f ≤ 0 sur [0 ; 1] : A = $\\int_{0}^{1} (1 − x^{2})\\,dx$ = 1 − $\\frac{1}{3}$ = $\\frac{2}{3}$.',
    },
    {
      id: 'q-pb-aire',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-unite', 't-volume'] },
      enonce: 'Calcule l’aire totale (u.a.).',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire-totale', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '2/3' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : $\\frac{2}{3}$ + $\\frac{4}{3}$.',
      retourFaux: '$\\frac{2}{3}$ + $\\int_{1}^{2} (x^{2} − 1)\\,dx$ = $\\frac{2}{3}$ + $\\frac{4}{3}$ = 2. ($\\int_{0}^{2} f$ = $\\frac{2}{3}$ n’est pas l’aire.)',
    },
    {
      id: 'q-volume-formule',
      accompagnement: { nouveauxCas: ['v-aire-formule', 'v-volume-formule'] },
      enonce: 'En tournant autour de l’axe des abscisses, la courbe de f sur [a ; b] engendre un solide de volume :',
      format: { kind: 'choix', choix: ['$\\pi\\int_{a}^{b} f(x)^{2}\\,dx$', '$\\pi\\int_{a}^{b} f(x)\\,dx$', '$\\int_{a}^{b} f(x)^{2}\\,dx$', '$2\\pi\\int_{a}^{b} f(x)\\,dx$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'volume-formule', contexte: 'revolution' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['volume'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chaque tranche est un disque d’aire $\\pi f(x)^{2}$ : V = $\\pi\\int_{a}^{b} f^{2}$.',
    },
    {
      id: 'q-volume',
      accompagnement: { nouveauxCas: ['v-unite', 'v-volume'] },
      enonce: 'Calcule le volume engendré par la rotation de y = $\\sqrt{x}$, pour x entre 0 et 4, autour de l’axe des abscisses.',
      format: { kind: 'expression', attendu: '8pi' },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 'racine' } },
      aide: 'Écris par exemple 5pi ou 2pi/3.',
      diagnostics: [{ si: { valeur: '16pi/3' }, hypotheses: ['volume'] }],
      retourJuste: 'Oui : π × $[\\frac{x^{2}}{2}]_{0}^{4}$.',
      retourFaux: 'V = $\\pi\\int_{0}^{4} (\\sqrt{x})^{2}\\,dx$ = $\\pi\\int_{0}^{4} x\\,dx$ = 8π.',
    },

    // ─── Variantes ───
    {
      id: 'v-aire-formule',
      accompagnement: { nouveauxCas: ['v-volume-formule', 't-aire'] },
      enonce: 'f ≤ g sur [a ; b]. L’aire du domaine compris entre les deux courbes est :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{b} (g − f)$', '$\\int_{a}^{b} (f − g)$', '$\\int_{a}^{b} f + \\int_{a}^{b} g$', '$\\int_{a}^{b} fg$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'aire-formule', contexte: 'g-au-dessus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Haut moins bas : g − f.',
    },
    {
      id: 'v-negative',
      accompagnement: { nouveauxCas: ['v-aire-formule', 't-volume'] },
      enonce: 'f(x) = $−e^{x}$ sur [0 ; 1]. L’aire entre sa courbe et l’axe des abscisses est :',
      format: { kind: 'choix', choix: ['e − 1', '1 − e', '0', 'e'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'signe', contexte: 'moins-exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int_{0}^{1} −e^{x}\\,dx$ = 1 − e < 0 : l’aire est e − 1.',
    },
    {
      id: 'v-entre-courbes',
      accompagnement: { nouveauxCas: ['v-negative', 't-aire'] },
      enonce: 'Calcule l’aire (u.a.) entre y = $x^{2}$ et y = $x^{3}$ sur [0 ; 1].',
      format: { kind: 'nombre', attendu: '1/12' },
      evaluation: { niveau: 'application', situation: { capacite: 'entre-courbes', contexte: 'x2-x3' } },
      diagnostics: [{ si: { valeur: '-1/12' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: '$x^{2}$ ≥ $x^{3}$ sur [0 ; 1] : $\\frac{1}{3} − \\frac{1}{4}$ = $\\frac{1}{12}$.',
    },
    {
      id: 'v-unite',
      accompagnement: { nouveauxCas: ['v-entre-courbes', 't-volume'] },
      enonce: 'Dans un repère où l’unité vaut 3 cm sur chaque axe, une aire vaut 2 u.a. Combien cela fait-il en cm² ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'unite', contexte: 'trois-cm' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['aire'] }, { si: { valeur: '2' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : 1 u.a. = 9 cm².',
      retourFaux: '1 u.a. = 3 × 3 = 9 cm² ; 2 u.a. = 18 cm².',
    },
    {
      id: 'v-pb-morceau',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-entre-courbes', 't-aire'] },
      enonce: 'Calcule l’aire (u.a.) de la partie située sur [0 ; 3].',
      format: { kind: 'nombre', attendu: '9/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'morceau', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-9/2' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: 'g ≤ 0 sur [0 ; 3] : A = $\\int_{0}^{3} (3x − x^{2})\\,dx$ = $\\frac{27}{2}$ − 9 = $\\frac{9}{2}$.',
    },
    {
      id: 'v-pb-aire',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-unite', 't-aire'] },
      enonce: 'Calcule l’aire totale (u.a.).',
      format: { kind: 'nombre', attendu: '19/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'aire-totale', contexte: 'b' } },
      diagnostics: [{ si: { valeur: '-8/3' }, hypotheses: ['aire'] }, { si: { valeur: '8/3' }, hypotheses: ['aire'] }],
      retourJuste: 'Oui : $\\frac{9}{2}$ + $\\frac{11}{6}$.',
      retourFaux: '$\\frac{9}{2}$ + $\\int_{3}^{4} (x^{2} − 3x)\\,dx$ = $\\frac{9}{2}$ + $\\frac{11}{6}$ = $\\frac{19}{3}$.',
    },
    {
      id: 'v-volume-formule',
      accompagnement: { nouveauxCas: ['v-aire-formule', 't-volume'] },
      enonce: 'Le solide engendré par la rotation de la courbe de f est coupé à l’abscisse x. La section est un disque d’aire :',
      format: { kind: 'choix', choix: ['$\\pi f(x)^{2}$', '$\\pi f(x)$', '$2\\pi f(x)$', '$f(x)^{2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'volume-formule', contexte: 'section' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['volume'] }, { si: { choix: 2 }, hypotheses: ['volume'] }],
      retourJuste: 'Oui : un disque de rayon f(x).',
      retourFaux: 'Disque de rayon f(x) : aire $\\pi f(x)^{2}$. (2πf(x) est son périmètre.)',
    },
    {
      id: 'v-volume',
      accompagnement: { nouveauxCas: ['v-unite', 't-aire'] },
      enonce: 'Calcule le volume engendré par la rotation de y = $\\frac{x}{2}$, pour x entre 0 et 2, autour de l’axe des abscisses.',
      format: { kind: 'expression', attendu: '2pi/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 'cone' } },
      aide: 'Écris par exemple 5pi ou 2pi/3.',
      diagnostics: [{ si: { valeur: 'pi' }, hypotheses: ['volume'] }],
      retourJuste: 'Oui : c’est un cône.',
      retourFaux: 'V = $\\pi\\int_{0}^{2} \\frac{x^{2}}{4}\\,dx$ = π × $\\frac{8}{12}$ = $\\frac{2\\pi}{3}$.',
    },

    // ─── Transferts ───
    {
      id: 't-aire',
      enonce: 'Quelle est l’aire (u.a.) entre la courbe de sin et l’axe des abscisses sur [π ; 2π] ?',
      format: { kind: 'choix', choix: ['2', '−2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'signe', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aire'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int_{\\pi}^{2\\pi} \\sin x\\,dx$ = −2 : l’aire est 2.',
    },
    {
      id: 't-volume',
      enonce: 'Quel volume engendre la rotation de y = 2, pour x entre 0 et 3, autour de l’axe des abscisses ?',
      format: { kind: 'choix', choix: ['12π', '6π'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'volume', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['volume'] }],
      retourJuste: 'Oui : un cylindre π × 4 × 3.',
      retourFaux: 'Cylindre de rayon 2 et de hauteur 3 : π × $2^{2}$ × 3 = 12π.',
    },

    // ─── Sondes ───
    {
      id: 's-aire',
      enonce: 'Une aire peut-elle être négative ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'aire', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : une intégrale peut l’être, une aire jamais.',
      retourFaux: 'Non : une aire est toujours positive.',
    },
    {
      id: 's-volume',
      enonce: 'Quelle est l’aire d’un disque de rayon 3 ?',
      format: { kind: 'choix', choix: ['9π', '3π'], bonne: 0 },
      sonde: { hypothese: 'volume', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : π × $3^{2}$.',
      retourFaux: 'π × $3^{2}$ = 9π.',
    },
  ],
};
