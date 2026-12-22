import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Changement de variable affine » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * COURS PARTIEL : la leçon maths-integrales ne traite pas le changement de variable affine. La séance apporte la règle
 * (primitive de f(αx + β) égale à (1/α)F(αx + β)), le passage de dx à du et le changement des bornes.
 * Type de savoir : concept mathématique (technique de calcul).
 * Erreurs suivies : facteur 1/α oublié (erreur partagée avec la séance « Primitives ») ; bornes non changées.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_CHANGEMENT_VARIABLE: Seance = {
  id: 'seance-maths-integrales-changement-variable',
  titre: 'Changement de variable affine',
  subjectId: 'maths',
  objectif: 'Intégrer une fonction de la forme f(αx + β) en posant u = αx + β, sans oublier le facteur ni les bornes.',
  objectifs: [
    'Trouver une primitive de f(αx + β), sans oublier le facteur 1/α.',
    'Changer de variable dans une intégrale : dx et les bornes.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/changement-variable-affine',
  review: 'pending',
  variantes: {
    'q-formule': ['v-formule'],
    'q-bornes-regle': ['v-bornes-regle'],
    'q-dx': ['v-dx'],
    'q-pourquoi': ['v-pourquoi'],
    'q-primitive': ['v-primitive'],
    'q-calcul': ['v-calcul'],
    'q-pb-bornes': ['v-pb-bornes'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'Le changement de variable se rédige sur papier (u, du, nouvelles bornes) : ici on vérifie chaque élément.',

  deroule: [
    { kind: 'explication', id: 'e-principe' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-pourquoi' },
    { kind: 'question', id: 'q-primitive' },
    { kind: 'explication', id: 'e-bornes' },
    { kind: 'question', id: 'q-dx' },
    { kind: 'question', id: 'q-bornes-regle' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-pb-bornes' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Une puissance', texte: 'I = $\\int_{0}^{1} (2x + 1)^{3}\\,dx$. On pose u = 2x + 1.' },
    { id: 'c-b', titre: 'Une exponentielle', texte: 'J = $\\int_{1}^{2} e^{3x − 3}\\,dx$. On pose u = 3x − 3.' },
  ],

  explications: [
    {
      id: 'e-principe',
      titre: 'Primitive de f(αx + β)',
      approches: [
        {
          titre: 'La règle, et pourquoi le 1/α',
          texte: 'Si F est une primitive de f et α ≠ 0, une primitive de f(αx + β) est $\\frac{1}{α}F(αx + β)$.\n\nPourquoi : en dérivant F(αx + β), la composée fait apparaître le facteur α. Le $\\frac{1}{α}$ est là pour l’annuler :\n$(\\frac{1}{α}F(αx + β))′$ = $\\frac{1}{α}$ × α × f(αx + β) = f(αx + β).\n\nExemples : cos(2x) → $\\frac{1}{2}$sin(2x) ; $e^{3x − 3}$ → $\\frac{1}{3}e^{3x − 3}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On intègre comme si c’était x, puis on divise par le nombre devant x, pour compenser le facteur qui apparaîtrait en dérivant.',
        },
      ],
      exemple: { enonce: 'Une primitive de $(2x + 1)^{3}$.', etapes: ['On intègre la puissance : u³ → $\\frac{u^{4}}{4}$, avec u = 2x + 1.', 'On divise par α = 2 : $\\frac{1}{2}$ × $\\frac{(2x + 1)^{4}}{4}$.', 'F(x) = $\\frac{(2x + 1)^{4}}{8}$. Contrôle : F′(x) = 4 × 2 × (2x + 1)³ / 8 = (2x + 1)³.'] },
    },
    {
      id: 'e-bornes',
      titre: 'Changer de variable dans une intégrale',
      approches: [
        {
          titre: 'Les trois changements',
          texte: 'On pose u = αx + β.\n1. du = α dx, donc dx = $\\frac{du}{α}$ (le facteur 1/α).\n2. Les bornes changent aussi : x = a donne u = αa + β, x = b donne u = αb + β.\n3. On intègre en u, avec les nouvelles bornes.\n\nPourquoi changer les bornes : la nouvelle intégrale « parle » de u, pas de x. Garder les anciennes bornes mélange les deux.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tout ce qui parlait de x doit parler de u : la fonction, le dx et les bornes. On n’en oublie aucun.',
        },
      ],
      exemple: { enonce: 'I = $\\int_{0}^{1} (2x + 1)^{3}\\,dx$, avec u = 2x + 1.', etapes: ['dx = $\\frac{du}{2}$.', 'Bornes : x = 0 donne u = 1 ; x = 1 donne u = 3.', 'I = $\\frac{1}{2}\\int_{1}^{3} u^{3}\\,du$ = $\\frac{1}{2}$ × $\\frac{3^{4} − 1^{4}}{4}$ = $\\frac{1}{2}$ × 20 = 10.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Deux oublis à éviter',
          texte: 'Le facteur $\\frac{1}{α}$ (dx = $\\frac{du}{α}$) et les nouvelles bornes (αa + β et αb + β).',
        },
        {
          titre: 'Deux méthodes équivalentes',
          texte: 'Soit on change de variable ET de bornes, soit on garde x et on utilise la primitive $\\frac{1}{α}F(αx + β)$ avec les bornes d’origine.',
        },
      ],
      exemple: { enonce: 'J = $\\int_{1}^{2} e^{3x − 3}\\,dx$.', etapes: ['u de 0 à 3, dx = $\\frac{du}{3}$.', 'J = $\\frac{1}{3}(e^{3} − 1)$.'] },
    },
    {
      id: 'x-facteur',
      titre: 'Le facteur 1/α',
      approches: [
        {
          titre: 'D’où il vient',
          texte: 'La dérivée de F(αx + β) est αf(αx + β) : il y a un α en trop. On le compense en multipliant par $\\frac{1}{α}$.\n\nEn changeant de variable, c’est dx = $\\frac{du}{α}$ qui l’apporte.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Dérive ta primitive : (−cos(4x))′ = 4 sin(4x), pas sin(4x). Une primitive de sin(4x) est donc $−\\frac{1}{4}$cos(4x).',
        },
      ],
      exemple: { enonce: 'Une primitive de $e^{5x}$.', etapes: ['$(e^{5x})′$ = $5e^{5x}$.', 'Une primitive : $\\frac{1}{5}e^{5x}$.'] },
    },
    {
      id: 'x-bornes',
      titre: 'Changer les bornes',
      approches: [
        {
          titre: 'Les bornes suivent la variable',
          texte: 'Les bornes a et b sont des valeurs de x. Quand on intègre en u, il faut les valeurs de u correspondantes : αa + β et αb + β.\n\n$\\int_{1}^{2} (x − 1)^{2}\\,dx$ avec u = x − 1 : u va de 0 à 1, pas de 1 à 2.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Remplacer x par chaque borne dans u = αx + β, et écrire les résultats AVANT d’intégrer.',
        },
      ],
      exemple: { enonce: '$\\int_{1}^{2} (x − 1)^{2}\\,dx$.', etapes: ['u = x − 1 : bornes 0 et 1.', '$\\int_{0}^{1} u^{2}\\,du$ = $\\frac{1}{3}$.'] },
    },
  ],

  hypotheses: [
    { id: 'facteur', erreurId: 'maths.integrales.primitive-facteur-oublie', libelle: 'tu as peut-être oublié le facteur un sur alpha', sondes: ['s-facteur'], explication: 'x-facteur', transferts: ['t-facteur'] },
    { id: 'bornes', erreurId: 'maths.integrales.cdv-bornes-non-changees', libelle: 'tu as peut-être gardé les anciennes bornes après avoir changé de variable', sondes: ['s-bornes'], explication: 'x-bornes', transferts: ['t-bornes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-pourquoi', 'v-formule'] },
      enonce: 'F est une primitive de f et α ≠ 0. Une primitive de f(αx + β) est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{α}F(αx + β)$', 'F(αx + β)', 'αF(αx + β)', '$\\frac{1}{α}F(x)$ + β'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }, { si: { choix: 2 }, hypotheses: ['facteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le 1/α : en dérivant F(αx + β), un facteur α apparaît.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié par α : il faut DIVISER, pour compenser le α qui apparaît en dérivant.' },
        { si: { choix: 3 }, texte: 'Tu as sorti αx + β de F : la primitive garde F(αx + β).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La dérivée de F(αx + β) est αf(αx + β) : on divise par α.',
    },
    {
      id: 'q-pourquoi',
      accompagnement: { nouveauxCas: ['v-formule', 'v-pourquoi'] },
      enonce: 'Pourquoi $\\frac{1}{2}$sin(2x) est-elle une primitive de cos(2x) ?',
      format: { kind: 'choix', choix: ['Sa dérivée vaut $\\frac{1}{2}$ × 2cos(2x) = cos(2x)', 'Parce que sin est une primitive de cos', 'Parce que $\\frac{1}{2}$ est la moitié de 2', 'Ce n’est pas une primitive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'cos2x' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['facteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'sin est une primitive de cos, mais (sin 2x)′ = 2 cos 2x : il faut le ½ pour compenser.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas un jeu de nombres : c’est la dérivée qui le prouve, ½ × 2 cos(2x).' },
        { si: { choix: 3 }, texte: 'C’en est une : sa dérivée vaut bien cos(2x).' },
      ],
      retourJuste: 'Oui : on contrôle en dérivant.',
      retourFaux: '$(\\frac{1}{2}\\sin(2x))′$ = $\\frac{1}{2}$ × 2cos(2x) = cos(2x).',
    },
    {
      id: 'q-primitive',
      accompagnement: { nouveauxCas: ['v-pourquoi', 'v-primitive'] },
      enonce: 'Donne une primitive de $(3x − 1)^{4}$.',
      format: { kind: 'expression', attendu: '(3x-1)^5/15', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive', contexte: 'puissance' } },
      aide: 'Écris par exemple (2x+1)^3/6.',
      diagnostics: [{ si: { valeur: '(3x-1)^5/5' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui : $\\frac{1}{3}$ × $\\frac{(3x − 1)^{5}}{5}$.',
      retourFaux: '$\\frac{1}{3}$ × $\\frac{(3x − 1)^{5}}{5}$ = $\\frac{(3x − 1)^{5}}{15}$.',
    },
    {
      id: 'q-dx',
      accompagnement: { nouveauxCas: ['v-primitive', 'v-dx'] },
      enonce: 'On pose u = 2x + 1. Alors dx s’écrit :',
      format: { kind: 'choix', choix: ['$\\frac{du}{2}$', '2 du', 'du', 'du − 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dx', contexte: 'deux' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['facteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : du = 2 dx, donc dx = du/2.' },
        { si: { choix: 2 }, texte: 'Tu as oublié le facteur : du = 2 dx, pas dx.' },
        { si: { choix: 3 }, texte: 'Le +1 disparaît en dérivant : du = 2 dx, donc dx = du/2.' },
      ],
      retourJuste: 'Oui : du = 2 dx.',
      retourFaux: 'du = 2 dx, donc dx = $\\frac{du}{2}$.',
    },
    {
      id: 'q-bornes-regle',
      accompagnement: { nouveauxCas: ['v-dx', 'v-bornes-regle'] },
      enonce: 'Dans $\\int_{a}^{b} f(αx + β)\\,dx$, on pose u = αx + β. Les nouvelles bornes sont :',
      format: { kind: 'choix', choix: ['αa + β et αb + β', 'a et b', '$\\frac{a − β}{α}$ et $\\frac{b − β}{α}$', 'αa et αb'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as gardé les bornes en x : la nouvelle intégrale est en u, il faut transformer les bornes.' },
        { si: { choix: 2 }, texte: 'Tu as fait l’opération inverse : on remplace x par a dans u = αx + β.' },
        { si: { choix: 3 }, texte: 'Tu as oublié β : u = αa + β.' },
      ],
      retourJuste: 'Oui : on remplace x par a et b dans u.',
      retourFaux: 'u = αx + β : pour x = a, u = αa + β ; pour x = b, u = αb + β.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-dx', 'v-calcul'] },
      enonce: 'Calcule $\\int_{0}^{\\pi/4} \\cos(2x)\\,dx$.',
      format: { kind: 'expression', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'cos' } },
      aide: 'Écris un nombre, ou par exemple sqrt(2)/2.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['facteur'] }, { si: { valeur: 'sqrt(2)/4' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : $[\\frac{1}{2}\\sin(2x)]_{0}^{\\pi/4}$.',
      retourFaux: '$[\\frac{1}{2}\\sin(2x)]_{0}^{\\pi/4}$ = $\\frac{1}{2}$ sin($\\frac{\\pi}{2}$) = $\\frac{1}{2}$.',
    },
    {
      id: 'q-pb-bornes',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-bornes'] },
      enonce: 'Entre quelles valeurs varie u ?',
      format: { kind: 'choix', choix: ['De 1 à 3', 'De 0 à 1', 'De 0 à 3', 'De 1 à 2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nouvelles-bornes', contexte: 'a' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as gardé les bornes en x : avec u = 2x + 1, x = 0 donne u = 1 et x = 1 donne u = 3.' },
        { si: { choix: 2 }, texte: 'Pour x = 0, u = 2 × 0 + 1 = 1, pas 0.' },
        { si: { choix: 3 }, texte: 'Pour x = 1, u = 2 × 1 + 1 = 3, pas 2.' },
      ],
      retourJuste: 'Oui : 2 × 0 + 1 et 2 × 1 + 1.',
      retourFaux: 'x = 0 donne u = 1 ; x = 1 donne u = 3.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-calcul', 't-bornes'] },
      enonce: 'Calcule I.',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'a' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['facteur'] }, { si: { valeur: '1/8' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'I = $\\frac{1}{2}\\int_{1}^{3} u^{3}\\,du$ = $\\frac{1}{2}$ × $\\frac{81 − 1}{4}$ = 10.',
    },

    // ─── Variantes ───
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-pourquoi', 't-facteur'] },
      enonce: 'Pour α ≠ 0, une primitive de $e^{αx + β}$ est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{α}e^{αx + β}$', '$e^{αx + β}$', '$αe^{αx + β}$', '$e^{\\frac{x}{α}}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }, { si: { choix: 2 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: '$(e^{αx + β})′$ = $αe^{αx + β}$ : on divise par α.',
    },
    {
      id: 'v-pourquoi',
      accompagnement: { nouveauxCas: ['v-formule', 't-bornes'] },
      enonce: 'Pourquoi $\\frac{1}{3}$sin(3x + 1) est-elle une primitive de cos(3x + 1) ?',
      format: { kind: 'choix', choix: ['Sa dérivée vaut $\\frac{1}{3}$ × 3cos(3x + 1)', 'Parce que sin est une primitive de cos', 'Parce que 3x + 1 est affine', 'Ce n’est pas une primitive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'cos3x' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On dérive : $\\frac{1}{3}$ × 3cos(3x + 1) = cos(3x + 1).',
    },
    {
      id: 'v-primitive',
      accompagnement: { nouveauxCas: ['v-pourquoi', 't-facteur'] },
      enonce: 'Donne une primitive de $\\frac{1}{2x + 1}$ sur ]$−\\frac{1}{2}$ ; +∞[.',
      format: { kind: 'expression', attendu: 'ln(2x+1)/2', aUneConstantePres: true, domaine: [0, 3] },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive', contexte: 'inverse' } },
      aide: 'Écris par exemple ln(3x+2)/3.',
      diagnostics: [{ si: { valeur: 'ln(2x+1)' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{1}{2}$ln(2x + 1) : la dérivée de ln(2x + 1) est $\\frac{2}{2x + 1}$.',
    },
    {
      id: 'v-dx',
      accompagnement: { nouveauxCas: ['v-primitive', 't-bornes'] },
      enonce: 'On pose u = 5x − 2. Alors dx s’écrit :',
      format: { kind: 'choix', choix: ['$\\frac{du}{5}$', '5 du', 'du', 'du + 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'dx', contexte: 'cinq' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'du = 5 dx, donc dx = $\\frac{du}{5}$.',
    },
    {
      id: 'v-bornes-regle',
      accompagnement: { nouveauxCas: ['v-dx', 't-facteur'] },
      enonce: 'Dans $\\int_{1}^{2} f(3x − 1)\\,dx$, on pose u = 3x − 1. Entre quelles valeurs varie u ?',
      format: { kind: 'choix', choix: ['De 2 à 5', 'De 1 à 2', 'De 3 à 6', 'De 0 à 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bornes', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: '3 × 1 − 1 = 2 et 3 × 2 − 1 = 5.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-dx', 't-facteur'] },
      enonce: 'Calcule $\\int_{0}^{1} e^{2x}\\,dx$.',
      format: { kind: 'expression', attendu: '(e^2-1)/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul', contexte: 'exp' } },
      aide: 'Écris par exemple (e^3-1)/3.',
      diagnostics: [{ si: { valeur: 'e^2-1' }, hypotheses: ['facteur'] }, { si: { valeur: '(e-1)/2' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: '$[\\frac{1}{2}e^{2x}]_{0}^{1}$ = $\\frac{e^{2} − 1}{2}$.',
    },
    {
      id: 'v-pb-bornes',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-calcul', 't-facteur'] },
      enonce: 'Entre quelles valeurs varie u ?',
      format: { kind: 'choix', choix: ['De 0 à 3', 'De 1 à 2', 'De 3 à 6', 'De 0 à 2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nouvelles-bornes', contexte: 'b' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x = 1 donne u = 0 ; x = 2 donne u = 3.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-calcul', 't-bornes'] },
      enonce: 'Calcule J.',
      format: { kind: 'expression', attendu: '(e^3-1)/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'b' } },
      aide: 'Écris par exemple (e^2-1)/4.',
      diagnostics: [{ si: { valeur: 'e^3-1' }, hypotheses: ['facteur'] }, { si: { valeur: '(e^2-e)/3' }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'J = $\\frac{1}{3}\\int_{0}^{3} e^{u}\\,du$ = $\\frac{e^{3} − 1}{3}$.',
    },

    // ─── Transferts ───
    {
      id: 't-facteur',
      enonce: 'Une primitive de sin(4x) est :',
      format: { kind: 'choix', choix: ['$−\\frac{1}{4}$cos(4x)', '−cos(4x)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive', contexte: 'sin4x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: '(−cos(4x))′ = 4 sin(4x) : il faut diviser par 4.',
    },
    {
      id: 't-bornes',
      enonce: 'On calcule $\\int_{1}^{2} (x − 1)^{2}\\,dx$ en posant u = x − 1. Le résultat est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{3}$', '$\\frac{7}{3}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['bornes'] }],
      retourJuste: 'Oui : $\\int_{0}^{1} u^{2}\\,du$.',
      retourFaux: 'u va de 0 à 1 : $\\int_{0}^{1} u^{2}\\,du$ = $\\frac{1}{3}$. ($\\frac{7}{3}$ = $\\int_{1}^{2} u^{2}\\,du$, bornes non changées.)',
    },

    // ─── Sondes ───
    {
      id: 's-facteur',
      enonce: 'La dérivée de sin(4x) est :',
      format: { kind: 'choix', choix: ['4cos(4x)', 'cos(4x)'], bonne: 0 },
      sonde: { hypothese: 'facteur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '(sin(4x))′ = 4cos(4x).',
    },
    {
      id: 's-bornes',
      enonce: 'On pose u = 2x + 1. À x = 0 correspond :',
      format: { kind: 'choix', choix: ['u = 1', 'u = 0'], bonne: 0 },
      sonde: { hypothese: 'bornes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'u = 2 × 0 + 1 = 1.',
    },
  ],
};
