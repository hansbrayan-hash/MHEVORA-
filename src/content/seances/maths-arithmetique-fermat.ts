import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Arithmétique, sous-chapitre « Petit théorème de Fermat » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance fait énoncer le théorème avec ses DEUX hypothèses (p premier,
 * p ne divise pas a), le fait reconnaître, puis s'en sert pour réduire un exposant modulo p − 1 et trouver un reste.
 * Les deux erreurs suivies : appliquer le théorème hors de ses hypothèses ; réduire l'exposant modulo p au lieu de p − 1.
 * Vérifications : src/tutor/arithmetique.test.ts (tous les restes recalculés par exponentiation modulaire).
 */

export const SEANCE_MATHS_ARITH_FERMAT: Seance = {
  id: 'seance-maths-arith-fermat',
  titre: 'Le petit théorème de Fermat',
  subjectId: 'maths',
  objectif: 'Énoncer le petit théorème de Fermat avec ses hypothèses et s’en servir pour trouver le reste d’une grande puissance.',
  objectifs: [
    'Énoncer le petit théorème de Fermat et ses deux hypothèses.',
    'S’en servir pour trouver le reste d’une grande puissance.',
  ],
  chapterId: 'arithmetique',
  notions: ['congruences'],
  competencyId: 'maths.arith.congruence',
  sousChapitre: 'maths/arithmetique/petit-theoreme-fermat',
  review: 'pending',
  variantes: {
    'q-enonce': ['v-enonce'],
    'q-hypothese': ['v-hypothese'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-reste': ['v-reste'],
    'q-reste2': ['v-reste2'],
    'q-pb-direct': ['v-pb-direct'],
    'q-pb-reste': ['v-pb-reste'],
  },
  limite: 'La démonstration du théorème n’est pas demandée ici ; la séance vérifie qu’il est énoncé correctement et bien utilisé.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-enonce' },
    { kind: 'question', id: 'q-hypothese' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-reduire' },
    { kind: 'question', id: 'q-reste' },
    { kind: 'question', id: 'q-reste2' },
    { kind: 'question', id: 'q-pb-direct' },
    { kind: 'question', id: 'q-pb-reste' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-5-13', titre: 'Les puissances de 5 modulo 13', texte: '13 est premier et 13 ne divise pas 5. On s’intéresse aux restes des puissances de 5 dans la division par 13.' },
    { id: 'c-3-17', titre: 'Les puissances de 3 modulo 17', texte: '17 est premier et 17 ne divise pas 3. On s’intéresse aux restes des puissances de 3 dans la division par 17.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Ce que dit le théorème',
      approches: [
        {
          titre: 'L’énoncé et ses deux hypothèses',
          texte: 'Si p est PREMIER et si p ne divise PAS a, alors $a^{p − 1}$ ≡ 1 [p].\n\nExemple : 7 est premier, 7 ne divise pas 3, donc 3⁶ ≡ 1 [7]. (3⁶ = 729 = 7 × 104 + 1.)\n\nLes deux hypothèses comptent :\n• p pas premier : 2³ = 8 ≡ 0 [4], pas 1 ;\n• p divise a : 7⁶ ≡ 0 [7], pas 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Avec un module premier p, et un nombre a qui n’est pas multiple de p, la puissance p − 1 « retombe » toujours sur 1. C’est un raccourci pour les grandes puissances.',
        },
      ],
      exemple: { enonce: 'Que vaut 2¹⁰ modulo 11 ?', etapes: ['Hypothèse 1 : 11 est premier.', 'Hypothèse 2 : 11 ne divise pas 2.', 'Fermat avec p − 1 = 10 : 2¹⁰ ≡ 1 [11]. (En effet 1024 = 11 × 93 + 1.)'] },
    },
    {
      id: 'e-reduire',
      titre: 'Réduire un grand exposant',
      approches: [
        {
          titre: 'Diviser l’exposant par p − 1',
          texte: 'Comme $a^{p − 1}$ ≡ 1 [p], on divise l’exposant n par p − 1 : n = (p − 1)q + r.\nAlors aⁿ = $(a^{p − 1})^{q}$ × aʳ ≡ 1 × aʳ [p].\n\nExemple : 2¹⁰⁰ modulo 7. p − 1 = 6 et 100 = 6 × 16 + 4. Donc 2¹⁰⁰ ≡ 2⁴ = 16 ≡ 2 [7].\n\nAttention : on divise l’exposant par p − 1, pas par p.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les puissances de a reviennent à 1 toutes les p − 1 fois. On enlève donc des paquets de p − 1 à l’exposant, et on ne garde que ce qui reste.',
        },
      ],
      exemple: { enonce: 'Reste de 3²⁰ dans la division par 7.', etapes: ['7 est premier et ne divise pas 3 : 3⁶ ≡ 1 [7].', 'On divise l’exposant par 6 : 20 = 6 × 3 + 2.', '3²⁰ ≡ 3² = 9 ≡ 2 [7].', 'Le reste est 2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: '1. Vérifier : p premier, p ne divise pas a.\n\n2. Diviser l’exposant par p − 1 et garder le reste r.\n\n3. Calculer aʳ modulo p.',
        },
        {
          titre: 'Contrôle',
          texte: 'Le reste trouvé est entre 0 et p − 1. Si l’exposant est un multiple de p − 1, le reste est 1.',
        },
      ],
      exemple: { enonce: 'Reste de 4³⁰ par 7.', etapes: ['30 = 6 × 5 + 0.', '4³⁰ ≡ 4⁰ = 1 [7].'] },
    },
    {
      id: 'x-hypotheses',
      titre: 'Vérifier les hypothèses d’abord',
      approches: [
        {
          titre: 'p doit être premier',
          texte: 'Avec 9, qui n’est pas premier : 2⁸ = 256 = 9 × 28 + 4, donc 2⁸ ≡ 4 [9], pas 1.\n\nLe théorème ne dit rien quand p n’est pas premier.',
        },
        {
          titre: 'p ne doit pas diviser a',
          texte: 'Si p divise a, toutes les puissances aⁿ (n ≥ 1) sont divisibles par p : 11¹⁰ ≡ 0 [11].',
        },
      ],
      exemple: { enonce: 'Peut-on dire 4⁵ ≡ 1 [6] par Fermat ?', etapes: ['6 n’est pas premier : non.', 'D’ailleurs 4⁵ = 1024 ≡ 4 [6].'] },
    },
    {
      id: 'x-exposant',
      titre: 'p − 1, pas p',
      approches: [
        {
          titre: 'La bonne puissance',
          texte: 'C’est $a^{p − 1}$ qui vaut 1 modulo p. aᵖ vaut a, pas 1.\n\nPour réduire l’exposant, on le divise donc par p − 1.',
        },
        {
          titre: 'Contre-exemple',
          texte: '2⁷ = 128 = 7 × 18 + 2 : 2⁷ ≡ 2 [7], pas 1. Mais 2⁶ = 64 ≡ 1 [7].',
        },
      ],
      exemple: { enonce: 'Reste de 3¹⁰⁰ par 7.', etapes: ['100 = 6 × 16 + 4 (on divise par 6, pas par 7).', '3⁴ = 81 = 7 × 11 + 4 : reste 4.'] },
    },
  ],

  hypotheses: [
    { id: 'hypotheses', erreurId: 'maths.arithmetique.fermat-hypotheses-oubliees', libelle: 'tu as peut-être appliqué le théorème sans vérifier que p est premier et ne divise pas a', sondes: ['s-hypotheses'], explication: 'x-hypotheses', transferts: ['t-hypotheses'] },
    { id: 'exposant', erreurId: 'maths.arithmetique.fermat-exposant-p', libelle: 'tu as peut-être pris aᵖ ≡ 1 [p] et réduit l’exposant modulo p au lieu de p − 1', sondes: ['s-exposant'], explication: 'x-exposant', transferts: ['t-exposant'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-enonce',
      accompagnement: { nouveauxCas: ['v-hypothese', 'v-enonce'] },
      enonce: 'Quel est l’énoncé du petit théorème de Fermat ?',
      format: { kind: 'choix', choix: ['Si p est premier et ne divise pas a, alors $a^{p − 1}$ ≡ 1 [p]', 'Pour tous entiers a et p, $a^{p − 1}$ ≡ 1 [p]', 'Si p est premier, alors aᵖ ≡ 1 [p]', 'Si p est premier et ne divise pas a, alors $a^{p − 1}$ ≡ 0 [p]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-theoreme', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }, { si: { choix: 2 }, hypotheses: ['exposant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « pour tous a et p » : sans hypothèses, c’est faux. 2³ = 8 ≡ 0 [4].' },
        { si: { choix: 2 }, texte: 'Tu as choisi aᵖ ≡ 1 : l’exposant est p − 1. La forme avec aᵖ donne aᵖ ≡ a [p].' },
        { si: { choix: 3 }, texte: 'Tu as choisi ≡ 0 : c’est 1. Exemple : 3⁶ = 729 = 7 × 104 + 1.' },
      ],
      retourJuste: 'Oui : deux hypothèses, et l’exposant p − 1.',
      retourFaux: 'Il faut p premier ET p ne divisant pas a ; la conclusion est $a^{p − 1}$ ≡ 1 [p].',
    },
    {
      id: 'q-hypothese',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-hypothese'] },
      enonce: 'Pour trouver le reste de 6¹⁰ dans la division par 11 avec Fermat, que faut-il vérifier ?',
      format: { kind: 'choix', choix: ['11 est premier et 11 ne divise pas 6', 'Seulement que 11 est premier', 'Seulement que 6 est plus petit que 11', 'Rien : le théorème s’applique toujours'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'verifier-hypotheses', contexte: '6-11' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['hypotheses'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « seulement p premier » : il faut aussi que p ne divise pas a. 7⁶ ≡ 0 [7].' },
        { si: { choix: 2 }, texte: 'Tu as choisi « 6 < 11 » : ce n’est pas une hypothèse du théorème.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « toujours » : non, il y a deux hypothèses à vérifier.' },
      ],
      retourJuste: 'Oui : les deux hypothèses.',
      retourFaux: 'Le théorème a deux hypothèses : 11 premier, et 11 ne divise pas 6. Ici les deux sont vraies, donc 6¹⁰ ≡ 1 [11].',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-reste', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces congruences le petit théorème de Fermat permet-il d’affirmer ?',
      format: { kind: 'choix', choix: ['3¹² ≡ 1 [13]', '3⁸ ≡ 1 [9]', '7⁶ ≡ 1 [7]', '5⁷ ≡ 1 [7]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-application', contexte: 'liste-13' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }, { si: { choix: 2 }, hypotheses: ['hypotheses'] }, { si: { choix: 3 }, hypotheses: ['exposant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 3⁸ ≡ 1 [9] : 9 n’est pas premier, et 9 est divisible par 3. Fermat ne s’applique pas.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 7⁶ ≡ 1 [7] : 7 divise 7, donc 7⁶ ≡ 0 [7].' },
        { si: { choix: 3 }, texte: 'Tu as choisi 5⁷ ≡ 1 [7] : l’exposant de Fermat pour p = 7 est 6, pas 7.' },
      ],
      retourJuste: 'Oui : 13 premier, 13 ne divise pas 3, exposant 12 = 13 − 1.',
      retourFaux: '9 n’est pas premier ; 7 divise 7 ; et pour p = 7 l’exposant est 6, pas 7. Seule 3¹² ≡ 1 [13] vient du théorème.',
    },
    {
      id: 'q-reste',
      accompagnement: { nouveauxCas: ['v-pb-direct', 'v-reste'] },
      enonce: 'Quel est le reste de 2¹⁰⁰ dans la division par 7 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '2-7' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 100 = 6 × 16 + 4 et 2⁴ = 16 ≡ 2 [7].',
      retourFaux: '2⁶ ≡ 1 [7]. 100 = 6 × 16 + 4, donc 2¹⁰⁰ ≡ 2⁴ = 16 ≡ 2 [7].',
    },
    {
      id: 'q-reste2',
      accompagnement: { nouveauxCas: ['v-pb-direct', 'v-reste2'] },
      enonce: 'Quel est le reste de 3²⁰²⁶ dans la division par 5 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '3-5' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 2026 = 4 × 506 + 2 et 3² = 9 ≡ 4 [5].',
      retourFaux: '5 est premier, donc 3⁴ ≡ 1 [5]. 2026 = 4 × 506 + 2, donc 3²⁰²⁶ ≡ 3² = 9 ≡ 4 [5].',
    },
    {
      id: 'q-pb-direct',
      contexte: 'c-5-13',
      accompagnement: { nouveauxCas: ['v-pb-reste', 'v-pb-direct'] },
      enonce: 'Quel est le reste de 5¹² dans la division par 13 ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'appliquer-directement', contexte: '5-13' } },
      retourJuste: 'Oui : c’est exactement le théorème, avec p − 1 = 12.',
      retourFaux: '13 est premier et ne divise pas 5 : 5¹² = $5^{13 − 1}$ ≡ 1 [13].',
    },
    {
      id: 'q-pb-reste',
      contexte: 'c-5-13',
      accompagnement: { nouveauxCas: ['v-hypothese', 't-exposant'] },
      enonce: 'Quel est le reste de 5⁵⁰ dans la division par 13 ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '5-13' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 50 = 12 × 4 + 2 et 5² = 25 ≡ 12 [13].',
      retourFaux: '5¹² ≡ 1 [13]. 50 = 12 × 4 + 2, donc 5⁵⁰ ≡ 5² = 25 ≡ 12 [13].',
    },

    // ─── Variantes ───
    {
      id: 'v-enonce',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-hypotheses'] },
      enonce: 'p est un nombre premier. Quelle forme du théorème est vraie pour TOUT entier a, même multiple de p ?',
      format: { kind: 'choix', choix: ['aᵖ ≡ a [p]', '$a^{p − 1}$ ≡ 1 [p]', 'aᵖ ≡ 1 [p]', '$a^{p − 1}$ ≡ a [p]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-theoreme', contexte: 'forme-generale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }, { si: { choix: 2 }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : si p divise a, les deux membres valent 0 modulo p.',
      retourFaux: 'aᵖ ≡ a [p] vaut pour tout a. La forme $a^{p − 1}$ ≡ 1 [p] exige que p ne divise pas a (sinon on obtient 0).',
    },
    {
      id: 'v-hypothese',
      accompagnement: { nouveauxCas: ['v-reste', 't-hypotheses'] },
      enonce: 'Peut-on utiliser le petit théorème de Fermat pour affirmer 10⁸ ≡ 1 [9] ?',
      format: { kind: 'choix', choix: ['Non : 9 n’est pas premier', 'Oui : 9 ne divise pas 10', 'Oui : 8 = 9 − 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'verifier-hypotheses', contexte: '10-9' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }, { si: { choix: 2 }, hypotheses: ['hypotheses'] }],
      retourJuste: 'Oui : le théorème exige un module premier. (10⁸ ≡ 1 [9] est vrai, mais pour une autre raison : 10 ≡ 1 [9].)',
      retourFaux: '9 = 3² n’est pas premier : le théorème ne s’applique pas. La congruence est vraie ici, mais parce que 10 ≡ 1 [9].',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-reste2', 't-hypotheses'] },
      enonce: 'Laquelle de ces congruences le petit théorème de Fermat permet-il d’affirmer ?',
      format: { kind: 'choix', choix: ['2¹⁰ ≡ 1 [11]', '4⁵ ≡ 1 [6]', '11¹⁰ ≡ 1 [11]', '3¹¹ ≡ 1 [11]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-application', contexte: 'liste-11' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }, { si: { choix: 2 }, hypotheses: ['hypotheses'] }, { si: { choix: 3 }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 11 premier, ne divise pas 2, exposant 10.',
      retourFaux: '6 n’est pas premier ; 11 divise 11 ; pour p = 11 l’exposant est 10. Seule 2¹⁰ ≡ 1 [11] vient du théorème.',
    },
    {
      id: 'v-reste',
      accompagnement: { nouveauxCas: ['v-pb-direct', 't-exposant'] },
      enonce: 'Quel est le reste de 3¹⁰⁰ dans la division par 7 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '3-7' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 100 = 6 × 16 + 4 et 3⁴ = 81 ≡ 4 [7].',
      retourFaux: '3⁶ ≡ 1 [7]. 100 = 6 × 16 + 4, donc 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 [7].',
    },
    {
      id: 'v-reste2',
      accompagnement: { nouveauxCas: ['v-pb-direct', 't-exposant'] },
      enonce: 'Quel est le reste de 2²⁰²⁶ dans la division par 11 ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '2-11' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 2026 = 10 × 202 + 6 et 2⁶ = 64 ≡ 9 [11].',
      retourFaux: '2¹⁰ ≡ 1 [11]. 2026 = 10 × 202 + 6, donc 2²⁰²⁶ ≡ 2⁶ = 64 = 11 × 5 + 9 ≡ 9 [11].',
    },
    {
      id: 'v-pb-direct',
      contexte: 'c-3-17',
      accompagnement: { nouveauxCas: ['v-pb-reste', 't-exposant'] },
      enonce: 'Quel est le reste de 3¹⁶ dans la division par 17 ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'appliquer-directement', contexte: '3-17' } },
      retourJuste: 'Oui : 16 = 17 − 1.',
      retourFaux: '17 est premier et ne divise pas 3 : 3¹⁶ = $3^{17 − 1}$ ≡ 1 [17].',
    },
    {
      id: 'v-pb-reste',
      contexte: 'c-3-17',
      accompagnement: { nouveauxCas: ['v-hypothese', 't-exposant'] },
      enonce: 'Quel est le reste de 3³⁵ dans la division par 17 ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '3-17' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 35 = 16 × 2 + 3 et 3³ = 27 ≡ 10 [17].',
      retourFaux: '3¹⁶ ≡ 1 [17]. 35 = 16 × 2 + 3, donc 3³⁵ ≡ 3³ = 27 ≡ 10 [17].',
    },

    // ─── Transferts ───
    {
      id: 't-hypotheses',
      enonce: 'Un élève écrit : « d’après Fermat, 2⁸ ≡ 1 [9] ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : 9 n’est pas premier, et en fait 2⁸ ≡ 4 [9]', 'Oui : 8 = 9 − 1 et 9 ne divise pas 2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-application', contexte: '2-9' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypotheses'] }],
      retourJuste: 'Oui : 256 = 9 × 28 + 4.',
      retourFaux: '9 n’est pas premier, le théorème ne s’applique pas. Calcul : 2⁸ = 256 = 9 × 28 + 4, donc 2⁸ ≡ 4 [9].',
    },
    {
      id: 't-exposant',
      enonce: 'Quel est le reste de 6²⁵ dans la division par 11 ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'reste-puissance', contexte: '6-11' } },
      diagnostics: [{ si: { valeur: '7' }, hypotheses: ['exposant'] }],
      retourJuste: 'Oui : 25 = 10 × 2 + 5 et 6⁵ ≡ 10 [11].',
      retourFaux: '6¹⁰ ≡ 1 [11]. 25 = 10 × 2 + 5, donc 6²⁵ ≡ 6⁵. 6² = 36 ≡ 3, 6⁴ ≡ 9, 6⁵ ≡ 54 ≡ 10 [11].',
    },

    // ─── Sondes ───
    {
      id: 's-hypotheses',
      enonce: 'Le petit théorème de Fermat s’applique-t-il avec le module 9 ?',
      format: { kind: 'choix', choix: ['Non : le module doit être un nombre premier', 'Oui, avec n’importe quel module'], bonne: 0 },
      sonde: { hypothese: 'hypotheses', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le module doit être premier (et ne pas diviser a).',
    },
    {
      id: 's-exposant',
      enonce: '7 est premier et ne divise pas a. Quelle puissance de a est congrue à 1 modulo 7 ?',
      format: { kind: 'choix', choix: ['a⁶', 'a⁷'], bonne: 0 },
      sonde: { hypothese: 'exposant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : $a^{7 − 1}$.',
      retourFaux: 'C’est a⁶ = $a^{7 − 1}$ ; a⁷ est congru à a.',
    },
  ],
};
