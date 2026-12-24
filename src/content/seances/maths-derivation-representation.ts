import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Dérivation, sous-chapitre « Représentation graphique » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Plan d’étude, dérivée et signe, extremums (avec changement de signe),
 * point d’inflexion, lecture des variations. Le tracé lui-même se fait sur papier.
 * Erreurs suivies : f′(a) = 0 pris pour un extremum sans changement de signe ; confusion entre signe de f et signe de f′.
 * Vérifications : src/tutor/derivation.test.ts.
 */

export const SEANCE_MATHS_DERIVATION_REPRESENTATION: Seance = {
  id: 'seance-maths-derivation-representation',
  titre: 'Étudier une fonction pour la représenter',
  subjectId: 'maths',
  objectif: 'Mener l’étude d’une fonction (dérivée, signe, extremums, inflexion) pour préparer sa représentation graphique.',
  objectifs: [
    'Suivre le plan d’étude d’une fonction.',
    'Lire les variations sur le signe de f′.',
    'Trouver les extremums et le point d’inflexion.',
  ],
  chapterId: 'derivation',
  notions: ['etude-fonction'],
  competencyId: 'maths.derivation.variations',
  sousChapitre: 'maths/derivation/representation-graphique',
  review: 'pending',
  variantes: {
    'q-plan': ['v-plan'],
    'q-extremum': ['v-extremum'],
    'q-cubique': ['v-cubique'],
    'q-signe': ['v-signe'],
    'q-pb-derivee': ['v-pb-derivee'],
    'q-pb-max': ['v-pb-max'],
    'q-pb-inflexion': ['v-pb-inflexion'],
    'q-plat': ['v-plat'],
  },
  limite: 'Le tracé de la courbe se fait sur papier : ici on construit et on lit le tableau de variation, étape par étape.',

  deroule: [
    { kind: 'explication', id: 'e-plan' },
    { kind: 'question', id: 'q-plan' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'explication', id: 'e-extremums' },
    { kind: 'question', id: 'q-extremum' },
    { kind: 'question', id: 'q-cubique' },
    { kind: 'question', id: 'q-plat' },
    { kind: 'question', id: 'q-pb-derivee' },
    { kind: 'question', id: 'q-pb-max' },
    { kind: 'question', id: 'q-pb-inflexion' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur ℝ par $f(x) = x^{3} − 3x + 1$. On prépare le tracé de sa courbe.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ par $g(x) = x^{3} − 12x + 2$. On prépare le tracé de sa courbe.' },
  ],

  explications: [
    {
      id: 'e-plan',
      titre: 'Le plan d’étude',
      approches: [
        {
          titre: 'Les étapes, et le rôle de f′',
          texte: '1. Ensemble de définition (parité, périodicité).\n2. Limites aux bornes, asymptotes.\n3. Dérivée et signe de f′.\n4. Tableau de variation.\n5. Points particuliers (extremums, inflexion, tangentes).\n6. Tracé.\n\nLes variations se lisent sur le signe de f′ : f′ > 0, f croît ; f′ < 0, f décroît.\nLe signe de f, lui, dit seulement si la courbe est au-dessus ou au-dessous de l’axe. Une fonction négative peut croître.',
        },
        {
          titre: 'Plus simplement',
          texte: 'f′ est la pente. Pente positive : la courbe monte. Pente négative : elle descend. Qu’elle soit en haut ou en bas du dessin n’a rien à voir.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{2}$ − 4 sur [0 ; 2].', etapes: ['Signe de f : f(x) ≤ 0 sur [0 ; 2], la courbe est sous l’axe.', 'Signe de f′ : f′(x) = 2x ≥ 0, donc f est croissante.', 'Négative ET croissante : aucune contradiction, ce sont deux informations différentes.'] },
    },
    {
      id: 'e-extremums',
      titre: 'Extremums et inflexion',
      approches: [
        {
          titre: 'Changement de signe de f′, puis de f″',
          texte: 'Extremum local : si f′ s’annule en a EN CHANGEANT DE SIGNE.\nf′ passe de + à − : maximum (la courbe monte puis descend).\nf′ passe de − à + : minimum.\nf′(a) = 0 seul ne suffit pas : pour x³, f′(0) = 0 mais f croît avant et après 0.\n\nPoint d’inflexion : si f″ s’annule en a en changeant de signe, la courbe traverse sa tangente au point d’abscisse a.\n\nOn range tout dans un TABLEAU DE VARIATION : ligne x, les valeurs où f′ s’annule ; ligne f′(x), 0 sous ces valeurs et le signe entre elles ; ligne f(x), une flèche qui monte sous +, qui descend sous −. Exemple : f(x) = $x^{3}$ − 3x + 1.',
          tableau: { entetes: ['x', '−∞', '', '−1', '', '1', '', '+∞'], lignes: [['f′(x)', '', '+', '0', '−', '0', '+', ''], ['f(x)', '−∞', '↗', '**3**', '↘', '**−1**', '↗', '+∞']], legende: 'Sous + la flèche monte, sous − elle descend. ↗ puis ↘ : maximum ; ↘ puis ↗ : minimum.' },
        },
        {
          titre: 'Plus simplement',
          texte: 'Un sommet, c’est là où on arrête de monter pour commencer à descendre. Une pente nulle juste un instant, sans changer de direction, n’est pas un sommet : c’est un replat.',
        },
      ],
      exemple: { tableau: { entetes: ['x', '−∞', '', '−1', '', '1', '', '+∞'], lignes: [['f′(x)', '', '+', '0', '−', '0', '+', ''], ['f(x)', '−∞', '↗', '**3**', '↘', '**−1**', '↗', '+∞']], legende: 'Sous + la flèche monte, sous − elle descend. ↗ puis ↘ : maximum ; ↘ puis ↗ : minimum.' }, enonce: 'f(x) = $x^{3}$ − 3x + 1 : extremums et inflexion.', etapes: ['f′(x) = 3x² − 3 = 3(x − 1)(x + 1) : + puis − (en −1), puis + (en 1).', 'Maximum local f(−1) = −1 + 3 + 1 = 3 ; minimum local f(1) = 1 − 3 + 1 = −1.', 'f″(x) = 6x change de signe en 0 : inflexion au point (0 ; f(0)) = (0 ; 1).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Calculer f′, la factoriser, étudier son signe. Un extremum demande un changement de signe de f′. Une inflexion demande un changement de signe de f″.',
        },
        {
          titre: 'Préparer le tracé',
          texte: 'Placer les extremums (tangentes horizontales), le point d’inflexion avec sa tangente, puis les limites : la courbe se trace alors sans hésitation.',
        },
      ],
      exemple: { enonce: 'g(x) = $x^{3}$ − 12x + 2.', etapes: ['g′(x) = 3(x − 2)(x + 2).', 'Maximum g(−2) = 18, minimum g(2) = −14.', 'Inflexion en (0 ; 2).'], tableau: { entetes: ['x', '−∞', '', '−2', '', '2', '', '+∞'], lignes: [['g′(x)', '', '+', '0', '−', '0', '+', ''], ['g(x)', '−∞', '↗', '**18**', '↘', '**−14**', '↗', '+∞']] } },
    },
    {
      id: 'x-changement',
      titre: 'f′(a) = 0 ne suffit pas',
      approches: [
        {
          titre: 'Le contre-exemple',
          texte: 'f(x) = $x^{3}$ : f′(0) = 0, mais f′(x) = $3x^{2}$ ≥ 0 des deux côtés. f(−1) = −1 < f(0) = 0 < f(1) = 1 : pas de minimum ni de maximum en 0.\n\nLa tangente est horizontale, mais la courbe la traverse.',
        },
        {
          titre: 'Le test',
          texte: 'Regarder le signe de f′ juste avant et juste après a. Même signe : pas d’extremum. Signes contraires : extremum.',
          tableau: { entetes: ['x', '−∞', '', '0', '', '+∞'], lignes: [['f′(x)', '', '+', '0', '+', ''], ['f(x)', '−∞', '↗', '0', '↗', '+∞']], legende: 'La flèche monte avant ET après 0 : pas de sommet, donc pas d’extremum.' },
        },
      ],
      exemple: { enonce: 'h(x) = $(x + 1)^{3}$.', etapes: ['h′(x) = $3(x + 1)^{2}$ ≥ 0.', 'Pas de changement de signe en −1 : pas d’extremum.'] },
    },
    {
      id: 'x-signe-f',
      titre: 'Le signe de f′ décide',
      approches: [
        {
          titre: 'Deux informations différentes',
          texte: 'Signe de f : position de la courbe par rapport à l’axe des abscisses. Signe de f′ : sens de variation.\n\nf(x) = $x^{2}$ − 4 est négative sur ]−2 ; 2[, mais elle décroît sur ]−2 ; 0] puis croît sur [0 ; 2[.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Avant de conclure « croissante » ou « décroissante », vérifier qu’on parle bien du signe de f′.',
        },
      ],
      exemple: { enonce: 'f′(x) < 0 sur ]−1 ; 1[.', etapes: ['f est décroissante sur ]−1 ; 1[.', 'On ne sait rien du signe de f(x).'] },
    },
  ],

  hypotheses: [
    { id: 'changement', erreurId: 'maths.derivation.extremum-sans-changement-signe', libelle: 'tu as peut-être conclu à un extremum dès que la dérivée s’annule, sans vérifier qu’elle change de signe', sondes: ['s-changement'], explication: 'x-changement', transferts: ['t-changement'] },
    { id: 'signe-f', erreurId: 'maths.derivation.variations-signe-de-f', libelle: 'tu as peut-être confondu le signe de f et le signe de sa dérivée', sondes: ['s-signe-f'], explication: 'x-signe-f', transferts: ['t-signe-f'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-plan',
      accompagnement: { nouveauxCas: ['v-extremum', 'v-plan'] },
      enonce: 'Remets dans l’ordre les étapes de l’étude d’une fonction.',
      format: { kind: 'ordre', etapes: ['Ensemble de définition', 'Limites aux bornes et asymptotes', 'Dérivée et signe de f′', 'Tableau de variation', 'Tracé de la courbe'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'plan-etude', contexte: 'etude-complete' } },
      retourJuste: 'Oui.',
      retourFaux: 'Définition, limites, dérivée et signe, tableau, puis tracé : chaque étape utilise la précédente.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-cubique', 'v-signe'] },
      enonce: 'On sait que f′(x) < 0 pour tout x de ]−1 ; 1[. Que peut-on en déduire sur ]−1 ; 1[ ?',
      format: { kind: 'choix', choix: ['f est strictement décroissante', 'f(x) < 0', 'f est strictement croissante', 'f est constante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-variations', contexte: 'derivee-negative' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-f'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as conclu sur le signe de f : f′ < 0 dit que f décroît, pas que f est négative.' },
        { si: { choix: 2 }, texte: 'Tu as inversé : f′ < 0 signifie que f décroît.' },
        { si: { choix: 3 }, texte: 'Constante, il faudrait f′ = 0 partout.' },
      ],
      retourJuste: 'Oui : le signe de f′ donne le sens de variation.',
      retourFaux: 'f′ < 0 : f est strictement décroissante. Cela ne dit rien du signe de f(x).',
    },
    {
      id: 'q-extremum',
      accompagnement: { nouveauxCas: ['v-plan', 'v-extremum'] },
      enonce: 'f′ s’annule en a en passant du signe + au signe −. Alors f admet en a :',
      format: { kind: 'choix', choix: ['un maximum local', 'un minimum local', 'un point d’inflexion', 'rien de particulier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-extremum', contexte: 'plus-moins' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu minimum : de + à −, la courbe monte puis descend. C’est un sommet, un maximum.' },
        { si: { choix: 2 }, texte: 'L’inflexion se lit sur f″, pas sur f′.' },
        { si: { choix: 3 }, texte: 'Un changement de signe de f′ donne toujours un extremum.' },
      ],
      retourJuste: 'Oui : f croît puis décroît.',
      retourFaux: 'f croît (f′ > 0) puis décroît (f′ < 0) : f(a) est un maximum local.',
    },
    {
      id: 'q-cubique',
      accompagnement: { nouveauxCas: ['v-signe', 'v-cubique'] },
      enonce: 'f(x) = $x^{3}$. On a f′(0) = 0. f admet-elle un extremum local en 0 ?',
      format: { kind: 'choix', choix: ['Non : f′ ne change pas de signe en 0', 'Oui, un minimum local', 'Oui, un maximum local'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremum-ou-non', contexte: 'cube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['changement'] }, { si: { choix: 2 }, hypotheses: ['changement'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu minimum : x³ est négatif avant 0 et positif après, 0 n’est pas la plus petite valeur autour.' },
        { si: { choix: 2 }, texte: 'Tu as répondu maximum : x³ continue de monter après 0. f′ = 3x² reste positive.' },
      ],
      retourJuste: 'Oui : f′(x) = $3x^{2}$ ≥ 0 des deux côtés.',
      retourFaux: 'f′(x) = $3x^{2}$ est positive avant et après 0 : f est croissante, pas d’extremum. La tangente horizontale ne suffit pas.',
    },
    {
      id: 'q-plat',
      accompagnement: { nouveauxCas: ['v-pb-derivee', 'v-plat'] },
      enonce: 'h(x) = $x^{3} + 3x^{2} + 3x$, et h′(x) = $3(x + 1)^{2}$. Combien h admet-elle d’extremums locaux sur ℝ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-extremums', contexte: 'h' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['changement'] }],
      retourJuste: 'Oui : h′ ≥ 0 partout, h est croissante.',
      retourFaux: 'h′ s’annule en −1 mais reste positive des deux côtés : h est croissante sur ℝ, aucun extremum.',
    },
    {
      id: 'q-pb-derivee',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-plat', 'v-pb-derivee'] },
      enonce: 'Calcule f′(x).',
      format: { kind: 'expression', attendu: '3x^2-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver', contexte: 'f' } },
      retourJuste: 'Oui : 3(x − 1)(x + 1).',
      retourFaux: 'f′(x) = $3x^{2}$ − 3 = 3(x − 1)(x + 1).',
    },
    {
      id: 'q-pb-max',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-plat', 'v-pb-max'] },
      enonce: 'f′ change de signe en −1 et en 1. Quelle est la valeur du maximum local de f ?',
      tableau: { entetes: ['x', '−∞', '', '−1', '', '1', '', '+∞'], lignes: [['f′(x)', '', '+', '0', '−', '0', '+', ''], ['f(x)', '−∞', '↗', '?', '↘', '', '↗', '+∞']] },
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-extremum', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['signe-f'] }],
      retourJuste: 'Oui : f(−1) = −1 + 3 + 1 = 3.',
      retourFaux: 'f′ passe de + à − en −1 : le maximum local est f(−1) = −1 + 3 + 1 = 3. (f(1) = −1 est le minimum local.)',
    },
    {
      id: 'q-pb-inflexion',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-plat', 'v-pb-inflexion'] },
      enonce: 'f″(x) = 6x. Quelle est l’ordonnée du point d’inflexion de la courbe ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'inflexion', contexte: 'f' } },
      retourJuste: 'Oui : inflexion en (0 ; 1).',
      retourFaux: 'f″ s’annule en 0 en changeant de signe : le point d’inflexion est (0 ; f(0)) = (0 ; 1).',
    },

    // ─── Variantes ───
    {
      id: 'v-plan',
      accompagnement: { nouveauxCas: ['v-extremum', 't-changement'] },
      enonce: 'Remets dans l’ordre les étapes pour trouver les extremums d’une fonction.',
      format: { kind: 'ordre', etapes: ['Calculer f′(x)', 'Factoriser f′(x)', 'Étudier le signe de f′', 'Repérer les changements de signe', 'Calculer les valeurs des extremums'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'plan-etude', contexte: 'extremums' } },
      retourJuste: 'Oui.',
      retourFaux: 'Dériver, factoriser, étudier le signe, repérer les changements de signe, puis calculer les valeurs.',
    },
    {
      id: 'v-extremum',
      accompagnement: { nouveauxCas: ['v-plan', 't-signe-f'] },
      enonce: 'f′ s’annule en a en passant du signe − au signe +. Alors f admet en a :',
      format: { kind: 'choix', choix: ['un minimum local', 'un maximum local', 'un point d’inflexion', 'rien de particulier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regle-extremum', contexte: 'moins-plus' } },
      retourJuste: 'Oui.',
      retourFaux: 'f décroît puis croît : f(a) est un minimum local.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-cubique', 't-changement'] },
      enonce: 'On sait que f(x) > 0 pour tout x de ]0 ; 3[. Que peut-on en déduire sur les variations de f sur ]0 ; 3[ ?',
      format: { kind: 'choix', choix: ['Rien : les variations dépendent du signe de f′', 'f est croissante', 'f est décroissante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-variations', contexte: 'fonction-positive' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-f'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le signe de f ne donne pas les variations : une fonction positive peut décroître. Il faut le signe de f′.',
    },
    {
      id: 'v-cubique',
      accompagnement: { nouveauxCas: ['v-signe', 't-signe-f'] },
      enonce: 'f(x) = $(x − 2)^{3}$. On a f′(2) = 0. f admet-elle un extremum local en 2 ?',
      format: { kind: 'choix', choix: ['Non : f′ ne change pas de signe en 2', 'Oui, un minimum local', 'Oui, un maximum local'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremum-ou-non', contexte: 'cube-decale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['changement'] }, { si: { choix: 2 }, hypotheses: ['changement'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f′(x) = $3(x − 2)^{2}$ ≥ 0 des deux côtés de 2 : pas d’extremum.',
    },
    {
      id: 'v-plat',
      accompagnement: { nouveauxCas: ['v-pb-derivee', 't-signe-f'] },
      enonce: 'k(x) = $x^{3} − 6x^{2} + 12x$, et k′(x) = $3(x − 2)^{2}$. Combien k admet-elle d’extremums locaux sur ℝ ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-extremums', contexte: 'k' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['changement'] }],
      retourJuste: 'Oui.',
      retourFaux: 'k′ s’annule en 2 sans changer de signe : k est croissante sur ℝ, aucun extremum.',
    },
    {
      id: 'v-pb-derivee',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-plat', 't-changement'] },
      enonce: 'Calcule g′(x).',
      format: { kind: 'expression', attendu: '3x^2-12' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver', contexte: 'g' } },
      retourJuste: 'Oui : 3(x − 2)(x + 2).',
      retourFaux: 'g′(x) = $3x^{2}$ − 12 = 3(x − 2)(x + 2).',
    },
    {
      id: 'v-pb-max',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-plat', 't-signe-f'] },
      enonce: 'g′ change de signe en −2 et en 2. Quelle est la valeur du maximum local de g ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-extremum', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '-14' }, hypotheses: ['signe-f'] }],
      retourJuste: 'Oui : g(−2) = −8 + 24 + 2 = 18.',
      retourFaux: 'g′ passe de + à − en −2 : maximum local g(−2) = 18. (g(2) = −14 est le minimum local.)',
    },
    {
      id: 'v-pb-inflexion',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-plat', 't-changement'] },
      enonce: 'g″(x) = 6x. Quelle est l’ordonnée du point d’inflexion de la courbe ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'inflexion', contexte: 'g' } },
      retourJuste: 'Oui : (0 ; 2).',
      retourFaux: 'g″ change de signe en 0 : le point d’inflexion est (0 ; g(0)) = (0 ; 2).',
    },

    // ─── Transferts ───
    {
      id: 't-changement',
      enonce: 'Dans un tableau de signes, f′ vaut + avant 3, 0 en 3, + après 3. f admet-elle un extremum en 3 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, un maximum'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremum-ou-non', contexte: 'tableau' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['changement'] }],
      retourJuste: 'Oui : pas de changement de signe.',
      retourFaux: 'f′ ne change pas de signe en 3 : f reste croissante, pas d’extremum.',
    },
    {
      id: 't-signe-f',
      enonce: 'f(x) = $x^{2}$ − 4 est négative sur ]−2 ; 2[. Est-elle décroissante sur ]−2 ; 2[ ?',
      format: { kind: 'choix', choix: ['Non : elle décroît puis croît', 'Oui, car elle est négative'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-variations', contexte: 'parabole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-f'] }],
      retourJuste: 'Oui : f′(x) = 2x change de signe en 0.',
      retourFaux: 'f′(x) = 2x : f décroît sur ]−2 ; 0], croît sur [0 ; 2[. Être négative ne dit rien des variations.',
    },

    // ─── Sondes ───
    {
      id: 's-changement',
      enonce: 'f(x) = $x^{3}$ : f(−1) = −1, f(0) = 0, f(1) = 1. f(0) est-il un minimum local ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'changement', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : f(−1) < f(0).',
      retourFaux: 'f(−1) = −1 < f(0) : f(0) n’est pas un minimum.',
    },
    {
      id: 's-signe-f',
      enonce: 'Pour savoir si f est croissante, on étudie le signe de :',
      format: { kind: 'choix', choix: ['f′(x)', 'f(x)'], bonne: 0 },
      sonde: { hypothese: 'signe-f', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le signe de f′(x).',
    },
  ],
};
