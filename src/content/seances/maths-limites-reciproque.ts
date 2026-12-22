import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Fonction réciproque » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Le cours ne donne que le théorème de la bijection : la séance ajoute la
 * fonction réciproque f⁻¹ (f⁻¹(y) est l’unique x tel que f(x) = y), la symétrie des courbes par rapport à la droite
 * y = x, le même sens de variation, et le calcul de f⁻¹(y) ou d’une expression de f⁻¹. Cours à compléter (voir la
 * liste des relectures humaines).
 * Erreurs suivies : prendre f⁻¹ pour 1/f ; choisir une mauvaise symétrie (axe des abscisses au lieu de y = x).
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_RECIPROQUE: Seance = {
  id: 'seance-maths-limites-reciproque',
  titre: 'La fonction réciproque',
  subjectId: 'maths',
  objectif: 'Justifier qu’une fonction admet une réciproque, calculer f⁻¹(y) ou une expression de f⁻¹, et relier les courbes de f et de f⁻¹.',
  objectifs: [
    'Savoir quand une fonction a une réciproque (bijection).',
    'Calculer f⁻¹(y) et une expression de f⁻¹.',
    'Relier les courbes de f et de f⁻¹, et leurs variations.',
  ],
  chapterId: 'limites',
  notions: ['continuite'],
  competencyId: 'maths.limites.tvi',
  sousChapitre: 'maths/limites/fonction-reciproque',
  review: 'pending',
  variantes: {
    'q-bijection': ['v-bijection'],
    'q-symetrie': ['v-symetrie'],
    'q-inverse': ['v-inverse'],
    'q-sens': ['v-sens'],
    'q-valeur': ['v-valeur'],
    'q-expression': ['v-expression'],
    'q-pb-intervalle': ['v-pb-intervalle'],
    'q-pb-valeur': ['v-pb-valeur'],
  },
  limite: 'La dérivée de la fonction réciproque n’est pas traitée ici ; les réciproques étudiées s’expriment avec des fonctions usuelles.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-bijection' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-inverse' },
    { kind: 'question', id: 'q-valeur' },
    { kind: 'question', id: 'q-expression' },
    { kind: 'explication', id: 'e-courbe' },
    { kind: 'question', id: 'q-symetrie' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'question', id: 'q-pb-intervalle' },
    { kind: 'question', id: 'q-pb-valeur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'La fonction f', texte: 'f est définie sur [0 ; +∞[ par $f(x) = x^{2} + 1$. Elle est continue et strictement croissante sur [0 ; +∞[.' },
    { id: 'c-g', titre: 'La fonction g', texte: 'g est définie sur ℝ par $g(x) = x^{3} − 1$. Elle est continue et strictement croissante sur ℝ.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Remonter de y à x',
      approches: [
        {
          titre: 'La définition, pas à pas',
          texte: 'Une fonction f va de x vers y = f(x). La réciproque f⁻¹ fait le chemin inverse : de y, elle retrouve x.\n\nCe n’est possible que si chaque y a UN SEUL x. C’est le cas si f est continue et strictement monotone sur I : on dit que f réalise une BIJECTION de I sur J = f(I).\n\nAlors f⁻¹(f(x)) = x : f⁻¹ « défait » ce que fait f.',
        },
        {
          titre: 'Plus simplement',
          texte: 'f est une machine : on met x, il sort y. f⁻¹ est la machine qui fait marche arrière : on met y, il ressort x.\n\nPour que la marche arrière marche, chaque sortie y ne doit venir que d’une seule entrée x : c’est ce que garantit « strictement monotone ».',
        },
      ],
      exemple: { enonce: 'f(x) = 2x + 1. Calcule f⁻¹(7).', etapes: ['On cherche le x qui donne 7 : 2x + 1 = 7.', '2x = 6, donc x = 3.', 'f⁻¹(7) = 3. Vérification : f(3) = 7.'] },
    },
    {
      id: 'e-calcul',
      titre: 'Trouver l’expression de f⁻¹',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Pour f(x) = 3x − 6 :\n1. On écrit y = 3x − 6.\n2. On isole x : x = (y + 6)/3.\n3. On renomme la variable : f⁻¹(x) = (x + 6)/3.\n\nAttention : f⁻¹ n’est PAS 1/f. Pour f(x) = 2x + 1, f⁻¹(x) = (x − 1)/2, et non 1/(2x + 1).',
        },
        {
          titre: 'Plus simplement',
          texte: 'On « défait » les opérations dans l’ordre inverse. f fait « × 3 puis − 6 » ; f⁻¹ fait « + 6 puis ÷ 3 ».',
        },
      ],
      exemple: { enonce: 'f(x) = x³ + 1. Calcule f⁻¹(9).', etapes: ['On cherche x tel que x³ + 1 = 9.', 'x³ = 8.', 'x = 2, donc f⁻¹(9) = 2.'] },
    },
    {
      id: 'e-courbe',
      titre: 'Les deux courbes',
      approches: [
        {
          titre: 'Symétrie et variations',
          texte: 'Si le point (a ; b) est sur la courbe de f, alors b = f(a), donc a = f⁻¹(b) : le point (b ; a) est sur la courbe de f⁻¹. On échange x et y.\n\nDonc les deux courbes sont symétriques par rapport à la droite y = x.\n\nEt f⁻¹ a le même sens de variation que f : croissante si f l’est, décroissante si f l’est.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Échanger x et y, c’est faire un miroir par rapport à la diagonale y = x. Une courbe qui monte reste une courbe qui monte dans le miroir.',
        },
      ],
      exemple: { enonce: 'f(x) = x² + 1 sur [0 ; +∞[.', etapes: ['f(0) = 1 et f(x) → +∞ : f va de [0 ; +∞[ vers J = [1 ; +∞[.', 'y = x² + 1 avec x ≥ 0 donne x = √(y − 1).', 'f⁻¹(x) = √(x − 1) sur [1 ; +∞[, croissante comme f.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La démarche',
          texte: '1. f continue et strictement monotone sur I. 2. J = f(I) (limites ou valeurs aux bornes). 3. $f^{−1}$(y) : résoudre f(x) = y dans I.',
        },
        {
          titre: 'Les repères',
          texte: 'Courbes symétriques par rapport à y = x ; même sens de variation ; $f^{−1}$ n’est pas 1/f.',
        },
      ],
      exemple: { enonce: 'g(x) = $x^{3}$ − 1. $g^{−1}$(26) ?', etapes: ['On cherche x tel que $x^{3}$ − 1 = 26.', '$x^{3}$ = 27, x = 3.'] },
    },
    {
      id: 'x-inverse',
      titre: 'Réciproque et inverse',
      approches: [
        {
          titre: 'Deux notations proches',
          texte: '$f^{−1}$ désigne la RÉCIPROQUE : la fonction qui ramène f(x) à x. L’INVERSE du nombre f(x) s’écrit 1/f(x). Ce sont deux choses différentes.',
        },
        {
          titre: 'Le test',
          texte: 'Avec f(x) = x + 4 : la réciproque est x − 4, car (x + 4) − 4 = x. Avec 1/(x + 4), on ne retrouve pas x : f(1) = 5 et 1/5 ≠ 1.',
        },
      ],
      exemple: { enonce: 'f(x) = 4x. $f^{−1}$ ?', etapes: ['y = 4x donne x = y/4.', '$f^{−1}$(x) = x/4, et non 1/(4x).'] },
    },
    {
      id: 'x-symetrie',
      titre: 'Échanger abscisse et ordonnée',
      approches: [
        {
          titre: 'Le mécanisme',
          texte: '(a ; b) sur la courbe de f donne (b ; a) sur celle de $f^{−1}$ : on ÉCHANGE les coordonnées. Échanger x et y, c’est la symétrie par rapport à la droite y = x, pas par rapport à un axe.',
        },
        {
          titre: 'Contrôle',
          texte: 'La symétrie par rapport à l’axe des abscisses change (a ; b) en (a ; −b) : elle change le signe, elle n’échange rien.',
        },
      ],
      exemple: { enonce: 'A(2 ; 5) sur la courbe de f.', etapes: ['Le point (5 ; 2) est sur la courbe de $f^{−1}$.', 'Ainsi $f^{−1}$(5) = 2.'] },
    },
  ],

  hypotheses: [
    { id: 'inverse', erreurId: 'maths.limites.reciproque-inverse', libelle: 'tu as peut-être confondu la fonction réciproque avec l’inverse 1/f', sondes: ['s-inverse'], explication: 'x-inverse', transferts: ['t-inverse'] },
    { id: 'symetrie', erreurId: 'maths.limites.reciproque-symetrie', libelle: 'tu as peut-être choisi une symétrie par rapport à un axe au lieu de la droite y = x', sondes: ['s-symetrie'], explication: 'x-symetrie', transferts: ['t-symetrie'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-bijection',
      accompagnement: { nouveauxCas: ['v-inverse', 'v-bijection'] },
      enonce: 'Pour qu’une fonction f réalise une bijection de l’intervalle I sur f(I), il suffit que f soit :',
      format: { kind: 'choix', choix: ['continue et strictement monotone sur I', 'définie sur I', 'positive sur I', 'dérivable en un point de I'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'theoreme-bijection', contexte: 'enonce' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « définie sur I » : x² est définie sur ℝ, mais 4 a deux antécédents (2 et −2). On ne peut pas remonter.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « positive » : le signe ne compte pas. Ce qui compte, c’est que chaque y ait un seul x.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « dérivable en un point » : il faut une propriété sur tout l’intervalle, continue et strictement monotone.' },
      ],
      retourJuste: 'Oui : c’est le théorème de la bijection.',
      retourFaux: 'Théorème de la bijection : f continue et strictement monotone sur I réalise une bijection de I sur f(I).',
    },
    {
      id: 'q-inverse',
      accompagnement: { nouveauxCas: ['v-symetrie', 'v-inverse'] },
      enonce: 'f(x) = 2x + 1 sur ℝ. Quelle est sa fonction réciproque ?',
      format: { kind: 'choix', choix: ['x ↦ (x − 1)/2', 'x ↦ 1/(2x + 1)', 'x ↦ 2x − 1', 'x ↦ −2x − 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-reciproque', contexte: '2x+1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 1/(2x + 1) : c’est l’inverse du NOMBRE f(x), pas la réciproque. La réciproque défait f : « − 1 puis ÷ 2 ».' },
        { si: { choix: 2 }, texte: 'Tu as choisi 2x − 1 : vérifie. f(3) = 7, mais 2 × 7 − 1 = 13, pas 3.' },
        { si: { choix: 3 }, texte: 'Tu as choisi −2x − 1 : vérifie. f(3) = 7, mais −2 × 7 − 1 = −15, pas 3.' },
      ],
      retourJuste: 'Oui : f((x − 1)/2) = x − 1 + 1 = x.',
      retourFaux: 'y = 2x + 1 donne x = (y − 1)/2. 1/(2x + 1) est l’inverse du nombre f(x), pas la réciproque.',
    },
    {
      id: 'q-valeur',
      accompagnement: { nouveauxCas: ['v-symetrie', 'v-valeur'] },
      enonce: 'f(x) = $x^{3} + 1$ sur ℝ. Calcule $f^{−1}$(9).',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-reciproque', contexte: 'x3+1' } },
      diagnostics: [{ si: { valeur: '1/9' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : f(2) = 9.',
      retourFaux: 'On cherche x tel que $x^{3}$ + 1 = 9 : $x^{3}$ = 8, x = 2.',
    },
    {
      id: 'q-expression',
      accompagnement: { nouveauxCas: ['v-sens', 'v-expression'] },
      enonce: 'f(x) = 3x − 6 sur ℝ. Donne l’expression de $f^{−1}$(x).',
      format: { kind: 'expression', attendu: '(x+6)/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'expression-reciproque', contexte: '3x-6' } },
      diagnostics: [{ si: { valeur: '1/(3x-6)' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : f((x + 6)/3) = x.',
      retourFaux: 'y = 3x − 6 donne x = (y + 6)/3 : $f^{−1}$(x) = (x + 6)/3.',
    },
    {
      id: 'q-symetrie',
      accompagnement: { nouveauxCas: ['v-valeur', 'v-symetrie'] },
      enonce: 'Les courbes de f et de $f^{−1}$ dans un repère orthonormé sont symétriques par rapport :',
      format: { kind: 'choix', choix: ['à la droite y = x', 'à l’axe des abscisses', 'à l’axe des ordonnées', 'à l’origine'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'courbe-reciproque', contexte: 'symetrie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie'] }, { si: { choix: 2 }, hypotheses: ['symetrie'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi l’axe des abscisses : ce miroir change y en −y. Pour f⁻¹, on échange x et y : c’est le miroir y = x.' },
        { si: { choix: 2 }, texte: 'Tu as choisi l’axe des ordonnées : ce miroir change x en −x. Pour f⁻¹, on échange x et y.' },
        { si: { choix: 3 }, texte: 'Tu as choisi l’origine : ce serait (a ; b) → (−a ; −b). Pour f⁻¹, c’est (a ; b) → (b ; a).' },
      ],
      retourJuste: 'Oui : on échange abscisse et ordonnée.',
      retourFaux: '(a ; b) sur la courbe de f donne (b ; a) sur celle de $f^{−1}$ : c’est la symétrie par rapport à y = x.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-valeur', 'v-sens'] },
      enonce: 'f est continue et strictement croissante sur I. Sa réciproque $f^{−1}$ est, sur f(I) :',
      format: { kind: 'choix', choix: ['strictement croissante', 'strictement décroissante', 'constante', 'de sens inconnu'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens-reciproque', contexte: 'croissante' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « décroissante » : le miroir y = x garde le sens. Si x grandit, f(x) grandit, et inversement.' },
        { si: { choix: 2 }, texte: 'Tu as répondu « constante » : une fonction constante n’a pas de réciproque.' },
        { si: { choix: 3 }, texte: 'Tu as répondu « inconnu » : on le connaît, c’est le même sens que f.' },
      ],
      retourJuste: 'Oui : même sens de variation.',
      retourFaux: 'Si f est croissante, quand y augmente, son antécédent x augmente aussi : $f^{−1}$ est strictement croissante.',
    },
    {
      id: 'q-pb-intervalle',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-expression', 'v-pb-intervalle'] },
      enonce: 'f réalise une bijection de [0 ; +∞[ sur quel intervalle ?',
      format: { kind: 'choix', choix: ['[1 ; +∞[', '[0 ; +∞[', 'ℝ', ']1 ; +∞['], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'intervalle-image', contexte: 'f' } },
      retourJuste: 'Oui : f(0) = 1 et f(x) → +∞.',
      retourFaux: 'f est croissante, f(0) = 1 (atteint) et f(x) → +∞ en +∞ : f([0 ; +∞[) = [1 ; +∞[.',
    },
    {
      id: 'q-pb-valeur',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-symetrie', 't-inverse'] },
      enonce: 'Calcule $f^{−1}$(10).',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-reciproque', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '1/10' }, hypotheses: ['inverse'] }, { si: { valeur: '-3' }, hypotheses: ['symetrie'] }],
      retourJuste: 'Oui : f(3) = 10, et 3 ≥ 0.',
      retourFaux: '$x^{2}$ + 1 = 10 avec x ≥ 0 : $x^{2}$ = 9, x = 3 (−3 n’est pas dans [0 ; +∞[).',
    },

    // ─── Variantes ───
    {
      id: 'v-bijection',
      accompagnement: { nouveauxCas: ['v-inverse', 't-symetrie'] },
      enonce: 'f est continue et strictement décroissante sur [0 ; 2], f(0) = 5 et f(2) = 1. L’équation f(x) = 3 a :',
      format: { kind: 'choix', choix: ['une solution unique dans [0 ; 2]', 'au moins deux solutions', 'aucune solution', 'une infinité de solutions'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'theoreme-bijection', contexte: 'application' } },
      retourJuste: 'Oui : 3 est dans f([0 ; 2]) = [1 ; 5].',
      retourFaux: 'f réalise une bijection de [0 ; 2] sur [1 ; 5], et 3 ∈ [1 ; 5] : une solution unique.',
    },
    {
      id: 'v-symetrie',
      accompagnement: { nouveauxCas: ['v-valeur', 't-inverse'] },
      enonce: 'Le point A(2 ; 5) est sur la courbe de f. Quel point est sur la courbe de $f^{−1}$ ?',
      format: { kind: 'choix', choix: ['(5 ; 2)', '(2 ; −5)', '(−2 ; 5)', '(2 ; 1/5)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'courbe-reciproque', contexte: 'point' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie'] }, { si: { choix: 2 }, hypotheses: ['symetrie'] }, { si: { choix: 3 }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : f(2) = 5 donne $f^{−1}$(5) = 2.',
      retourFaux: 'f(2) = 5 signifie $f^{−1}$(5) = 2 : le point (5 ; 2). On échange les coordonnées.',
    },
    {
      id: 'v-inverse',
      accompagnement: { nouveauxCas: ['v-symetrie', 't-symetrie'] },
      enonce: 'f(x) = x + 4 sur ℝ. Quelle est sa fonction réciproque ?',
      format: { kind: 'choix', choix: ['x ↦ x − 4', 'x ↦ 1/(x + 4)', 'x ↦ −x − 4', 'x ↦ 4 − x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-reciproque', contexte: 'x+4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y = x + 4 donne x = y − 4 : la réciproque est x ↦ x − 4.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-valeur', 't-symetrie'] },
      enonce: 'f est continue et strictement décroissante sur I. Sa réciproque $f^{−1}$ est, sur f(I) :',
      format: { kind: 'choix', choix: ['strictement décroissante', 'strictement croissante', 'constante', 'de sens inconnu'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'sens-reciproque', contexte: 'decroissante' } },
      retourJuste: 'Oui.',
      retourFaux: 'Même sens de variation : $f^{−1}$ est strictement décroissante.',
    },
    {
      id: 'v-valeur',
      accompagnement: { nouveauxCas: ['v-symetrie', 't-inverse'] },
      enonce: 'f(x) = $2x^{3} − 3$ sur ℝ. Calcule $f^{−1}$(13).',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-reciproque', contexte: '2x3-3' } },
      diagnostics: [{ si: { valeur: '1/13' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : f(2) = 16 − 3 = 13.',
      retourFaux: '$2x^{3}$ − 3 = 13 : $x^{3}$ = 8, x = 2.',
    },
    {
      id: 'v-expression',
      accompagnement: { nouveauxCas: ['v-sens', 't-symetrie'] },
      enonce: 'f(x) = (x − 2)/5 sur ℝ. Donne l’expression de $f^{−1}$(x).',
      format: { kind: 'expression', attendu: '5x+2' },
      evaluation: { niveau: 'application', situation: { capacite: 'expression-reciproque', contexte: '(x-2)/5' } },
      diagnostics: [{ si: { valeur: '5/(x-2)' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y = (x − 2)/5 donne x = 5y + 2 : $f^{−1}$(x) = 5x + 2.',
    },
    {
      id: 'v-pb-intervalle',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-expression', 't-symetrie'] },
      enonce: 'g réalise une bijection de ℝ sur quel intervalle ?',
      format: { kind: 'choix', choix: ['ℝ', ']−1 ; +∞[', '[0 ; +∞[', ']−∞ ; −1]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'intervalle-image', contexte: 'g' } },
      retourJuste: 'Oui : g(x) → −∞ en −∞ et +∞ en +∞.',
      retourFaux: 'g est croissante, g(x) → −∞ en −∞ et → +∞ en +∞ : g(ℝ) = ℝ.',
    },
    {
      id: 'v-pb-valeur',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-symetrie', 't-inverse'] },
      enonce: 'Calcule $g^{−1}$(26).',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-reciproque', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '1/26' }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui : 27 − 1 = 26.',
      retourFaux: '$x^{3}$ − 1 = 26 : $x^{3}$ = 27, x = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-inverse',
      enonce: 'f(x) = 4x sur ℝ. Quelle est sa fonction réciproque ?',
      format: { kind: 'choix', choix: ['x ↦ x/4', 'x ↦ 1/(4x)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-reciproque', contexte: '4x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'y = 4x donne x = y/4. 1/(4x) est l’inverse du nombre, pas la réciproque.',
    },
    {
      id: 't-symetrie',
      enonce: 'Le point (1 ; 3) est sur la courbe de f. Quel point est sur la courbe de $f^{−1}$ ?',
      format: { kind: 'choix', choix: ['(3 ; 1)', '(1 ; −3)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'courbe-reciproque', contexte: 'point-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['symetrie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On échange les coordonnées : (3 ; 1).',
    },

    // ─── Sondes ───
    {
      id: 's-inverse',
      enonce: 'f(x) = x + 4 et f(1) = 5. La réciproque doit ramener 5 à 1. Est-ce le cas de x ↦ 1/(x + 4) ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 1/(5 + 4) = 1/9 ≠ 1.',
      retourFaux: '1/(5 + 4) = 1/9, pas 1.',
    },
    {
      id: 's-symetrie',
      enonce: 'La symétrie par rapport à la droite y = x transforme (2 ; 5) en :',
      format: { kind: 'choix', choix: ['(5 ; 2)', '(2 ; −5)'], bonne: 0 },
      sonde: { hypothese: 'symetrie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle échange les coordonnées.',
      retourFaux: 'Elle échange les coordonnées : (5 ; 2).',
    },
  ],
};
