import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Valeur moyenne » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. μ = (1/(b − a))∫ₐᵇ f, interprétation (rectangle de même aire), calculs,
 * contexte de vitesse moyenne.
 * Erreurs suivies : division par b − a oubliée ; moyenne des valeurs aux bornes (f(a) + f(b))/2.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_VALEUR_MOYENNE: Seance = {
  id: 'seance-maths-integrales-valeur-moyenne',
  titre: 'Valeur moyenne d’une fonction',
  subjectId: 'maths',
  objectif: 'Calculer et interpréter la valeur moyenne d’une fonction sur un intervalle.',
  objectifs: [
    'Calculer la valeur moyenne d’une fonction.',
    'L’interpréter (rectangle de même aire, vitesse moyenne).',
    'Savoir qu’elle ne dépend pas que des bornes.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/valeur-moyenne',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-constante': ['v-constante'],
    'q-interpretation': ['v-interpretation'],
    'q-bornes': ['v-bornes'],
    'q-calcul': ['v-calcul'],
    'q-calcul-2': ['v-calcul-2'],
    'q-pb-integrale': ['v-pb-integrale'],
    'q-pb-moyenne': ['v-pb-moyenne'],
  },
  limite: 'Les valeurs exactes s’écrivent par exemple 2/pi, (e^2-1)/2 ou ln(3)/2.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-constante' },
    { kind: 'question', id: 'q-interpretation' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-calcul-2' },
    { kind: 'explication', id: 'e-bornes' },
    { kind: 'question', id: 'q-bornes' },
    { kind: 'question', id: 'q-pb-integrale' },
    { kind: 'question', id: 'q-pb-moyenne' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-v', titre: 'Une vitesse moyenne', texte: 'Un mobile a pour vitesse v(t) = $3t^{2}$ (en m/s) entre t = 0 et t = 2 secondes. La distance parcourue est $\\int_{0}^{2} v(t)\\,dt$.' },
    { id: 'c-u', titre: 'La fonction inverse', texte: 'On étudie f(x) = $\\frac{1}{x}$ sur [1 ; e].' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'La valeur moyenne',
      approches: [
        {
          titre: 'La définition, et le rectangle de même aire',
          texte: 'Pour a < b, la valeur moyenne de f sur [a ; b] est :\nμ = $\\frac{1}{b − a}\\int_{a}^{b} f(x)\\,dx$.\nOn intègre, PUIS on divise par la longueur de l’intervalle.\n\nInterprétation : μ(b − a) = $\\int_{a}^{b} f$. Si f ≥ 0, le rectangle de hauteur μ et de base [a ; b] a la même aire que le domaine sous la courbe.\n\nLa valeur moyenne d’une constante est cette constante.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Imagine que la courbe est de l’eau dans un bac : on la laisse se stabiliser à plat. La hauteur atteinte, c’est la valeur moyenne.',
        },
      ],
      exemple: { enonce: 'Valeur moyenne de sin sur [0 ; π].', etapes: ['Intégrale : $\\int_{0}^{\\pi} \\sin x\\,dx$ = [−cos x] = 1 + 1 = 2.', 'Longueur : π − 0 = π.', 'μ = $\\frac{2}{\\pi}$ ≈ 0,64.'] },
    },
    {
      id: 'e-bornes',
      titre: 'Pas seulement les bornes',
      approches: [
        {
          titre: 'Toutes les valeurs comptent',
          texte: 'La valeur moyenne tient compte de TOUTES les valeurs de f sur [a ; b], pas seulement de f(a) et f(b).\nPour x² sur [0 ; 2] : $\\frac{f(0) + f(2)}{2}$ = 2, mais μ = $\\frac{1}{2}$ × $\\frac{8}{3}$ = $\\frac{4}{3}$.\n\nSeulement pour une fonction affine, μ = $\\frac{f(a) + f(b)}{2}$.\n\nEn physique : la vitesse moyenne est la valeur moyenne de la vitesse, c’est-à-dire la distance parcourue (l’intégrale de v) divisée par la durée.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La moyenne de tes notes ne se calcule pas avec la première et la dernière seulement. Pareil ici : toutes les valeurs comptent, d’où l’intégrale.',
        },
      ],
      exemple: { enonce: 'v(t) = 3t² sur [0 ; 2] : vitesse moyenne.', etapes: ['Distance : $\\int_{0}^{2} 3t^{2}\\,dt$ = [t³] = 8 m.', 'Durée : 2 s.', 'Vitesse moyenne : 8/2 = 4 m/s (et non (0 + 12)/2 = 6).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'Intégrale sur [a ; b], divisée par b − a. La valeur moyenne d’une constante est cette constante.',
        },
        {
          titre: 'En physique',
          texte: 'La vitesse moyenne est la valeur moyenne de la vitesse : distance parcourue divisée par la durée.',
        },
      ],
      exemple: { enonce: 'v(t) = $3t^{2}$ sur [0 ; 2].', etapes: ['Distance : $[t^{3}]_{0}^{2}$ = 8 m.', 'Vitesse moyenne : $\\frac{8}{2}$ = 4 m/s.'] },
    },
    {
      id: 'x-division',
      titre: 'Diviser par la longueur',
      approches: [
        {
          titre: 'Pourquoi diviser',
          texte: 'L’intégrale est une aire ; la valeur moyenne est une HAUTEUR. On passe de l’aire à la hauteur en divisant par la largeur b − a.\n\nLa valeur moyenne de la constante 5 sur [0 ; 10] est 5, pas 50.',
        },
        {
          titre: 'Un contrôle',
          texte: 'μ est toujours entre le minimum et le maximum de f sur [a ; b]. Si ton résultat en sort, la division manque probablement.',
        },
      ],
      exemple: { enonce: 'μ de 2x sur [0 ; 4].', etapes: ['$\\int_{0}^{4} 2x\\,dx$ = 16.', 'μ = $\\frac{16}{4}$ = 4, entre 0 et 8.'] },
    },
    {
      id: 'x-bornes',
      titre: 'La moyenne des extrémités ne suffit pas',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: '$x^{2}$ sur [0 ; 3] : $\\frac{f(0) + f(3)}{2}$ = 4,5, mais μ = $\\frac{1}{3}$ × 9 = 3. La courbe passe sous la corde : les valeurs intermédiaires sont plus petites.',
        },
        {
          titre: 'La méthode',
          texte: 'Toujours passer par l’intégrale : μ = $\\frac{1}{b − a}\\int_{a}^{b} f$.',
        },
      ],
      exemple: { enonce: 'μ de cos sur [0 ; $\\frac{\\pi}{2}$].', etapes: ['$\\int$ = 1.', 'μ = $\\frac{2}{\\pi}$ ≈ 0,64, et non $\\frac{1 + 0}{2}$.'] },
    },
  ],

  hypotheses: [
    { id: 'division', erreurId: 'maths.integrales.moyenne-sans-division', libelle: 'tu as peut-être oublié de diviser l’intégrale par la longueur de l’intervalle', sondes: ['s-division'], explication: 'x-division', transferts: ['t-division'] },
    { id: 'bornes', erreurId: 'maths.integrales.moyenne-des-bornes', libelle: 'tu as peut-être fait la moyenne des valeurs aux deux bornes au lieu d’intégrer', sondes: ['s-bornes'], explication: 'x-bornes', transferts: ['t-bornes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-constante', 'v-def'] },
      enonce: 'La valeur moyenne de f sur [a ; b] (a < b) est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{b − a}\\int_{a}^{b} f(x)\\,dx$', '$\\int_{a}^{b} f(x)\\,dx$', '$\\frac{f(a) + f(b)}{2}$', '$\\frac{F(b) + F(a)}{2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }, { si: { choix: 2 }, hypotheses: ['bornes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié de diviser par la longueur b − a.' },
        { si: { choix: 2 }, texte: 'Tu as fait la moyenne des bornes : c’est juste seulement pour une fonction affine.' },
        { si: { choix: 3 }, texte: 'Tu as fait la moyenne des primitives : on divise F(b) − F(a) par b − a.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'μ = $\\frac{1}{b − a}\\int_{a}^{b} f$.',
    },
    {
      id: 'q-constante',
      accompagnement: { nouveauxCas: ['v-def', 'v-constante'] },
      enonce: 'Quelle est la valeur moyenne de la fonction constante égale à 5 sur [0 ; 10] ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constante', contexte: 'cinq' } },
      diagnostics: [{ si: { valeur: '50' }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{50}{10}$.',
      retourFaux: '$\\frac{1}{10}$ × 50 = 5 : la moyenne d’une constante est cette constante.',
    },
    {
      id: 'q-interpretation',
      accompagnement: { nouveauxCas: ['v-constante', 'v-interpretation'] },
      enonce: 'f est positive sur [a ; b] et μ est sa valeur moyenne. Le rectangle de base [a ; b] et de hauteur μ :',
      format: { kind: 'choix', choix: ['a la même aire que le domaine sous la courbe', 'a une aire égale à μ', 'touche la courbe en a et en b', 'est toujours au-dessus de la courbe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpretation', contexte: 'rectangle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }, { si: { choix: 2 }, hypotheses: ['bornes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’aire du rectangle est μ × (b − a), pas μ.' },
        { si: { choix: 2 }, texte: 'Le rectangle n’a aucune raison de toucher la courbe aux bornes.' },
        { si: { choix: 3 }, texte: 'Il est au-dessus à certains endroits et au-dessous à d’autres : les aires se compensent.' },
      ],
      retourJuste: 'Oui : μ(b − a) = $\\int_{a}^{b} f$.',
      retourFaux: 'Son aire μ(b − a) est égale à $\\int_{a}^{b} f$, l’aire sous la courbe.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-interpretation', 'v-calcul'] },
      enonce: 'Calcule la valeur moyenne de sin sur [0 ; π].',
      format: { kind: 'expression', attendu: '2/pi' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'sin' } },
      aide: 'Écris par exemple 3/pi.',
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['division'] }, { si: { valeur: '0' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : ≈ 0,64.',
      retourFaux: '$\\int_{0}^{\\pi} \\sin x\\,dx$ = 2, puis on divise par π : $\\frac{2}{\\pi}$.',
    },
    {
      id: 'q-calcul-2',
      accompagnement: { nouveauxCas: ['v-interpretation', 'v-calcul-2'] },
      enonce: 'Calcule la valeur moyenne de exp sur [0 ; 2].',
      format: { kind: 'expression', attendu: '(e^2-1)/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'exp' } },
      aide: 'Écris par exemple (e^3-1)/3.',
      diagnostics: [{ si: { valeur: 'e^2-1' }, hypotheses: ['division'] }, { si: { valeur: '(1+e^2)/2' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : ≈ 3,19.',
      retourFaux: '$\\int_{0}^{2} e^{x}\\,dx$ = $e^{2} − 1$, divisé par 2.',
    },
    {
      id: 'q-bornes',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-bornes'] },
      enonce: 'f(x) = $x^{2}$ sur [0 ; 2]. Sa valeur moyenne est-elle $\\frac{f(0) + f(2)}{2}$ = 2 ?',
      format: { kind: 'choix', choix: ['Non : elle vaut $\\frac{4}{3}$', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'bornes', contexte: 'carre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La moyenne des bornes ne marche que pour une fonction affine. Ici μ = (1/2) × 8/3 = 4/3.' },
      ],
      retourJuste: 'Oui : $\\frac{1}{2}$ × $\\frac{8}{3}$.',
      retourFaux: 'μ = $\\frac{1}{2}\\int_{0}^{2} x^{2}\\,dx$ = $\\frac{1}{2}$ × $\\frac{8}{3}$ = $\\frac{4}{3}$.',
    },
    {
      id: 'q-pb-integrale',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-calcul-2', 'v-pb-integrale'] },
      enonce: 'Quelle distance (en m) le mobile parcourt-il entre t = 0 et t = 2 ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'integrale', contexte: 'vitesse' } },
      retourJuste: 'Oui : $[t^{3}]_{0}^{2}$.',
      retourFaux: '$\\int_{0}^{2} 3t^{2}\\,dt$ = $[t^{3}]_{0}^{2}$ = 8.',
    },
    {
      id: 'q-pb-moyenne',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-calcul-2', 't-bornes'] },
      enonce: 'Quelle est sa vitesse moyenne (en m/s) sur [0 ; 2] ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne', contexte: 'vitesse' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['division'] }, { si: { valeur: '6' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : 8 m en 2 s.',
      retourFaux: '$\\frac{8}{2}$ = 4 m/s. ($\\frac{v(0) + v(2)}{2}$ = 6 ne convient pas : v n’est pas affine.)',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-constante', 't-division'] },
      enonce: 'La valeur moyenne μ de f sur [a ; b] vérifie :',
      format: { kind: 'choix', choix: ['μ(b − a) = $\\int_{a}^{b} f$', 'μ = $\\int_{a}^{b} f$', 'μ = $\\frac{f(a) + f(b)}{2}$', 'μ = f(b) − f(a)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'relation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }, { si: { choix: 2 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'μ(b − a) = $\\int_{a}^{b} f$.',
    },
    {
      id: 'v-constante',
      accompagnement: { nouveauxCas: ['v-def', 't-bornes'] },
      enonce: 'Quelle est la valeur moyenne de la fonction constante égale à −3 sur [1 ; 5] ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constante', contexte: 'moins-trois' } },
      diagnostics: [{ si: { valeur: '-12' }, hypotheses: ['division'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{1}{4}$ × (−12) = −3.',
    },
    {
      id: 'v-interpretation',
      accompagnement: { nouveauxCas: ['v-constante', 't-division'] },
      enonce: 'f est continue sur [a ; b], de minimum m et de maximum M. Sa valeur moyenne μ vérifie :',
      format: { kind: 'choix', choix: ['m ≤ μ ≤ M', 'μ ≥ M', 'μ = $\\frac{m + M}{2}$', 'μ peut dépasser M'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpretation', contexte: 'encadrement' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['bornes'] }, { si: { choix: 3 }, hypotheses: ['division'] }],
      retourJuste: 'Oui : c’est l’inégalité de la moyenne divisée par b − a.',
      retourFaux: 'm(b − a) ≤ $\\int_{a}^{b} f$ ≤ M(b − a), puis on divise par b − a.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-interpretation', 't-bornes'] },
      enonce: 'Calcule la valeur moyenne de cos sur [0 ; $\\frac{\\pi}{2}$].',
      format: { kind: 'expression', attendu: '2/pi' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'cos' } },
      aide: 'Écris par exemple 3/pi.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['division'] }, { si: { valeur: '1/2' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int_{0}^{\\pi/2} \\cos x\\,dx$ = 1, divisé par $\\frac{\\pi}{2}$ : $\\frac{2}{\\pi}$.',
    },
    {
      id: 'v-calcul-2',
      accompagnement: { nouveauxCas: ['v-interpretation', 't-division'] },
      enonce: 'Calcule la valeur moyenne de $\\frac{1}{x}$ sur [1 ; 3].',
      format: { kind: 'expression', attendu: 'ln(3)/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'inverse' } },
      aide: 'Écris par exemple ln(5)/4.',
      diagnostics: [{ si: { valeur: 'ln(3)' }, hypotheses: ['division'] }, { si: { valeur: '2/3' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int_{1}^{3} \\frac{1}{x}\\,dx$ = ln 3, divisé par 2.',
    },
    {
      id: 'v-bornes',
      accompagnement: { nouveauxCas: ['v-calcul', 't-division'] },
      enonce: 'f(x) = $x^{3}$ sur [0 ; 1]. Sa valeur moyenne est-elle $\\frac{f(0) + f(1)}{2}$ = $\\frac{1}{2}$ ?',
      format: { kind: 'choix', choix: ['Non : elle vaut $\\frac{1}{4}$', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'bornes', contexte: 'cube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'μ = $\\int_{0}^{1} x^{3}\\,dx$ = $\\frac{1}{4}$.',
    },
    {
      id: 'v-pb-integrale',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-calcul-2', 't-division'] },
      enonce: 'Calcule $\\int_{1}^{e} \\frac{1}{x}\\,dx$.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'integrale', contexte: 'inverse-e' } },
      retourJuste: 'Oui : ln e − ln 1.',
      retourFaux: 'ln e − ln 1 = 1.',
    },
    {
      id: 'v-pb-moyenne',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-calcul-2', 't-bornes'] },
      enonce: 'Donne la valeur moyenne de f sur [1 ; e].',
      format: { kind: 'expression', attendu: '1/(e-1)' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne', contexte: 'inverse-e' } },
      aide: 'Écris par exemple 2/(e+1).',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['division'] }, { si: { valeur: '(1+1/e)/2' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : ≈ 0,58.',
      retourFaux: 'μ = $\\frac{1}{e − 1}$ × 1 = $\\frac{1}{e − 1}$.',
    },

    // ─── Transferts ───
    {
      id: 't-division',
      enonce: 'Quelle est la valeur moyenne de 2x sur [0 ; 4] ?',
      format: { kind: 'choix', choix: ['4', '16'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'transfert-division' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['division'] }],
      retourJuste: 'Oui : $\\frac{16}{4}$.',
      retourFaux: '16 est l’intégrale ; divisée par 4 : 4.',
    },
    {
      id: 't-bornes',
      enonce: 'Quelle est la valeur moyenne de $x^{2}$ sur [0 ; 3] ?',
      format: { kind: 'choix', choix: ['3', '4,5'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'transfert-bornes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : $\\frac{9}{3}$.',
      retourFaux: '$\\frac{1}{3}\\int_{0}^{3} x^{2}\\,dx$ = $\\frac{9}{3}$ = 3. (4,5 = $\\frac{f(0) + f(3)}{2}$.)',
    },

    // ─── Sondes ───
    {
      id: 's-division',
      enonce: 'Quelle est la valeur moyenne de la constante 7 sur [0 ; 10] ?',
      format: { kind: 'choix', choix: ['7', '70'], bonne: 0 },
      sonde: { hypothese: 'division', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '7 : la moyenne d’une constante est cette constante.',
    },
    {
      id: 's-bornes',
      enonce: 'Pour calculer une valeur moyenne, suffit-il de connaître f(a) et f(b) ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'bornes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : toutes les valeurs comptent.',
      retourFaux: 'Non, sauf pour une fonction affine.',
    },
  ],
};
