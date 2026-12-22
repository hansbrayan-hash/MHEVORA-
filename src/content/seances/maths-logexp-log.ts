import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Logarithmes et exponentielles, sous-chapitre « Logarithme décimal » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. log = ln / ln 10, log(10ⁿ) = n, propriétés, équations log x = k,
 * nombre de chiffres d’un entier, usage en chimie (pH = −log[H₃O⁺]).
 * COURS PARTIEL : la leçon maths-log-exp ne consacre qu’une phrase au logarithme décimal (définition et log(10ⁿ) = n).
 * Les propriétés, le nombre de chiffres et le lien avec le pH sont apportés ici : à relire, et le cours serait à compléter.
 * Erreurs suivies : log confondu avec ln ; signe moins perdu avec le logarithme d’un nombre inférieur à 1.
 * Vérifications : src/tutor/logexp.test.ts.
 */

export const SEANCE_MATHS_LOGEXP_LOG: Seance = {
  id: 'seance-maths-logexp-log',
  titre: 'Le logarithme décimal',
  subjectId: 'maths',
  objectif: 'Calculer avec le logarithme décimal, résoudre log x = k et l’utiliser pour compter des chiffres ou calculer un pH.',
  objectifs: [
    'Connaître le logarithme décimal et ses valeurs simples.',
    'Résoudre log x = k.',
    'L’utiliser pour compter des chiffres et calculer un pH.',
  ],
  chapterId: 'log-exp',
  notions: ['ln'],
  competencyId: 'maths.logexp.equations',
  sousChapitre: 'maths/log-exp/logarithme-decimal',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-puissance': ['v-puissance'],
    'q-calcul': ['v-calcul'],
    'q-prop': ['v-prop'],
    'q-chiffres': ['v-chiffres'],
    'q-equation': ['v-equation'],
    'q-pb-ph': ['v-pb-ph'],
    'q-pb-conc': ['v-pb-conc'],
  },
  limite: 'Les valeurs approchées de log 2 et log 3 sont données dans les énoncés ; aucune calculatrice n’est nécessaire.',

  deroule: [
    { kind: 'explication', id: 'e-log' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-prop' },
    { kind: 'question', id: 'q-equation' },
    { kind: 'explication', id: 'e-usages' },
    { kind: 'question', id: 'q-chiffres' },
    { kind: 'explication', id: 'e-ph' },
    { kind: 'question', id: 'q-pb-ph' },
    { kind: 'question', id: 'q-pb-conc' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-ph', titre: 'Une solution acide', texte: 'Une solution a pour concentration [H₃O⁺] = $10^{−3}$ mol·L⁻¹. On rappelle : pH = −log[H₃O⁺], donc [H₃O⁺] = $10^{−pH}$.' },
    { id: 'c-ph2', titre: 'Une solution faiblement acide', texte: 'Une solution a pour concentration [H₃O⁺] = $10^{−5}$ mol·L⁻¹. On rappelle : pH = −log[H₃O⁺], donc [H₃O⁺] = $10^{−pH}$.' },
  ],

  explications: [
    {
      id: 'e-log',
      titre: 'Le logarithme décimal',
      approches: [
        {
          titre: 'Définition, valeurs et règles',
          texte: 'Pour x > 0 : log x = $\\frac{\\ln x}{\\ln 10}$. C’est le logarithme de base 10 :\nlog 10 = 1 et log($10^{n}$) = n.\nAinsi log 1000 = 3 et log 0,01 = log($10^{−2}$) = −2.\n\nMêmes règles que ln : log(ab) = log a + log b ; log(a/b) = log a − log b ; log($a^{n}$) = n log a.\n\nEt log x = k ⇔ x = $10^{k}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'log x répond à : « 10 puissance combien donne x ? ». Pour 1000 = 10³, c’est 3. Pour 0,01 = 10⁻², c’est −2.',
        },
      ],
      exemple: { enonce: 'Simplifie log(1000x) et résous log x = −3.', etapes: ['log(1000x) = log 1000 + log x : le produit devient une somme.', 'log 1000 = 3, donc log(1000x) = 3 + log x.', 'log x = −3 ⇔ x = $10^{−3}$ = 0,001.'] },
    },
    {
      id: 'e-usages',
      titre: 'Compter des chiffres',
      approches: [
        {
          titre: 'Encadrer par des puissances de 10',
          texte: 'Un entier N ≥ 1 a k chiffres si $10^{k−1}$ ≤ N < $10^{k}$, c’est-à-dire k − 1 ≤ log N < k.\nPar exemple 345 est entre 10² et 10³ : 3 chiffres, et log 345 ≈ 2,54.\n\nLe nombre de chiffres est donc la partie entière de log N, plus 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'log N dit « à peu près à quelle puissance de 10 » on est. Si log N vaut 30,1, N est un peu plus que 10³⁰, qui s’écrit avec 31 chiffres.',
        },
      ],
      exemple: { enonce: 'Nombre de chiffres de $2^{100}$, avec log 2 ≈ 0,30103.', etapes: ['log($2^{100}$) = 100 log 2 ≈ 30,103.', 'Donc 30 ≤ log($2^{100}$) < 31.', 'La partie entière est 30 : $2^{100}$ a 31 chiffres.'] },
    },
    {
      id: 'e-ph',
      titre: 'Le pH',
      approches: [
        {
          titre: 'Une application en chimie',
          texte: 'pH = −log[H₃O⁺], où [H₃O⁺] est la concentration en mol·L⁻¹.\nSi [H₃O⁺] = $10^{−3}$ : log[H₃O⁺] = −3 et pH = 3.\n\nInversement : [H₃O⁺] = $10^{−pH}$. Un pH de 4 correspond à $10^{−4}$ = 0,0001 mol·L⁻¹.\n\nLe signe moins sert à avoir un pH positif, car la concentration est petite (log négatif).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le pH, c’est l’exposant de 10 dans la concentration, sans le signe moins. 10⁻⁹ donne un pH de 9.',
        },
      ],
      exemple: { enonce: 'pH pour [H₃O⁺] = $10^{−9}$ mol·L⁻¹.', etapes: ['log($10^{−9}$) = −9.', 'pH = −log[H₃O⁺] = −(−9).', 'pH = 9 : solution basique.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Base 10',
          texte: 'log($10^{n}$) = n, log 10 = 1. Ne pas confondre avec ln, de base e : ln 10 ≈ 2,30.',
        },
        {
          titre: 'Les signes',
          texte: 'Le logarithme d’un nombre entre 0 et 1 est négatif. C’est pourquoi le pH, défini avec un signe moins, est positif pour les solutions usuelles.',
        },
      ],
      exemple: { enonce: 'log x = −3.', etapes: ['x = $10^{−3}$ = 0,001.'] },
    },
    {
      id: 'x-ln',
      titre: 'log n’est pas ln',
      approches: [
        {
          titre: 'Deux bases',
          texte: 'ln est le logarithme de base e : ln e = 1. log est le logarithme de base 10 : log 10 = 1.\n\nlog 1000 = 3, alors que ln 1000 ≈ 6,91. On passe de l’un à l’autre par log x = $\\frac{\\ln x}{\\ln 10}$.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Avec log, écrire le nombre comme une puissance de 10 : log($10^{n}$) = n se lit directement.',
        },
      ],
      exemple: { enonce: 'log $\\sqrt{10}$ ?', etapes: ['$\\sqrt{10}$ = $10^{1/2}$.', 'log $\\sqrt{10}$ = 1/2.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe moins',
      approches: [
        {
          titre: 'Nombres inférieurs à 1',
          texte: '0,01 = $10^{−2}$ : log 0,01 = −2, pas 2. Tout nombre entre 0 et 1 a un logarithme négatif.',
        },
        {
          titre: 'Dans le pH',
          texte: '[H₃O⁺] = $10^{−3}$ : log[H₃O⁺] = −3, et pH = −(−3) = 3. Un pH négatif (−3) ou une concentration de $10^{4}$ mol·L⁻¹ doivent alerter : un signe a été perdu.',
        },
      ],
      exemple: { enonce: 'pH = 4. [H₃O⁺] ?', etapes: ['[H₃O⁺] = $10^{−4}$ = 0,0001 mol·L⁻¹.', 'Et non $10^{4}$.'] },
    },
  ],

  hypotheses: [
    { id: 'ln', erreurId: 'maths.logexp.log-confondu-ln', libelle: 'tu as peut-être confondu le logarithme décimal avec le logarithme népérien', sondes: ['s-ln'], explication: 'x-ln', transferts: ['t-ln'] },
    { id: 'signe', erreurId: 'maths.logexp.log-signe', libelle: 'tu as peut-être perdu un signe moins avec le logarithme d’un nombre inférieur à 1', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-def'] },
      enonce: 'Pour x > 0, le logarithme décimal de x est défini par :',
      format: { kind: 'choix', choix: ['log x = $\\frac{\\ln x}{\\ln 10}$', 'log x = $\\frac{\\ln x}{10}$', 'log x = ln(10x)', 'log x = 10 ln x'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-log', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as divisé par 10 : on divise par ln 10 (≈ 2,30), pas par 10.' },
        { si: { choix: 2 }, texte: 'Tu as choisi ln(10x) : c’est ln 10 + ln x, autre chose.' },
        { si: { choix: 3 }, texte: 'Tu as multiplié par 10 : log x est plus PETIT que ln x, on divise par ln 10.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'log x = $\\frac{\\ln x}{\\ln 10}$ : c’est le logarithme de base 10.',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-def', 'v-puissance'] },
      enonce: 'Que vaut log 1000 ?',
      format: { kind: 'choix', choix: ['3', 'environ 6,91', '100', '30'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'log-puissance-10', contexte: '1000' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ln'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as calculé ln 1000 ≈ 6,91 : log est en base 10, et 1000 = 10³.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 100 : log répond « 10 puissance combien ? ». 1000 = 10³, donc 3.' },
        { si: { choix: 3 }, texte: 'Tu as répondu 30 : 1000 = 10³, log 1000 = 3.' },
      ],
      retourJuste: 'Oui : 1000 = $10^{3}$.',
      retourFaux: '1000 = $10^{3}$, donc log 1000 = 3. (6,91 est ln 1000.)',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-prop', 'v-calcul'] },
      enonce: 'Calcule log 0,01.',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-log', contexte: '0,01' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 0,01 = $10^{−2}$.',
      retourFaux: '0,01 = $10^{−2}$, donc log 0,01 = −2. Un nombre inférieur à 1 a un logarithme négatif.',
    },
    {
      id: 'q-prop',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-prop'] },
      enonce: 'Pour x > 0, log(1000x) est égal à :',
      format: { kind: 'choix', choix: ['3 + log x', '1000 log x', '3 log x', '1000 + log x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-log', contexte: 'produit' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis 1000 en facteur : log d’un produit est une SOMME : log 1000 + log x.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié : log(ab) = log a + log b, pas un produit.' },
        { si: { choix: 3 }, texte: 'Tu as gardé 1000 : il faut prendre son log, log 1000 = 3.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'log(1000x) = log 1000 + log x = 3 + log x.',
    },
    {
      id: 'q-equation',
      accompagnement: { nouveauxCas: ['v-chiffres', 'v-equation'] },
      enonce: 'Résous log x = −3. Donne x en écriture décimale.',
      format: { kind: 'nombre', attendu: '0.001' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-log', contexte: 'moins-3' } },
      diagnostics: [{ si: { valeur: '-1000' }, hypotheses: ['signe'] }, { si: { valeur: '1000' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : x = $10^{−3}$.',
      retourFaux: 'log x = k ⇔ x = $10^{k}$ : x = $10^{−3}$ = 0,001.',
    },
    {
      id: 'q-chiffres',
      accompagnement: { nouveauxCas: ['v-equation', 'v-chiffres'] },
      enonce: 'On donne log 2 ≈ 0,30103. Combien de chiffres l’entier $2^{100}$ a-t-il ?',
      format: { kind: 'nombre', attendu: '31' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-chiffres', contexte: '2-puissance-100' } },
      retourJuste: 'Oui : 30 ≤ 30,1 < 31.',
      retourFaux: 'log($2^{100}$) = 100 × 0,30103 ≈ 30,1. Donc $10^{30}$ ≤ $2^{100}$ < $10^{31}$ : 31 chiffres.',
    },
    {
      id: 'q-pb-ph',
      contexte: 'c-ph',
      accompagnement: { nouveauxCas: ['v-equation', 'v-pb-ph'] },
      enonce: 'Calcule le pH de la solution.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ph', contexte: 'ph' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : −log($10^{−3}$) = 3.',
      retourFaux: 'log($10^{−3}$) = −3, donc pH = −(−3) = 3.',
    },
    {
      id: 'q-pb-conc',
      contexte: 'c-ph',
      accompagnement: { nouveauxCas: ['v-chiffres', 't-signe'] },
      enonce: 'On dilue : le pH devient 4. Donne la nouvelle concentration [H₃O⁺] en mol·L⁻¹ (écriture décimale).',
      format: { kind: 'nombre', attendu: '0.0001' },
      evaluation: { niveau: 'application', situation: { capacite: 'concentration-ph', contexte: 'ph' } },
      diagnostics: [{ si: { valeur: '10000' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : $10^{−4}$.',
      retourFaux: '[H₃O⁺] = $10^{−pH}$ = $10^{−4}$ = 0,0001 mol·L⁻¹.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-puissance', 't-ln'] },
      enonce: 'Que vaut log 10 ?',
      format: { kind: 'choix', choix: ['1', 'environ 2,30', '10', '0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-log', contexte: 'log10' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ln'] }],
      retourJuste: 'Oui.',
      retourFaux: 'log 10 = $\\frac{\\ln 10}{\\ln 10}$ = 1. (2,30 est ln 10.)',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-def', 't-signe'] },
      enonce: 'Que vaut log $\\sqrt{10}$ ?',
      format: { kind: 'choix', choix: ['1/2', 'environ 1,15', '5', '$\\sqrt{10}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'log-puissance-10', contexte: 'racine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ln'] }],
      retourJuste: 'Oui : $\\sqrt{10}$ = $10^{1/2}$.',
      retourFaux: '$\\sqrt{10}$ = $10^{1/2}$, donc log $\\sqrt{10}$ = 1/2. (1,15 est ln $\\sqrt{10}$.)',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-prop', 't-ln'] },
      enonce: 'Calcule log 0,001.',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-log', contexte: '0,001' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: '0,001 = $10^{−3}$ : log 0,001 = −3.',
    },
    {
      id: 'v-prop',
      accompagnement: { nouveauxCas: ['v-calcul', 't-signe'] },
      enonce: 'Pour x > 0, log(x/100) est égal à :',
      format: { kind: 'choix', choix: ['log x − 2', '$\\frac{\\log x}{100}$', '$\\frac{\\log x}{2}$', 'log x − 100'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-log', contexte: 'quotient' } },
      retourJuste: 'Oui.',
      retourFaux: 'log(x/100) = log x − log 100 = log x − 2.',
    },
    {
      id: 'v-equation',
      accompagnement: { nouveauxCas: ['v-chiffres', 't-ln'] },
      enonce: 'Résous log x = 4.',
      format: { kind: 'nombre', attendu: '10000' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-log', contexte: 'plus-4' } },
      retourJuste: 'Oui : $10^{4}$.',
      retourFaux: 'x = $10^{4}$ = 10 000.',
    },
    {
      id: 'v-chiffres',
      accompagnement: { nouveauxCas: ['v-equation', 't-signe'] },
      enonce: 'On donne log 3 ≈ 0,47712. Combien de chiffres l’entier $3^{50}$ a-t-il ?',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-chiffres', contexte: '3-puissance-50' } },
      retourJuste: 'Oui : 23 ≤ 23,86 < 24.',
      retourFaux: 'log($3^{50}$) = 50 × 0,47712 ≈ 23,86 : $10^{23}$ ≤ $3^{50}$ < $10^{24}$, donc 24 chiffres.',
    },
    {
      id: 'v-pb-ph',
      contexte: 'c-ph2',
      accompagnement: { nouveauxCas: ['v-equation', 't-ln'] },
      enonce: 'Calcule le pH de la solution.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ph', contexte: 'ph2' } },
      diagnostics: [{ si: { valeur: '-5' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'log($10^{−5}$) = −5, donc pH = 5.',
    },
    {
      id: 'v-pb-conc',
      contexte: 'c-ph2',
      accompagnement: { nouveauxCas: ['v-chiffres', 't-ln'] },
      enonce: 'On dilue : le pH devient 6. Donne la nouvelle concentration [H₃O⁺] en mol·L⁻¹ (écriture décimale).',
      format: { kind: 'nombre', attendu: '0.000001' },
      evaluation: { niveau: 'application', situation: { capacite: 'concentration-ph', contexte: 'ph2' } },
      diagnostics: [{ si: { valeur: '1000000' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : $10^{−6}$.',
      retourFaux: '[H₃O⁺] = $10^{−6}$ = 0,000001 mol·L⁻¹.',
    },

    // ─── Transferts ───
    {
      id: 't-ln',
      enonce: 'Que vaut log($10^{7}$) ?',
      format: { kind: 'choix', choix: ['7', 'environ 16,1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'log-puissance-10', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ln'] }],
      retourJuste: 'Oui.',
      retourFaux: 'log($10^{7}$) = 7. (16,1 est ln($10^{7}$).)',
    },
    {
      id: 't-signe',
      enonce: '[H₃O⁺] = $10^{−9}$ mol·L⁻¹. Quel est le pH ?',
      format: { kind: 'choix', choix: ['9', '−9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-ph', contexte: 'basique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log($10^{−9}$) = −(−9) = 9.',
    },

    // ─── Sondes ───
    {
      id: 's-ln',
      enonce: 'log 100 = 2, car 100 = $10^{2}$. ln 100 vaut-il aussi 2 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'ln', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : ln 100 ≈ 4,6.',
      retourFaux: 'Non : ln 100 ≈ 4,6. ln et log n’ont pas la même base.',
    },
    {
      id: 's-signe',
      enonce: '0,01 est compris entre 0 et 1. log 0,01 est-il positif ou négatif ?',
      format: { kind: 'choix', choix: ['Négatif', 'Positif'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Négatif : log 0,01 = −2.',
    },
  ],
};
