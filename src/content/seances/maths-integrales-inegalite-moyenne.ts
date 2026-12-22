import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Inégalité de la moyenne » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Positivité, comparaison, inégalité de la moyenne m(b − a) ≤ ∫ ≤ M(b − a),
 * recherche de m et M (extremums, pas forcément aux bornes), rôle de a ≤ b.
 * Erreurs suivies : longueur (b − a) oubliée (erreur partagée avec la séance « Linéarité ») ; m et M pris aux
 * extrémités pour une fonction non monotone.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_INEGALITE_MOYENNE: Seance = {
  id: 'seance-maths-integrales-inegalite-moyenne',
  titre: 'Encadrer une intégrale',
  subjectId: 'maths',
  objectif: 'Comparer et encadrer des intégrales avec la positivité et l’inégalité de la moyenne.',
  objectifs: [
    'Comparer deux intégrales sans les calculer.',
    'Utiliser l’inégalité de la moyenne.',
    'Trouver m et M sur tout l’intervalle.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/inegalite-moyenne',
  review: 'pending',
  variantes: {
    'q-enonce': ['v-enonce'],
    'q-comparaison': ['v-comparaison'],
    'q-extremums': ['v-extremums'],
    'q-ordre': ['v-ordre'],
    'q-encadrer': ['v-encadrer'],
    'q-comparer': ['v-comparer'],
    'q-pb-min': ['v-pb-min'],
    'q-pb-max': ['v-pb-max'],
  },
  limite: 'La justification de m et M (variations de f) se rédige sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-comparaison' },
    { kind: 'question', id: 'q-comparaison' },
    { kind: 'question', id: 'q-comparer' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'explication', id: 'e-moyenne' },
    { kind: 'question', id: 'q-enonce' },
    { kind: 'question', id: 'q-extremums' },
    { kind: 'question', id: 'q-encadrer' },
    { kind: 'question', id: 'q-pb-min' },
    { kind: 'question', id: 'q-pb-max' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'Encadrer sans calculer', texte: 'I = $\\int_{0}^{1} \\frac{1}{1 + x^{2}}\\,dx$. Sur [0 ; 1], la fonction est décroissante, donc $\\frac{1}{2}$ ≤ $\\frac{1}{1 + x^{2}}$ ≤ 1.' },
    { id: 'c-g', titre: 'Une intégrale sans primitive simple', texte: 'J = $\\int_{0}^{2} e^{−x^{2}}\\,dx$. Sur [0 ; 2], la fonction est décroissante, donc $e^{−4}$ ≤ $e^{−x^{2}}$ ≤ 1.' },
  ],

  explications: [
    {
      id: 'e-comparaison',
      titre: 'Positivité et comparaison',
      approches: [
        {
          titre: 'Les deux propriétés',
          texte: 'Si a ≤ b et f ≥ 0 sur [a ; b], alors $\\int_{a}^{b} f$ ≥ 0.\nSi a ≤ b et f ≤ g sur [a ; b], alors $\\int_{a}^{b} f$ ≤ $\\int_{a}^{b} g$.\n\nLa condition a ≤ b est indispensable : avec les bornes inversées, l’inégalité change de sens.\n\nExemple : sur [0 ; 1], x³ ≤ x² (multiplier par x ≤ 1 rapetisse). Donc $\\int_{0}^{1} x^{3}\\,dx$ ≤ $\\int_{0}^{1} x^{2}\\,dx$, sans calcul.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si une courbe est toujours sous une autre, l’aire sous la première est plus petite. Il suffit de comparer les fonctions.',
        },
      ],
      exemple: { enonce: 'Compare $\\int_{1}^{2} \\frac{1}{x^{2}}\\,dx$ et $\\int_{1}^{2} \\frac{1}{x}\\,dx$.', etapes: ['Sur [1 ; 2], x ≥ 1, donc x² ≥ x.', 'En passant à l’inverse : $\\frac{1}{x^{2}}$ ≤ $\\frac{1}{x}$.', 'Les bornes sont dans l’ordre (1 ≤ 2) : $\\int_{1}^{2} \\frac{1}{x^{2}}$ ≤ $\\int_{1}^{2} \\frac{1}{x}$.'] },
    },
    {
      id: 'e-moyenne',
      titre: 'L’inégalité de la moyenne',
      approches: [
        {
          titre: 'L’énoncé, et comment trouver m et M',
          texte: 'Si a ≤ b et m ≤ f ≤ M sur [a ; b] :\nm(b − a) ≤ $\\int_{a}^{b} f$ ≤ M(b − a).\nC’est la comparaison avec les constantes m et M.\n\nm et M doivent encadrer f sur TOUT l’intervalle :\n• si f est monotone, ce sont les valeurs aux bornes ;\n• sinon, on cherche les extremums. Pour x² sur [−1 ; 2], le minimum est 0 (atteint en 0, pas aux bornes), le maximum est 4.',
        },
        {
          titre: 'Plus simplement',
          texte: 'L’aire sous la courbe est coincée entre deux rectangles : un de hauteur m (le plus bas), un de hauteur M (le plus haut), de même largeur b − a.',
        },
      ],
      exemple: { enonce: 'Encadre I = $\\int_{0}^{1} \\frac{1}{1 + x^{2}}\\,dx$.', etapes: ['f est décroissante sur [0 ; 1] : M = f(0) = 1 et m = f(1) = 1/2.', 'Longueur : b − a = 1.', '0,5 × 1 ≤ I ≤ 1 × 1, soit 0,5 ≤ I ≤ 1 (en fait I = π/4 ≈ 0,785).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Encadrer',
          texte: 'Trouver m et M sur tout [a ; b] (variations de f), puis multiplier par la longueur b − a.',
        },
        {
          titre: 'Comparer',
          texte: 'Comparer les fonctions sur [a ; b] (avec a ≤ b) suffit à comparer les intégrales.',
        },
      ],
      exemple: { enonce: 'J = $\\int_{0}^{2} e^{−x^{2}}\\,dx$.', etapes: ['$e^{−4}$ ≤ f ≤ 1.', '$2e^{−4}$ ≤ J ≤ 2.'] },
    },
    {
      id: 'x-longueur',
      titre: 'Multiplier par la longueur',
      approches: [
        {
          titre: 'D’où vient b − a',
          texte: 'm ≤ f donne $\\int_{a}^{b} m\\,dx$ ≤ $\\int_{a}^{b} f$, et $\\int_{a}^{b} m\\,dx$ = m(b − a) : l’aire d’un rectangle de hauteur m et de largeur b − a.\n\nSur [0 ; 2] avec 1 ≤ f ≤ 3, on obtient 2 ≤ I ≤ 6, pas 1 ≤ I ≤ 3.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Si l’intervalle est long, l’intégrale peut être grande même si f reste petite : $\\int_{0}^{100} 1\\,dx$ = 100.',
        },
      ],
      exemple: { enonce: '2 ≤ f ≤ 5 sur [1 ; 4].', etapes: ['Longueur : 3.', '6 ≤ $\\int_{1}^{4} f$ ≤ 15.'] },
    },
    {
      id: 'x-extremums',
      titre: 'm et M ne sont pas toujours aux bornes',
      approches: [
        {
          titre: 'Un exemple',
          texte: 'f(x) = $x^{2}$ sur [−1 ; 2] : f(−1) = 1 et f(2) = 4, mais f(0) = 0. Le minimum est 0, pas 1.\n\nsin x sur [0 ; π] : sin 0 = sin π = 0, mais le maximum est 1, en $\\frac{\\pi}{2}$.',
        },
        {
          titre: 'La méthode',
          texte: 'Étudier les variations de f sur [a ; b] (ou son signe, ses extremums), puis lire m et M dans le tableau.',
        },
      ],
      exemple: { enonce: '$(x − 1)^{2}$ sur [0 ; 3].', etapes: ['Minimum 0 en x = 1.', 'Maximum 4 en x = 3.'] },
    },
  ],

  hypotheses: [
    { id: 'longueur', erreurId: 'maths.integrales.constante-sans-longueur', libelle: 'tu as peut-être oublié de multiplier par la longueur de l’intervalle', sondes: ['s-longueur'], explication: 'x-longueur', transferts: ['t-longueur'] },
    { id: 'extremums', erreurId: 'maths.integrales.encadrement-aux-bornes', libelle: 'tu as peut-être pris les valeurs aux bornes alors que la fonction n’est pas monotone', sondes: ['s-extremums'], explication: 'x-extremums', transferts: ['t-extremums'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-comparaison',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-comparaison'] },
      enonce: 'Si a ≤ b et f ≤ g sur [a ; b], alors :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{b} f$ ≤ $\\int_{a}^{b} g$', '$\\int_{a}^{b} f$ ≥ $\\int_{a}^{b} g$', '$\\int_{a}^{b} f$ = $\\int_{a}^{b} g$', 'On ne peut rien dire'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'comparaison', contexte: 'enonce' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : la fonction la plus petite a la plus petite intégrale.' },
        { si: { choix: 2 }, texte: 'Les fonctions ne sont pas égales, les intégrales non plus en général.' },
        { si: { choix: 3 }, texte: 'On peut conclure, puisque a ≤ b : l’ordre des fonctions passe aux intégrales.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'L’intégrale conserve l’ordre quand a ≤ b.',
    },
    {
      id: 'q-comparer',
      accompagnement: { nouveauxCas: ['v-comparaison', 'v-comparer'] },
      enonce: 'Sans calcul, compare A = $\\int_{0}^{1} x^{3}\\,dx$ et B = $\\int_{0}^{1} x^{2}\\,dx$.',
      format: { kind: 'choix', choix: ['A ≤ B', 'A ≥ B', 'A = B'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'comparer', contexte: 'puissances' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sur [0 ; 1], x³ ≤ x² : par exemple 0,5³ = 0,125 < 0,25. Donc A ≤ B.' },
        { si: { choix: 2 }, texte: 'x³ et x² ne sont égales qu’en 0 et 1 : A = 1/4 et B = 1/3.' },
      ],
      retourJuste: 'Oui : $x^{3}$ ≤ $x^{2}$ sur [0 ; 1].',
      retourFaux: 'Pour 0 ≤ x ≤ 1, $x^{3}$ = x × $x^{2}$ ≤ $x^{2}$ : A ≤ B.',
    },
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-ordre'] },
      enonce: 'f est positive sur [0 ; 2]. Que peut-on dire de $\\int_{2}^{0} f(x)\\,dx$ ?',
      format: { kind: 'choix', choix: ['Elle est négative ou nulle', 'Elle est positive', 'Elle est nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre', contexte: 'bornes-inversees' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les bornes vont de 2 à 0, à l’envers : le signe change. Elle est négative ou nulle.' },
        { si: { choix: 2 }, texte: 'Elle n’est nulle que si f est nulle. En général, elle est négative.' },
      ],
      retourJuste: 'Oui : c’est l’opposé de $\\int_{0}^{2} f$ ≥ 0.',
      retourFaux: 'Bornes inversées : $\\int_{2}^{0} f$ = $−\\int_{0}^{2} f$ ≤ 0.',
    },
    {
      id: 'q-enonce',
      accompagnement: { nouveauxCas: ['v-comparaison', 'v-enonce'] },
      enonce: 'a ≤ b et m ≤ f ≤ M sur [a ; b]. Alors :',
      format: { kind: 'choix', choix: ['m(b − a) ≤ $\\int_{a}^{b} f$ ≤ M(b − a)', 'm ≤ $\\int_{a}^{b} f$ ≤ M', 'f(a) ≤ $\\int_{a}^{b} f$ ≤ f(b)', '$\\frac{m}{b − a}$ ≤ $\\int_{a}^{b} f$ ≤ $\\frac{M}{b − a}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['longueur'] }, { si: { choix: 2 }, hypotheses: ['extremums'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié de multiplier par la longueur b − a.' },
        { si: { choix: 2 }, texte: 'f(a) et f(b) ne sont pas forcément le minimum et le maximum de f.' },
        { si: { choix: 3 }, texte: 'Tu as divisé : il faut MULTIPLIER par b − a (aire d’un rectangle).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On intègre m ≤ f ≤ M : m(b − a) ≤ $\\int_{a}^{b} f$ ≤ M(b − a).',
    },
    {
      id: 'q-extremums',
      accompagnement: { nouveauxCas: ['v-enonce', 'v-extremums'] },
      enonce: 'f(x) = $x^{2}$ sur [−1 ; 2]. Quel est le plus grand m tel que m ≤ f(x) pour tout x de [−1 ; 2] ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremums', contexte: 'carre' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['extremums'] }],
      retourJuste: 'Oui : f(0) = 0.',
      retourFaux: 'f n’est pas monotone sur [−1 ; 2] : son minimum est f(0) = 0, pas f(−1) = 1.',
    },
    {
      id: 'q-encadrer',
      accompagnement: { nouveauxCas: ['v-extremums', 'v-encadrer'] },
      enonce: 'ln est croissante, donc 0 ≤ ln x ≤ ln 3 sur [1 ; 3]. Donne le majorant de $\\int_{1}^{3} \\ln x\\,dx$ obtenu par l’inégalité de la moyenne.',
      format: { kind: 'expression', attendu: '2ln(3)' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer', contexte: 'ln' } },
      aide: 'Écris par exemple 3ln(2).',
      diagnostics: [{ si: { valeur: 'ln(3)' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : ln 3 × (3 − 1).',
      retourFaux: 'M(b − a) = ln 3 × 2 = 2 ln 3.',
    },
    {
      id: 'q-pb-min',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-encadrer', 'v-pb-min'] },
      enonce: 'Donne le minorant de I obtenu par l’inégalité de la moyenne.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'minorant', contexte: 'f' } },
      retourJuste: 'Oui : $\\frac{1}{2}$ × (1 − 0).',
      retourFaux: 'm(b − a) = $\\frac{1}{2}$ × 1 = $\\frac{1}{2}$.',
    },
    {
      id: 'q-pb-max',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-encadrer', 't-extremums'] },
      enonce: 'Donne le majorant de I obtenu par l’inégalité de la moyenne.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorant', contexte: 'f' } },
      retourJuste: 'Oui : 1 × (1 − 0). (I = $\\frac{\\pi}{4}$ ≈ 0,785.)',
      retourFaux: 'M(b − a) = 1 × 1 = 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-comparaison',
      accompagnement: { nouveauxCas: ['v-ordre', 't-longueur'] },
      enonce: 'Si a ≤ b et f ≥ 0 sur [a ; b], alors :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{b} f$ ≥ 0', '$\\int_{a}^{b} f$ ≤ 0', '$\\int_{a}^{b} f$ = 0', 'On ne peut rien dire'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'comparaison', contexte: 'positivite' } },
      retourJuste: 'Oui : c’est la positivité.',
      retourFaux: 'Une fonction positive, bornes dans l’ordre : intégrale positive.',
    },
    {
      id: 'v-comparer',
      accompagnement: { nouveauxCas: ['v-comparaison', 't-extremums'] },
      enonce: 'Sans calcul, compare A = $\\int_{1}^{2} \\frac{1}{x^{2}}\\,dx$ et B = $\\int_{1}^{2} \\frac{1}{x}\\,dx$.',
      format: { kind: 'choix', choix: ['A ≤ B', 'A ≥ B', 'A = B'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'comparer', contexte: 'inverses' } },
      retourJuste: 'Oui : $\\frac{1}{x^{2}}$ ≤ $\\frac{1}{x}$ pour x ≥ 1.',
      retourFaux: 'Pour x ≥ 1, $x^{2}$ ≥ x donc $\\frac{1}{x^{2}}$ ≤ $\\frac{1}{x}$ : A ≤ B.',
    },
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-comparer', 't-longueur'] },
      enonce: 'Sur [1 ; 3], f ≤ g. Que peut-on dire de $\\int_{3}^{1} f$ et $\\int_{3}^{1} g$ ?',
      format: { kind: 'choix', choix: ['$\\int_{3}^{1} f$ ≥ $\\int_{3}^{1} g$', '$\\int_{3}^{1} f$ ≤ $\\int_{3}^{1} g$', 'Elles sont égales'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre', contexte: 'comparaison-inversee' } },
      retourJuste: 'Oui : les bornes inversées changent le sens.',
      retourFaux: '$\\int_{1}^{3} f$ ≤ $\\int_{1}^{3} g$ ; en changeant de signe, l’inégalité s’inverse.',
    },
    {
      id: 'v-enonce',
      accompagnement: { nouveauxCas: ['v-comparaison', 't-extremums'] },
      enonce: '1 ≤ f ≤ 3 sur [0 ; 2]. Quel encadrement de $\\int_{0}^{2} f$ obtient-on ?',
      format: { kind: 'choix', choix: ['2 ≤ $\\int_{0}^{2} f$ ≤ 6', '1 ≤ $\\int_{0}^{2} f$ ≤ 3', '$\\frac{1}{2}$ ≤ $\\int_{0}^{2} f$ ≤ $\\frac{3}{2}$', '0 ≤ $\\int_{0}^{2} f$ ≤ 2'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : 1 × 2 et 3 × 2.',
      retourFaux: 'On multiplie par la longueur 2 : 2 ≤ I ≤ 6.',
    },
    {
      id: 'v-extremums',
      accompagnement: { nouveauxCas: ['v-enonce', 't-longueur'] },
      enonce: 'f(x) = sin x sur [0 ; π]. Quel est le plus petit M tel que f(x) ≤ M pour tout x de [0 ; π] ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremums', contexte: 'sinus' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['extremums'] }],
      retourJuste: 'Oui : sin($\\frac{\\pi}{2}$) = 1.',
      retourFaux: 'sin 0 = sin π = 0, mais le maximum est 1, en $\\frac{\\pi}{2}$.',
    },
    {
      id: 'v-encadrer',
      accompagnement: { nouveauxCas: ['v-extremums', 't-longueur'] },
      enonce: 'exp est croissante, donc 1 ≤ $e^{x}$ ≤ $e^{2}$ sur [0 ; 2]. Donne le majorant de $\\int_{0}^{2} e^{x}\\,dx$ obtenu par l’inégalité de la moyenne.',
      format: { kind: 'expression', attendu: '2e^2' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer', contexte: 'exp' } },
      aide: 'Écris par exemple 3e^2.',
      diagnostics: [{ si: { valeur: 'e^2' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : $e^{2}$ × 2.',
      retourFaux: 'M(b − a) = $e^{2}$ × 2.',
    },
    {
      id: 'v-pb-min',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-encadrer', 't-longueur'] },
      enonce: 'Donne le minorant de J obtenu par l’inégalité de la moyenne.',
      format: { kind: 'expression', attendu: '2e^(-4)' },
      evaluation: { niveau: 'application', situation: { capacite: 'minorant', contexte: 'g' } },
      aide: 'Écris par exemple 3e^(-2).',
      diagnostics: [{ si: { valeur: 'e^(-4)' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'm(b − a) = $e^{−4}$ × 2.',
    },
    {
      id: 'v-pb-max',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-encadrer', 't-extremums'] },
      enonce: 'Donne le majorant de J obtenu par l’inégalité de la moyenne.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'majorant', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : 1 × 2.',
      retourFaux: 'M(b − a) = 1 × 2 = 2.',
    },

    // ─── Transferts ───
    {
      id: 't-longueur',
      enonce: '2 ≤ h ≤ 5 sur [1 ; 4]. Quel encadrement de $\\int_{1}^{4} h$ obtient-on ?',
      format: { kind: 'choix', choix: ['6 ≤ $\\int_{1}^{4} h$ ≤ 15', '2 ≤ $\\int_{1}^{4} h$ ≤ 5'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['longueur'] }],
      retourJuste: 'Oui : × 3.',
      retourFaux: 'Longueur 3 : 6 ≤ I ≤ 15.',
    },
    {
      id: 't-extremums',
      enonce: 'f(x) = $(x − 1)^{2}$ sur [0 ; 3]. Quel est le plus grand minorant m de f sur [0 ; 3] ?',
      format: { kind: 'choix', choix: ['0', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremums', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['extremums'] }],
      retourJuste: 'Oui : f(1) = 0.',
      retourFaux: 'f(1) = 0 : le minimum n’est pas f(0) = 1.',
    },

    // ─── Sondes ───
    {
      id: 's-longueur',
      enonce: 'Que vaut $\\int_{0}^{4} 2\\,dx$ ?',
      format: { kind: 'choix', choix: ['8', '2'], bonne: 0 },
      sonde: { hypothese: 'longueur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 2 × 4.',
      retourFaux: '2 × 4 = 8.',
    },
    {
      id: 's-extremums',
      enonce: 'Le minimum d’une fonction continue sur [a ; b] est-il toujours atteint en a ou en b ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'extremums', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : seulement si f est monotone.',
      retourFaux: 'Non : $x^{2}$ sur [−1 ; 2] a son minimum en 0.',
    },
  ],
};
