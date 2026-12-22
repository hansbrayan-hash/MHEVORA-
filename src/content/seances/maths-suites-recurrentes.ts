import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Suites, sous-chapitre « Suites uₙ₊₁ = f(uₙ) » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Calcul des termes, intervalle stable, sens de variation (f croissante ET
 * comparaison de u₀ et u₁), théorème du point fixe et choix de la bonne solution.
 * Erreurs suivies : garder une solution de ℓ = f(ℓ) incompatible avec la suite ; croire que la suite a le sens de f.
 * Vérifications : src/tutor/suites.test.ts.
 */

export const SEANCE_MATHS_SUITES_RECURRENTES: Seance = {
  id: 'seance-maths-suites-recurrentes',
  titre: 'Étudier une suite définie par une fonction',
  subjectId: 'maths',
  objectif: 'Étudier une suite uₙ₊₁ = f(uₙ) : termes, intervalle stable, sens de variation, convergence et limite.',
  objectifs: [
    'Calculer les termes d’une suite uₙ₊₁ = f(uₙ).',
    'Suivre la méthode : intervalle stable, sens, convergence.',
    'Trouver la limite avec ℓ = f(ℓ), en gardant la bonne solution.',
  ],
  chapterId: 'suites',
  notions: ['limite-suite'],
  competencyId: 'maths.suites.limite',
  sousChapitre: 'maths/suites/suites-recurrentes-un1-f-un',
  review: 'pending',
  variantes: {
    'q-fixe-thm': ['v-fixe-thm'],
    'q-methode': ['v-methode'],
    'q-calcul-termes': ['v-calcul-termes'],
    'q-sens': ['v-sens'],
    'q-pb-u1': ['v-pb-u1'],
    'q-pb-sens': ['v-pb-sens'],
    'q-pb-intervalle': ['v-pb-intervalle'],
    'q-pb-candidats': ['v-pb-candidats'],
  },
  limite: 'Les récurrences (termes dans I, monotonie) se rédigent sur papier : ici on vérifie chaque étape.',

  deroule: [
    { kind: 'explication', id: 'e-etude' },
    { kind: 'question', id: 'q-calcul-termes' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-sens' },
    { kind: 'explication', id: 'e-point-fixe' },
    { kind: 'question', id: 'q-fixe-thm' },
    { kind: 'question', id: 'q-pb-u1' },
    { kind: 'question', id: 'q-pb-intervalle' },
    { kind: 'question', id: 'q-pb-sens' },
    { kind: 'question', id: 'q-pb-candidats' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-u', titre: 'Une suite croissante', texte: '$u_{0} = 1$ et $u_{n+1} = \\sqrt{u_{n} + 6}$, soit $u_{n+1} = f(u_{n})$ avec f(x) = $\\sqrt{x + 6}$, croissante sur [0 ; 3].' },
    { id: 'c-v', titre: 'Une suite décroissante', texte: '$v_{0} = 5$ et $v_{n+1} = \\sqrt{2v_{n} + 3}$, soit $v_{n+1} = g(v_{n})$ avec g(x) = $\\sqrt{2x + 3}$, croissante sur [3 ; 5].' },
  ],

  explications: [
    {
      id: 'e-etude',
      titre: 'Étudier une suite uₙ₊₁ = f(uₙ)',
      approches: [
        {
          titre: 'La méthode en 5 étapes',
          texte: '1. Trouver un intervalle I stable : f(I) ⊂ I (f envoie I dans I).\n2. Par récurrence : tous les termes sont dans I.\n3. Sens : si f est croissante sur I, la suite est monotone. Son sens se lit en comparant u₀ et u₁ (u₀ ≤ u₁ : elle croît ; u₀ ≥ u₁ : elle décroît).\n4. Monotone et bornée : elle converge.\n5. Limite : résoudre ℓ = f(ℓ) dans I.\n\nPiège : le sens ne vient pas de f seule. La même fonction croissante donne une suite croissante ou décroissante selon le point de départ.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On calcule les termes en appliquant f encore et encore. Pour savoir si ça monte ou descend, on regarde le premier pas : de u₀ à u₁. Si f est croissante, la suite garde ce sens.',
        },
      ],
      exemple: { enonce: '$u_{0}$ = 2, $u_{n+1} = u_{n}^{2} − 1$ : calcule u₁ et u₂.', etapes: ['On remplace uₙ par u₀ = 2 : u₁ = 2² − 1 = 3.', 'On recommence avec u₁ = 3 : u₂ = 3² − 1 = 8.', 'Chaque terme se calcule à partir du précédent.'] },
    },
    {
      id: 'e-point-fixe',
      titre: 'Le théorème du point fixe',
      approches: [
        {
          titre: 'L’énoncé, et le tri des solutions',
          texte: 'Si $u_{n+1} = f(u_{n})$, si (uₙ) converge vers ℓ et si f est continue en ℓ, alors ℓ = f(ℓ).\n\nPourquoi : quand n est grand, uₙ et uₙ₊₁ sont tous deux proches de ℓ, et uₙ₊₁ = f(uₙ) devient ℓ = f(ℓ).\n\nL’équation peut avoir plusieurs solutions : on garde celle qui est compatible avec la suite, dans l’intervalle I où restent les termes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'À la limite, la suite ne bouge plus : appliquer f ne change rien. On cherche donc le nombre que f laisse sur place.',
        },
      ],
      exemple: { enonce: '$u_{0}$ = 1, $u_{n+1} = \\sqrt{u_{n} + 6}$ : étude complète.', etapes: ['Intervalle : f([0 ; 3]) = [$\\sqrt{6}$ ; 3] ⊂ [0 ; 3], stable.', 'Sens : u₀ = 1 < u₁ = $\\sqrt{7}$ ≈ 2,65 et f croissante : la suite croît.', 'Croissante, majorée par 3 : elle converge.', 'ℓ = $\\sqrt{ℓ + 6}$ donne ℓ² − ℓ − 6 = 0 : ℓ = 3 ou −2. Les termes sont dans [0 ; 3] : ℓ = 3.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les étapes',
          texte: 'Intervalle stable, termes dans I, sens par $u_{0}$ et $u_{1}$ (f croissante), convergence par la limite monotone, puis ℓ = f(ℓ).',
        },
        {
          titre: 'Les deux pièges',
          texte: 'Le sens de la suite n’est pas celui de f. Toutes les solutions de ℓ = f(ℓ) ne conviennent pas.',
        },
      ],
      exemple: { enonce: '$v_{0}$ = 5, $v_{n+1} = \\sqrt{2v_{n} + 3}$.', etapes: ['$v_{1}$ = $\\sqrt{13}$ < 5 : décroissante.', '$ℓ^{2}$ − 2ℓ − 3 = 0 : ℓ = 3 (−1 exclu).'] },
    },
    {
      id: 'x-tri',
      titre: 'Choisir la bonne solution',
      approches: [
        {
          titre: 'Pourquoi trier',
          texte: 'ℓ = f(ℓ) est une condition NÉCESSAIRE : la limite est parmi les solutions, mais toutes ne sont pas la limite.\n\nSi tous les termes sont dans [0 ; 3], la limite aussi : −2 est exclu, il reste 3.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Après avoir résolu ℓ = f(ℓ), confronter chaque solution à l’intervalle I (ou au signe des termes).',
        },
      ],
      exemple: { enonce: '$ℓ^{2}$ = ℓ + 2, termes positifs.', etapes: ['ℓ = 2 ou ℓ = −1.', 'ℓ ≥ 0 : ℓ = 2.'] },
    },
    {
      id: 'x-sens',
      titre: 'Le sens de la suite n’est pas celui de f',
      approches: [
        {
          titre: 'Un exemple',
          texte: 'f(x) = $\\sqrt{x + 6}$ est croissante. Avec $u_{0}$ = 1, la suite croît vers 3. Avec $u_{0}$ = 10, $u_{1}$ = 4 < 10 : la suite décroît vers 3.\n\nMême f croissante, deux sens différents.',
        },
        {
          titre: 'La règle',
          texte: 'f croissante sur I assure que la suite est monotone. Le sens se lit sur $u_{0}$ et $u_{1}$, puis se propage par récurrence.',
        },
      ],
      exemple: { enonce: 'f croissante, $u_{0}$ = 4, $u_{1}$ = 3.', etapes: ['$u_{1}$ < $u_{0}$.', 'La suite est décroissante.'] },
    },
  ],

  hypotheses: [
    { id: 'tri', erreurId: 'maths.suites.point-fixe-non-trie', libelle: 'tu as peut-être gardé une valeur limite incompatible avec les termes de la suite', sondes: ['s-tri'], explication: 'x-tri', transferts: ['t-tri'] },
    { id: 'sens', erreurId: 'maths.suites.sens-de-f', libelle: 'tu as peut-être cru que la suite a toujours le même sens de variation que la fonction f', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-sens'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-calcul-termes',
      accompagnement: { nouveauxCas: ['v-methode', 'v-calcul-termes'] },
      enonce: '$u_{0}$ = 2 et $u_{n+1} = u_{n}^{2} − 1$. Calcule $u_{2}$.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-termes', contexte: 'carre-moins-1' } },
      retourJuste: 'Oui : $u_{1}$ = 3, $u_{2}$ = 8.',
      retourFaux: '$u_{1}$ = $2^{2}$ − 1 = 3, puis $u_{2}$ = $3^{2}$ − 1 = 8.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-calcul-termes', 'v-methode'] },
      enonce: 'Remets dans l’ordre les étapes de l’étude d’une suite $u_{n+1} = f(u_{n})$.',
      format: { kind: 'ordre', etapes: ['Trouver un intervalle I stable par f', 'Montrer que tous les termes sont dans I', 'Étudier le sens de variation de la suite', 'Conclure à la convergence', 'Résoudre ℓ = f(ℓ) dans I'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'methode', contexte: 'etude-complete' } },
      retourJuste: 'Oui.',
      retourFaux: 'Intervalle stable, termes dans I, sens, convergence, puis valeur de la limite.',
    },
    {
      id: 'q-sens',
      accompagnement: { nouveauxCas: ['v-calcul-termes', 'v-sens'] },
      enonce: 'f est croissante sur I et tous les termes de la suite $u_{n+1} = f(u_{n})$ sont dans I. Peut-on en déduire que la suite est croissante ?',
      format: { kind: 'choix', choix: ['Non : il faut aussi comparer $u_{0}$ et $u_{1}$', 'Oui : elle a le sens de f'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-suite', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « elle a le sens de f » : f croissante dit seulement que la suite est monotone. Le sens dépend de u₀ et u₁.' },
      ],
      retourJuste: 'Oui : la suite est monotone, son sens dépend du départ.',
      retourFaux: 'La suite est monotone, mais croissante seulement si $u_{0} ≤ u_{1}$.',
    },
    {
      id: 'q-fixe-thm',
      accompagnement: { nouveauxCas: ['v-sens', 'v-fixe-thm'] },
      enonce: 'Si $u_{n+1} = f(u_{n})$, si (uₙ) converge vers ℓ et si f est continue en ℓ, alors :',
      format: { kind: 'choix', choix: ['ℓ = f(ℓ)', 'f(ℓ) = 0', 'ℓ = f($u_{0}$)', 'f′(ℓ) = 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'point-fixe', contexte: 'enonce' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi f(ℓ) = 0 : on ne cherche pas où f s’annule, mais le nombre que f laisse sur place.' },
        { si: { choix: 2 }, texte: 'Tu as choisi f(u₀) : c’est u₁. La limite ne dépend pas de ce seul calcul.' },
        { si: { choix: 3 }, texte: 'Tu as choisi f′(ℓ) = 0 : on cherche un point fixe, pas un extremum.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'En passant à la limite dans $u_{n+1} = f(u_{n})$ : ℓ = f(ℓ).',
    },
    {
      id: 'q-pb-u1',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 'v-pb-u1'] },
      enonce: 'Calcule la valeur exacte de $u_{1}$.',
      format: { kind: 'expression', attendu: 'sqrt(7)' },
      evaluation: { niveau: 'application', situation: { capacite: 'premier-terme', contexte: 'u' } },
      aide: 'Écris par exemple sqrt(5) ou √5.',
      retourJuste: 'Oui : $\\sqrt{1 + 6}$.',
      retourFaux: '$u_{1}$ = f($u_{0}$) = $\\sqrt{1 + 6}$ = $\\sqrt{7}$.',
    },
    {
      id: 'q-pb-intervalle',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 'v-pb-intervalle'] },
      enonce: 'f étant croissante, f([0 ; 3]) est égal à :',
      format: { kind: 'choix', choix: ['[$\\sqrt{6}$ ; 3]', '[0 ; 3]', '[6 ; 9]', '[$\\sqrt{6}$ ; +∞['], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'intervalle-stable', contexte: 'u' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as recopié [0 ; 3] : on calcule f(0) = √6 et f(3) = 3, donc f([0 ; 3]) = [√6 ; 3].' },
        { si: { choix: 2 }, texte: 'Tu as calculé 0 + 6 et 3 + 6 sans la racine : f(x) = √(x + 6).' },
        { si: { choix: 3 }, texte: 'f est croissante et f(3) = 3 : l’image s’arrête à 3.' },
      ],
      retourJuste: 'Oui : inclus dans [0 ; 3], qui est stable.',
      retourFaux: 'f(0) = $\\sqrt{6}$ et f(3) = 3 : f([0 ; 3]) = [$\\sqrt{6}$ ; 3] ⊂ [0 ; 3].',
    },
    {
      id: 'q-pb-sens',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 't-sens'] },
      enonce: 'Sachant $u_{0}$ = 1 et $u_{1}$ = $\\sqrt{7}$ ≈ 2,65, la suite (uₙ) est :',
      format: { kind: 'choix', choix: ['croissante', 'décroissante', 'non monotone'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-suite', contexte: 'u' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu décroissante : u₁ ≈ 2,65 > u₀ = 1, le premier pas monte, et f croissante garde ce sens.' },
        { si: { choix: 2 }, texte: 'f est croissante sur l’intervalle stable : la suite est monotone. Comme u₀ < u₁, elle croît.' },
      ],
      retourJuste: 'Oui : f croissante et $u_{0} < u_{1}$.',
      retourFaux: 'f est croissante et $u_{0}$ < $u_{1}$ : par récurrence $u_{n} ≤ u_{n+1}$, la suite croît.',
    },
    {
      id: 'q-pb-candidats',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-pb-intervalle', 't-tri'] },
      enonce: 'ℓ = $\\sqrt{ℓ + 6}$ conduit à $ℓ^{2} − ℓ − 6 = 0$, de racines 3 et −2. Quelle est la limite de (uₙ) ?',
      format: { kind: 'choix', choix: ['3', '−2', '3 ou −2', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-limite', contexte: 'u' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tri'] }, { si: { choix: 2 }, hypotheses: ['tri'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi −2 : tous les termes sont dans [0 ; 3], ils sont positifs. La limite ne peut pas être négative.' },
        { si: { choix: 2 }, texte: 'Une suite convergente n’a qu’UNE limite. On élimine −2, car les termes sont positifs.' },
        { si: { choix: 3 }, texte: 'On peut savoir : les termes sont dans [0 ; 3], donc ℓ ≥ 0 et ℓ = 3.' },
      ],
      retourJuste: 'Oui : les termes sont dans [0 ; 3].',
      retourFaux: 'Les termes restent dans [0 ; 3], donc ℓ ≥ 0 : ℓ = 3. −2 est exclu.',
    },

    // ─── Variantes ───
    {
      id: 'v-calcul-termes',
      accompagnement: { nouveauxCas: ['v-methode', 't-tri'] },
      enonce: '$u_{0}$ = 3 et $u_{n+1} = \\frac{1}{u_{n} − 1}$. Calcule $u_{2}$.',
      format: { kind: 'nombre', attendu: '-2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calcul-termes', contexte: 'inverse' } },
      retourJuste: 'Oui : $u_{1}$ = 1/2, $u_{2}$ = −2.',
      retourFaux: '$u_{1}$ = $\\frac{1}{3 − 1}$ = 0,5, puis $u_{2}$ = $\\frac{1}{0,5 − 1}$ = −2.',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-calcul-termes', 't-sens'] },
      enonce: 'Une fois la convergence prouvée, remets dans l’ordre les étapes pour trouver la limite.',
      format: { kind: 'ordre', etapes: ['Écrire ℓ = f(ℓ)', 'Résoudre cette équation', 'Écarter les solutions hors de l’intervalle I', 'Conclure'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'methode', contexte: 'limite' } },
      retourJuste: 'Oui.',
      retourFaux: 'Équation, résolution, tri par l’intervalle, conclusion.',
    },
    {
      id: 'v-sens',
      accompagnement: { nouveauxCas: ['v-calcul-termes', 't-tri'] },
      enonce: 'f est croissante sur I. On a $u_{0}$ = 4 et $u_{1}$ = 3. La suite $u_{n+1} = f(u_{n})$ est :',
      format: { kind: 'choix', choix: ['décroissante', 'croissante, comme f'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-suite', contexte: 'depart-haut' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : $u_{1}$ < $u_{0}$.',
      retourFaux: '$u_{1}$ < $u_{0}$ et f croissante : $u_{n+1} ≤ u_{n}$ pour tout n.',
    },
    {
      id: 'v-fixe-thm',
      accompagnement: { nouveauxCas: ['v-sens', 't-tri'] },
      enonce: 'La suite $u_{n+1} = 0,5u_{n} + 3$ converge vers ℓ. Alors :',
      format: { kind: 'choix', choix: ['ℓ = 0,5ℓ + 3', 'ℓ = 3', 'ℓ = 0,5$u_{0}$ + 3', 'ℓ = 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'point-fixe', contexte: 'affine' } },
      retourJuste: 'Oui : ℓ = 6.',
      retourFaux: 'f(x) = 0,5x + 3 est continue : ℓ = 0,5ℓ + 3, d’où ℓ = 6.',
    },
    {
      id: 'v-pb-u1',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 't-sens'] },
      enonce: 'Calcule la valeur exacte de $v_{1}$.',
      format: { kind: 'expression', attendu: 'sqrt(13)' },
      evaluation: { niveau: 'application', situation: { capacite: 'premier-terme', contexte: 'v' } },
      aide: 'Écris par exemple sqrt(5) ou √5.',
      retourJuste: 'Oui.',
      retourFaux: '$v_{1}$ = $\\sqrt{2 × 5 + 3}$ = $\\sqrt{13}$.',
    },
    {
      id: 'v-pb-intervalle',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 't-tri'] },
      enonce: 'g étant croissante, g([3 ; 5]) est égal à :',
      format: { kind: 'choix', choix: ['[3 ; $\\sqrt{13}$]', '[3 ; 5]', '[9 ; 13]', '[$\\sqrt{13}$ ; 5]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'intervalle-stable', contexte: 'v' } },
      retourJuste: 'Oui : inclus dans [3 ; 5].',
      retourFaux: 'g(3) = 3 et g(5) = $\\sqrt{13}$ ≈ 3,6 : g([3 ; 5]) = [3 ; $\\sqrt{13}$] ⊂ [3 ; 5].',
    },
    {
      id: 'v-pb-sens',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-fixe-thm', 't-tri'] },
      enonce: 'Sachant $v_{0}$ = 5 et $v_{1}$ = $\\sqrt{13}$ ≈ 3,61, la suite (vₙ) est :',
      format: { kind: 'choix', choix: ['décroissante', 'croissante', 'non monotone'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'sens-suite', contexte: 'v' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui : $v_{1}$ < $v_{0}$.',
      retourFaux: 'g est croissante mais $v_{1}$ < $v_{0}$ : la suite décroît.',
    },
    {
      id: 'v-pb-candidats',
      contexte: 'c-v',
      accompagnement: { nouveauxCas: ['v-pb-intervalle', 't-sens'] },
      enonce: 'ℓ = $\\sqrt{2ℓ + 3}$ conduit à $ℓ^{2} − 2ℓ − 3 = 0$, de racines 3 et −1. Quelle est la limite de (vₙ) ?',
      format: { kind: 'choix', choix: ['3', '−1', '3 ou −1', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-limite', contexte: 'v' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tri'] }, { si: { choix: 2 }, hypotheses: ['tri'] }],
      retourJuste: 'Oui : les termes sont dans [3 ; 5].',
      retourFaux: 'Les termes restent dans [3 ; 5] : ℓ = 3.',
    },

    // ─── Transferts ───
    {
      id: 't-tri',
      enonce: 'Une suite à termes positifs converge vers ℓ, avec $ℓ^{2}$ = ℓ + 2 (racines 2 et −1). Que vaut ℓ ?',
      format: { kind: 'choix', choix: ['2', '2 ou −1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-limite', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tri'] }],
      retourJuste: 'Oui : ℓ ≥ 0.',
      retourFaux: 'Des termes positifs ont une limite positive : ℓ = 2.',
    },
    {
      id: 't-sens',
      enonce: 'f est croissante, $u_{0}$ = 10 et $u_{1}$ = 4. La suite $u_{n+1} = f(u_{n})$ est :',
      format: { kind: 'choix', choix: ['décroissante', 'croissante, car f est croissante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-suite', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens'] }],
      retourJuste: 'Oui.',
      retourFaux: '$u_{1}$ < $u_{0}$ : décroissante.',
    },

    // ─── Sondes ───
    {
      id: 's-tri',
      enonce: 'Une suite dont tous les termes sont positifs peut-elle tendre vers −2 ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'tri', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la limite est positive.',
      retourFaux: 'Non : sa limite est positive ou nulle.',
    },
    {
      id: 's-sens',
      enonce: 'f est croissante. Le sens de variation de la suite $u_{n+1} = f(u_{n})$ dépend :',
      format: { kind: 'choix', choix: ['de la comparaison entre $u_{0}$ et $u_{1}$', 'de f seulement'], bonne: 0 },
      sonde: { hypothese: 'sens', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il dépend de la comparaison entre $u_{0}$ et $u_{1}$.',
    },
  ],
};
