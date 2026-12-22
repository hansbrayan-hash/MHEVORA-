import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Continuité » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. f est continue en a si sa limite en a vaut f(a) ; continuité des
 * fonctions usuelles ; fonctions définies par morceaux ; prolongement par continuité ; dérivable ⇒ continue,
 * mais pas l’inverse.
 * Erreurs suivies : « définie en a, donc continue en a » ; « continue, donc dérivable » (erreur déjà répertoriée,
 * maths.derivation.continue-donc-derivable, complétée par cette séance).
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_CONTINUITE: Seance = {
  id: 'seance-maths-limites-continuite',
  titre: 'La continuité',
  subjectId: 'maths',
  objectif: 'Justifier qu’une fonction est continue ou non en un point, régler un paramètre pour la rendre continue, et prolonger par continuité.',
  objectifs: [
    'Savoir ce que veut dire « continue en a ».',
    'Reconnaître les fonctions continues usuelles.',
    'Régler un paramètre pour raccorder deux morceaux.',
    'Prolonger une fonction par continuité.',
  ],
  chapterId: 'limites',
  notions: ['continuite'],
  competencyId: 'maths.limites.calcul',
  sousChapitre: 'maths/limites/continuite',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-usuelles': ['v-usuelles'],
    'q-saut': ['v-saut'],
    'q-derivable': ['v-derivable'],
    'q-parametre': ['v-parametre'],
    'q-prolonger': ['v-prolonger'],
    'q-pb-limite': ['v-pb-limite'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'Les fonctions sont étudiées par leur formule ; la lecture graphique de la continuité est seulement évoquée.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'explication', id: 'e-usuelles' },
    { kind: 'question', id: 'q-usuelles' },
    { kind: 'question', id: 'q-saut' },
    { kind: 'question', id: 'q-derivable' },
    { kind: 'explication', id: 'e-morceaux' },
    { kind: 'question', id: 'q-parametre' },
    { kind: 'explication', id: 'e-prolonger' },
    { kind: 'question', id: 'q-prolonger' },
    { kind: 'question', id: 'q-pb-limite' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ par $g(x) = \\frac{x^{2} − 4}{x − 2}$ si x ≠ 2, et g(2) = k, où k est un réel.' },
    { id: 'c-h', titre: 'La fonction h', texte: 'h est définie sur ℝ par $h(x) = \\frac{x^{2} + 2x}{x}$ si x ≠ 0, et h(0) = m, où m est un réel.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Continue : sans saut',
      approches: [
        {
          titre: 'La définition, en 3 vérifications',
          texte: 'f est continue en a si f(x) tend vers f(a) quand x tend vers a.\n\nOn vérifie 3 choses :\n1. f(a) existe ;\n2. la limite de f en a existe ;\n3. elles sont ÉGALES.\n\nSur le dessin : la courbe passe par a sans saut, on la trace sans lever le crayon.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Continue veut dire : « là où on arrive en s’approchant de a, c’est bien la valeur f(a) ». Pas de marche d’escalier, pas de trou.',
        },
      ],
      exemple: { enonce: 'f(x) = x + 1 si x < 1, f(x) = 5 si x ≥ 1. Continue en 1 ?', etapes: ['Vérification 1 : f(1) = 5, elle existe.', 'Vérification 2 : à gauche de 1, f(x) = x + 1 se rapproche de 2.', 'Vérification 3 : 2 ≠ 5. La courbe saute de 2 à 5.', 'f n’est pas continue en 1.'] },
    },
    {
      id: 'e-usuelles',
      titre: 'Les fonctions continues à connaître',
      approches: [
        {
          titre: 'La liste, et une remarque',
          texte: 'Sont continues sur leur ensemble de définition : les polynômes, les fonctions rationnelles, √, sin, cos, ln, exp, ainsi que leurs sommes, produits, quotients et composées.\n\nAttention : 1/x n’est pas continue sur ℝ, car elle n’est pas définie en 0.\n\nToute fonction dérivable est continue. L’inverse est faux : |x| est continue en 0, mais pas dérivable (sa courbe fait un angle).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Toutes les fonctions du cours sont continues là où elles existent. Le danger vient des valeurs interdites, et des fonctions « par morceaux ».',
        },
      ],
      exemple: { enonce: 'x ↦ |x| en 0.', etapes: ['Continue : |x| tend vers 0 = |0|, la courbe ne saute pas.', 'Pas dérivable : pente −1 à gauche, +1 à droite, la courbe fait un angle en 0.'] },
    },
    {
      id: 'e-morceaux',
      titre: 'Raccorder deux morceaux',
      approches: [
        {
          titre: 'La méthode, et pourquoi',
          texte: 'f(x) = x² + 1 si x < 2, f(x) = ax − 1 si x ≥ 2. On cherche a pour que f soit continue en 2.\n\n1. Limite à gauche : x² + 1 tend vers 5.\n2. Valeur en 2 (morceau de droite) : f(2) = 2a − 1.\n3. Pas de saut : il faut 2a − 1 = 5, donc a = 3.\n\nPourquoi : les deux morceaux doivent se « rejoindre » au même point.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les deux morceaux de courbe doivent se toucher au point de raccord. On calcule la hauteur de chacun en ce point, et on les égale.',
        },
      ],
      exemple: { enonce: 'f(x) = 2x si x < 1, f(x) = x + b si x ≥ 1.', etapes: ['À gauche de 1 : 2x tend vers 2.', 'En 1 : f(1) = 1 + b.', 'Continue en 1 : 1 + b = 2, donc b = 1.'] },
    },
    {
      id: 'e-prolonger',
      titre: 'Prolonger par continuité',
      approches: [
        {
          titre: 'Boucher le trou',
          texte: 'f(x) = $\\frac{x^{2} − 1}{x − 1}$ n’est pas définie en 1 : il y a un « trou ».\n\n1. Pour x ≠ 1 : f(x) = $\\frac{(x − 1)(x + 1)}{x − 1}$ = x + 1.\n2. Quand x → 1, f(x) tend vers 2.\n3. En posant f(1) = 2, on bouche le trou : la fonction devient continue en 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La courbe a un point manquant. On regarde vers quelle hauteur elle va de chaque côté, et on place le point à cette hauteur.',
        },
      ],
      exemple: { enonce: 'g(x) = $\\frac{x^{2} − 4}{x − 2}$ si x ≠ 2, g(2) = k.', etapes: ['Pour x ≠ 2 : g(x) = (x − 2)(x + 2)/(x − 2) = x + 2.', 'Quand x → 2, g(x) tend vers 4.', 'g est continue en 2 si et seulement si k = 4.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Pour une fonction par morceaux : calculer la limite de chaque côté du point de raccord et la comparer à f(a).',
        },
        {
          titre: 'Les deux implications',
          texte: 'Définie en a ne suffit pas pour être continue. Dérivable ⇒ continue, mais continue n’implique pas dérivable.',
        },
      ],
      exemple: { enonce: 'f(x) = |x − 3| en 3.', etapes: ['Continue : |x − 3| → 0 = f(3).', 'Pente −1 à gauche, +1 à droite : pas dérivable en 3.'] },
    },
    {
      id: 'x-definie',
      titre: 'Être définie ne suffit pas',
      approches: [
        {
          titre: 'Un saut',
          texte: 'f(x) = 1 si x ≥ 0 et f(x) = −1 si x < 0 : f(0) = 1 existe. Mais à gauche de 0, f(x) vaut −1 : la limite à gauche n’est pas f(0). La courbe saute, f n’est pas continue en 0.',
        },
        {
          titre: 'Ce qu’il faut comparer',
          texte: 'On compare la LIMITE en a (des deux côtés) à la VALEUR f(a). L’existence de f(a) n’est que le début.',
        },
      ],
      exemple: { enonce: 'f(x) = 2x si x ≤ 0, x + 3 si x > 0.', etapes: ['f(0) = 0.', 'À droite : f(x) → 3 ≠ 0.', 'Pas continue en 0.'] },
    },
    {
      id: 'x-derivable',
      titre: 'Continue n’implique pas dérivable',
      approches: [
        {
          titre: 'Le contre-exemple |x|',
          texte: '|x| est continue en 0 (sa courbe ne saute pas). Mais le taux d’accroissement vaut −1 à gauche et +1 à droite : pas de nombre dérivé en 0. La courbe a un « angle ».',
        },
        {
          titre: 'Le sens de l’implication',
          texte: 'Dérivable ⇒ continue est vrai. La réciproque est fausse : une courbe peut être d’un seul tenant et avoir un point anguleux.',
        },
      ],
      exemple: { enonce: '$\\sqrt{x}$ en 0 ?', etapes: ['Continue en 0 (à droite).', 'Le taux $\\frac{\\sqrt{h}}{h}$ = $\\frac{1}{\\sqrt{h}}$ → +∞ : pas dérivable en 0 (tangente verticale).'] },
    },
  ],

  hypotheses: [
    { id: 'definie', erreurId: 'maths.limites.definie-donc-continue', libelle: 'tu as peut-être pensé qu’une fonction définie en un point y est forcément continue', sondes: ['s-definie'], explication: 'x-definie', transferts: ['t-definie'] },
    { id: 'derivable', erreurId: 'maths.derivation.continue-donc-derivable', libelle: 'tu as peut-être pensé qu’une fonction continue est forcément dérivable', sondes: ['s-derivable'], explication: 'x-derivable', transferts: ['t-derivable'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-usuelles', 'v-definition'] },
      enonce: 'f est continue en a si :',
      format: { kind: 'choix', choix: ['f(x) tend vers f(a) quand x tend vers a', 'f est définie en a', 'f(a) = 0', 'f est dérivable en a'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-continuite', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « définie en a » : c’est nécessaire, mais pas suffisant. La fonction en escalier est définie en 1 et pourtant elle saute.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « f(a) = 0 » : la valeur en a peut être n’importe quoi, l’important est qu’il n’y ait pas de saut.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « dérivable » : dérivable entraîne continue, mais ce n’est pas la définition. |x| est continue en 0 sans y être dérivable.' },
      ],
      retourJuste: 'Oui : la limite en a égale la valeur en a.',
      retourFaux: 'Continue en a : f(x) → f(a) quand x → a. Être définie en a ne suffit pas ; être dérivable est plus fort que nécessaire.',
    },
    {
      id: 'q-usuelles',
      accompagnement: { nouveauxCas: ['v-saut', 'v-usuelles'] },
      enonce: 'Laquelle de ces fonctions est continue sur ℝ ?',
      format: { kind: 'choix', choix: ['$x^{3} − 2x$', '1/x', 'ln x', '$\\frac{1}{x − 1}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fonctions-usuelles', contexte: 'R' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 1/x : elle n’est pas définie en 0, donc pas continue sur tout ℝ.' },
        { si: { choix: 2 }, texte: 'Tu as choisi ln x : elle n’existe que pour x > 0, pas sur tout ℝ.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 1/(x − 1) : elle n’est pas définie en 1.' },
      ],
      retourJuste: 'Oui : un polynôme est continu sur ℝ.',
      retourFaux: '1/x, ln x et 1/(x − 1) ne sont pas définies sur tout ℝ. Le polynôme $x^{3}$ − 2x est continu sur ℝ.',
    },
    {
      id: 'q-saut',
      accompagnement: { nouveauxCas: ['v-derivable', 'v-saut'] },
      enonce: 'f(x) = x + 1 si x < 1, et f(x) = 5 si x ≥ 1. f est-elle continue en 1 ?',
      format: { kind: 'choix', choix: ['Non : à gauche, f(x) → 2, alors que f(1) = 5', 'Oui : f(1) existe', 'Oui : les deux morceaux sont continus'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continuite-point', contexte: 'saut-1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }, { si: { choix: 2 }, hypotheses: ['definie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui car f(1) existe : c’est seulement la 1re vérification. Il faut aussi que la limite en 1 soit égale à f(1) : à gauche, f(x) → 2, et f(1) = 5.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui car chaque morceau est continu : le problème est au point de raccord. Les deux morceaux n’arrivent pas à la même hauteur (2 et 5).' },
      ],
      retourJuste: 'Oui : la courbe saute de 2 à 5.',
      retourFaux: 'f(1) = 5 mais la limite à gauche vaut 1 + 1 = 2 ≠ 5 : f n’est pas continue en 1.',
    },
    {
      id: 'q-derivable',
      accompagnement: { nouveauxCas: ['v-parametre', 'v-derivable'] },
      enonce: 'La fonction x ↦ |x| en 0 est :',
      format: { kind: 'choix', choix: ['continue, mais pas dérivable', 'continue et dérivable', 'ni continue ni dérivable', 'dérivable, mais pas continue'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continue-derivable', contexte: 'valeur-absolue' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivable'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « dérivable » : en 0, la courbe de |x| fait un angle (pente −1 à gauche, +1 à droite). Pas de tangente unique.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « pas continue » : |x| tend vers 0 = |0|, la courbe ne saute pas.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « dérivable mais pas continue » : c’est impossible, une fonction dérivable est toujours continue.' },
      ],
      retourJuste: 'Oui : la courbe a un angle en 0.',
      retourFaux: '|x| → 0 = |0| : continue. Taux −1 à gauche, +1 à droite : pas dérivable.',
    },
    {
      id: 'q-parametre',
      accompagnement: { nouveauxCas: ['v-derivable', 'v-parametre'] },
      enonce: 'f(x) = $x^{2}$ + 1 si x < 2, et f(x) = ax − 1 si x ≥ 2. Pour quelle valeur de a f est-elle continue en 2 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'raccord', contexte: 'a' } },
      retourJuste: 'Oui : 2a − 1 = 5.',
      retourFaux: 'À gauche, f(x) → 4 + 1 = 5 ; f(2) = 2a − 1. Continue ⇔ 2a − 1 = 5 ⇔ a = 3.',
    },
    {
      id: 'q-prolonger',
      accompagnement: { nouveauxCas: ['v-saut', 'v-prolonger'] },
      enonce: 'f(x) = $\\frac{x^{2} − 1}{x − 1}$ pour x ≠ 1. Quelle valeur faut-il donner à f(1) pour prolonger f par continuité ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'prolonger', contexte: 'x2-1' } },
      retourJuste: 'Oui : f(x) = x + 1 → 2.',
      retourFaux: '$x^{2}$ − 1 = (x − 1)(x + 1) : pour x ≠ 1, f(x) = x + 1, qui tend vers 2. On pose f(1) = 2.',
    },
    {
      id: 'q-pb-limite',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-derivable', 'v-pb-limite'] },
      enonce: 'Quelle est la limite de g(x) quand x → 2 ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'prolonger', contexte: 'g' } },
      retourJuste: 'Oui : g(x) = x + 2 pour x ≠ 2.',
      retourFaux: '$x^{2}$ − 4 = (x − 2)(x + 2) : pour x ≠ 2, g(x) = x + 2 → 4.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-parametre', 't-definie'] },
      enonce: 'Pour quelles valeurs de k la fonction g est-elle continue en 2 ?',
      format: { kind: 'choix', choix: ['Seulement k = 4', 'Toutes les valeurs de k, car g(2) est défini', 'Seulement k = 0', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continuite-point', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }],
      retourJuste: 'Oui : il faut g(2) égal à la limite 4.',
      retourFaux: 'g(2) = k est toujours défini, mais g est continue en 2 seulement si k est égal à la limite, 4.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-usuelles', 't-derivable'] },
      enonce: 'f est continue en a. Que peut-on dire de la limite de f(x) quand x → a ?',
      format: { kind: 'choix', choix: ['Elle vaut f(a)', 'Elle vaut 0', 'Elle est infinie', 'Elle n’existe pas forcément'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-continuite', contexte: 'consequence' } },
      retourJuste: 'Oui : c’est la définition.',
      retourFaux: 'Par définition, si f est continue en a, f(x) tend vers f(a).',
    },
    {
      id: 'v-usuelles',
      accompagnement: { nouveauxCas: ['v-saut', 't-definie'] },
      enonce: 'Laquelle de ces fonctions est continue sur ]0 ; +∞[ ?',
      format: { kind: 'choix', choix: ['$\\ln x + \\sqrt{x}$', '$\\frac{1}{x − 2}$', 'la fonction qui vaut 1 si x ≥ 1 et 0 sinon', '$\\frac{1}{\\ln x}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fonctions-usuelles', contexte: 'R+*' } },
      retourJuste: 'Oui : somme de deux fonctions continues sur ]0 ; +∞[.',
      retourFaux: '1/(x − 2) n’est pas définie en 2, 1/ln x pas en 1, et la troisième saute en 1. ln x + √x est continue sur ]0 ; +∞[.',
    },
    {
      id: 'v-saut',
      accompagnement: { nouveauxCas: ['v-derivable', 't-definie'] },
      enonce: 'f(x) = 2x si x ≤ 0, et f(x) = x + 3 si x > 0. f est-elle continue en 0 ?',
      format: { kind: 'choix', choix: ['Non : à droite, f(x) → 3, alors que f(0) = 0', 'Oui : f(0) = 0 existe', 'Oui : 2x et x + 3 sont continues'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continuite-point', contexte: 'saut-0' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }, { si: { choix: 2 }, hypotheses: ['definie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f(0) = 0 mais la limite à droite vaut 3 : f n’est pas continue en 0.',
    },
    {
      id: 'v-derivable',
      accompagnement: { nouveauxCas: ['v-parametre', 't-definie'] },
      enonce: '« Toute fonction dérivable en a est continue en a. » Et la réciproque, « toute fonction continue en a est dérivable en a » ?',
      format: { kind: 'choix', choix: ['Elle est fausse : |x| en 0 est un contre-exemple', 'Elle est vraie', 'Elle est vraie pour les polynômes seulement, donc toujours'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continue-derivable', contexte: 'reciproque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivable'] }],
      retourJuste: 'Oui.',
      retourFaux: '|x| est continue en 0 sans y être dérivable : la réciproque est fausse.',
    },
    {
      id: 'v-parametre',
      accompagnement: { nouveauxCas: ['v-derivable', 't-derivable'] },
      enonce: 'f(x) = 3x + b si x < 1, et f(x) = $x^{2}$ + 4 si x ≥ 1. Pour quelle valeur de b f est-elle continue en 1 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'raccord', contexte: 'b' } },
      retourJuste: 'Oui : 3 + b = 5.',
      retourFaux: 'À gauche, f(x) → 3 + b ; f(1) = 1 + 4 = 5. Continue ⇔ 3 + b = 5 ⇔ b = 2.',
    },
    {
      id: 'v-prolonger',
      accompagnement: { nouveauxCas: ['v-saut', 't-derivable'] },
      enonce: 'f(x) = $\\frac{x^{2} − 9}{x + 3}$ pour x ≠ −3. Quelle valeur faut-il donner à f(−3) pour prolonger f par continuité ?',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'prolonger', contexte: 'x2-9' } },
      retourJuste: 'Oui : f(x) = x − 3 → −6.',
      retourFaux: '$x^{2}$ − 9 = (x + 3)(x − 3) : pour x ≠ −3, f(x) = x − 3, qui tend vers −6.',
    },
    {
      id: 'v-pb-limite',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-derivable', 't-definie'] },
      enonce: 'Quelle est la limite de h(x) quand x → 0 ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'prolonger', contexte: 'h' } },
      retourJuste: 'Oui : h(x) = x + 2 pour x ≠ 0.',
      retourFaux: '$x^{2}$ + 2x = x(x + 2) : pour x ≠ 0, h(x) = x + 2 → 2.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-h',
      accompagnement: { nouveauxCas: ['v-parametre', 't-derivable'] },
      enonce: 'Pour quelles valeurs de m la fonction h est-elle continue en 0 ?',
      format: { kind: 'choix', choix: ['Seulement m = 2', 'Toutes les valeurs de m, car h(0) est défini', 'Seulement m = 0', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continuite-point', contexte: 'h' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'h est continue en 0 seulement si h(0) = m est égal à la limite, 2.',
    },

    // ─── Transferts ───
    {
      id: 't-definie',
      enonce: 'f(x) = 1 si x ≥ 0, et f(x) = −1 si x < 0. f est-elle continue en 0 ?',
      format: { kind: 'choix', choix: ['Non : la limite à gauche vaut −1 ≠ f(0)', 'Oui : f(0) = 1 existe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continuite-point', contexte: 'signe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['definie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f(0) = 1, mais à gauche f(x) = −1 : la courbe saute. Pas continue en 0.',
    },
    {
      id: 't-derivable',
      enonce: 'La fonction x ↦ |x − 3| en 3 est :',
      format: { kind: 'choix', choix: ['continue, mais pas dérivable', 'continue et dérivable'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'continue-derivable', contexte: 'abs-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['derivable'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Continue (pas de saut), mais pente −1 à gauche et +1 à droite : pas dérivable en 3.',
    },

    // ─── Sondes ───
    {
      id: 's-definie',
      enonce: 'Une fonction peut-elle être définie en a sans être continue en a ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'definie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : une fonction avec un saut en a.',
      retourFaux: 'Oui : une fonction « en escalier » est définie partout mais saute.',
    },
    {
      id: 's-derivable',
      enonce: 'Une fonction peut-elle être continue en a sans être dérivable en a ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'derivable', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : |x| en 0.',
      retourFaux: 'Oui : |x| est continue en 0 sans y être dérivable.',
    },
  ],
};
