import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Asymptotes et branches infinies » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Interpréter une limite par une asymptote verticale, horizontale ou
 * oblique, et étudier la position de la courbe par le signe de f(x) − (ax + b).
 * Erreurs suivies : échanger les équations x = … et y = … ; inverser la position de la courbe.
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_ASYMPTOTES: Seance = {
  id: 'seance-maths-limites-asymptotes',
  titre: 'Asymptotes et branches infinies',
  subjectId: 'maths',
  objectif: 'Traduire une limite par une asymptote (verticale, horizontale, oblique) et étudier la position de la courbe par rapport à son asymptote.',
  objectifs: [
    'Asymptote verticale et asymptote horizontale : les reconnaître.',
    'Les trouver sur une fraction.',
    'Asymptote oblique : la reconnaître.',
    'Position de la courbe par rapport à son asymptote.',
  ],
  chapterId: 'limites',
  notions: ['limites'],
  competencyId: 'maths.limites.calcul',
  sousChapitre: 'maths/limites/asymptotes-branches-infinies',
  review: 'pending',
  variantes: {
    'q-verticale': ['v-verticale'],
    'q-horizontale': ['v-horizontale'],
    'q-oblique': ['v-oblique'],
    'q-position': ['v-position'],
    'q-equation-v': ['v-equation-v'],
    'q-equation-h': ['v-equation-h'],
    'q-pb-b': ['v-pb-b'],
    'q-pb-position': ['v-pb-position'],
  },
  limite: 'Les branches paraboliques (quand f(x)/x tend vers ±∞ ou 0) ne sont qu’évoquées ; la séance se concentre sur les trois asymptotes du cours.',

  deroule: [
    { kind: 'explication', id: 'e-trois' },
    { kind: 'question', id: 'q-verticale' },
    { kind: 'question', id: 'q-horizontale' },
    { kind: 'explication', id: 'e-fraction' },
    { kind: 'question', id: 'q-equation-v' },
    { kind: 'question', id: 'q-equation-h' },
    { kind: 'explication', id: 'e-oblique' },
    { kind: 'question', id: 'q-oblique' },
    { kind: 'explication', id: 'e-position' },
    { kind: 'question', id: 'q-position' },
    { kind: 'question', id: 'q-pb-b' },
    { kind: 'question', id: 'q-pb-position' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur ]−1 ; +∞[ par f(x) = 2x + 3 + 5/(x + 1). On étudie f en +∞.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ]2 ; +∞[ par g(x) = −x + 1 − 2/(x − 2). On étudie g en +∞.' },
  ],

  explications: [
    {
      id: 'e-trois',
      titre: 'Verticale ou horizontale',
      approches: [
        {
          titre: 'Les deux traductions',
          texte: 'Une asymptote est une droite dont la courbe se rapproche autant qu’on veut.\n\nSi f(x) → ±∞ quand x → a : la courbe file vers le haut ou le bas le long de la droite VERTICALE x = a.\n\nSi f(x) → b quand x → ±∞ : la courbe s’aplatit le long de la droite HORIZONTALE y = b.\n\nAstuce : « x → a » donne « x = a » ; « f(x) → b » donne « y = b ».',
        },
        {
          titre: 'Plus simplement',
          texte: 'Verticale : un mur que la courbe longe sans jamais le toucher, là où f « explose ».\n\nHorizontale : une ligne d’horizon dont la courbe se rapproche quand on va très loin à droite ou à gauche.',
        },
      ],
      exemple: { enonce: 'f(x) → +∞ quand x → 1, et f(x) → 4 quand x → +∞.', etapes: ['« x → 1 » et f explose : la droite x = 1 est asymptote verticale.', '« f(x) → 4 » quand x va très loin : la droite y = 4 est asymptote horizontale.'] },
    },
    {
      id: 'e-fraction',
      titre: 'Les trouver sur une fraction',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Pour f(x) = (x + 1)/(x − 4) :\n\n1. Verticale : on cherche où le dénominateur s’annule. x − 4 = 0 pour x = 4, et le numérateur y vaut 5 ≠ 0. Donc f explose en 4 : asymptote x = 4.\n\n2. Horizontale : en ±∞, on garde les termes dominants : x/x = 1. Donc f(x) → 1 : asymptote y = 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le « mur » vertical est là où on diviserait par 0. La ligne d’horizon est la limite en ±∞, qu’on lit sur les termes les plus forts.',
        },
      ],
      exemple: { enonce: 'f(x) = (2x − 1)/(x + 3).', etapes: ['Dénominateur nul : x + 3 = 0 pour x = −3 ; numérateur en −3 : −7 ≠ 0.', 'Donc x = −3 est asymptote verticale.', 'En ±∞ : 2x/x = 2, donc y = 2 est asymptote horizontale.'] },
    },
    {
      id: 'e-oblique',
      titre: 'Asymptote oblique',
      approches: [
        {
          titre: 'La définition, et pourquoi',
          texte: 'La droite y = ax + b est asymptote oblique en +∞ si l’écart f(x) − (ax + b) tend vers 0.\n\nPourquoi : un écart qui tend vers 0, c’est la courbe qui colle de plus en plus à la droite.\n\nExemple : f(x) = 2x + 3 + 5/(x + 1). L’écart avec 2x + 3 vaut 5/(x + 1), qui tend vers 0. Donc y = 2x + 3 est asymptote.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Quand f(x) s’écrit « droite + petit reste qui tend vers 0 », la droite est l’asymptote. On lit a et b sur la partie « droite ».',
        },
      ],
      exemple: { enonce: 'g(x) = −x + 1 − 2/(x − 2), en +∞.', etapes: ['On repère la partie « droite » : −x + 1.', 'L’écart g(x) − (−x + 1) vaut −2/(x − 2).', 'Quand x → +∞, −2/(x − 2) tend vers 0.', 'Donc y = −x + 1 est asymptote oblique.'] },
    },
    {
      id: 'e-position',
      titre: 'Au-dessus ou en dessous ?',
      approches: [
        {
          titre: 'Le signe de l’écart',
          texte: 'On étudie le SIGNE de l’écart f(x) − (ax + b) :\n• positif : f(x) est plus grand, la courbe est AU-DESSUS ;\n• négatif : la courbe est EN DESSOUS.\n\nExemple : f(x) − (2x + 3) = 5/(x + 1). Sur ]−1 ; +∞[, x + 1 > 0 donc 5/(x + 1) > 0 : la courbe est au-dessus.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Au-dessus veut dire « f(x) plus grand que la droite ». On regarde donc si f(x) − droite est positif ou négatif.',
        },
      ],
      exemple: { enonce: 'g(x) = −x + 1 − 2/(x − 2), pour x > 2.', etapes: ['L’écart est −2/(x − 2).', 'Pour x > 2, x − 2 > 0, donc −2/(x − 2) < 0.', 'L’écart est négatif : la courbe est en dessous de l’asymptote.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois cas',
          texte: 'f → ±∞ en a : x = a. f → b en ±∞ : y = b. f(x) − (ax + b) → 0 en ±∞ : y = ax + b.',
        },
        {
          titre: 'La position',
          texte: 'Signe de f(x) − (ax + b) (ou de f(x) − b) : positif au-dessus, négatif en dessous.',
        },
      ],
      exemple: { enonce: 'f(x) = 5 + 1/x en +∞.', etapes: ['f(x) → 5 : y = 5 est asymptote.', 'f(x) − 5 = 1/x > 0 : courbe au-dessus.'] },
    },
    {
      id: 'x-equation',
      titre: 'x = … ou y = … ?',
      approches: [
        {
          titre: 'Ce que décrit l’équation',
          texte: 'x = 4 décrit tous les points d’abscisse 4 : une droite VERTICALE. y = 1 décrit tous les points d’ordonnée 1 : une droite HORIZONTALE.',
        },
        {
          titre: 'Relier à la limite',
          texte: 'Quand x → 4, c’est x qui reste près de 4 et la courbe monte : droite verticale x = 4. Quand x → +∞ et f(x) → 1, c’est y qui reste près de 1 : droite horizontale y = 1.',
        },
      ],
      exemple: { enonce: 'f(x) → −2 quand x → −∞ ?', etapes: ['L’ordonnée se rapproche de −2.', 'Asymptote horizontale y = −2.'] },
    },
    {
      id: 'x-position',
      titre: 'Au-dessus ou en dessous',
      approches: [
        {
          titre: 'Le sens de la différence',
          texte: 'f(x) − (ax + b) > 0 signifie f(x) > ax + b : le point de la courbe est plus HAUT que le point de la droite de même abscisse. La courbe est au-dessus.',
        },
        {
          titre: 'Un nombre pour vérifier',
          texte: 'f(x) = 2x + 3 + 5/(x + 1) en x = 4 : f(4) = 12, alors que 2 × 4 + 3 = 11. 12 > 11 : la courbe est au-dessus.',
        },
      ],
      exemple: { enonce: 'f(x) − x = −1/$x^{2}$.', etapes: ['−1/$x^{2}$ < 0.', 'f(x) < x : courbe en dessous de y = x.'] },
    },
  ],

  hypotheses: [
    { id: 'equation', erreurId: 'maths.limites.asymptote-equation-inversee', libelle: 'tu as peut-être échangé x = … et y = … dans l’équation de l’asymptote', sondes: ['s-equation'], explication: 'x-equation', transferts: ['t-equation'] },
    { id: 'position', erreurId: 'maths.limites.position-asymptote-inversee', libelle: 'tu as peut-être inversé au-dessus et en dessous', sondes: ['s-position'], explication: 'x-position', transferts: ['t-position'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-verticale',
      accompagnement: { nouveauxCas: ['v-horizontale', 'v-verticale'] },
      enonce: 'f(x) → +∞ quand x → 2. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['La droite x = 2 est asymptote verticale', 'La droite y = 2 est asymptote horizontale', 'La droite y = x + 2 est asymptote', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'asymptote-verticale', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['equation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi y = 2 horizontale : ici c’est x qui va vers 2, et f qui explose. « x → 2 » donne la droite VERTICALE x = 2.' },
        { si: { choix: 2 }, texte: 'Tu as choisi une droite oblique : une oblique se lit en ±∞, pas en un point.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « rien » : f qui explose quand x → 2, c’est exactement une asymptote verticale.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une limite infinie en un point a donne l’asymptote VERTICALE x = a : ici x = 2.',
    },
    {
      id: 'q-horizontale',
      accompagnement: { nouveauxCas: ['v-oblique', 'v-horizontale'] },
      enonce: 'f(x) → 3 quand x → +∞. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['La droite y = 3 est asymptote horizontale en +∞', 'La droite x = 3 est asymptote verticale', 'f(3) = +∞', 'f est constante'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'asymptote-horizontale', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['equation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi x = 3 verticale : ici c’est f(x) qui va vers 3 quand x va très loin. « f(x) → 3 » donne la droite HORIZONTALE y = 3.' },
        { si: { choix: 2 }, texte: 'Tu as écrit f(3) = +∞ : la limite parle de x très grand, pas de x = 3.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « constante » : f se rapproche de 3 sans forcément valoir 3. Exemple : 3 + 1/x.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une limite finie b en ±∞ donne l’asymptote HORIZONTALE y = b : ici y = 3.',
    },
    {
      id: 'q-equation-v',
      accompagnement: { nouveauxCas: ['v-horizontale', 'v-equation-v'] },
      enonce: 'f(x) = (x + 1)/(x − 4). Sa courbe a une asymptote verticale d’équation x = a. Donne a.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-asymptote', contexte: 'verticale-f' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['equation'] }],
      retourJuste: 'Oui : le dénominateur s’annule en 4, pas le numérateur.',
      retourFaux: 'x − 4 = 0 pour x = 4, et le numérateur vaut alors 5 ≠ 0 : f(x) → ±∞ en 4, d’où x = 4.',
    },
    {
      id: 'q-equation-h',
      accompagnement: { nouveauxCas: ['v-oblique', 'v-equation-h'] },
      enonce: 'f(x) = (x + 1)/(x − 4). Sa courbe a une asymptote horizontale d’équation y = b. Donne b.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-asymptote', contexte: 'horizontale-f' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['equation'] }],
      retourJuste: 'Oui : x/x = 1 en ±∞.',
      retourFaux: 'En ±∞, f(x) se comporte comme x/x = 1 : y = 1 est asymptote horizontale.',
    },
    {
      id: 'q-oblique',
      accompagnement: { nouveauxCas: ['v-equation-v', 'v-oblique'] },
      enonce: 'La droite y = 2x − 1 est asymptote oblique à la courbe de f en +∞ si :',
      format: { kind: 'choix', choix: ['f(x) − (2x − 1) → 0 quand x → +∞', 'f(x) → +∞ quand x → +∞', 'f(x) = 2x − 1 pour x assez grand', 'f(x) → 2 quand x → +∞'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'asymptote-oblique', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « f → +∞ » : beaucoup de fonctions vont vers +∞ sans suivre cette droite (par exemple x²).' },
        { si: { choix: 2 }, texte: 'Tu as choisi « f(x) = 2x − 1 » : la courbe se rapproche de la droite, elle n’a pas besoin d’être égale.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « f → 2 » : ce serait une asymptote horizontale y = 2, pas une oblique.' },
      ],
      retourJuste: 'Oui : l’écart vertical entre la courbe et la droite tend vers 0.',
      retourFaux: 'C’est l’écart f(x) − (2x − 1) qui doit tendre vers 0. Tendre vers +∞ ne suffit pas ; être égale n’est pas nécessaire.',
    },
    {
      id: 'q-position',
      accompagnement: { nouveauxCas: ['v-equation-h', 'v-position'] },
      enonce: 'Pour x > 1, f(x) − (x + 1) = 1/(x − 1). Où est la courbe de f par rapport à la droite y = x + 1 ?',
      format: { kind: 'choix', choix: ['Au-dessus', 'En dessous', 'Elles se coupent une infinité de fois', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'position', contexte: 'x+1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['position'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « en dessous » : regarde le signe de l’écart. Pour x > 1, x − 1 > 0, donc 1/(x − 1) > 0 : l’écart est positif.' },
        { si: { choix: 2 }, texte: 'Tu as répondu qu’elles se coupent : l’écart 1/(x − 1) ne vaut jamais 0, donc elles ne se coupent pas.' },
        { si: { choix: 3 }, texte: 'Tu as répondu qu’on ne peut pas savoir : si, le signe de l’écart 1/(x − 1) le dit.' },
      ],
      retourJuste: 'Oui : 1/(x − 1) > 0, donc f(x) > x + 1.',
      retourFaux: 'Pour x > 1, 1/(x − 1) > 0 : f(x) > x + 1, la courbe est au-dessus.',
    },
    {
      id: 'q-pb-b',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-equation-v', 'v-pb-b'] },
      enonce: 'La courbe de f a en +∞ une asymptote oblique d’équation y = 2x + b. Donne b.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'asymptote-oblique', contexte: 'f' } },
      retourJuste: 'Oui : f(x) − (2x + 3) = 5/(x + 1) → 0.',
      retourFaux: 'f(x) − (2x + 3) = 5/(x + 1), qui tend vers 0 en +∞ : b = 3.',
    },
    {
      id: 'q-pb-position',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-equation-h', 't-position'] },
      enonce: 'Sur ]−1 ; +∞[, où est la courbe de f par rapport à son asymptote oblique ?',
      format: { kind: 'choix', choix: ['Au-dessus', 'En dessous', 'Elles se coupent en x = 0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'position', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['position'] }],
      retourJuste: 'Oui : 5/(x + 1) > 0 pour x > −1.',
      retourFaux: 'f(x) − (2x + 3) = 5/(x + 1) > 0 sur ]−1 ; +∞[ : la courbe est au-dessus.',
    },

    // ─── Variantes ───
    {
      id: 'v-verticale',
      accompagnement: { nouveauxCas: ['v-horizontale', 't-equation'] },
      enonce: 'f(x) → −∞ quand x → −3. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['La droite x = −3 est asymptote verticale', 'La droite y = −3 est asymptote horizontale', 'f(−3) = −∞', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'asymptote-verticale', contexte: 'moins-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['equation'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Limite infinie quand x → −3 : asymptote verticale x = −3.',
    },
    {
      id: 'v-horizontale',
      accompagnement: { nouveauxCas: ['v-oblique', 't-position'] },
      enonce: 'f(x) → −2 quand x → −∞. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['La droite y = −2 est asymptote horizontale en −∞', 'La droite x = −2 est asymptote verticale', 'f(−2) = −∞', 'f est décroissante'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'asymptote-horizontale', contexte: 'moins-infini' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['equation'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Limite finie −2 en −∞ : asymptote horizontale y = −2.',
    },
    {
      id: 'v-equation-v',
      accompagnement: { nouveauxCas: ['v-horizontale', 't-equation'] },
      enonce: 'f(x) = (2x − 1)/(x + 3). Sa courbe a une asymptote verticale d’équation x = a. Donne a.',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-asymptote', contexte: 'verticale-g' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['equation'] }],
      retourJuste: 'Oui.',
      retourFaux: 'x + 3 = 0 pour x = −3, où le numérateur vaut −7 ≠ 0 : asymptote x = −3.',
    },
    {
      id: 'v-equation-h',
      accompagnement: { nouveauxCas: ['v-oblique', 't-equation'] },
      enonce: 'f(x) = (2x − 1)/(x + 3). Sa courbe a une asymptote horizontale d’équation y = b. Donne b.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'trouver-asymptote', contexte: 'horizontale-g' } },
      diagnostics: [{ si: { valeur: '-3' }, hypotheses: ['equation'] }],
      retourJuste: 'Oui : 2x/x = 2.',
      retourFaux: 'En ±∞ : 2x/x = 2, donc y = 2.',
    },
    {
      id: 'v-oblique',
      accompagnement: { nouveauxCas: ['v-equation-v', 't-position'] },
      enonce: 'f(x) − (3x + 2) → 0 quand x → −∞. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['La droite y = 3x + 2 est asymptote oblique en −∞', 'La droite y = 3x + 2 est asymptote en +∞', 'f(x) = 3x + 2 pour tout x', 'La droite x = 3 est asymptote'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'asymptote-oblique', contexte: 'moins-infini' } },
      retourJuste: 'Oui : en −∞ seulement.',
      retourFaux: 'L’écart tend vers 0 en −∞ : y = 3x + 2 est asymptote oblique en −∞ (rien n’est dit en +∞).',
    },
    {
      id: 'v-position',
      accompagnement: { nouveauxCas: ['v-equation-h', 't-equation'] },
      enonce: 'Pour x ≠ 0, f(x) − 2x = −1/$x^{2}$. Où est la courbe de f par rapport à la droite y = 2x ?',
      format: { kind: 'choix', choix: ['En dessous', 'Au-dessus', 'Au-dessus pour x > 0, en dessous pour x < 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'position', contexte: '2x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['position'] }],
      retourJuste: 'Oui : −1/$x^{2}$ < 0.',
      retourFaux: '−1/$x^{2}$ < 0 pour tout x ≠ 0 : f(x) < 2x, la courbe est en dessous.',
    },
    {
      id: 'v-pb-b',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-equation-v', 't-equation'] },
      enonce: 'La courbe de g a en +∞ une asymptote oblique d’équation y = −x + b. Donne b.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'asymptote-oblique', contexte: 'g' } },
      retourJuste: 'Oui.',
      retourFaux: 'g(x) − (−x + 1) = −2/(x − 2) → 0 en +∞ : b = 1.',
    },
    {
      id: 'v-pb-position',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-equation-h', 't-equation'] },
      enonce: 'Sur ]2 ; +∞[, où est la courbe de g par rapport à son asymptote oblique ?',
      format: { kind: 'choix', choix: ['En dessous', 'Au-dessus', 'Elles se coupent en x = 3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'position', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['position'] }],
      retourJuste: 'Oui : −2/(x − 2) < 0 pour x > 2.',
      retourFaux: 'g(x) − (−x + 1) = −2/(x − 2) < 0 sur ]2 ; +∞[ : la courbe est en dessous.',
    },

    // ─── Transferts ───
    {
      id: 't-equation',
      enonce: 'f(x) = 5 + 1/x. Quelle droite est asymptote à sa courbe en +∞ ?',
      format: { kind: 'choix', choix: ['y = 5', 'x = 5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'asymptote-horizontale', contexte: '5+1/x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['equation'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f(x) → 5 en +∞ : c’est l’ordonnée qui s’approche de 5, asymptote horizontale y = 5.',
    },
    {
      id: 't-position',
      enonce: 'f(x) − (x − 2) = 3/$x^{2}$ pour x ≠ 0. Où est la courbe par rapport à y = x − 2 ?',
      format: { kind: 'choix', choix: ['Au-dessus', 'En dessous'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'position', contexte: 'x-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['position'] }],
      retourJuste: 'Oui.',
      retourFaux: '3/$x^{2}$ > 0 : f(x) > x − 2, la courbe est au-dessus.',
    },

    // ─── Sondes ───
    {
      id: 's-equation',
      enonce: 'La droite d’équation x = 4 est-elle verticale ou horizontale ?',
      format: { kind: 'choix', choix: ['Verticale', 'Horizontale'], bonne: 0 },
      sonde: { hypothese: 'equation', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : tous ses points ont l’abscisse 4.',
      retourFaux: 'Verticale : tous ses points ont l’abscisse 4.',
    },
    {
      id: 's-position',
      enonce: 'f(4) = 12 et le point de la droite d’abscisse 4 a pour ordonnée 11. Le point de la courbe est-il au-dessus ou en dessous ?',
      format: { kind: 'choix', choix: ['Au-dessus', 'En dessous'], bonne: 0 },
      sonde: { hypothese: 'position', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 12 > 11.',
      retourFaux: '12 > 11 : le point de la courbe est plus haut, au-dessus.',
    },
  ],
};
