import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — pH et eau, sous-chapitre « définition du pH ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le produit ionique Ke (séance précédente) et le logarithme décimal (maths).
 */

export const SEANCE_CHIMIE_PH_DEFINITION: Seance = {
  id: 'seance-chimie-ph-definition',
  titre: 'La définition du pH',
  subjectId: 'chimie',
  objectif: 'Utiliser pH = −log[H₃O⁺] et [H₃O⁺] = 10^(−pH), classer une solution (acide, neutre, basique à 25 °C) et savoir qu’un pH plus petit signifie davantage d’ions H₃O⁺.',
  objectifs: [
    'Calculer un pH à partir de [H₃O⁺].',
    'Calculer [H₃O⁺] à partir du pH.',
    'Classer une solution selon son pH à 25 °C.',
    'Relier une variation de 1 du pH à un facteur 10 sur [H₃O⁺].',
  ],
  chapterId: 'ph-eau',
  notions: ['autoprotolyse'],
  competencyId: 'chimie.ph.calcul',
  sousChapitre: 'chimie/ph-eau/definition-ph',
  review: 'pending',
  variantes: {
    'q-ph': ['v-ph'],
    'q-concentration': ['v-concentration'],
    'q-classer': ['v-classer'],
    'q-facteur': ['v-facteur'],
  },
  limite: 'Le pH est donné ou calculé avec une décimale ; [H₃O⁺] est alors connue avec deux chiffres significatifs.',

  deroule: [
    { kind: 'explication', id: 'e-ph' },
    { kind: 'question', id: 'q-ph' },
    { kind: 'question', id: 'q-concentration' },
    { kind: 'explication', id: 'e-echelle' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-facteur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-ph',
      titre: 'pH = −log[H₃O⁺]',
      approches: [
        {
          titre: 'Une échelle pratique',
          texte: 'Tu as vu que [H₃O⁺] s’écrit souvent avec des puissances de 10 (10⁻³, 10⁻⁷, 10⁻¹¹…). Pour simplifier, on utilise le logarithme décimal, que tu connais en maths :\npH = −log [H₃O⁺]    et donc    [H₃O⁺] = 10^(−pH)\n(concentration en mol/L).\n\nExemple : [H₃O⁺] = 10⁻³ mol/L → pH = −log(10⁻³) = 3.\npH = 9 → [H₃O⁺] = 10⁻⁹ mol/L.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si [H₃O⁺] = 10⁻ⁿ, alors pH = n.\n[H₃O⁺] = 2,0 × 10⁻³ → pH = −log(2,0 × 10⁻³) ≈ 2,7.',
        },
      ],
      exemple: { enonce: '[H₃O⁺] = 1,0 × 10⁻⁵ mol/L.', etapes: ['pH = −log(10⁻⁵).', 'pH = 5.'] },
    },
    {
      id: 'e-echelle',
      titre: 'Acide, neutre, basique',
      approches: [
        {
          titre: 'À 25 °C',
          texte: 'Tu sais que l’eau pure a [H₃O⁺] = 10⁻⁷ mol/L à 25 °C : son pH vaut 7.\n• pH < 7 : solution ACIDE ([H₃O⁺] > [HO⁻]) ;\n• pH = 7 : solution NEUTRE ;\n• pH > 7 : solution BASIQUE.\n\nAttention : plus le pH est PETIT, plus il y a d’ions H₃O⁺. Et une diminution de 1 unité de pH correspond à [H₃O⁺] MULTIPLIÉE par 10.',
        },
        {
          titre: 'Plus simplement',
          texte: 'pH 3 → 10⁻³ mol/L ; pH 2 → 10⁻² mol/L : dix fois plus de H₃O⁺.\nCitron (pH ≈ 2) : acide. Savon (pH ≈ 10) : basique.',
        },
      ],
      exemple: { enonce: 'Passer de pH 5 à pH 3.', etapes: ['2 unités de moins.', '[H₃O⁺] multipliée par 10² = 100.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'pH = −log[H₃O⁺] ; [H₃O⁺] = 10^(−pH).\nÀ 25 °C : pH < 7 acide, = 7 neutre, > 7 basique.\n−1 en pH ⇔ [H₃O⁺] × 10.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une solution acide a un pH positif mais inférieur à 7 : le signe « − » de la formule rend le pH positif.',
        },
      ],
      exemple: { enonce: 'pH = 4.', etapes: ['[H₃O⁺] = 10⁻⁴ mol/L.', 'Acide.'] },
    },
    {
      id: 'x-sens',
      titre: 'Petit pH, beaucoup de H₃O⁺',
      approches: [
        {
          titre: 'Le signe moins inverse',
          texte: 'Comme pH = −log[H₃O⁺], quand [H₃O⁺] augmente, le pH DIMINUE. Une solution à pH 2 contient plus de H₃O⁺ qu’une solution à pH 5 : elle est plus acide. Et chaque unité de pH en moins multiplie [H₃O⁺] par 10 (pas par 2, pas par 1).',
        },
        {
          titre: 'Repère',
          texte: 'pH 2 : 10⁻² = 0,01 mol/L ; pH 5 : 10⁻⁵ = 0,000 01 mol/L.',
        },
      ],
      exemple: { enonce: 'pH 6 et pH 4.', etapes: ['pH 4 : 100 fois plus de H₃O⁺.'] },
    },
    {
      id: 'x-signe',
      titre: 'Ne pas oublier le signe −',
      approches: [
        {
          titre: '−log(10⁻ⁿ) = n',
          texte: 'log(10⁻³) = −3. Avec le signe « − » de la définition : pH = −(−3) = 3. Oublier ce signe donne un pH négatif (−3), ce qui n’a pas de sens pour une solution usuelle. De même, [H₃O⁺] = 10^(−pH), avec le signe − dans l’exposant.',
        },
        {
          titre: 'Contrôle',
          texte: 'Les pH usuels sont entre 0 et 14.',
        },
      ],
      exemple: { enonce: '[H₃O⁺] = 10⁻⁸.', etapes: ['pH = 8, et non −8.'] },
    },
  ],

  hypotheses: [
    { id: 'sens-inverse', erreurId: 'chimie.ph-eau.ph-sens-inverse', libelle: 'tu penses peut-être qu’un pH plus grand correspond à plus d’ions H₃O⁺', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
    { id: 'signe-oublie', erreurId: 'chimie.ph-eau.signe-moins-oublie', libelle: 'tu as peut-être oublié le signe « − » dans pH = −log[H₃O⁺]', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ph',
      accompagnement: { raisonnement: 'r-signe', guidage: ['g-log'], nouveauxCas: ['v-concentration', 'v-ph'] },
      enonce: 'Une solution a [H₃O⁺] = 1,0 × 10⁻⁴ mol/L. Quel est son pH ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ph', contexte: '1e-4' } },
      indice: 'pH = −log(10⁻⁴).',
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['signe-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '-4' }, texte: 'log(10⁻⁴) = −4, mais pH = −log : pH = 4.' }, { si: { valeur: '10' }, texte: '10 serait le pH si [HO⁻] valait 10⁻⁴. Ici on donne [H₃O⁺] : pH = 4.' }],
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log(10⁻⁴) = 4.',
    },
    {
      id: 'q-concentration',
      accompagnement: { nouveauxCas: ['v-classer', 'v-concentration'] },
      enonce: 'Le pH d’un jus d’orange vaut 3,0. [H₃O⁺] = 1,0 × 10ⁿ mol/L. Combien vaut n ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-concentration', contexte: 'jus-orange' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['signe-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '3' }, texte: '[H₃O⁺] = 10^(−pH) = 10⁻³ : l’exposant est négatif.' }, { si: { valeur: '-11' }, texte: '10⁻¹¹ serait [HO⁻]. [H₃O⁺] = 10⁻³.' }],
      retourJuste: 'Oui.',
      retourFaux: '[H₃O⁺] = 10⁻³ mol/L.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-facteur', 'v-classer'] },
      enonce: 'Range chaque solution (à 25 °C).',
      format: {
        kind: 'classement',
        elements: ['Jus de citron, pH = 2,4', 'Eau pure, pH = 7,0', 'Eau de Javel, pH = 11,5', 'Lait, pH = 6,7'],
        categories: [{ id: 'acide', label: 'Acide' }, { id: 'neutre', label: 'Neutre' }, { id: 'basique', label: 'Basique' }],
        attendu: ['acide', 'neutre', 'basique', 'acide'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'classer', contexte: 'quatre-solutions' } },
      diagnostics: [{ si: { element: 0, categorie: 'basique' }, hypotheses: ['sens-inverse'] }, { si: { element: 2, categorie: 'acide' }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'basique' }, texte: 'pH < 7 : acide.' },
        { si: { element: 2, categorie: 'acide' }, texte: 'pH > 7 : basique.' },
        { si: { element: 3, categorie: 'neutre' }, texte: '6,7 est légèrement inférieur à 7 : légèrement acide.' },
        { si: { element: 1, categorie: 'acide' }, texte: 'pH = 7 à 25 °C : neutre.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'pH < 7 acide ; = 7 neutre ; > 7 basique.',
    },
    {
      id: 'q-facteur',
      accompagnement: { nouveauxCas: ['v-ph', 'v-facteur'] },
      enonce: 'Le pH d’une solution passe de 5 à 3. Par combien [H₃O⁺] a-t-elle été multipliée ?',
      format: { kind: 'nombre', attendu: '100' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'facteur-10', contexte: '5-vers-3' } },
      diagnostics: [{ si: { valeur: '0.01' }, hypotheses: ['sens-inverse'] }],
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'Chaque unité de pH correspond à un facteur 10 : 10 × 10 = 100.' },
        { si: { valeur: '0.01' }, texte: 'Le pH diminue, donc [H₃O⁺] AUGMENTE : × 100.' },
        { si: { valeur: '20' }, texte: 'Les facteurs se multiplient : 10 × 10 = 100.' },
      ],
      retourJuste: 'Oui : 10⁻³ / 10⁻⁵ = 100.',
      retourFaux: '2 unités de moins : [H₃O⁺] × 100.',
    },

    // ─── Variantes ───
    {
      id: 'v-ph',
      accompagnement: { nouveauxCas: ['v-concentration', 'v-classer'] },
      enonce: '[H₃O⁺] = 1,0 × 10⁻⁹ mol/L. pH ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ph', contexte: '1e-9' } },
      diagnostics: [{ si: { valeur: '-9' }, hypotheses: ['signe-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log(10⁻⁹) = 9.',
    },
    {
      id: 'v-concentration',
      accompagnement: { nouveauxCas: ['v-classer', 't-signe'] },
      enonce: 'Le pH d’un sang sain vaut environ 7,4. [H₃O⁺] est alors (à 25 °C) :',
      format: { kind: 'choix', choix: ['un peu moins de 10⁻⁷ mol/L', 'exactement 10⁻⁷ mol/L', 'un peu plus de 10⁻⁷ mol/L', '7,4 mol/L'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-concentration', contexte: 'sang' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui : 10⁻⁷·⁴ ≈ 4 × 10⁻⁸.',
      retourFaux: 'pH > 7 → [H₃O⁺] < 10⁻⁷.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-facteur', 'v-ph'] },
      enonce: 'Laquelle de ces solutions contient le plus d’ions H₃O⁺ ?',
      format: { kind: 'choix', choix: ['pH = 1,5', 'pH = 4,0', 'pH = 7,0', 'pH = 12'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer', contexte: 'plus-acide' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui : le plus petit pH.',
      retourFaux: 'Le plus petit pH correspond à la plus grande [H₃O⁺].',
    },
    {
      id: 'v-facteur',
      accompagnement: { nouveauxCas: ['v-ph', 'v-concentration'] },
      enonce: 'On dilue une solution acide : son pH passe de 2 à 3. [H₃O⁺] a été divisée par :',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'facteur-10', contexte: 'dilution' } },
      retourJuste: 'Oui.',
      retourFaux: '1 unité de pH = facteur 10.',
    },

    // ─── Transferts ───
    {
      id: 't-sens',
      enonce: 'Un agriculteur de l’Ouest mesure pH = 5 pour une parcelle A et pH = 6 pour une parcelle B. Quelle parcelle a le sol le plus acide ?',
      format: { kind: 'choix', choix: ['A, dix fois plus de H₃O⁺', 'B, car 6 > 5', 'Elles sont aussi acides', 'Aucune n’est acide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'facteur-10', contexte: 'sol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plus petit pH : plus acide. A a dix fois plus de H₃O⁺.',
    },
    {
      id: 't-signe',
      enonce: 'Un élève calcule le pH d’une solution à [H₃O⁺] = 1,0 × 10⁻⁶ mol/L et trouve −6. Quelle est la bonne valeur ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-ph', contexte: 'correction' } },
      diagnostics: [{ si: { valeur: '-6' }, hypotheses: ['signe-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log(10⁻⁶) = 6.',
    },

    // ─── Sondes ───
    {
      id: 's-sens',
      enonce: 'Quand [H₃O⁺] augmente, le pH :',
      format: { kind: 'choix', choix: ['diminue', 'augmente'], bonne: 0 },
      sonde: { hypothese: 'sens-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il diminue.',
    },
    {
      id: 's-signe',
      enonce: 'La définition du pH est :',
      format: { kind: 'choix', choix: ['pH = −log[H₃O⁺]', 'pH = log[H₃O⁺]'], bonne: 0 },
      sonde: { hypothese: 'signe-oublie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'pH = −log[H₃O⁺].',
    },

    // ─── Appui ───
    {
      id: 'r-signe',
      appui: 'raisonnement',
      enonce: 'log(10⁻⁴) vaut −4. Le pH, défini par pH = −log[H₃O⁺], vaut donc :',
      format: { kind: 'choix', choix: ['4', '−4', '10⁻⁴', '0,4'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-oublie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le signe « − » de la définition change −4 en 4.' },
        { si: { choix: 2 }, texte: '10⁻⁴ est la concentration, pas le pH.' },
        { si: { choix: 3 }, texte: '−(−4) = 4.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: '−(−4) = 4.',
    },
    {
      id: 'g-log',
      appui: 'guidage',
      enonce: 'Si [H₃O⁺] = 10⁻ⁿ, alors pH = n. Avec [H₃O⁺] = 10⁻⁴, n = ?',
      format: { kind: 'nombre', attendu: '4' },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['signe-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '-4' }, texte: '10⁻ⁿ = 10⁻⁴ donne n = 4.' }],
      retourJuste: 'Exact : pH = 4.',
      retourFaux: 'n = 4.',
    },
  ],
};
