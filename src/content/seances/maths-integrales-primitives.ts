import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Primitives » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Définition (F′ = f), primitives à une constante près, primitives usuelles,
 * formes composées u′uⁿ, u′/u, u′eᵘ avec ajustement du facteur, primitive vérifiant une condition.
 * Erreurs suivies : règle des puissances (division par n + 1 oubliée, appliquée à 1/x) ; facteur oublié dans une forme
 * composée. La confusion « dériver au lieu de primitiver » reste suivie par la séance IPP (pilote 3).
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_PRIMITIVES: Seance = {
  id: 'seance-maths-integrales-primitives',
  titre: 'Primitives',
  subjectId: 'maths',
  objectif: 'Trouver une primitive avec le tableau usuel et les formes composées, et celle qui vérifie une condition.',
  objectifs: [
    'Savoir ce qu’est une primitive.',
    'Connaître le tableau des primitives usuelles.',
    'Reconnaître les formes composées (u′eᵘ, u′/u, u′uⁿ).',
    'Trouver la primitive qui vérifie une condition.',
  ],
  chapterId: 'integrales',
  notions: ['primitives'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/primitives',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-usuelle': ['v-usuelle'],
    'q-constante': ['v-constante'],
    'q-puissance': ['v-puissance'],
    'q-inverse': ['v-inverse'],
    'q-composee': ['v-composee'],
    'q-pb-condition': ['v-pb-condition'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'MHÉVORA vérifie une primitive en la comparant à la bonne à une constante près : la constante choisie est libre, sauf quand une condition est imposée.',

  deroule: [
    { kind: 'explication', id: 'e-primitive' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-constante' },
    { kind: 'explication', id: 'e-usuelles' },
    { kind: 'question', id: 'q-usuelle' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'question', id: 'q-inverse' },
    { kind: 'explication', id: 'e-formes' },
    { kind: 'question', id: 'q-composee' },
    { kind: 'question', id: 'q-pb-condition' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'Une primitive imposée', texte: 'f(x) = $3x^{2} − 4x + 1$ sur ℝ. On cherche la primitive F de f telle que F(1) = 2.' },
    { id: 'c-g', titre: 'Une autre primitive imposée', texte: 'g(x) = $4x^{3} + 2x − 5$ sur ℝ. On cherche la primitive G de g telle que G(0) = 3.' },
  ],

  explications: [
    {
      id: 'e-primitive',
      titre: 'Qu’est-ce qu’une primitive ?',
      approches: [
        {
          titre: 'La définition',
          texte: 'F est une primitive de f sur I si F′ = f sur I. On remonte de la dérivée à la fonction.\n\nDeux primitives d’une même fonction diffèrent d’une constante : si F convient, F + 5 convient aussi (la dérivée d’une constante est 0).\nExemple : x² + 3 et x² − 1 sont deux primitives de 2x.\n\nToujours contrôler en dérivant.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Dériver, c’est aller de F vers f. Chercher une primitive, c’est faire le chemin inverse : « quelle fonction a pour dérivée f ? »',
        },
      ],
      exemple: { enonce: 'Trouve une primitive de 3x².', etapes: ['On cherche F telle que F′(x) = 3x².', 'On sait que (x³)′ = 3x².', 'F(x) = x³ convient, et aussi x³ + c pour toute constante c.'] },
    },
    {
      id: 'e-usuelles',
      titre: 'Les primitives usuelles',
      approches: [
        {
          titre: 'Le tableau',
          texte: 'On lit le tableau des dérivées à l’envers :\n$x^{n}$ → $\\frac{x^{n+1}}{n + 1}$ (n ≠ −1) : on monte l’exposant et on divise par le nouveau ;\n$\\frac{1}{x}$ → ln x sur ]0 ; +∞[ ;\n$e^{x}$ → $e^{x}$ ;\ncos x → sin x ;\nsin x → −cos x (car (−cos x)′ = sin x).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour une puissance : on ajoute 1 à l’exposant, puis on divise par ce nouvel exposant. Pour le reste, on se demande « qu’est-ce qui se dérive en ça ? ».',
        },
      ],
      exemple: { enonce: 'Une primitive de $x^{4}$.', etapes: ['n = 4 : on monte à $x^{5}$.', 'On divise par le nouvel exposant 5 : F(x) = $\\frac{x^{5}}{5}$.', 'Contrôle : F′(x) = 5x⁴/5 = $x^{4}$.'] },
    },
    {
      id: 'e-formes',
      titre: 'Les formes composées',
      approches: [
        {
          titre: 'Reconnaître u′, ajuster le facteur',
          texte: '$u′e^{u}$ → $e^{u}$ ; $\\frac{u′}{u}$ → ln |u| ; $u′u^{n}$ → $\\frac{u^{n+1}}{n + 1}$.\n\nIl faut que u′ soit présent. S’il manque seulement un facteur constant, on l’ajuste.\n$xe^{x^{2}}$ : u = x², u′ = 2x. On écrit $xe^{x^{2}}$ = $\\frac{1}{2}$ × $2xe^{x^{2}}$, donc une primitive est $\\frac{1}{2}e^{x^{2}}$.\n\nCondition : toutes les primitives s’écrivent F + c. Une condition comme F(0) = 3 fixe c.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On cherche la « poupée cachée » u et on vérifie que sa dérivée est là, à un nombre près. On corrige le nombre, et on contrôle en dérivant.',
        },
      ],
      exemple: { enonce: 'Une primitive de $\\frac{x}{x^{2} + 1}$.', etapes: ['u = x² + 1, u′ = 2x : il manque un facteur 2.', 'On l’ajuste : $\\frac{x}{x^{2} + 1}$ = $\\frac{1}{2}$ × $\\frac{2x}{x^{2} + 1}$, de la forme u′/u.', 'F(x) = $\\frac{1}{2}$ln(x² + 1). Contrôle : F′(x) = ½ × 2x/(x² + 1).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Reconnaître une forme usuelle ou composée, ajuster le facteur constant, puis CONTRÔLER en dérivant.',
        },
        {
          titre: 'Une condition',
          texte: 'Toutes les primitives s’écrivent F + c. Une condition comme F(1) = 2 fixe la constante c.',
        },
      ],
      exemple: { enonce: 'f(x) = 2x, primitive F avec F(0) = 3.', etapes: ['F(x) = $x^{2}$ + c.', 'F(0) = c = 3.', 'F(x) = $x^{2} + 3$.'] },
    },
    {
      id: 'x-puissance',
      titre: 'La règle des puissances',
      approches: [
        {
          titre: 'Monter puis diviser',
          texte: 'Pour $x^{n}$ : l’exposant monte de 1 ET on divise par le nouvel exposant. $x^{5}$ seul ne convient pas : sa dérivée est $5x^{4}$, pas $x^{4}$.',
        },
        {
          titre: 'Le cas 1/x',
          texte: 'Pour n = −1, la formule donnerait $\\frac{x^{0}}{0}$ : elle ne s’applique pas. Une primitive de $\\frac{1}{x}$ sur ]0 ; +∞[ est ln x.',
        },
      ],
      exemple: { enonce: 'Une primitive de $\\frac{1}{x^{2}}$ = $x^{−2}$.', etapes: ['n = −2 ≠ −1 : la règle s’applique.', '$\\frac{x^{−1}}{−1}$ = $−\\frac{1}{x}$.', 'Contrôle : $(−\\frac{1}{x})′$ = $\\frac{1}{x^{2}}$.'] },
    },
    {
      id: 'x-facteur',
      titre: 'Le facteur à ajuster',
      approches: [
        {
          titre: 'Contrôler par la dérivée',
          texte: 'La dérivée de $e^{x^{2}}$ est $2xe^{x^{2}}$, pas $xe^{x^{2}}$ : il y a un 2 en trop. On corrige en multipliant par $\\frac{1}{2}$.',
        },
        {
          titre: 'Même chose avec cos(3x)',
          texte: 'La dérivée de sin(3x) est 3cos(3x). Une primitive de cos(3x) est donc $\\frac{1}{3}$sin(3x).',
        },
      ],
      exemple: { enonce: 'Une primitive de $e^{2x}$.', etapes: ['$(e^{2x})′$ = $2e^{2x}$.', 'Une primitive est $\\frac{1}{2}e^{2x}$.'] },
    },
  ],

  hypotheses: [
    { id: 'puissance', erreurId: 'maths.integrales.primitive-puissance', libelle: 'tu as peut-être monté l’exposant sans diviser, ou appliqué la règle des puissances à un sur x', sondes: ['s-puissance'], explication: 'x-puissance', transferts: ['t-puissance'] },
    { id: 'facteur', erreurId: 'maths.integrales.primitive-facteur-oublie', libelle: 'tu as peut-être reconnu la forme composée sans ajuster le facteur constant', sondes: ['s-facteur'], explication: 'x-facteur', transferts: ['t-facteur'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-usuelle', 'v-def'] },
      enonce: 'F est une primitive de f sur I lorsque, pour tout x de I :',
      format: { kind: 'choix', choix: ['F′(x) = f(x)', 'f′(x) = F(x)', 'F(x) = f(x) + c', 'F(x) × f(x) = 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'derivee' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : c’est F qu’on dérive pour retrouver f.' },
        { si: { choix: 2 }, texte: 'Tu as écrit F = f + c : F et f ne sont pas du même « étage ». C’est F′ = f.' },
        { si: { choix: 3 }, texte: 'Tu as pensé à un inverse : primitive veut dire « dont la dérivée est f ».' },
      ],
      retourJuste: 'Oui : on dérive F pour retrouver f.',
      retourFaux: 'C’est F qu’on dérive : F′ = f.',
    },
    {
      id: 'q-usuelle',
      accompagnement: { nouveauxCas: ['v-def', 'v-usuelle'] },
      enonce: 'Une primitive de cos x sur ℝ est :',
      format: { kind: 'choix', choix: ['sin x', '−sin x', '−cos x', 'cos x'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'usuelle', contexte: 'cos' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis un signe moins : (−sin x)′ = −cos x. Il faut sin x, car (sin x)′ = cos x.' },
        { si: { choix: 2 }, texte: '(−cos x)′ = sin x : c’est la primitive de sin, pas de cos.' },
        { si: { choix: 3 }, texte: '(cos x)′ = −sin x : cos n’est pas sa propre primitive.' },
      ],
      retourJuste: 'Oui : (sin x)′ = cos x.',
      retourFaux: '(sin x)′ = cos x : une primitive de cos x est sin x.',
    },
    {
      id: 'q-constante',
      accompagnement: { nouveauxCas: ['v-usuelle', 'v-constante'] },
      enonce: 'F(x) = $x^{2} + 3$ et G(x) = $x^{2} − 1$. Sont-elles toutes deux des primitives de 2x ?',
      format: { kind: 'choix', choix: ['Oui : elles diffèrent d’une constante', 'Non : une fonction n’a qu’une primitive', 'Seulement F', 'Seulement G'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constante', contexte: 'carre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « une seule primitive » : ajouter une constante ne change pas la dérivée. Il y en a une infinité.' },
        { si: { choix: 2 }, texte: 'G′(x) = 2x aussi : les constantes 3 et −1 disparaissent en dérivant.' },
        { si: { choix: 3 }, texte: 'F′(x) = 2x aussi : les constantes 3 et −1 disparaissent en dérivant.' },
      ],
      retourJuste: 'Oui : F′ = G′ = 2x.',
      retourFaux: 'F′(x) = G′(x) = 2x : ce sont deux primitives, qui diffèrent de 4.',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-constante', 'v-puissance'] },
      enonce: 'Donne une primitive de $x^{4}$.',
      format: { kind: 'expression', attendu: 'x^5/5', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance', contexte: 'x4' } },
      aide: 'Écris par exemple x^3/3.',
      diagnostics: [{ si: { valeur: 'x^5' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : $(\\frac{x^{5}}{5})′$ = $x^{4}$.',
      retourFaux: 'On monte à $x^{5}$ et on divise par 5 : $\\frac{x^{5}}{5}$.',
    },
    {
      id: 'q-inverse',
      accompagnement: { nouveauxCas: ['v-constante', 'v-inverse'] },
      enonce: 'Une primitive de $\\frac{1}{x}$ sur ]0 ; +∞[ est :',
      format: { kind: 'choix', choix: ['ln x', '$\\frac{x^{0}}{0}$', '$−\\frac{1}{x^{2}}$', '$e^{x}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inverse', contexte: 'un-sur-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as appliqué la règle des puissances avec n = −1 : elle donne une division par 0, d’où le cas spécial ln x.' },
        { si: { choix: 2 }, texte: 'Tu as dérivé 1/x au lieu de chercher une primitive.' },
        { si: { choix: 3 }, texte: '($e^{x}$)′ = $e^{x}$, pas 1/x. C’est (ln x)′ qui vaut 1/x.' },
      ],
      retourJuste: 'Oui : la règle des puissances ne s’applique pas pour n = −1.',
      retourFaux: '(ln x)′ = $\\frac{1}{x}$. ($−\\frac{1}{x^{2}}$ est la DÉRIVÉE de $\\frac{1}{x}$.)',
    },
    {
      id: 'q-composee',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-composee'] },
      enonce: 'Donne une primitive de $xe^{x^{2}}$.',
      format: { kind: 'expression', attendu: 'e^(x^2)/2', aUneConstantePres: true, domaine: [-1.5, 1.5] },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'exp' } },
      aide: 'Écris par exemple e^(x^2)/3.',
      diagnostics: [{ si: { valeur: 'e^(x^2)' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui : $(\\frac{1}{2}e^{x^{2}})′$ = $xe^{x^{2}}$.',
      retourFaux: 'u = $x^{2}$, u′ = 2x : il manque un 2. Une primitive est $\\frac{1}{2}e^{x^{2}}$.',
    },
    {
      id: 'q-pb-condition',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-composee', 'v-pb-condition'] },
      enonce: 'Donne F(x).',
      format: { kind: 'expression', attendu: 'x^3-2x^2+x+2' },
      evaluation: { niveau: 'application', situation: { capacite: 'condition', contexte: 'f' } },
      aide: 'Écris par exemple x^3+x^2-x+5.',
      diagnostics: [{ si: { valeur: 'x^3-4x^2+x+2' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : F(1) = 1 − 2 + 1 + 2 = 2.',
      retourFaux: 'F(x) = $x^{3} − 2x^{2} + x$ + c, et F(1) = c = 2 : F(x) = $x^{3} − 2x^{2} + x + 2$.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-composee', 't-puissance'] },
      enonce: 'Calcule F(2).',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'f' } },
      retourJuste: 'Oui : 8 − 8 + 2 + 2.',
      retourFaux: 'F(2) = 8 − 8 + 2 + 2 = 4.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-usuelle', 't-facteur'] },
      enonce: 'F est une primitive de f sur I. La fonction F + 5 est :',
      format: { kind: 'choix', choix: ['une autre primitive de f', 'une primitive de f + 5', 'la dérivée de f', 'une primitive de 5f'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'plus-constante' } },
      retourJuste: 'Oui : (F + 5)′ = F′ = f.',
      retourFaux: '(F + 5)′ = F′ = f : c’est une autre primitive de f.',
    },
    {
      id: 'v-usuelle',
      accompagnement: { nouveauxCas: ['v-def', 't-puissance'] },
      enonce: 'Une primitive de sin x sur ℝ est :',
      format: { kind: 'choix', choix: ['−cos x', 'cos x', '−sin x', 'sin x'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'usuelle', contexte: 'sin' } },
      retourJuste: 'Oui : (−cos x)′ = sin x.',
      retourFaux: '(cos x)′ = −sin x, donc (−cos x)′ = sin x.',
    },
    {
      id: 'v-constante',
      accompagnement: { nouveauxCas: ['v-usuelle', 't-facteur'] },
      enonce: 'F(x) = $\\sin^{2} x$ et G(x) = $−\\cos^{2} x$. Ont-elles la même dérivée ?',
      format: { kind: 'choix', choix: ['Oui : elles diffèrent de la constante 1', 'Non : elles ne se ressemblent pas', 'Seulement en x = 0', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constante', contexte: 'trigo' } },
      retourJuste: 'Oui : F − G = $\\sin^{2} x + \\cos^{2} x$ = 1.',
      retourFaux: 'F(x) − G(x) = $\\sin^{2} x + \\cos^{2} x$ = 1 : même dérivée, 2 sin x cos x.',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-constante', 't-puissance'] },
      enonce: 'Donne une primitive de $\\frac{1}{x^{2}}$ sur ]0 ; +∞[.',
      format: { kind: 'expression', attendu: '-1/x', aUneConstantePres: true, domaine: [0.5, 3] },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance', contexte: 'x-moins-2' } },
      aide: 'Écris par exemple -2/x ou x^(-3).',
      diagnostics: [{ si: { valeur: 'x^(-1)' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : $(−\\frac{1}{x})′$ = $\\frac{1}{x^{2}}$.',
      retourFaux: '$x^{−2}$ → $\\frac{x^{−1}}{−1}$ = $−\\frac{1}{x}$.',
    },
    {
      id: 'v-inverse',
      accompagnement: { nouveauxCas: ['v-constante', 't-facteur'] },
      enonce: 'Une primitive de $\\frac{3}{x}$ sur ]0 ; +∞[ est :',
      format: { kind: 'choix', choix: ['3 ln x', '$\\frac{3x^{0}}{0}$', '$−\\frac{3}{x^{2}}$', 'ln(3x²)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'inverse', contexte: 'trois-sur-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\frac{3}{x}$ = 3 × $\\frac{1}{x}$ : une primitive est 3 ln x.',
    },
    {
      id: 'v-composee',
      accompagnement: { nouveauxCas: ['v-puissance', 't-puissance'] },
      enonce: 'Donne une primitive de $\\frac{x}{x^{2} + 1}$.',
      format: { kind: 'expression', attendu: 'ln(x^2+1)/2', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'ln' } },
      aide: 'Écris par exemple ln(x^2+3)/4.',
      diagnostics: [{ si: { valeur: 'ln(x^2+1)' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'u = $x^{2} + 1$, u′ = 2x : une primitive est $\\frac{1}{2}$ln($x^{2} + 1$).',
    },
    {
      id: 'v-pb-condition',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-composee', 't-facteur'] },
      enonce: 'Donne G(x).',
      format: { kind: 'expression', attendu: 'x^4+x^2-5x+3' },
      evaluation: { niveau: 'application', situation: { capacite: 'condition', contexte: 'g' } },
      aide: 'Écris par exemple x^3+x^2-x+5.',
      retourJuste: 'Oui : G(0) = 3.',
      retourFaux: 'G(x) = $x^{4} + x^{2} − 5x$ + c et G(0) = c = 3.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-composee', 't-puissance'] },
      enonce: 'Calcule G(2).',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur', contexte: 'g' } },
      retourJuste: 'Oui : 16 + 4 − 10 + 3.',
      retourFaux: 'G(2) = 16 + 4 − 10 + 3 = 13.',
    },

    // ─── Transferts ───
    {
      id: 't-puissance',
      enonce: 'Une primitive de $\\sqrt{x} = x^{\\frac{1}{2}}$ sur ]0 ; +∞[ est :',
      format: { kind: 'choix', choix: ['$\\frac{2}{3}x\\sqrt{x}$', '$x\\sqrt{x}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance', contexte: 'racine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : $\\frac{x^{3/2}}{3/2}$.',
      retourFaux: '$x^{\\frac{1}{2}}$ → $\\frac{x^{3/2}}{3/2}$ = $\\frac{2}{3}x\\sqrt{x}$.',
    },
    {
      id: 't-facteur',
      enonce: 'Une primitive de cos(3x) est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{3}$sin(3x)', 'sin(3x)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'composee', contexte: 'cos3x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: '(sin(3x))′ = 3cos(3x) : il faut diviser par 3.',
    },

    // ─── Sondes ───
    {
      id: 's-puissance',
      enonce: 'La dérivée de $x^{5}$ est-elle $x^{4}$ ?',
      format: { kind: 'choix', choix: ['Non : c’est $5x^{4}$', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'puissance', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il faut diviser par 5.',
      retourFaux: '$(x^{5})′$ = $5x^{4}$.',
    },
    {
      id: 's-facteur',
      enonce: 'La dérivée de $e^{x^{2}}$ est :',
      format: { kind: 'choix', choix: ['$2xe^{x^{2}}$', '$xe^{x^{2}}$'], bonne: 0 },
      sonde: { hypothese: 'facteur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '$(e^{u})′$ = $u′e^{u}$ avec u′ = 2x.',
    },
  ],
};
