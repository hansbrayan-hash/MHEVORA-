import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Probabilités, sous-chapitre « Variable aléatoire discrète » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Loi (somme des pᵢ = 1), espérance, variance, jeu équitable, fonction de
 * répartition F(x) = P(X ≤ x).
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : variance sans retrancher E(X)² (erreur du catalogue maths.stats.oubli-produit-moyennes, même
 * raisonnement qu'en statistique, complétée pour ce sous-chapitre) ; F(x) lue comme P(X = x).
 * Vérifications : src/tutor/probabilites.test.ts.
 */

export const SEANCE_MATHS_PROBABILITES_VARIABLE_ALEATOIRE: Seance = {
  id: 'seance-maths-probabilites-variable-aleatoire',
  titre: 'Variable aléatoire discrète',
  subjectId: 'maths',
  objectif: 'Établir la loi d’une variable aléatoire, calculer son espérance, sa variance et sa fonction de répartition.',
  objectifs: [
    'Établir la loi d’une variable aléatoire.',
    'Calculer son espérance et sa variance.',
    'Utiliser la fonction de répartition.',
  ],
  chapterId: 'probabilites',
  notions: ['variable-aleatoire'],
  competencyId: 'maths.proba.loi',
  sousChapitre: 'maths/probabilites/variable-aleatoire-discrete',
  review: 'pending',
  variantes: {
    'q-somme': ['v-somme'],
    'q-formule': ['v-formule'],
    'q-repartition': ['v-repartition'],
    'q-equitable': ['v-equitable'],
    'q-completer': ['v-completer'],
    'q-pb-loi': ['v-pb-loi'],
    'q-pb-esperance': ['v-pb-esperance'],
    'q-pb-variance': ['v-pb-variance'],
  },
  limite: 'Le tableau de la loi se dresse sur papier : ici on vérifie les probabilités et les indicateurs.',

  deroule: [
    { kind: 'explication', id: 'e-loi' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-completer' },
    { kind: 'question', id: 'q-pb-loi' },
    { kind: 'explication', id: 'e-indicateurs' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-pb-esperance' },
    { kind: 'question', id: 'q-pb-variance' },
    { kind: 'question', id: 'q-equitable' },
    { kind: 'question', id: 'q-repartition' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-x', titre: 'Un jeu de dé (données fictives)', texte: 'On lance un dé équilibré. On gagne 6 F si on obtient 6, on gagne 2 F si on obtient 4 ou 5, et on perd 2 F sinon. X est le gain algébrique du joueur.' },
    { id: 'c-y', titre: 'Une urne à points (données fictives)', texte: 'Une urne contient 5 boules : 1 boule vaut 10 points, 2 boules valent 5 points, 2 boules valent 0 point. On tire une boule au hasard. X est le nombre de points obtenus.' },
  ],

  explications: [
    {
      id: 'e-loi',
      titre: 'La loi d’une variable aléatoire',
      approches: [
        {
          titre: 'Un nombre qui dépend du hasard',
          texte: 'Une VARIABLE ALÉATOIRE X est un nombre qui dépend du hasard : par exemple le gain à un jeu. Sa LOI dit, pour chaque valeur possible, « combien de chances sur combien » de l’obtenir. On la range dans un tableau : une colonne par valeur xᵢ, et dessous sa probabilité pᵢ = P(X = xᵢ).\n\nJeu de dé : on gagne 6 avec la face 6, 2 avec les faces 4 ou 5, on perd 2 sinon.\nGain 6 : 1 face sur 6, soit 1/6. Gain 2 : 2 faces sur 6, soit 1/3. Gain −2 : 3 faces sur 6, soit 1/2.\n\nContrôle : la ligne des probabilités fait toujours 1 au total : 1/2 + 1/3 + 1/6 = 1.',
          tableau: { entetes: ['Gain xᵢ', '−2', '2', '6', 'Total'], lignes: [['pᵢ', '1/2', '1/3', '1/6', '**1**']], legende: 'Une colonne par gain possible ; dessous, sa probabilité. La ligne fait 1 au total.' },
        },
        {
          titre: 'Plus simplement',
          texte: 'On fait la liste des gains possibles, et pour chacun on compte les issues qui le donnent. Le total des probabilités doit faire 1.',
        },
      ],
      exemple: { enonce: 'P(X = 0) = 0,1, P(X = 1) = 0,3, P(X = 2) = p : calcule p.', etapes: ['La somme des probabilités vaut 1 : 0,1 + 0,3 + p = 1.', 'p = 1 − 0,4.', 'p = 0,6.'] },
    },
    {
      id: 'e-indicateurs',
      titre: 'Espérance, variance, répartition',
      approches: [
        {
          titre: 'Les trois indicateurs',
          tableau: { entetes: ['Gain xᵢ', '−2', '2', '6', 'Total'], lignes: [['pᵢ', '1/2', '1/3', '1/6', '1'], ['pᵢ × xᵢ', '−1', '2/3', '1', '**E(X) = 2/3**']], legende: 'On multiplie chaque gain par sa probabilité, puis on additionne la ligne.' },
          texte: 'L’ESPÉRANCE est le gain moyen par partie si on jouait un très grand nombre de fois. Dans le tableau, on ajoute une ligne : chaque gain multiplié par sa probabilité ; le total de cette ligne est E(X) = Σ pᵢxᵢ. Si X est un gain, le jeu est équitable quand E(X) = 0.\n\nV(X) = Σ pᵢxᵢ² − E(X)², et σ(X) = $\\sqrt{V(X)}$ : la dispersion autour de E(X).\n\nFonction de répartition : F(x) = P(X ≤ x). On CUMULE les probabilités des valeurs inférieures ou égales à x. C’est une fonction en escalier, croissante, de 0 à 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'L’espérance, c’est le gain moyen si on jouait des milliers de fois. F(x), c’est la probabilité de ne pas dépasser x.',
        },
      ],
      exemple: { enonce: 'Jeu de dé : E(X) et V(X).', etapes: ['E(X) = 6 × 1/6 + 2 × 1/3 + (−2) × 1/2 = 1 + 2/3 − 1 = 2/3.', 'Σ pᵢxᵢ² = 36/6 + 4/3 + 4/2 = 28/3.', 'V(X) = 28/3 − (2/3)² = 80/9.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: 'Σ pᵢ = 1 ; E(X) = Σ pᵢxᵢ ; V(X) = Σ pᵢxᵢ² − E(X)² ; F(x) = P(X ≤ x).',
        },
        {
          titre: 'Les contrôles',
          texte: 'La somme des probabilités vaut 1 ; une variance est positive ; F est croissante et finit à 1.',
        },
      ],
      exemple: { enonce: 'Urne à points.', etapes: ['E(X) = 10 × $\\frac{1}{5}$ + 5 × $\\frac{2}{5}$ = 4.', 'V(X) = 30 − 16 = 14.'] },
    },
    {
      id: 'x-variance',
      titre: 'Retrancher E(X)²',
      approches: [
        {
          titre: 'Les deux temps',
          texte: 'Jeu de dé : Σ pᵢxᵢ² = $\\frac{28}{3}$. Ce n’est PAS la variance : il faut retrancher E(X)² = $\\frac{4}{9}$. V(X) = $\\frac{80}{9}$.\n\nC’est la même formule qu’en statistique : moyenne des carrés moins carré de la moyenne.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Si X vaut toujours 3, la variance doit être nulle : Σ pᵢxᵢ² = 9 et E(X)² = 9.',
        },
      ],
      exemple: { enonce: 'X vaut 0 ou 2, avec probabilité $\\frac{1}{2}$ chacun.', etapes: ['E(X) = 1, Σ pᵢxᵢ² = 2.', 'V(X) = 2 − 1 = 1.'] },
    },
    {
      id: 'x-repartition',
      titre: 'F(x) cumule',
      approches: [
        {
          titre: 'Le piège',
          texte: 'X prend 1, 2, 3 avec les probabilités 0,2 ; 0,5 ; 0,3. F(2) = P(X ≤ 2) = 0,2 + 0,5 = 0,7, et non P(X = 2) = 0,5.\n\nF(1,5) = P(X ≤ 1,5) = 0,2 : F est définie pour tout réel, même si X ne prend pas cette valeur.',
        },
        {
          titre: 'La méthode',
          texte: 'Additionner toutes les probabilités des valeurs à gauche de x, x compris.',
        },
      ],
      exemple: { enonce: 'X prend 0, 1, 2 avec 0,25 ; 0,5 ; 0,25.', etapes: ['F(1) = 0,75.', 'F(1,5) = 0,75 aussi.'] },
    },
  ],

  hypotheses: [
    { id: 'variance', erreurId: 'maths.stats.oubli-produit-moyennes', libelle: 'tu as peut-être oublié de retrancher le carré de l’espérance', sondes: ['s-variance'], explication: 'x-variance', transferts: ['t-variance'] },
    { id: 'repartition', erreurId: 'maths.probabilites.repartition-ponctuelle', libelle: 'tu as peut-être lu F(x) comme la probabilité que X soit égal à x', sondes: ['s-repartition'], explication: 'x-repartition', transferts: ['t-repartition'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-formule', 'v-somme'] },
      enonce: 'Pour une loi de probabilité p₁, …, pₙ, la somme des pᵢ vaut :',
      format: { kind: 'choix', choix: ['1', '0', 'n', 'E(X)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'loi', contexte: 'somme' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les probabilités sont positives et couvrent tous les cas : leur somme vaut 1.' },
        { si: { choix: 2 }, texte: 'Chaque pᵢ est entre 0 et 1 : la somme vaut 1, pas n.' },
        { si: { choix: 3 }, texte: 'E(X) fait intervenir les valeurs xᵢ. La somme des seuls pᵢ vaut 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Toutes les valeurs possibles sont couvertes : la somme vaut 1.',
    },
    {
      id: 'q-completer',
      accompagnement: { nouveauxCas: ['v-pb-esperance', 'v-completer'] },
      enonce: 'P(X = 0) = 0,1, P(X = 1) = 0,3 et P(X = 2) = p. Calcule p.',
      format: { kind: 'nombre', attendu: '3/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'completer', contexte: 'trois-valeurs' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 1 − 0,4.',
      retourFaux: 'p = 1 − 0,1 − 0,3 = 0,6.',
    },
    {
      id: 'q-pb-loi',
      contexte: 'c-x',
      accompagnement: { nouveauxCas: ['v-completer', 'v-pb-loi'] },
      tableau: { entetes: ['Gain xᵢ', '−2', '2', '6'], lignes: [['pᵢ', '', '?', '']] },
      enonce: 'Calcule P(X = 2).',
      format: { kind: 'nombre', attendu: '1/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'loi', contexte: 'x' } },
      aide: 'Écris une fraction, par exemple 2/7.',
      retourJuste: 'Oui : faces 4 et 5.',
      retourFaux: 'X = 2 pour les faces 4 et 5 : $\\frac{2}{6} = \\frac{1}{3}$.',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-somme', 'v-formule'] },
      enonce: 'L’espérance de X est :',
      format: { kind: 'choix', choix: ['Σ pᵢxᵢ', 'Σ xᵢ', 'Σ pᵢ', 'Σ pᵢxᵢ²'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'esperance' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut pondérer chaque valeur par sa probabilité.' },
        { si: { choix: 2 }, texte: 'Σ pᵢ vaut toujours 1 : il faut multiplier par les valeurs.' },
        { si: { choix: 3 }, texte: 'Σ pᵢxᵢ² sert à la variance, pas à l’espérance.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'E(X) = Σ pᵢxᵢ : chaque valeur pondérée par sa probabilité.',
    },
    {
      id: 'q-pb-esperance',
      contexte: 'c-x',
      accompagnement: { nouveauxCas: ['v-completer', 'v-pb-esperance'] },
      tableau: { entetes: ['Gain xᵢ', '−2', '2', '6', 'Total'], lignes: [['pᵢ', '1/2', '1/3', '1/6', '1'], ['pᵢ × xᵢ', '', '', '', '?']] },
      enonce: 'Calcule E(X).',
      format: { kind: 'nombre', attendu: '2/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'esperance', contexte: 'x' } },
      aide: 'Écris une fraction, par exemple 2/7.',
      retourJuste: 'Oui : 1 + $\\frac{2}{3}$ − 1.',
      retourFaux: 'E(X) = 6 × $\\frac{1}{6}$ + 2 × $\\frac{1}{3}$ + (−2) × $\\frac{1}{2}$ = $\\frac{2}{3}$.',
    },
    {
      id: 'q-pb-variance',
      contexte: 'c-x',
      accompagnement: { nouveauxCas: ['v-completer', 'v-pb-variance'] },
      enonce: 'Calcule V(X).',
      format: { kind: 'nombre', attendu: '80/9' },
      evaluation: { niveau: 'application', situation: { capacite: 'variance', contexte: 'x' } },
      aide: 'Écris une fraction, par exemple 2/7.',
      diagnostics: [{ si: { valeur: '28/3' }, hypotheses: ['variance'] }],
      retourJuste: 'Oui : $\\frac{28}{3} − \\frac{4}{9}$.',
      retourFaux: 'Σ pᵢxᵢ² = 6 + $\\frac{4}{3}$ + 2 = $\\frac{28}{3}$, puis V(X) = $\\frac{28}{3} − (\\frac{2}{3})^{2} = \\frac{80}{9}$.',
    },
    {
      id: 'q-equitable',
      accompagnement: { nouveauxCas: ['v-repartition', 'v-equitable'] },
      enonce: 'X est le gain algébrique d’un joueur. Le jeu est équitable quand :',
      format: { kind: 'choix', choix: ['E(X) = 0', 'V(X) = 0', 'P(X > 0) = 1', 'E(X) = 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equitable', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'V(X) = 0 voudrait dire que le gain est toujours le même.' },
        { si: { choix: 2 }, texte: 'Ce serait un jeu où l’on gagne toujours : pas équitable.' },
        { si: { choix: 3 }, texte: 'E(X) = 1 : le joueur gagne 1 en moyenne, le jeu le favorise.' },
      ],
      retourJuste: 'Oui : en moyenne, ni gain ni perte.',
      retourFaux: 'Équitable : le gain moyen espéré est nul, E(X) = 0.',
    },
    {
      id: 'q-repartition',
      accompagnement: { nouveauxCas: ['v-equitable', 'v-repartition'] },
      enonce: 'X prend les valeurs 1, 2, 3 avec les probabilités 0,2 ; 0,5 ; 0,3. Que vaut F(2) ?',
      format: { kind: 'choix', choix: ['0,7', '0,5', '0,3', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repartition', contexte: 'valeur-prise' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repartition'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '0,5 est P(X = 2) seule. F(2) cumule : P(X = 1) + P(X = 2).' },
        { si: { choix: 2 }, texte: '0,3 est P(X = 3). F(2) = 0,2 + 0,5.' },
        { si: { choix: 3 }, texte: 'F(2) n’inclut pas X = 3 : 0,2 + 0,5 = 0,7.' },
      ],
      retourJuste: 'Oui : 0,2 + 0,5.',
      retourFaux: 'F(2) = P(X ≤ 2) = 0,2 + 0,5 = 0,7.',
    },

    // ─── Variantes ───
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-formule', 't-variance'] },
      enonce: 'Laquelle de ces listes peut être une loi de probabilité ?',
      format: { kind: 'choix', choix: ['0,2 ; 0,5 ; 0,3', '0,2 ; 0,5 ; 0,5', '0,5 ; 0,7 ; −0,2', '0,1 ; 0,1 ; 0,1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'loi', contexte: 'reconnaitre' } },
      retourJuste: 'Oui : positives, de somme 1.',
      retourFaux: 'Chaque pᵢ entre 0 et 1, et somme égale à 1.',
    },
    {
      id: 'v-completer',
      accompagnement: { nouveauxCas: ['v-pb-esperance', 't-repartition'] },
      enonce: 'P(X = −1) = 0,35, P(X = 0) = 0,4 et P(X = 3) = p. Calcule p.',
      format: { kind: 'nombre', attendu: '1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'completer', contexte: 'trois-valeurs-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 0,25.',
      retourFaux: 'p = 1 − 0,35 − 0,4 = 0,25.',
    },
    {
      id: 'v-pb-loi',
      contexte: 'c-y',
      accompagnement: { nouveauxCas: ['v-completer', 't-variance'] },
      tableau: { entetes: ['Points xᵢ', '0', '5', '10'], lignes: [['pᵢ', '', '?', '']] },
      enonce: 'Calcule P(X = 5).',
      format: { kind: 'nombre', attendu: '2/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'loi', contexte: 'y' } },
      aide: 'Écris une fraction, par exemple 2/7.',
      retourJuste: 'Oui.',
      retourFaux: '2 boules sur 5 valent 5 points : $\\frac{2}{5}$.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-somme', 't-variance'] },
      enonce: 'La variance de X est :',
      format: { kind: 'choix', choix: ['Σ pᵢxᵢ² − E(X)²', 'Σ pᵢxᵢ²', 'Σ pᵢxᵢ − E(X)', '$\\sqrt{E(X)}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'variance' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['variance'] }],
      retourJuste: 'Oui.',
      retourFaux: 'V(X) = Σ pᵢxᵢ² − E(X)².',
    },
    {
      id: 'v-pb-esperance',
      contexte: 'c-y',
      accompagnement: { nouveauxCas: ['v-completer', 't-repartition'] },
      enonce: 'Calcule E(X).',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'esperance', contexte: 'y' } },
      retourJuste: 'Oui : 2 + 2 + 0.',
      retourFaux: 'E(X) = 10 × $\\frac{1}{5}$ + 5 × $\\frac{2}{5}$ + 0 = 4.',
    },
    {
      id: 'v-pb-variance',
      contexte: 'c-y',
      accompagnement: { nouveauxCas: ['v-completer', 't-variance'] },
      enonce: 'Calcule V(X).',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'application', situation: { capacite: 'variance', contexte: 'y' } },
      diagnostics: [{ si: { valeur: '30' }, hypotheses: ['variance'] }],
      retourJuste: 'Oui : 30 − 16.',
      retourFaux: 'Σ pᵢxᵢ² = 100 × $\\frac{1}{5}$ + 25 × $\\frac{2}{5}$ = 30, puis 30 − 4² = 14.',
    },
    {
      id: 'v-equitable',
      accompagnement: { nouveauxCas: ['v-repartition', 't-variance'] },
      enonce: 'X est le gain d’un joueur et E(X) = −0,5 F. Le jeu est :',
      format: { kind: 'choix', choix: ['défavorable au joueur', 'favorable au joueur', 'équitable', 'impossible à juger'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'equitable', contexte: 'negatif' } },
      retourJuste: 'Oui : il perd en moyenne 0,5 F par partie.',
      retourFaux: 'E(X) < 0 : en moyenne, le joueur perd.',
    },
    {
      id: 'v-repartition',
      accompagnement: { nouveauxCas: ['v-equitable', 't-variance'] },
      enonce: 'X prend les valeurs 0, 1, 2 avec les probabilités 0,25 ; 0,5 ; 0,25. Que vaut F(1,5) ?',
      format: { kind: 'choix', choix: ['0,75', '0', '0,5', '1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repartition', contexte: 'valeur-non-prise' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repartition'] }],
      retourJuste: 'Oui : P(X ≤ 1,5) = 0,25 + 0,5.',
      retourFaux: 'F(1,5) = P(X ≤ 1,5) = P(X = 0) + P(X = 1) = 0,75.',
    },

    // ─── Transferts ───
    {
      id: 't-variance',
      enonce: 'X vaut 0 ou 2, avec la probabilité $\\frac{1}{2}$ chacun. V(X) vaut :',
      format: { kind: 'choix', choix: ['1', '2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'variance', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['variance'] }],
      retourJuste: 'Oui : 2 − 1².',
      retourFaux: 'E(X) = 1 et Σ pᵢxᵢ² = 2 : V(X) = 2 − 1 = 1.',
    },
    {
      id: 't-repartition',
      enonce: 'X prend 1, 2, 3 avec les probabilités $\\frac{1}{4}$, $\\frac{1}{4}$, $\\frac{1}{2}$. F(2) vaut :',
      format: { kind: 'choix', choix: ['$\\frac{1}{2}$', '$\\frac{1}{4}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repartition', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repartition'] }],
      retourJuste: 'Oui : $\\frac{1}{4} + \\frac{1}{4}$.',
      retourFaux: 'F(2) = P(X ≤ 2) = $\\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.',
    },

    // ─── Sondes ───
    {
      id: 's-variance',
      enonce: 'Si X vaut toujours 3, sa variance vaut :',
      format: { kind: 'choix', choix: ['0', '9'], bonne: 0 },
      sonde: { hypothese: 'variance', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : X ne varie pas.',
      retourFaux: '9 − 3² = 0 : une variable constante ne varie pas.',
    },
    {
      id: 's-repartition',
      enonce: 'F(x) est la probabilité que X soit :',
      format: { kind: 'choix', choix: ['inférieur ou égal à x', 'égal à x'], bonne: 0 },
      sonde: { hypothese: 'repartition', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'F(x) = P(X ≤ x).',
    },
  ],
};
