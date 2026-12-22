import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Probabilités, sous-chapitre « Schéma de Bernoulli et loi binomiale » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Épreuve et schéma de Bernoulli, reconnaître B(n ; p), P(X = k),
 * E(X) = np, V(X) = np(1 − p), « au moins un » par l'événement contraire.
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : coefficient binomial oublié ; « au moins un » mal calculé (1 − pⁿ, ou n × p).
 * Vérifications : src/tutor/probabilites.test.ts.
 */

export const SEANCE_MATHS_PROBABILITES_BINOMIALE: Seance = {
  id: 'seance-maths-probabilites-binomiale',
  titre: 'La loi binomiale',
  subjectId: 'maths',
  objectif: 'Reconnaître un schéma de Bernoulli et calculer des probabilités, l’espérance et la variance d’une loi binomiale.',
  objectifs: [
    'Reconnaître un schéma de Bernoulli.',
    'Calculer P(X = k) pour une loi binomiale.',
    'Calculer « au moins un », l’espérance et la variance.',
  ],
  chapterId: 'probabilites',
  notions: ['variable-aleatoire', 'denombrement'],
  competencyId: 'maths.proba.loi',
  sousChapitre: 'maths/probabilites/schema-bernoulli-loi-binomiale',
  review: 'pending',
  variantes: {
    'q-bernoulli': ['v-bernoulli'],
    'q-formule': ['v-formule'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-parametres': ['v-parametres'],
    'q-esperance': ['v-esperance'],
    'q-variance': ['v-variance'],
    'q-pb-k': ['v-pb-k'],
    'q-pb-aumoins': ['v-pb-aumoins'],
  },
  limite: 'Justifier qu’une variable suit une loi binomiale se rédige sur papier : ici on vérifie les paramètres et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-schema' },
    { kind: 'question', id: 'q-bernoulli' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-parametres' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'explication', id: 'e-calculs' },
    { kind: 'question', id: 'q-pb-k' },
    { kind: 'question', id: 'q-pb-aumoins' },
    { kind: 'question', id: 'q-esperance' },
    { kind: 'question', id: 'q-variance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-q', titre: 'Un QCM au hasard', texte: 'Un QCM a 4 questions ; chacune a 3 réponses dont une seule juste. Un élève répond au hasard à chaque question, indépendamment. X est le nombre de bonnes réponses : X suit la loi B(4 ; $\\frac{1}{3}$).' },
    { id: 'c-r', titre: 'Trois tirs au but (données fictives)', texte: 'Un joueur tire 3 penaltys. À chaque tir, indépendamment, il marque avec la probabilité $\\frac{1}{4}$. X est le nombre de buts : X suit la loi B(3 ; $\\frac{1}{4}$).' },
  ],

  explications: [
    {
      id: 'e-schema',
      titre: 'Le schéma de Bernoulli',
      approches: [
        {
          titre: 'Épreuve, schéma, et formule',
          texte: 'Une épreuve de Bernoulli a deux issues : succès (probabilité p) ou échec (1 − p).\nUn schéma de Bernoulli répète n fois la MÊME épreuve, de façon INDÉPENDANTE. Le nombre X de succès suit la loi binomiale B(n ; p).\n\nP(X = k) = $C_{n}^{k} p^{k}(1 − p)^{n − k}$.\nPourquoi : $p^{k}(1 − p)^{n − k}$ est la probabilité d’UN chemin avec k succès et n − k échecs ; $C_{n}^{k}$ compte le nombre de ces chemins.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On répète la même expérience « oui ou non », sans que les essais s’influencent, et on compte les « oui ». Tirer sans remise ou attendre un résultat, ce n’est pas ça.',
        },
      ],
      exemple: { enonce: 'QCM de 4 questions, 3 choix chacune, au hasard : P(X = 2).', etapes: ['n = 4, p = 1/3 : X suit B(4 ; 1/3).', '$C_{4}^{2}$ = 6 façons de placer les 2 bonnes réponses.', 'Un chemin : (1/3)² × (2/3)² = 4/81.', 'P(X = 2) = 6 × 4/81 = 8/27.'] },
    },
    {
      id: 'e-calculs',
      titre: 'Au moins un, espérance, variance',
      approches: [
        {
          titre: 'Le contraire, puis np',
          texte: '« Au moins un succès » a pour contraire « aucun succès » :\nP(X ≥ 1) = 1 − P(X = 0) = 1 − $(1 − p)^{n}$.\nC’est bien plus court que d’additionner P(X = 1) + … + P(X = n).\n\nEspérance et variance : E(X) = np et V(X) = np(1 − p).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour « au moins un », on calcule la probabilité de « zéro » et on la retire de 1. Et en moyenne, on a n × p succès.',
        },
      ],
      exemple: { enonce: 'QCM : P(X ≥ 1) et E(X).', etapes: ['P(X = 0) = (2/3)⁴ = 16/81 (tout faux).', 'P(X ≥ 1) = 1 − 16/81 = 65/81.', 'E(X) = 4 × 1/3 = 4/3 bonne réponse en moyenne.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Reconnaître',
          texte: 'Même épreuve à deux issues, répétée n fois, indépendamment : X ~ B(n ; p).',
        },
        {
          titre: 'Calculer',
          texte: 'P(X = k) = $C_{n}^{k}p^{k}(1 − p)^{n − k}$ ; « au moins un » par le contraire ; E = np ; V = np(1 − p).',
        },
      ],
      exemple: { enonce: 'Penaltys : P(X = 1).', etapes: ['3 × $\\frac{1}{4} × (\\frac{3}{4})^{2}$.', '= $\\frac{27}{64}$.'] },
    },
    {
      id: 'x-coefficient',
      titre: 'Compter les chemins',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Penaltys, exactement 1 but : il peut être marqué au 1er, au 2e ou au 3e tir. Chaque chemin a la probabilité $\\frac{1}{4} × (\\frac{3}{4})^{2} = \\frac{9}{64}$.\n\nIl y a $C_{3}^{1}$ = 3 chemins : P(X = 1) = $\\frac{27}{64}$, pas $\\frac{9}{64}$.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Sans les coefficients, la somme des P(X = k) ne vaut pas 1.',
        },
      ],
      exemple: { enonce: 'B(3 ; $\\frac{1}{2}$) : P(X = 1).', etapes: ['3 chemins de probabilité $\\frac{1}{8}$.', '$\\frac{3}{8}$.'] },
    },
    {
      id: 'x-aumoins',
      titre: '« Au moins un » par le contraire',
      approches: [
        {
          titre: 'Deux pièges',
          texte: 'QCM : 1 − $(\\frac{1}{3})^{4}$ retire « tout juste », qui n’est pas le contraire de « au moins une juste ». Et 4 × $\\frac{1}{3}$ = $\\frac{4}{3}$ dépasse 1 : ce n’est pas une probabilité.\n\nLe contraire de « au moins une juste » est « aucune juste » : P = 1 − $(\\frac{2}{3})^{4}$.',
        },
        {
          titre: 'La méthode',
          texte: 'Écrire l’événement contraire en mots, puis calculer sa probabilité.',
        },
      ],
      exemple: { enonce: '3 lancers de dé, au moins un 6.', etapes: ['Contraire : aucun 6, $(\\frac{5}{6})^{3}$.', 'P = 1 − $\\frac{125}{216} = \\frac{91}{216}$.'] },
    },
  ],

  hypotheses: [
    { id: 'coefficient', erreurId: 'maths.probabilites.binomiale-sans-coefficient', libelle: 'tu as peut-être oublié de compter le nombre de façons de placer les succès', sondes: ['s-coefficient'], explication: 'x-coefficient', transferts: ['t-coefficient'] },
    { id: 'aumoins', erreurId: 'maths.probabilites.au-moins-un', libelle: 'tu as peut-être mal écrit le contraire de au moins un succès', sondes: ['s-aumoins'], explication: 'x-aumoins', transferts: ['t-aumoins'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-bernoulli',
      accompagnement: { nouveauxCas: ['v-formule', 'v-bernoulli'] },
      enonce: 'Une épreuve de Bernoulli est une expérience aléatoire :',
      format: { kind: 'choix', choix: ['à deux issues, succès ou échec', 'à six issues équiprobables', 'répétée une infinité de fois', 'dont toutes les issues sont des succès'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bernoulli', contexte: 'epreuve' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Six issues, c’est un dé : une épreuve de Bernoulli n’en a que deux.' },
        { si: { choix: 2 }, texte: 'Une épreuve se fait une fois ; c’est le schéma qui la répète n fois.' },
        { si: { choix: 3 }, texte: 'Il faut deux issues : succès ET échec.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Deux issues : succès (probabilité p) ou échec (1 − p).',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-parametres', 'v-reconnaitre'] },
      enonce: 'Dans quelle situation X suit-elle une loi binomiale ?',
      format: { kind: 'choix', choix: ['On lance 5 fois un dé ; X est le nombre de 6', 'On tire 3 boules sans remise dans une urne de 5 ; X est le nombre de rouges', 'On lance un dé jusqu’à obtenir 6 ; X est le nombre de lancers', 'On lance un dé ; X est la face obtenue'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre', contexte: 'situations' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans remise, les tirages ne sont pas indépendants.' },
        { si: { choix: 2 }, texte: 'Le nombre de lancers n’est pas fixé à l’avance : ce n’est pas un schéma à n épreuves.' },
        { si: { choix: 3 }, texte: 'La face obtenue a six valeurs : on ne compte pas des succès.' },
      ],
      retourJuste: 'Oui : même épreuve, répétée 5 fois, indépendamment.',
      retourFaux: 'Il faut n épreuves identiques et indépendantes à deux issues : c’est le cas des 5 lancers (6 ou pas 6).',
    },
    {
      id: 'q-parametres',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-parametres'] },
      enonce: 'On lance 10 fois une pièce truquée qui donne pile avec la probabilité 0,3. X est le nombre de piles. X suit :',
      format: { kind: 'choix', choix: ['B(10 ; 0,3)', 'B(0,3 ; 10)', 'B(10 ; 0,7)', 'B(3 ; 10)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parametres', contexte: 'piece' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’ordre est B(n ; p) : d’abord le nombre d’épreuves, 10.' },
        { si: { choix: 2 }, texte: 'Le succès est « pile », de probabilité 0,3, pas 0,7.' },
        { si: { choix: 3 }, texte: 'n = 10 épreuves et p = 0,3.' },
      ],
      retourJuste: 'Oui : n = 10, p = 0,3.',
      retourFaux: 'n = nombre d’épreuves (10), p = probabilité du succès compté (pile, 0,3).',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-bernoulli', 'v-formule'] },
      enonce: 'Si X suit B(n ; p), P(X = k) est égale à :',
      format: { kind: 'choix', choix: ['$C_{n}^{k}p^{k}(1 − p)^{n − k}$', '$p^{k}(1 − p)^{n − k}$', '$C_{n}^{k}p^{k}$', 'np'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'binomiale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coefficient'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié $C_{n}^{k}$ : ça ne compte qu’un seul chemin.' },
        { si: { choix: 2 }, texte: 'Il manque les échecs : $(1 − p)^{n − k}$.' },
        { si: { choix: 3 }, texte: 'np est l’espérance, pas P(X = k).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'P(X = k) = $C_{n}^{k}p^{k}(1 − p)^{n − k}$ : nombre de chemins × probabilité d’un chemin.',
    },
    {
      id: 'q-pb-k',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-esperance', 'v-pb-k'] },
      enonce: 'Calcule P(X = 2).',
      format: { kind: 'nombre', attendu: '8/27' },
      evaluation: { niveau: 'application', situation: { capacite: 'probabilite-k', contexte: 'q' } },
      aide: 'Écris une fraction, par exemple 5/81.',
      diagnostics: [{ si: { valeur: '4/81' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : 6 × $\\frac{4}{81}$.',
      retourFaux: '$C_{4}^{2} × (\\frac{1}{3})^{2} × (\\frac{2}{3})^{2}$ = 6 × $\\frac{4}{81} = \\frac{8}{27}$.',
    },
    {
      id: 'q-pb-aumoins',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-esperance', 'v-pb-aumoins'] },
      enonce: 'Calcule la probabilité que l’élève ait au moins une bonne réponse.',
      format: { kind: 'nombre', attendu: '65/81' },
      evaluation: { niveau: 'application', situation: { capacite: 'au-moins-un', contexte: 'q' } },
      aide: 'Écris une fraction, par exemple 5/81.',
      diagnostics: [{ si: { valeur: '80/81' }, hypotheses: ['aumoins'] }, { si: { valeur: '4/3' }, hypotheses: ['aumoins'] }],
      retourJuste: 'Oui : 1 − $\\frac{16}{81}$.',
      retourFaux: 'Contraire : aucune bonne réponse, $(\\frac{2}{3})^{4} = \\frac{16}{81}$. Donc 1 − $\\frac{16}{81} = \\frac{65}{81}$.',
    },
    {
      id: 'q-esperance',
      accompagnement: { nouveauxCas: ['v-variance', 'v-esperance'] },
      enonce: 'X suit B(20 ; 0,15). Calcule E(X).',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'esperance', contexte: 'vingt' } },
      retourJuste: 'Oui : 20 × 0,15.',
      retourFaux: 'E(X) = np = 20 × 0,15 = 3.',
    },
    {
      id: 'q-variance',
      accompagnement: { nouveauxCas: ['v-esperance', 'v-variance'] },
      enonce: 'X suit B(10 ; 0,2). Calcule V(X).',
      format: { kind: 'nombre', attendu: '8/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'variance', contexte: 'dix' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      retourJuste: 'Oui : 10 × 0,2 × 0,8 = 1,6.',
      retourFaux: 'V(X) = np(1 − p) = 10 × 0,2 × 0,8 = 1,6.',
    },

    // ─── Variantes ───
    {
      id: 'v-bernoulli',
      accompagnement: { nouveauxCas: ['v-formule', 't-coefficient'] },
      enonce: 'Dans un schéma de Bernoulli, les n épreuves sont :',
      format: { kind: 'choix', choix: ['identiques et indépendantes', 'toutes différentes', 'liées entre elles', 'au nombre de deux'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'bernoulli', contexte: 'schema' } },
      retourJuste: 'Oui.',
      retourFaux: 'La même épreuve, répétée n fois de façon indépendante.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-parametres', 't-aumoins'] },
      enonce: 'Une urne contient 3 boules rouges et 7 noires. On tire 4 boules AVEC remise. X est le nombre de rouges. X suit :',
      format: { kind: 'choix', choix: ['B(4 ; 0,3)', 'B(4 ; 0,7)', 'B(10 ; 0,3)', 'pas une loi binomiale'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre', contexte: 'urne' } },
      retourJuste: 'Oui : avec remise, les tirages sont indépendants.',
      retourFaux: '4 tirages identiques et indépendants (avec remise), succès « rouge » de probabilité 0,3.',
    },
    {
      id: 'v-parametres',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-coefficient'] },
      enonce: 'Un élève répond au hasard à 8 questions qui ont chacune 4 réponses dont une juste. Le nombre de bonnes réponses suit :',
      format: { kind: 'choix', choix: ['B(8 ; $\\frac{1}{4}$)', 'B(4 ; $\\frac{1}{8}$)', 'B(8 ; $\\frac{3}{4}$)', 'B(32 ; $\\frac{1}{4}$)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'parametres', contexte: 'qcm' } },
      retourJuste: 'Oui.',
      retourFaux: 'n = 8 questions, p = $\\frac{1}{4}$ de répondre juste.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-bernoulli', 't-aumoins'] },
      enonce: 'Dans P(X = k) = $C_{n}^{k}p^{k}(1 − p)^{n − k}$, le nombre $C_{n}^{k}$ compte :',
      format: { kind: 'choix', choix: ['les façons de placer les k succès parmi les n épreuves', 'rien d’utile : on peut l’omettre', 'le nombre de succès', 'la probabilité d’un succès'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule', contexte: 'coefficient' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : le nombre de chemins de l’arbre avec k succès.',
      retourFaux: '$C_{n}^{k}$ compte les chemins avec k succès ; chacun a la probabilité $p^{k}(1 − p)^{n − k}$.',
    },
    {
      id: 'v-pb-k',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-esperance', 't-coefficient'] },
      enonce: 'Calcule P(X = 1).',
      format: { kind: 'nombre', attendu: '27/64' },
      evaluation: { niveau: 'application', situation: { capacite: 'probabilite-k', contexte: 'r' } },
      aide: 'Écris une fraction, par exemple 5/64.',
      diagnostics: [{ si: { valeur: '9/64' }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : 3 × $\\frac{9}{64}$.',
      retourFaux: '$C_{3}^{1} × \\frac{1}{4} × (\\frac{3}{4})^{2}$ = 3 × $\\frac{9}{64} = \\frac{27}{64}$.',
    },
    {
      id: 'v-pb-aumoins',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-esperance', 't-aumoins'] },
      enonce: 'Calcule la probabilité que le joueur marque au moins un but.',
      format: { kind: 'nombre', attendu: '37/64' },
      evaluation: { niveau: 'application', situation: { capacite: 'au-moins-un', contexte: 'r' } },
      aide: 'Écris une fraction, par exemple 5/64.',
      diagnostics: [{ si: { valeur: '63/64' }, hypotheses: ['aumoins'] }, { si: { valeur: '3/4' }, hypotheses: ['aumoins'] }],
      retourJuste: 'Oui : 1 − $\\frac{27}{64}$.',
      retourFaux: 'Contraire : aucun but, $(\\frac{3}{4})^{3} = \\frac{27}{64}$. Donc $\\frac{37}{64}$.',
    },
    {
      id: 'v-esperance',
      accompagnement: { nouveauxCas: ['v-variance', 't-aumoins'] },
      enonce: 'X suit B(12 ; $\\frac{1}{3}$). Calcule E(X).',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'esperance', contexte: 'douze' } },
      retourJuste: 'Oui.',
      retourFaux: 'E(X) = 12 × $\\frac{1}{3}$ = 4.',
    },
    {
      id: 'v-variance',
      accompagnement: { nouveauxCas: ['v-esperance', 't-coefficient'] },
      enonce: 'X suit B(20 ; 0,5). Calcule V(X).',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'variance', contexte: 'vingt' } },
      retourJuste: 'Oui : 20 × 0,5 × 0,5.',
      retourFaux: 'V(X) = 20 × 0,5 × 0,5 = 5.',
    },

    // ─── Transferts ───
    {
      id: 't-coefficient',
      enonce: 'X suit B(3 ; $\\frac{1}{2}$). P(X = 1) vaut :',
      format: { kind: 'choix', choix: ['$\\frac{3}{8}$', '$\\frac{1}{8}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'probabilite-k', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['coefficient'] }],
      retourJuste: 'Oui : 3 chemins.',
      retourFaux: '3 chemins de probabilité $\\frac{1}{8}$ : $\\frac{3}{8}$.',
    },
    {
      id: 't-aumoins',
      enonce: 'On lance 3 fois un dé équilibré. La probabilité d’obtenir au moins un 6 est :',
      format: { kind: 'choix', choix: ['1 − $(\\frac{5}{6})^{3}$', '3 × $\\frac{1}{6}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'au-moins-un', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aumoins'] }],
      retourJuste: 'Oui : contraire de « aucun 6 ».',
      retourFaux: 'Contraire : aucun 6, $(\\frac{5}{6})^{3}$. 3 × $\\frac{1}{6}$ compte plusieurs fois les lancers avec deux 6.',
    },

    // ─── Sondes ───
    {
      id: 's-coefficient',
      enonce: 'En 3 épreuves, de combien de façons peut-on obtenir exactement 1 succès ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      sonde: { hypothese: 'coefficient', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : SÉÉ, ÉSÉ, ÉÉS.',
      retourFaux: 'Le succès peut être à la 1re, 2e ou 3e épreuve : 3 façons.',
    },
    {
      id: 's-aumoins',
      enonce: 'Le contraire de « au moins un succès » est :',
      format: { kind: 'choix', choix: ['aucun succès', 'tous des succès'], bonne: 0 },
      sonde: { hypothese: 'aumoins', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Pas « au moins un » = zéro succès.',
    },
  ],
};
