import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Couples acide-base, sous-chapitre « domaines de prédominance ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la relation pH = pKa + log([A⁻]/[AH]) (séance « Ka et pKa »).
 */

export const SEANCE_CHIMIE_COUPLES_PREDOMINANCE: Seance = {
  id: 'seance-chimie-couples-predominance',
  titre: 'Domaines de prédominance',
  subjectId: 'chimie',
  objectif: 'Placer un couple sur un axe de pH (acide prédominant si pH < pKa, base si pH > pKa), choisir un indicateur coloré par sa zone de virage et calculer la constante K = 10^(pKa₂ − pKa₁) d’une réaction entre deux couples.',
  objectifs: [
    'Tracer le diagramme de prédominance d’un couple.',
    'Donner l’espèce prédominante à un pH donné.',
    'Relier la teinte d’un indicateur coloré à son pKa.',
    'Calculer la constante d’une réaction acide-base entre deux couples.',
  ],
  chapterId: 'couples-acide-base',
  notions: ['acide-faible'],
  competencyId: 'chimie.couples.pka',
  sousChapitre: 'chimie/couples-acide-base/domaines-predominance',
  review: 'pending',
  variantes: {
    'q-predominance': ['v-predominance'],
    'q-indicateur': ['v-indicateur'],
    'q-constante': ['v-constante'],
    'q-totale': ['v-totale'],
  },
  limite: 'Réactions entre l’acide d’un couple et la base d’un autre ; pas de mélanges de plus de deux couples.',

  deroule: [
    { kind: 'explication', id: 'e-axe' },
    { kind: 'question', id: 'q-predominance' },
    { kind: 'question', id: 'q-indicateur' },
    { kind: 'explication', id: 'e-reaction' },
    { kind: 'question', id: 'q-constante' },
    { kind: 'question', id: 'q-totale' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-axe',
      titre: 'L’axe de pH',
      approches: [
        {
          titre: 'Acide à gauche, base à droite',
          texte: 'Tu connais pH = pKa + log([A⁻]/[AH]). Si pH < pKa, le log est négatif : [AH] > [A⁻], l’ACIDE prédomine. Si pH > pKa : la BASE prédomine. Si pH = pKa : autant des deux.\n\nOn le résume sur un axe gradué en pH : on place le pKa ; l’acide est à GAUCHE (pH plus petits), la base à DROITE.\n\nUn INDICATEUR COLORÉ est un couple dont l’acide et la base ont des couleurs différentes : il change de teinte autour de son pKa (zone de virage ≈ pKa ± 1).',
        },
        {
          titre: 'Plus simplement',
          texte: 'CH₃COOH/CH₃COO⁻, pKa 4,8 :\npH 3 → CH₃COOH prédomine ; pH 7 → CH₃COO⁻ prédomine.',
        },
      ],
      exemple: { enonce: 'NH₄⁺/NH₃ (pKa 9,2) dans le sang (pH 7,4).', etapes: ['7,4 < 9,2.', 'NH₄⁺ prédomine.'] },
    },
    {
      id: 'e-reaction',
      titre: 'Réaction entre deux couples',
      approches: [
        {
          titre: 'K = 10^(pKa₂ − pKa₁)',
          texte: 'Tu sais placer des couples sur l’axe. L’ACIDE d’un couple 1 (pKa₁) réagit avec la BASE d’un couple 2 (pKa₂) :\nA₁H + A₂⁻ ⇌ A₁⁻ + A₂H, de constante K = 10^(pKa₂ − pKa₁).\n\n• K > 10⁴ : réaction considérée comme TOTALE ;\n• K < 10⁻⁴ : réaction quasi inexistante ;\n• entre les deux : équilibre.\n\nLa réaction est favorable quand l’acide le plus fort (petit pKa) rencontre la base la plus forte (grand pKa).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide éthanoïque (pKa₁ = 4,8) + ammoniac (pKa₂ = 9,2) :\nK = 10^(9,2 − 4,8) = 10⁴·⁴ > 10⁴ → totale.',
        },
      ],
      exemple: { enonce: 'CH₃COOH (4,8) + HCOO⁻ (3,8).', etapes: ['K = 10^(3,8 − 4,8) = 10⁻¹.', 'Équilibre, peu avancé.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'pH < pKa : acide prédomine ; pH > pKa : base ; pH = pKa : égalité.\nIndicateur coloré : virage autour de son pKa.\nA₁H + A₂⁻ : K = 10^(pKa₂ − pKa₁) ; totale si K > 10⁴.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans K, le pKa de la base qui réagit vient en premier : pKa₂ − pKa₁.',
        },
      ],
      exemple: { enonce: 'pH 2, pKa 4,8.', etapes: ['L’acide prédomine.'] },
    },
    {
      id: 'x-predominance',
      titre: 'Gauche : acide',
      approches: [
        {
          titre: 'Petit pH, beaucoup de H⁺',
          texte: 'À pH inférieur au pKa, le milieu est riche en H₃O⁺ : la base A⁻ capte un H⁺ et redevient AH. C’est donc la forme ACIDE qui prédomine à gauche du pKa. À droite (pH > pKa), le milieu est plus pauvre en H⁺ : la forme BASIQUE domine.',
        },
        {
          titre: 'Repère',
          texte: 'pH < pKa ⇒ AH ; pH > pKa ⇒ A⁻.',
        },
      ],
      exemple: { enonce: 'HCOOH/HCOO⁻ (pKa 3,8) à pH 6.', etapes: ['6 > 3,8 : HCOO⁻ prédomine.'] },
    },
    {
      id: 'x-constante',
      titre: 'pKa de la base moins pKa de l’acide',
      approches: [
        {
          titre: 'Le bon ordre',
          texte: 'Pour A₁H + A₂⁻, on écrit K = 10^(pKa₂ − pKa₁) : pKa₂ est celui du couple dont la BASE réagit, pKa₁ celui du couple dont l’ACIDE réagit. Inverser l’ordre donne l’inverse de K et fait conclure à tort qu’une réaction totale n’a pas lieu.',
        },
        {
          titre: 'Contrôle',
          texte: 'Acide fort + base forte ⇒ K grand.',
        },
      ],
      exemple: { enonce: 'HCOOH (3,8) + NH₃ (9,2).', etapes: ['K = 10^(9,2 − 3,8) = 10⁵·⁴.', 'Totale.'] },
    },
  ],

  hypotheses: [
    { id: 'axe-inverse', erreurId: 'chimie.couples-acide-base.predominance-inversee', libelle: 'tu as peut-être inversé les domaines : l’acide prédomine pour pH < pKa', sondes: ['s-axe'], explication: 'x-predominance', transferts: ['t-predominance'] },
    { id: 'k-inverse', erreurId: 'chimie.couples-acide-base.constante-inversee', libelle: 'tu as peut-être inversé l’ordre des pKa dans K = 10^(pKa₂ − pKa₁)', sondes: ['s-constante'], explication: 'x-constante', transferts: ['t-constante'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-predominance',
      accompagnement: { raisonnement: 'r-axe', guidage: ['g-comparer'], nouveauxCas: ['v-indicateur', 'v-predominance'] },
      enonce: 'Range chaque situation selon l’espèce qui prédomine pour le couple CH₃COOH/CH₃COO⁻ (pKa = 4,8).',
      format: {
        kind: 'classement',
        elements: ['pH = 2,5', 'pH = 7,0', 'pH = 4,0', 'pH = 10'],
        categories: [{ id: 'acide', label: 'CH₃COOH prédomine' }, { id: 'base', label: 'CH₃COO⁻ prédomine' }],
        attendu: ['acide', 'base', 'acide', 'base'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'ethanoique' } },
      diagnostics: [{ si: { element: 0, categorie: 'base' }, hypotheses: ['axe-inverse'] }, { si: { element: 1, categorie: 'acide' }, hypotheses: ['axe-inverse'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'base' }, texte: '2,5 < 4,8 : on est à gauche du pKa, l’acide prédomine.' },
        { si: { element: 1, categorie: 'acide' }, texte: '7,0 > 4,8 : à droite, la base prédomine.' },
        { si: { element: 2, categorie: 'base' }, texte: '4,0 < 4,8 : l’acide prédomine encore.' },
        { si: { element: 3, categorie: 'acide' }, texte: '10 > 4,8 : la base prédomine.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'pH < 4,8 : acide ; pH > 4,8 : base.',
    },
    {
      id: 'q-indicateur',
      accompagnement: { nouveauxCas: ['v-constante', 'v-indicateur'] },
      enonce: 'Le bleu de bromothymol a un pKa voisin de 7. Il change de couleur :',
      format: { kind: 'choix', choix: ['autour de pH 7', 'à pH 0', 'à pH 14', 'à n’importe quel pH'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'indicateur', contexte: 'bbt' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le virage a lieu autour du pKa de l’indicateur, ici 7.' },
        { si: { choix: 2 }, texte: 'La zone de virage est centrée sur le pKa.' },
        { si: { choix: 3 }, texte: 'Chaque indicateur a sa zone de virage propre.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Virage autour de son pKa : pH ≈ 7.',
    },
    {
      id: 'q-constante',
      accompagnement: { nouveauxCas: ['v-totale', 'v-constante'] },
      enonce: 'L’acide éthanoïque (pKa₁ = 4,8) réagit avec l’ammoniac (pKa₂ = 9,2). K = 10ⁿ. Combien vaut n (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '4.4', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'constante-reaction', contexte: 'ethanoique-ammoniac' } },
      indice: 'K = 10^(pKa₂ − pKa₁).',
      diagnostics: [{ si: { valeur: '-4.4' }, hypotheses: ['k-inverse'] }],
      pourquoiFaux: [{ si: { valeur: '-4.4' }, texte: 'Tu as inversé : pKa de la base (9,2) moins pKa de l’acide (4,8) = +4,4.' }, { si: { valeur: '14' }, texte: 'On soustrait les pKa, on ne les additionne pas.' }],
      retourJuste: 'Oui : K = 10⁴·⁴.',
      retourFaux: 'n = 9,2 − 4,8 = 4,4.',
    },
    {
      id: 'q-totale',
      accompagnement: { nouveauxCas: ['v-predominance', 'v-totale'] },
      enonce: 'Une réaction acide-base a K = 10⁴·⁴. On la considère comme :',
      format: { kind: 'choix', choix: ['totale', 'quasi inexistante', 'un équilibre peu avancé', 'impossible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'totale', contexte: 'k-10-4.4' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'K < 10⁻⁴ serait quasi inexistante ; ici K est très grand.' },
        { si: { choix: 2 }, texte: 'K > 10⁴ : la réaction est considérée comme totale.' },
        { si: { choix: 3 }, texte: 'K est défini et grand : elle a lieu.' },
      ],
      retourJuste: 'Oui : K > 10⁴.',
      retourFaux: 'K > 10⁴ : totale.',
    },

    // ─── Variantes ───
    {
      id: 'v-predominance',
      accompagnement: { nouveauxCas: ['v-indicateur', 't-predominance'] },
      enonce: 'Pour le couple NH₄⁺/NH₃ (pKa 9,2), quelle espèce prédomine à pH 11 ?',
      format: { kind: 'choix', choix: ['NH₃', 'NH₄⁺', 'Autant des deux', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'ammonium' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: '11 > 9,2 : la base NH₃ prédomine.',
    },
    {
      id: 'v-indicateur',
      accompagnement: { nouveauxCas: ['v-constante', 'v-totale'] },
      enonce: 'L’hélianthine (pKa ≈ 3,7) a sa forme acide rouge et sa forme basique jaune. Quelle teinte dans une solution de pH 6 ?',
      format: { kind: 'choix', choix: ['Jaune', 'Rouge', 'Orange', 'Incolore'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'indicateur', contexte: 'helianthine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe-inverse'] }],
      retourJuste: 'Oui : pH > pKa, forme basique.',
      retourFaux: '6 > 3,7 : forme basique jaune.',
    },
    {
      id: 'v-constante',
      accompagnement: { nouveauxCas: ['v-totale', 'v-predominance'] },
      enonce: 'L’acide méthanoïque (pKa₁ = 3,8) réagit avec l’ion éthanoate (pKa₂ = 4,8). K = 10ⁿ. n (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '1', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'constante-reaction', contexte: 'methanoique-ethanoate' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['k-inverse'] }],
      retourJuste: 'Oui : K = 10.',
      retourFaux: 'n = 4,8 − 3,8 = 1.',
    },
    {
      id: 'v-totale',
      accompagnement: { nouveauxCas: ['v-predominance', 'v-indicateur'] },
      enonce: 'Une réaction acide-base a K = 10. Elle est :',
      format: { kind: 'choix', choix: ['un équilibre (ni totale ni nulle)', 'totale', 'quasi inexistante', 'impossible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'totale', contexte: 'k-10' } },
      retourJuste: 'Oui : 10⁻⁴ < K < 10⁴.',
      retourFaux: 'K = 10 est entre 10⁻⁴ et 10⁴ : équilibre.',
    },

    // ─── Transferts ───
    {
      id: 't-predominance',
      enonce: 'L’acide lactique (pKa 3,9) est produit dans les muscles. Dans le sang (pH 7,4), il se trouve surtout sous forme :',
      format: { kind: 'choix', choix: ['d’ion lactate (base)', 'd’acide lactique', 'moitié-moitié', 'de CO₂'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'sang' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe-inverse'] }],
      retourJuste: 'Oui : 7,4 > 3,9.',
      retourFaux: 'pH > pKa : la base (lactate) prédomine.',
    },
    {
      id: 't-constante',
      enonce: 'On mélange de l’acide éthanoïque (pKa 4,8) et de l’ion méthanoate (pKa 3,8). K = 10ⁿ pour CH₃COOH + HCOO⁻. Combien vaut n (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '-1', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'constante-reaction', contexte: 'inverse' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['k-inverse'] }],
      retourJuste: 'Oui : réaction peu favorable.',
      retourFaux: 'n = 3,8 − 4,8 = −1.',
    },

    // ─── Sondes ───
    {
      id: 's-axe',
      enonce: 'Pour pH < pKa, l’espèce qui prédomine est :',
      format: { kind: 'choix', choix: ['l’acide', 'la base'], bonne: 0 },
      sonde: { hypothese: 'axe-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L’acide.',
    },
    {
      id: 's-constante',
      enonce: 'Pour A₁H + A₂⁻, K vaut :',
      format: { kind: 'choix', choix: ['10^(pKa₂ − pKa₁)', '10^(pKa₁ − pKa₂)'], bonne: 0 },
      sonde: { hypothese: 'k-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '10^(pKa₂ − pKa₁).',
    },

    // ─── Appui ───
    {
      id: 'r-axe',
      appui: 'raisonnement',
      enonce: 'Si pH < pKa, que vaut le signe de log([A⁻]/[AH]) dans pH = pKa + log([A⁻]/[AH]) ?',
      format: { kind: 'choix', choix: ['négatif, donc [AH] > [A⁻]', 'positif, donc [A⁻] > [AH]', 'nul'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'pH − pKa < 0, donc le log est négatif : le rapport est < 1, AH domine.' },
        { si: { choix: 2 }, texte: 'Nul seulement si pH = pKa.' },
      ],
      retourJuste: 'Exact : l’acide prédomine.',
      retourFaux: 'Log négatif : [AH] > [A⁻].',
    },
    {
      id: 'g-comparer',
      appui: 'guidage',
      enonce: 'pH = 2,5 et pKa = 4,8. Le pH est-il à gauche ou à droite du pKa sur l’axe ?',
      format: { kind: 'choix', choix: ['À gauche (acide)', 'À droite (base)'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['axe-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '2,5 < 4,8 : à gauche.' }],
      retourJuste: 'Exact.',
      retourFaux: 'À gauche : l’acide.',
    },
  ],
};
