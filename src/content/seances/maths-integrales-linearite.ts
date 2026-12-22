import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Linéarité » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. ∫(αf + βg) = α∫f + β∫g, intégrale d'une constante, justification par les
 * primitives, décomposition d'un quotient avant d'intégrer ; la linéarité ne vaut pas pour le produit.
 * Erreurs suivies : ∫fg = ∫f × ∫g ; constante ajoutée sans la multiplier par la longueur de l'intervalle.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_LINEARITE: Seance = {
  id: 'seance-maths-integrales-linearite',
  titre: 'Linéarité de l’intégrale',
  subjectId: 'maths',
  objectif: 'Calculer une intégrale par linéarité, sans l’étendre aux produits.',
  objectifs: [
    'Séparer une somme et sortir une constante d’une intégrale.',
    'Savoir pourquoi c’est vrai.',
    'Savoir qu’on ne peut pas séparer un produit.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/linearite',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-constante': ['v-constante'],
    'q-produit': ['v-produit'],
    'q-pourquoi': ['v-pourquoi'],
    'q-utiliser': ['v-utiliser'],
    'q-decomposer': ['v-decomposer'],
    'q-pb-combinaison': ['v-pb-combinaison'],
    'q-pb-constante': ['v-pb-constante'],
  },
  limite: 'Les valeurs exactes contenant π, e ou ln s’écrivent par exemple 4+pi ou 3/2+ln(2).',

  deroule: [
    { kind: 'explication', id: 'e-linearite' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-constante' },
    { kind: 'question', id: 'q-pourquoi' },
    { kind: 'question', id: 'q-utiliser' },
    { kind: 'question', id: 'q-pb-combinaison' },
    { kind: 'question', id: 'q-pb-constante' },
    { kind: 'explication', id: 'e-limites' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'question', id: 'q-decomposer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-l', titre: 'Deux intégrales connues', texte: 'On sait que $\\int_{0}^{2} f(x)\\,dx$ = 3 et $\\int_{0}^{2} g(x)\\,dx$ = −1.' },
    { id: 'c-m', titre: 'Deux autres intégrales connues', texte: 'On sait que $\\int_{1}^{4} f(x)\\,dx$ = 5 et $\\int_{1}^{4} g(x)\\,dx$ = 2.' },
  ],

  explications: [
    {
      id: 'e-linearite',
      titre: 'La linéarité',
      approches: [
        {
          titre: 'L’énoncé, et pourquoi',
          texte: '$\\int_{a}^{b} (αf + βg)$ = $α\\int_{a}^{b} f$ + $β\\int_{a}^{b} g$.\nOn peut séparer une somme et sortir les constantes multiplicatives.\n\nCas particulier : $\\int_{a}^{b} k\\,dx$ = k(b − a), car kx est une primitive de k.\n\nPourquoi : si F′ = f et G′ = g, alors (αF + βG)′ = αf + βg. Donc αF + βG est une primitive de αf + βg, et le crochet donne le résultat.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une intégrale d’une somme, c’est la somme des intégrales. Et un nombre en facteur peut sortir devant.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{\\pi} (2\\sin x + 1)\\,dx$.', etapes: ['On sépare : 2$\\int_{0}^{\\pi} \\sin x\\,dx$ + $\\int_{0}^{\\pi} 1\\,dx$.', 'On sait que $\\int_{0}^{\\pi} \\sin x\\,dx$ = 2, et $\\int_{0}^{\\pi} 1\\,dx$ = 1 × (π − 0) = π.', 'Résultat : 2 × 2 + π = 4 + π.'] },
    },
    {
      id: 'e-limites',
      titre: 'Ce que la linéarité ne permet pas',
      approches: [
        {
          titre: 'Pas de produit : décomposer d’abord',
          texte: '$\\int_{0}^{1} x × x\\,dx$ = $\\int_{0}^{1} x^{2}\\,dx$ = $\\frac{1}{3}$, mais $(\\int_{0}^{1} x\\,dx)^{2}$ = $\\frac{1}{4}$.\nL’intégrale d’un produit n’est PAS le produit des intégrales (pour un produit, on verra l’intégration par parties).\n\nUn quotient comme $\\frac{x^{2} + 1}{x}$ se décompose d’abord en x + $\\frac{1}{x}$ : ensuite seulement on intègre terme à terme.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La linéarité marche pour les « + » et les nombres devant. Pour un « × » ou un « ÷ » entre fonctions, il faut d’abord transformer l’expression.',
        },
      ],
      exemple: { enonce: '$\\int_{1}^{2} \\frac{x^{2} + 1}{x}\\,dx$.', etapes: ['On décompose : $\\frac{x^{2} + 1}{x}$ = x + $\\frac{1}{x}$.', 'On sépare : $\\int_{1}^{2} x\\,dx$ = [x²/2] = 2 − 1/2 = 3/2 ; $\\int_{1}^{2} \\frac{1}{x}\\,dx$ = ln 2.', 'Résultat : $\\frac{3}{2}$ + ln 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Ce qu’on peut faire',
          texte: 'Séparer une somme, sortir une constante multiplicative. $\\int_{a}^{b} k\\,dx$ = k(b − a).',
        },
        {
          titre: 'Ce qu’on ne peut pas faire',
          texte: 'Séparer un produit ou un quotient d’intégrales. Il faut développer, décomposer, ou intégrer par parties.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{2} (f + 4)$ avec $\\int_{0}^{2} f$ = 3.', etapes: ['= 3 + $\\int_{0}^{2} 4\\,dx$.', '= 3 + 8 = 11.'] },
    },
    {
      id: 'x-produit',
      titre: 'L’intégrale d’un produit',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: '$\\int_{0}^{1} x^{2}\\,dx$ = $\\frac{1}{3}$ ; $\\int_{0}^{1} x\\,dx$ × $\\int_{0}^{1} x\\,dx$ = $\\frac{1}{4}$. Différents.\n\nC’est comme pour la dérivée : (FG)′ n’est pas F′G′.',
        },
        {
          titre: 'Que faire',
          texte: 'Développer si possible ($x × x$ = $x^{2}$), sinon intégrer par parties.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{2} x × x\\,dx$.', etapes: ['= $\\int_{0}^{2} x^{2}\\,dx$ = $\\frac{8}{3}$.', 'Et non 2 × 2 = 4.'] },
    },
    {
      id: 'x-constante',
      titre: 'Intégrer une constante',
      approches: [
        {
          titre: 'La longueur compte',
          texte: '$\\int_{a}^{b} k\\,dx$ = $[kx]_{a}^{b}$ = k(b − a) : l’aire d’un rectangle de hauteur k et de largeur b − a.\n\n$\\int_{0}^{2} (f + 4)$ = $\\int_{0}^{2} f$ + 4 × 2, et non $\\int_{0}^{2} f$ + 4.',
        },
        {
          titre: 'Un contrôle',
          texte: '$\\int_{0}^{3} 1\\,dx$ = 3 : un rectangle de hauteur 1 et de largeur 3.',
        },
      ],
      exemple: { enonce: '$\\int_{2}^{7} 3\\,dx$.', etapes: ['= 3 × (7 − 2).', '= 15.'] },
    },
  ],

  hypotheses: [
    { id: 'produit', erreurId: 'maths.integrales.lineaire-produit', libelle: 'tu as peut-être étendu la linéarité au produit de deux fonctions', sondes: ['s-produit'], explication: 'x-produit', transferts: ['t-produit'] },
    { id: 'constante', erreurId: 'maths.integrales.constante-sans-longueur', libelle: 'tu as peut-être ajouté la constante sans la multiplier par la longueur de l’intervalle', sondes: ['s-constante'], explication: 'x-constante', transferts: ['t-constante'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-constante', 'v-def'] },
      enonce: '$\\int_{a}^{b} (αf + βg)$ est égale à :',
      format: { kind: 'choix', choix: ['$α\\int_{a}^{b} f$ + $β\\int_{a}^{b} g$', '$\\int_{a}^{b} f$ + $\\int_{a}^{b} g$ + α + β', '$αβ\\int_{a}^{b} fg$', '$(α + β)\\int_{a}^{b} (f + g)$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as ajouté α et β : ce sont des facteurs, ils restent devant les intégrales.' },
        { si: { choix: 2 }, texte: 'Tu as fait un produit : la linéarité sépare une SOMME, pas un produit.' },
        { si: { choix: 3 }, texte: 'Tu as regroupé les coefficients : α va avec f, β avec g.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On sépare la somme et on sort les constantes : $α\\int f$ + $β\\int g$.',
    },
    {
      id: 'q-constante',
      accompagnement: { nouveauxCas: ['v-def', 'v-constante'] },
      enonce: 'Pour une constante k, $\\int_{a}^{b} k\\,dx$ vaut :',
      format: { kind: 'choix', choix: ['k(b − a)', 'k', 'kb', '0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constante', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['constante'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié la longueur de l’intervalle : $\\int_{a}^{b} k\\,dx$ = [kx] = kb − ka.' },
        { si: { choix: 2 }, texte: 'Tu as oublié de soustraire ka : [kx] de a à b vaut kb − ka.' },
        { si: { choix: 3 }, texte: 'L’intégrale d’une constante non nulle n’est pas nulle (sauf si a = b).' },
      ],
      retourJuste: 'Oui : un rectangle de largeur b − a.',
      retourFaux: '$[kx]_{a}^{b}$ = k(b − a).',
    },
    {
      id: 'q-pourquoi',
      accompagnement: { nouveauxCas: ['v-constante', 'v-pourquoi'] },
      enonce: 'Pourquoi $\\int_{a}^{b} (f + g)$ = $\\int_{a}^{b} f$ + $\\int_{a}^{b} g$ ?',
      format: { kind: 'choix', choix: ['Si F′ = f et G′ = g, alors (F + G)′ = f + g', 'Parce que f + g est positive', 'Parce que F × G est une primitive de f + g', 'C’est une convention'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'somme' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe n’intervient pas : la linéarité marche pour toutes les fonctions continues.' },
        { si: { choix: 2 }, texte: 'Tu as choisi F × G : sa dérivée est F′G + FG′, pas f + g.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas une convention : ça se démontre avec les primitives.' },
      ],
      retourJuste: 'Oui : F + G est une primitive de f + g.',
      retourFaux: 'La dérivée d’une somme est la somme des dérivées : F + G est une primitive de f + g.',
    },
    {
      id: 'q-utiliser',
      accompagnement: { nouveauxCas: ['v-pourquoi', 'v-utiliser'] },
      enonce: 'Calcule $\\int_{0}^{\\pi} (2\\sin x + 1)\\,dx$, sachant que $\\int_{0}^{\\pi} \\sin x\\,dx$ = 2.',
      format: { kind: 'expression', attendu: '4+pi' },
      evaluation: { niveau: 'application', situation: { capacite: 'utiliser', contexte: 'sin' } },
      aide: 'Écris par exemple 3+pi.',
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['constante'] }],
      retourJuste: 'Oui : 2 × 2 + π.',
      retourFaux: '2 × 2 + $\\int_{0}^{\\pi} 1\\,dx$ = 4 + π.',
    },
    {
      id: 'q-pb-combinaison',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-utiliser', 'v-pb-combinaison'] },
      enonce: 'Calcule $\\int_{0}^{2} (2f − 3g)$.',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison', contexte: 'l' } },
      retourJuste: 'Oui : 6 + 3.',
      retourFaux: '2 × 3 − 3 × (−1) = 6 + 3 = 9.',
    },
    {
      id: 'q-pb-constante',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-utiliser', 'v-pb-constante'] },
      enonce: 'Calcule $\\int_{0}^{2} (f(x) + 4)\\,dx$.',
      format: { kind: 'nombre', attendu: '11' },
      evaluation: { niveau: 'application', situation: { capacite: 'avec-constante', contexte: 'l' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['constante'] }],
      retourJuste: 'Oui : 3 + 8.',
      retourFaux: '3 + $\\int_{0}^{2} 4\\,dx$ = 3 + 4 × 2 = 11.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-pb-combinaison', 'v-produit'] },
      enonce: '$\\int_{0}^{1} x\\,dx$ = $\\frac{1}{2}$. A-t-on $\\int_{0}^{1} x × x\\,dx$ = $\\frac{1}{2}$ × $\\frac{1}{2}$ ?',
      format: { kind: 'choix', choix: ['Non : elle vaut $\\frac{1}{3}$', 'Oui : $\\frac{1}{4}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit', contexte: 'x-fois-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as multiplié les intégrales : x × x = x², et $\\int_{0}^{1} x^{2}\\,dx$ = 1/3, pas 1/4.' },
      ],
      retourJuste: 'Oui : $\\int_{0}^{1} x^{2}\\,dx$ = $\\frac{1}{3}$.',
      retourFaux: '$x × x$ = $x^{2}$ et $\\int_{0}^{1} x^{2}\\,dx$ = $\\frac{1}{3}$ ≠ $\\frac{1}{4}$.',
    },
    {
      id: 'q-decomposer',
      accompagnement: { nouveauxCas: ['v-pb-constante', 'v-decomposer'] },
      enonce: 'Calcule $\\int_{1}^{2} \\frac{x^{2} + 1}{x}\\,dx$.',
      format: { kind: 'expression', attendu: '3/2+ln(2)' },
      evaluation: { niveau: 'application', situation: { capacite: 'decomposer', contexte: 'x-plus-1-sur-x' } },
      aide: 'Écris par exemple 1/2+ln(3).',
      retourJuste: 'Oui : $\\int_{1}^{2} x\\,dx$ + $\\int_{1}^{2} \\frac{1}{x}\\,dx$.',
      retourFaux: '$\\frac{x^{2} + 1}{x}$ = $x + \\frac{1}{x}$ : $\\frac{3}{2}$ + ln 2.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-constante', 't-produit'] },
      enonce: '$\\int_{a}^{b} (f − 2g)$ est égale à :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{b} f$ − $2\\int_{a}^{b} g$', '$\\int_{a}^{b} f$ − $\\int_{a}^{b} g$ − 2', '$−2\\int_{a}^{b} fg$', '$\\int_{a}^{b} f$ + $2\\int_{a}^{b} g$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'difference' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['produit'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int f$ − $2\\int g$.',
    },
    {
      id: 'v-constante',
      accompagnement: { nouveauxCas: ['v-def', 't-constante'] },
      enonce: 'Calcule $\\int_{2}^{7} 3\\,dx$.',
      format: { kind: 'nombre', attendu: '15' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constante', contexte: 'trois' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['constante'] }],
      retourJuste: 'Oui : 3 × 5.',
      retourFaux: '3 × (7 − 2) = 15.',
    },
    {
      id: 'v-pourquoi',
      accompagnement: { nouveauxCas: ['v-constante', 't-produit'] },
      enonce: 'Pourquoi $\\int_{a}^{b} 3f$ = $3\\int_{a}^{b} f$ ?',
      format: { kind: 'choix', choix: ['Si F′ = f, alors (3F)′ = 3f', 'Parce que 3 est positif', 'Parce que $F^{3}$ est une primitive de 3f', 'C’est une convention'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'facteur' } },
      retourJuste: 'Oui.',
      retourFaux: '3F est une primitive de 3f.',
    },
    {
      id: 'v-utiliser',
      accompagnement: { nouveauxCas: ['v-pourquoi', 't-constante'] },
      enonce: 'Calcule $\\int_{0}^{1} (3e^{x} − 2x)\\,dx$.',
      format: { kind: 'expression', attendu: '3e-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'utiliser', contexte: 'exp' } },
      aide: 'Écris par exemple 2e-1.',
      retourJuste: 'Oui : 3(e − 1) − 1.',
      retourFaux: '$3\\int_{0}^{1} e^{x}\\,dx$ − $2\\int_{0}^{1} x\\,dx$ = 3(e − 1) − 1 = 3e − 4.',
    },
    {
      id: 'v-pb-combinaison',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-utiliser', 't-produit'] },
      enonce: 'Calcule $\\int_{1}^{4} (3f − g)$.',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison', contexte: 'm' } },
      retourJuste: 'Oui : 15 − 2.',
      retourFaux: '3 × 5 − 2 = 13.',
    },
    {
      id: 'v-pb-constante',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-utiliser', 't-constante'] },
      enonce: 'Calcule $\\int_{1}^{4} (g(x) − 2)\\,dx$.',
      format: { kind: 'nombre', attendu: '-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'avec-constante', contexte: 'm' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['constante'] }],
      retourJuste: 'Oui : 2 − 6.',
      retourFaux: '2 − $\\int_{1}^{4} 2\\,dx$ = 2 − 2 × 3 = −4.',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-pb-combinaison', 't-constante'] },
      enonce: 'A-t-on $\\int_{0}^{1} e^{x} × e^{x}\\,dx$ = $(\\int_{0}^{1} e^{x}\\,dx)^{2}$ ?',
      format: { kind: 'choix', choix: ['Non : $\\frac{e^{2} − 1}{2}$ ≠ $(e − 1)^{2}$', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : environ 3,19 contre 2,95.',
      retourFaux: '$e^{x} × e^{x}$ = $e^{2x}$, d’intégrale $\\frac{e^{2} − 1}{2}$ ≈ 3,19 ; $(e − 1)^{2}$ ≈ 2,95.',
    },
    {
      id: 'v-decomposer',
      accompagnement: { nouveauxCas: ['v-pb-constante', 't-produit'] },
      enonce: 'Calcule $\\int_{1}^{e} \\frac{x + 2}{x}\\,dx$.',
      format: { kind: 'expression', attendu: 'e+1' },
      evaluation: { niveau: 'application', situation: { capacite: 'decomposer', contexte: 'un-plus-2-sur-x' } },
      aide: 'Écris par exemple e-2.',
      retourJuste: 'Oui : (e − 1) + 2.',
      retourFaux: '$\\frac{x + 2}{x}$ = $1 + \\frac{2}{x}$ : (e − 1) + 2 ln e = e + 1.',
    },

    // ─── Transferts ───
    {
      id: 't-produit',
      enonce: '$\\int_{0}^{2} x\\,dx$ = 2. Que vaut $\\int_{0}^{2} x × x\\,dx$ ?',
      format: { kind: 'choix', choix: ['$\\frac{8}{3}$', '4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['produit'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\int_{0}^{2} x^{2}\\,dx$ = $\\frac{8}{3}$, pas 2 × 2.',
    },
    {
      id: 't-constante',
      enonce: '$\\int_{0}^{3} h(x)\\,dx$ = 2. Que vaut $\\int_{0}^{3} (h(x) + 1)\\,dx$ ?',
      format: { kind: 'choix', choix: ['5', '3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'avec-constante', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['constante'] }],
      retourJuste: 'Oui : 2 + 3.',
      retourFaux: '2 + 1 × 3 = 5.',
    },

    // ─── Sondes ───
    {
      id: 's-produit',
      enonce: 'La dérivée d’un produit FG est-elle F′G′ ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : (FG)′ = F′G + FG′.',
      retourFaux: '(FG)′ = F′G + FG′.',
    },
    {
      id: 's-constante',
      enonce: 'Que vaut $\\int_{0}^{3} 1\\,dx$ ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      sonde: { hypothese: 'constante', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : un rectangle 1 × 3.',
      retourFaux: '$[x]_{0}^{3}$ = 3.',
    },
  ],
};
