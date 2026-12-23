import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Ondes, sous-chapitre « interférences mécaniques ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la longueur d'onde λ et la diffraction (séances précédentes).
 */

export const SEANCE_PHYSIQUE_ONDES_INTERFERENCES: Seance = {
  id: 'seance-physique-ondes-interferences',
  titre: 'Les interférences mécaniques',
  subjectId: 'physique',
  objectif: 'Calculer la différence de marche δ = d₂ − d₁ et en déduire si un point vibre au maximum (δ = k λ) ou reste immobile (δ = (2k + 1) λ/2).',
  objectifs: [
    'Savoir que deux sources doivent être synchrones pour interférer.',
    'Calculer la différence de marche δ = d₂ − d₁.',
    'Appliquer la condition d’amplitude maximale : δ = k λ.',
    'Appliquer la condition d’amplitude nulle : δ = (2k + 1) λ/2.',
  ],
  chapterId: 'ondes',
  notions: ['ondes'],
  competencyId: 'physique.ondes.interferences',
  sousChapitre: 'physique/ondes/interferences-mecaniques',
  review: 'pending',
  variantes: {
    'q-delta': ['v-delta'],
    'q-max': ['v-max'],
    'q-nul': ['v-nul'],
    'q-synchrones': ['v-synchrones'],
  },
  limite: 'Sources synchrones et en phase ; l’étude des hyperboles d’interférence se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-interferences' },
    { kind: 'question', id: 'q-synchrones' },
    { kind: 'question', id: 'q-delta' },
    { kind: 'explication', id: 'e-conditions' },
    { kind: 'question', id: 'q-max' },
    { kind: 'question', id: 'q-nul' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-interferences',
      titre: 'Deux ondes qui se superposent',
      approches: [
        {
          titre: 'Deux sources synchrones',
          texte: 'Tu connais la longueur d’onde λ. Deux pointes frappent la surface de l’eau au même rythme : ce sont deux sources synchrones (même fréquence) et en phase. Leurs ondes se superposent : c’est le phénomène d’interférences.\n\nUn point M est à la distance d₁ de la source S₁ et d₂ de S₂. La différence de marche est :\nδ = d₂ − d₁\n\nC’est elle qui décide si les deux ondes arrivent en M « ensemble » ou « décalées ».',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si un point est à 10 cm de S₁ et 13 cm de S₂ : δ = 13 − 10 = 3 cm.\n\nSans sources synchrones, la figure bouge sans cesse : on ne voit pas d’interférences stables.',
        },
      ],
      exemple: { enonce: 'M est à d₁ = 8 cm et d₂ = 12 cm. Différence de marche ?', etapes: ['δ = d₂ − d₁.', 'δ = 12 − 8 = 4 cm.'] },
    },
    {
      id: 'e-conditions',
      titre: 'Maximum ou immobile ?',
      approches: [
        {
          titre: 'Comparer δ à λ',
          texte: 'Tu sais calculer δ. On la compare à λ :\n• δ = k λ (k entier : 0, 1, 2…) : les ondes arrivent en phase, elles s’ajoutent → amplitude MAXIMALE ;\n• δ = (2k + 1) λ/2 (un nombre impair de demi-longueurs d’onde : λ/2, 3λ/2…) : les ondes arrivent en opposition, elles s’annulent → point IMMOBILE.\n\nMéthode : calculer δ / λ. Si c’est un entier → maximum. Si c’est un « demi » (0,5 ; 1,5 ; 2,5…) → immobile.',
        },
        {
          titre: 'Plus simplement',
          texte: 'λ = 2 cm.\nδ = 4 cm : 4/2 = 2, entier → maximum.\nδ = 3 cm : 3/2 = 1,5, demi → immobile.',
        },
      ],
      exemple: { enonce: 'λ = 1,5 cm, δ = 4,5 cm.', etapes: ['δ / λ = 3.', 'Entier : amplitude maximale.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les conditions',
          texte: 'Sources synchrones (même fréquence) et en phase.\nδ = d₂ − d₁.\nδ = k λ : amplitude maximale.\nδ = (2k + 1) λ/2 : amplitude nulle.\nMéthode : δ / λ entier ou demi-entier.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Sur la médiatrice de S₁S₂, δ = 0 : c’est toujours un maximum.',
        },
      ],
      exemple: { enonce: 'Point équidistant des deux sources.', etapes: ['δ = 0 = 0 × λ.', 'Maximum.'] },
    },
    {
      id: 'x-conditions',
      titre: 'Entier ou demi-entier',
      approches: [
        {
          titre: 'Ne pas inverser',
          texte: 'Quand δ est un nombre ENTIER de λ, les deux crêtes arrivent ensemble : elles s’ajoutent, l’amplitude est maximale. Quand δ est un nombre impair de DEMI-λ, une crête arrive avec un creux : ils s’annulent, le point est immobile.',
        },
        {
          titre: 'Image',
          texte: 'Deux personnes qui sautent ensemble sur un trampoline : ça monte fort. L’une monte quand l’autre descend : ça s’annule.',
        },
      ],
      exemple: { enonce: 'λ = 2 cm, δ = 6 cm.', etapes: ['6 / 2 = 3, entier.', 'Maximum.'] },
    },
    {
      id: 'x-delta',
      titre: 'Une différence, pas une somme',
      approches: [
        {
          titre: 'δ = d₂ − d₁',
          texte: 'Ce qui compte est le DÉCALAGE entre les deux chemins, donc la différence d₂ − d₁. La somme d₁ + d₂ ne dit pas si les ondes arrivent ensemble.',
        },
        {
          titre: 'Repère',
          texte: 'Un point au milieu de S₁S₂ a d₁ = d₂ : δ = 0, maximum. La somme, elle, n’est pas nulle.',
        },
      ],
      exemple: { enonce: 'd₁ = 5 cm, d₂ = 9 cm.', etapes: ['δ = 4 cm (et non 14 cm).'] },
    },
  ],

  hypotheses: [
    { id: 'conditions-inversees', erreurId: 'physique.ondes.interferences-conditions-inversees', libelle: 'tu as peut-être inversé les conditions : δ = k λ donne un maximum, pas un point immobile', sondes: ['s-conditions'], explication: 'x-conditions', transferts: ['t-max'] },
    { id: 'somme-distances', erreurId: 'physique.ondes.difference-marche-somme', libelle: 'tu as peut-être additionné les distances au lieu de faire leur différence', sondes: ['s-delta'], explication: 'x-delta', transferts: ['t-delta'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-synchrones',
      accompagnement: { nouveauxCas: ['v-delta', 'v-synchrones'] },
      enonce: 'Pour observer une figure d’interférences stable à la surface de l’eau, les deux sources doivent :',
      format: { kind: 'choix', choix: ['vibrer à la même fréquence (synchrones)', 'avoir des fréquences très différentes', 'être éloignées de plusieurs mètres', 'vibrer l’une après l’autre'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sources-synchrones', contexte: 'cuve' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec des fréquences différentes, le décalage change sans arrêt : pas de figure stable.' },
        { si: { choix: 2 }, texte: 'La distance n’est pas la condition ; c’est la même fréquence qui compte.' },
        { si: { choix: 3 }, texte: 'Il faut que les deux ondes se superposent en même temps.' },
      ],
      retourJuste: 'Oui : sources synchrones.',
      retourFaux: 'Il faut des sources synchrones (même fréquence), en général en phase.',
    },
    {
      id: 'q-delta',
      accompagnement: { nouveauxCas: ['v-max', 'v-delta'] },
      enonce: 'Un point M est à 8 cm de S₁ et à 12 cm de S₂. Quelle est la différence de marche δ, en cm ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'difference-marche', contexte: '8-12' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['somme-distances'] }],
      pourquoiFaux: [
        { si: { valeur: '20' }, texte: 'Tu as additionné. La différence de marche est d₂ − d₁.' },
        { si: { valeur: '-4' }, texte: 'On prend d₂ − d₁ = 12 − 8 = 4 cm.' },
      ],
      retourJuste: 'Oui : 12 − 8 = 4 cm.',
      retourFaux: 'δ = d₂ − d₁ = 12 − 8 = 4 cm.',
    },
    {
      id: 'q-max',
      accompagnement: { raisonnement: 'r-max', guidage: ['g-rapport'], nouveauxCas: ['v-nul', 'v-max'] },
      enonce: 'λ = 2 cm. Un point M a une différence de marche δ = 4 cm. Comment vibre-t-il ?',
      format: { kind: 'choix', choix: ['Avec une amplitude maximale', 'Il reste immobile', 'Avec une amplitude moitié', 'Il vibre à une autre fréquence'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-maximum', contexte: 'delta-4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conditions-inversees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'δ / λ = 2, un entier : les ondes arrivent en phase et s’ajoutent. C’est un maximum.' },
        { si: { choix: 2 }, texte: 'Avec δ = k λ, les ondes s’ajoutent complètement : amplitude maximale.' },
        { si: { choix: 3 }, texte: 'Les deux sources ont la même fréquence : M vibre à cette fréquence.' },
      ],
      retourJuste: 'Oui : δ = 2λ, maximum.',
      retourFaux: 'δ / λ = 4 / 2 = 2, entier : amplitude maximale.',
    },
    {
      id: 'q-nul',
      accompagnement: { nouveauxCas: ['v-synchrones', 'v-nul'] },
      enonce: 'λ = 2 cm. Un point N a une différence de marche δ = 3 cm. Comment vibre-t-il ?',
      format: { kind: 'choix', choix: ['Il reste immobile', 'Avec une amplitude maximale', 'Avec une amplitude double', 'Impossible à savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-nulle', contexte: 'delta-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conditions-inversees'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'δ / λ = 1,5 : un demi-entier. Une crête arrive avec un creux, ils s’annulent.' },
        { si: { choix: 2 }, texte: 'L’amplitude maximale correspond à δ / λ entier, pas à 1,5.' },
        { si: { choix: 3 }, texte: 'On peut savoir : δ / λ = 1,5, donc δ = 3λ/2.' },
      ],
      retourJuste: 'Oui : δ = 3λ/2, point immobile.',
      retourFaux: 'δ / λ = 1,5 = 3/2 : nombre impair de demi-λ, point immobile.',
    },

    // ─── Variantes ───
    {
      id: 'v-synchrones',
      accompagnement: { nouveauxCas: ['v-delta', 'v-max'] },
      enonce: 'Pourquoi utilise-t-on souvent un même vibreur avec deux pointes pour créer les deux sources ?',
      format: { kind: 'choix', choix: ['Pour qu’elles soient synchrones et en phase', 'Pour que les ondes soient plus rapides', 'Pour supprimer la diffraction', 'Pour avoir deux fréquences différentes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sources-synchrones', contexte: 'vibreur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un même vibreur garantit la même fréquence et la même phase.',
    },
    {
      id: 'v-delta',
      accompagnement: { nouveauxCas: ['v-max', 't-delta'] },
      enonce: 'M est à d₁ = 5 cm et d₂ = 9 cm. Différence de marche, en cm ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'difference-marche', contexte: '5-9' } },
      diagnostics: [{ si: { valeur: '14' }, hypotheses: ['somme-distances'] }],
      retourJuste: 'Oui : 9 − 5 = 4 cm.',
      retourFaux: 'δ = 9 − 5 = 4 cm.',
    },
    {
      id: 'v-max',
      accompagnement: { nouveauxCas: ['v-nul', 'v-synchrones'] },
      enonce: 'λ = 1,5 cm et δ = 4,5 cm. Le point vibre :',
      format: { kind: 'choix', choix: ['avec une amplitude maximale', 'pas du tout', 'à moitié', 'deux fois plus vite'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-maximum', contexte: 'delta-4.5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conditions-inversees'] }],
      retourJuste: 'Oui : δ = 3λ.',
      retourFaux: 'δ / λ = 3, entier : maximum.',
    },
    {
      id: 'v-nul',
      accompagnement: { nouveauxCas: ['v-synchrones', 'v-delta'] },
      enonce: 'λ = 4 cm. Quelle est la plus petite différence de marche non nulle pour un point immobile, en cm ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-nulle', contexte: 'plus-petite' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['conditions-inversees'] }],
      retourJuste: 'Oui : λ/2 = 2 cm.',
      retourFaux: 'Plus petit nombre impair de demi-λ : λ/2 = 2 cm.',
    },

    // ─── Transferts ───
    {
      id: 't-max',
      enonce: 'Deux haut-parleurs synchrones émettent un son de λ = 0,5 m. Un auditeur est à 3 m de l’un et 4 m de l’autre. Entend-il un son fort ou presque rien ?',
      format: { kind: 'choix', choix: ['Un son fort (maximum)', 'Presque rien (minimum)', 'Un son à une autre fréquence', 'Un écho'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-maximum', contexte: 'haut-parleurs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conditions-inversees'] }],
      retourJuste: 'Oui : δ = 1 m = 2λ, maximum.',
      retourFaux: 'δ = 4 − 3 = 1 m ; δ / λ = 2, entier : son fort.',
    },
    {
      id: 't-delta',
      enonce: 'Dans une cuve, un bouchon est à 6,5 cm de S₁ et 4 cm de S₂. Différence de marche |d₁ − d₂|, en cm ?',
      format: { kind: 'nombre', attendu: '2.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'difference-marche', contexte: 'bouchon' } },
      diagnostics: [{ si: { valeur: '10.5' }, hypotheses: ['somme-distances'] }],
      retourJuste: 'Oui : 6,5 − 4 = 2,5 cm.',
      retourFaux: 'Différence : 6,5 − 4 = 2,5 cm.',
    },

    // ─── Sondes ───
    {
      id: 's-conditions',
      enonce: 'Si δ est un nombre entier de longueurs d’onde, le point :',
      format: { kind: 'choix', choix: ['vibre au maximum', 'reste immobile'], bonne: 0 },
      sonde: { hypothese: 'conditions-inversees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il vibre au maximum : les ondes arrivent en phase.',
    },
    {
      id: 's-delta',
      enonce: 'La différence de marche δ s’obtient par :',
      format: { kind: 'choix', choix: ['d₂ − d₁', 'd₂ + d₁'], bonne: 0 },
      sonde: { hypothese: 'somme-distances', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'δ = d₂ − d₁.',
    },

    // ─── Appui ───
    {
      id: 'r-max',
      appui: 'raisonnement',
      enonce: 'Pour savoir comment vibre M, que faut-il calculer ?',
      format: { kind: 'choix', choix: ['Le rapport δ / λ, et voir s’il est entier ou demi-entier', 'La somme d₁ + d₂', 'Le produit δ × λ', 'La fréquence des sources'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['somme-distances'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est la différence qui compte, pas la somme.' },
        { si: { choix: 2 }, texte: 'On compare δ à λ : on divise, on ne multiplie pas.' },
        { si: { choix: 3 }, texte: 'Les sources ont la même fréquence ; ce qui change d’un point à l’autre est δ.' },
      ],
      retourJuste: 'Exact. Pourquoi : δ / λ dit combien de longueurs d’onde séparent les deux chemins.',
      retourFaux: 'On calcule δ / λ : entier → maximum ; demi-entier → immobile.',
    },
    {
      id: 'g-rapport',
      appui: 'guidage',
      enonce: 'δ = 4 cm, λ = 2 cm. Combien vaut δ / λ ?',
      format: { kind: 'nombre', attendu: '2' },
      pourquoiFaux: [{ si: { valeur: '8' }, texte: 'On divise : 4 / 2.' }],
      retourJuste: 'Exact : 2, un entier. Donc amplitude maximale.',
      retourFaux: '4 / 2 = 2, entier : amplitude maximale.',
    },
  ],
};
