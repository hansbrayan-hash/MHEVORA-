import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Probabilités, sous-chapitre « Probabilités totales » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Partition de l'univers, formule des probabilités totales sur un arbre,
 * somme des branches issues d'un nœud, probabilité « inverse » (P_D(M₁)) à partir de P(D).
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : probabilités conditionnelles additionnées sans pondération ; branche oubliée.
 * Vérifications : src/tutor/probabilites.test.ts.
 */

export const SEANCE_MATHS_PROBABILITES_TOTALES: Seance = {
  id: 'seance-maths-probabilites-totales',
  titre: 'Probabilités totales',
  subjectId: 'maths',
  objectif: 'Calculer la probabilité d’un événement en découpant l’univers selon une partition, à l’aide d’un arbre.',
  objectifs: [
    'Savoir ce qu’est une partition de l’univers.',
    'Appliquer la formule des probabilités totales.',
    'Lire un arbre, puis « remonter » l’arbre.',
  ],
  chapterId: 'probabilites',
  notions: ['variable-aleatoire'],
  competencyId: 'maths.proba.loi',
  sousChapitre: 'maths/probabilites/probabilites-totales',
  review: 'pending',
  variantes: {
    'q-partition': ['v-partition'],
    'q-formule': ['v-formule'],
    'q-noeud': ['v-noeud'],
    'q-contraire': ['v-contraire'],
    'q-calcul': ['v-calcul'],
    'q-pb-chemin': ['v-pb-chemin'],
    'q-pb-total': ['v-pb-total'],
    'q-pb-inverse': ['v-pb-inverse'],
  },
  limite: 'L’arbre se dessine sur papier : ici on vérifie les probabilités lues et calculées.',

  deroule: [
    { kind: 'explication', id: 'e-partition' },
    { kind: 'question', id: 'q-partition' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-noeud' },
    { kind: 'question', id: 'q-contraire' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-arbre' },
    { kind: 'question', id: 'q-pb-chemin' },
    { kind: 'question', id: 'q-pb-total' },
    { kind: 'question', id: 'q-pb-inverse' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-a', titre: 'Deux machines (données fictives)', texte: 'Une usine fabrique des pièces sur deux machines. La machine M₁ produit 60 % des pièces, la machine M₂ 40 %. 5 % des pièces de M₁ et 10 % des pièces de M₂ sont défectueuses. On prend une pièce au hasard.\n\nD : « la pièce est défectueuse ».' },
    { id: 'c-b', titre: 'Trois fournisseurs (données fictives)', texte: 'Une boutique reçoit 50 % de ses colis du fournisseur A, 30 % de B et 20 % de C. 2 % des colis de A, 5 % de ceux de B et 10 % de ceux de C arrivent en retard. On prend un colis au hasard.\n\nR : « le colis arrive en retard ».' },
  ],

  explications: [
    {
      id: 'e-partition',
      titre: 'Découper l’univers',
      approches: [
        {
          titre: 'Partition et formule',
          texte: 'B₁, …, Bₙ forment une partition de l’univers s’ils sont deux à deux incompatibles et si leur réunion est l’univers : chaque issue est dans un, et un seul, Bᵢ. Exemple : B et son contraire $\\bar{B}$.\n\nFormule des probabilités totales :\nP(A) = P(B₁) × $P_{B₁}(A)$ + … + P(Bₙ) × $P_{Bₙ}(A)$.\nChaque terme est P(A ∩ Bᵢ) : on additionne les morceaux de A, un par partie.\n\nSur un arbre, les branches issues d’un même nœud ont une somme égale à 1 : $P_{B}(\\bar{A})$ = 1 − $P_{B}(A)$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On coupe l’univers en morceaux qui ne se chevauchent pas. On calcule la part de A dans chaque morceau, puis on additionne.',
        },
      ],
      exemple: { enonce: 'P(B) = 0,3, $P_{B}(A)$ = 0,5, $P_{\\bar{B}}(A)$ = 0,2 : calcule P(A).', etapes: ['Morceau dans B : 0,3 × 0,5 = 0,15.', 'Morceau dans $\\bar{B}$ : P($\\bar{B}$) = 0,7, donc 0,7 × 0,2 = 0,14.', 'P(A) = 0,15 + 0,14 = 0,29.'] },
    },
    {
      id: 'e-arbre',
      titre: 'Sur un arbre',
      approches: [
        {
          titre: 'Lire l’arbre, puis le remonter',
          texte: 'Premier niveau : la partition (M₁ : 0,6 ; M₂ : 0,4). Deuxième niveau : les conditionnelles (D sachant M₁ : 0,05 ; D sachant M₂ : 0,1).\n\nP(D) = somme des produits le long de TOUS les chemins qui mènent à D.\n\nRemonter l’arbre : une fois P(D) connue, $P_{D}(M₁) = \\frac{P(M₁ ∩ D)}{P(D)}$. C’est la probabilité qu’une pièce défectueuse vienne de M₁.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On repère tous les chemins qui finissent en D, on multiplie le long de chacun, on additionne. Pour « remonter », on divise le chemin voulu par ce total.',
        },
      ],
      exemple: { enonce: 'Machines : P(D), puis $P_{D}(M₁)$.', etapes: ['Chemin M₁ puis D : 0,6 × 0,05 = 0,03. Chemin M₂ puis D : 0,4 × 0,1 = 0,04.', 'P(D) = 0,03 + 0,04 = 0,07.', '$P_{D}(M₁)$ = 0,03/0,07 = 3/7.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Partition au premier niveau, conditionnelles au second, produit le long de chaque chemin, somme sur tous les chemins qui mènent à l’événement.',
        },
        {
          titre: 'Les contrôles',
          texte: 'Somme 1 à chaque nœud ; aucune partie de la partition oubliée ; une probabilité totale reste comprise entre la plus petite et la plus grande des conditionnelles.',
        },
      ],
      exemple: { enonce: 'Machines : $P_{D}(M₁)$.', etapes: ['$\\frac{0,03}{0,07}$.', '= $\\frac{3}{7}$.'] },
    },
    {
      id: 'x-ponderation',
      titre: 'Chaque conditionnelle pèse le poids de sa partie',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Machines : 0,05 + 0,1 = 0,15 additionne deux pourcentages qui ne portent pas sur les mêmes pièces. M₁ fabrique plus de pièces : son taux compte davantage.\n\nP(D) = 0,6 × 0,05 + 0,4 × 0,1 = 0,07.',
        },
        {
          titre: 'Un contrôle',
          texte: 'P(D) doit être comprise entre 0,05 et 0,1 (les deux taux) : 0,15 est impossible.',
        },
      ],
      exemple: { enonce: 'P(B) = 0,8, $P_{B}(A)$ = 0,25, $P_{\\bar{B}}(A)$ = 0,5.', etapes: ['0,8 × 0,25 + 0,2 × 0,5.', '= 0,3 (et non 0,75).'] },
    },
    {
      id: 'x-branche',
      titre: 'Tous les chemins qui mènent à l’événement',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Fournisseurs : un colis en retard peut venir de A, de B OU de C. P(R) = 0,5 × 0,02 + 0,3 × 0,05 + 0,2 × 0,1 = 0,045.\n\nS’arrêter à A et B (0,025) oublie les retards de C.',
        },
        {
          titre: 'La méthode',
          texte: 'Compter les parties de la partition, puis vérifier qu’il y a autant de termes dans la somme.',
        },
      ],
      exemple: { enonce: 'Deux urnes choisies avec probabilité $\\frac{1}{2}$.', etapes: ['P(rouge) = $\\frac{1}{2}$ × P(rouge | U₁) + $\\frac{1}{2}$ × P(rouge | U₂).', 'Deux termes, un par urne.'] },
    },
  ],

  hypotheses: [
    { id: 'ponderation', erreurId: 'maths.probabilites.totales-sans-ponderation', libelle: 'tu as peut-être additionné les probabilités conditionnelles sans les multiplier par le poids de chaque partie', sondes: ['s-ponderation'], explication: 'x-ponderation', transferts: ['t-ponderation'] },
    { id: 'branche', erreurId: 'maths.probabilites.branche-oubliee', libelle: 'tu as peut-être oublié un des chemins qui mènent à l’événement', sondes: ['s-branche'], explication: 'x-branche', transferts: ['t-branche'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-partition',
      accompagnement: { nouveauxCas: ['v-formule', 'v-partition'] },
      enonce: 'Des événements B₁, …, Bₙ forment une partition de l’univers si :',
      format: { kind: 'choix', choix: ['ils sont deux à deux incompatibles et leur réunion est l’univers', 'ils sont indépendants', 'ils ont la même probabilité', 'leur réunion est l’univers, même s’ils se recouvrent'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'partition', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’indépendance n’a rien à voir : une partition, ce sont des morceaux sans chevauchement qui couvrent tout.' },
        { si: { choix: 2 }, texte: 'Les morceaux peuvent avoir des probabilités différentes.' },
        { si: { choix: 3 }, texte: 'S’ils se recouvrent, certaines issues seraient comptées deux fois.' },
      ],
      retourJuste: 'Oui : chaque issue est dans une seule partie.',
      retourFaux: 'Deux à deux incompatibles ET de réunion égale à l’univers.',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-partition', 'v-formule'] },
      enonce: 'Si B et $\\bar{B}$ forment une partition, P(A) est égale à :',
      format: { kind: 'choix', choix: ['P(B)$P_{B}(A)$ + P($\\bar{B}$)$P_{\\bar{B}}(A)$', '$P_{B}(A)$ + $P_{\\bar{B}}(A)$', 'P(B)$P_{B}(A)$', 'P(B) + $P_{B}(A)$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'deux-parties' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ponderation'] }, { si: { choix: 2 }, hypotheses: ['branche'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut pondérer chaque conditionnelle par la probabilité de sa partie.' },
        { si: { choix: 2 }, texte: 'Il manque le morceau de A dans $\\bar{B}$.' },
        { si: { choix: 3 }, texte: 'On multiplie P(B) par $P_{B}(A)$, on n’additionne pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un terme par partie, chacun pondéré : P(B)$P_{B}(A)$ + P($\\bar{B}$)$P_{\\bar{B}}(A)$.',
    },
    {
      id: 'q-noeud',
      accompagnement: { nouveauxCas: ['v-contraire', 'v-noeud'] },
      enonce: 'Sur un arbre pondéré, les probabilités portées par les branches issues d’un même nœud ont pour somme :',
      format: { kind: 'choix', choix: ['1', 'la probabilité du nœud', '0', 'cela dépend de l’arbre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'noeud', contexte: 'arbre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les branches issues d’un nœud décrivent tous les cas possibles à partir de ce nœud : leur somme vaut 1.' },
        { si: { choix: 2 }, texte: 'La somme vaut 1 : on est forcément sur l’une des branches.' },
        { si: { choix: 3 }, texte: 'C’est toujours 1, quel que soit l’arbre.' },
      ],
      retourJuste: 'Oui : elles forment une partition, sachant le nœud.',
      retourFaux: 'Les branches d’un nœud décrivent tous les cas possibles : leur somme vaut 1.',
    },
    {
      id: 'q-contraire',
      accompagnement: { nouveauxCas: ['v-noeud', 'v-contraire'] },
      enonce: '$P_{B}(A)$ = 0,3. Que vaut $P_{B}(\\bar{A})$ ?',
      format: { kind: 'nombre', attendu: '7/10' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'contraire', contexte: 'branche' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 1 − 0,3.',
      retourFaux: 'Sachant B, A ou $\\bar{A}$ : $P_{B}(\\bar{A})$ = 1 − 0,3 = 0,7.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-pb-chemin', 'v-calcul'] },
      enonce: 'P(B) = 0,3, $P_{B}(A)$ = 0,5 et $P_{\\bar{B}}(A)$ = 0,2. Calcule P(A).',
      format: { kind: 'nombre', attendu: '29/100' },
      evaluation: { niveau: 'application', situation: { capacite: 'totales', contexte: 'nombres' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '7/10' }, hypotheses: ['ponderation'] }, { si: { valeur: '3/20' }, hypotheses: ['branche'] }],
      retourJuste: 'Oui : 0,15 + 0,14.',
      retourFaux: 'P(A) = 0,3 × 0,5 + 0,7 × 0,2 = 0,15 + 0,14 = 0,29.',
    },
    {
      id: 'q-pb-chemin',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-chemin'] },
      enonce: 'Calcule P(M₂ ∩ D).',
      format: { kind: 'nombre', attendu: '1/25' },
      evaluation: { niveau: 'application', situation: { capacite: 'chemin', contexte: 'a' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 0,4 × 0,1 = 0,04.',
      retourFaux: 'Chemin M₂ puis D : 0,4 × 0,1 = 0,04.',
    },
    {
      id: 'q-pb-total',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-inverse', 'v-pb-total'] },
      enonce: 'Calcule P(D).',
      format: { kind: 'nombre', attendu: '7/100' },
      evaluation: { niveau: 'application', situation: { capacite: 'totales', contexte: 'a' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '3/20' }, hypotheses: ['ponderation'] }, { si: { valeur: '3/100' }, hypotheses: ['branche'] }, { si: { valeur: '1/25' }, hypotheses: ['branche'] }],
      retourJuste: 'Oui : 0,03 + 0,04.',
      retourFaux: 'P(D) = 0,6 × 0,05 + 0,4 × 0,1 = 0,07.',
    },
    {
      id: 'q-pb-inverse',
      contexte: 'c-a',
      accompagnement: { nouveauxCas: ['v-pb-total', 'v-pb-inverse'] },
      enonce: 'Une pièce est défectueuse. Quelle est la probabilité qu’elle vienne de M₁ ?',
      format: { kind: 'nombre', attendu: '3/7' },
      evaluation: { niveau: 'application', situation: { capacite: 'inverse', contexte: 'a' } },
      aide: 'Écris une fraction, par exemple 2/9.',
      retourJuste: 'Oui : $\\frac{0,03}{0,07}$.',
      retourFaux: '$P_{D}(M₁) = \\frac{P(M₁ ∩ D)}{P(D)} = \\frac{0,03}{0,07} = \\frac{3}{7}$.',
    },

    // ─── Variantes ───
    {
      id: 'v-partition',
      accompagnement: { nouveauxCas: ['v-formule', 't-branche'] },
      enonce: 'On lance un dé. Lesquels de ces événements forment une partition de l’univers ?',
      format: { kind: 'choix', choix: ['{1 ; 2}, {3 ; 4}, {5 ; 6}', '{1 ; 2 ; 3}, {3 ; 4 ; 5 ; 6}', '{1 ; 2}, {4 ; 5 ; 6}', '{pair}, {6}'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'partition', contexte: 'de' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['branche'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il faut que chaque face soit dans une partie, et une seule.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-partition', 't-ponderation'] },
      enonce: 'B₁, B₂, B₃ forment une partition. Combien de termes compte la formule des probabilités totales pour P(A) ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'trois-parties' } },
      retourJuste: 'Oui : un par partie.',
      retourFaux: 'Un terme P(Bᵢ)$P_{Bᵢ}(A)$ par partie : 3.',
    },
    {
      id: 'v-noeud',
      accompagnement: { nouveauxCas: ['v-contraire', 't-branche'] },
      enonce: 'Un nœud a trois branches. Deux portent 0,2 et 0,5. La troisième porte :',
      format: { kind: 'nombre', attendu: '3/10' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'noeud', contexte: 'trois-branches' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 1 − 0,7.',
      retourFaux: 'La somme vaut 1 : 1 − 0,2 − 0,5 = 0,3.',
    },
    {
      id: 'v-contraire',
      accompagnement: { nouveauxCas: ['v-noeud', 't-ponderation'] },
      enonce: '$P_{\\bar{B}}(A)$ = 0,35. Que vaut $P_{\\bar{B}}(\\bar{A})$ ?',
      format: { kind: 'nombre', attendu: '13/20' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'contraire', contexte: 'branche-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 0,65.',
      retourFaux: '1 − 0,35 = 0,65.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-pb-chemin', 't-ponderation'] },
      enonce: 'P(B) = 0,8, $P_{B}(A)$ = 0,25 et $P_{\\bar{B}}(A)$ = 0,5. Calcule P(A).',
      format: { kind: 'nombre', attendu: '3/10' },
      evaluation: { niveau: 'application', situation: { capacite: 'totales', contexte: 'nombres-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '3/4' }, hypotheses: ['ponderation'] }, { si: { valeur: '1/5' }, hypotheses: ['branche'] }],
      retourJuste: 'Oui : 0,2 + 0,1.',
      retourFaux: 'P(A) = 0,8 × 0,25 + 0,2 × 0,5 = 0,3.',
    },
    {
      id: 'v-pb-chemin',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-calcul', 't-branche'] },
      enonce: 'Calcule P(C ∩ R).',
      format: { kind: 'nombre', attendu: '1/50' },
      evaluation: { niveau: 'application', situation: { capacite: 'chemin', contexte: 'b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 0,2 × 0,1 = 0,02.',
      retourFaux: 'Chemin C puis R : 0,2 × 0,1 = 0,02.',
    },
    {
      id: 'v-pb-total',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-inverse', 't-branche'] },
      enonce: 'Calcule P(R).',
      format: { kind: 'nombre', attendu: '9/200' },
      evaluation: { niveau: 'application', situation: { capacite: 'totales', contexte: 'b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '17/100' }, hypotheses: ['ponderation'] }, { si: { valeur: '1/40' }, hypotheses: ['branche'] }],
      retourJuste: 'Oui : 0,01 + 0,015 + 0,02 = 0,045.',
      retourFaux: 'P(R) = 0,5 × 0,02 + 0,3 × 0,05 + 0,2 × 0,1 = 0,045.',
    },
    {
      id: 'v-pb-inverse',
      contexte: 'c-b',
      accompagnement: { nouveauxCas: ['v-pb-total', 't-ponderation'] },
      enonce: 'Un colis arrive en retard. Quelle est la probabilité qu’il vienne de C ?',
      format: { kind: 'nombre', attendu: '4/9' },
      evaluation: { niveau: 'application', situation: { capacite: 'inverse', contexte: 'b' } },
      aide: 'Écris une fraction, par exemple 2/9.',
      retourJuste: 'Oui : $\\frac{0,02}{0,045}$.',
      retourFaux: '$P_{R}(C) = \\frac{0,02}{0,045} = \\frac{4}{9}$.',
    },

    // ─── Transferts ───
    {
      id: 't-ponderation',
      enonce: '60 % des élèves viennent en bus. 10 % des usagers du bus et 20 % des autres élèves arrivent en retard. La probabilité qu’un élève arrive en retard est :',
      format: { kind: 'choix', choix: ['0,14', '0,30'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'totales', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ponderation'] }],
      retourJuste: 'Oui : 0,06 + 0,08.',
      retourFaux: '0,6 × 0,1 + 0,4 × 0,2 = 0,14.',
    },
    {
      id: 't-branche',
      enonce: 'On choisit au hasard une urne parmi deux. P(rouge) vaut $\\frac{1}{2}$ dans U₁ et $\\frac{1}{4}$ dans U₂. La probabilité de tirer une boule rouge est :',
      format: { kind: 'choix', choix: ['$\\frac{3}{8}$', '$\\frac{1}{4}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'chemin', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['branche'] }],
      retourJuste: 'Oui : $\\frac{1}{4} + \\frac{1}{8}$.',
      retourFaux: '$\\frac{1}{2} × \\frac{1}{2} + \\frac{1}{2} × \\frac{1}{4} = \\frac{3}{8}$ : deux chemins.',
    },

    // ─── Sondes ───
    {
      id: 's-ponderation',
      enonce: 'Dans une classe, les filles ont 12 de moyenne, les garçons 8. La moyenne de la classe est-elle forcément 10 ?',
      format: { kind: 'choix', choix: ['Non : cela dépend du nombre de filles et de garçons', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'ponderation', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : chaque groupe pèse selon sa taille.',
      retourFaux: 'Chaque groupe compte selon son effectif : même idée pour les probabilités totales.',
    },
    {
      id: 's-branche',
      enonce: 'Combien de chemins mènent à D sur un arbre où le premier niveau a 3 branches, chacune suivie de D ou $\\bar{D}$ ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      sonde: { hypothese: 'branche', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un chemin par branche du premier niveau : 3.',
    },
  ],
};
