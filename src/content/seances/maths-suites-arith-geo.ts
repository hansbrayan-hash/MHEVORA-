import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Suites, sous-chapitre « Suites arithmétiques, géométriques et arithmético-géométriques »
 * (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Termes généraux, sommes de termes consécutifs, notation uₙ₊₁,
 * suites arithmético-géométriques par la suite auxiliaire vₙ = uₙ − ℓ.
 * Erreurs suivies : uₙ₊₁ confondu avec uₙ + 1 (erreur existante maths.suites.notation-indice, complétée) ;
 * nombre de termes d’une somme mal compté.
 * Vérifications : src/tutor/suites.test.ts.
 */

export const SEANCE_MATHS_SUITES_ARITH_GEO: Seance = {
  id: 'seance-maths-suites-arith-geo',
  titre: 'Suites arithmétiques, géométriques et arithmético-géométriques',
  subjectId: 'maths',
  objectif: 'Calculer termes et sommes des suites arithmétiques et géométriques, et ramener une suite arithmético-géométrique à une suite géométrique.',
  objectifs: [
    'Connaître le terme général d’une suite arithmétique ou géométrique.',
    'Compter les termes et calculer une somme.',
    'Ramener une suite arithmético-géométrique à une suite géométrique.',
  ],
  chapterId: 'suites',
  notions: ['suites-arith-geo'],
  competencyId: 'maths.suites.limite',
  sousChapitre: 'maths/suites/suites-arith-geo-arithmetico-geo',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-geo': ['v-geo'],
    'q-indice': ['v-indice'],
    'q-termes': ['v-termes'],
    'q-somme': ['v-somme'],
    'q-somme-geo': ['v-somme-geo'],
    'q-pb-point-fixe': ['v-pb-point-fixe'],
    'q-pb-raison': ['v-pb-raison'],
    'q-pb-terme': ['v-pb-terme'],
  },
  limite: 'Les démonstrations (« montrer que (vₙ) est géométrique ») se rédigent sur papier : ici on vérifie chaque résultat.',

  deroule: [
    { kind: 'explication', id: 'e-ag' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-indice' },
    { kind: 'explication', id: 'e-sommes' },
    { kind: 'question', id: 'q-termes' },
    { kind: 'question', id: 'q-geo' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-somme-geo' },
    { kind: 'explication', id: 'e-arith-geo' },
    { kind: 'question', id: 'q-pb-point-fixe' },
    { kind: 'question', id: 'q-pb-raison' },
    { kind: 'question', id: 'q-pb-terme' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-ag', titre: 'Une suite arithmético-géométrique', texte: 'La suite (uₙ) est définie par $u_{0} = 5$ et, pour tout entier n, $u_{n+1} = 0,5u_{n} + 2$.' },
    { id: 'c-ag2', titre: 'Une autre suite arithmético-géométrique', texte: 'La suite (uₙ) est définie par $u_{0} = 1$ et, pour tout entier n, $u_{n+1} = 3u_{n} − 4$.' },
  ],

  explications: [
    {
      id: 'e-ag',
      titre: 'Suites arithmétiques et géométriques',
      approches: [
        {
          titre: 'Les deux termes généraux',
          texte: 'Arithmétique de raison r : on AJOUTE r à chaque pas.\n$u_{n+1} = u_{n} + r$, et $u_{n} = u_{0} + nr$ (n pas de r depuis u₀).\n\nGéométrique de raison q : on MULTIPLIE par q à chaque pas.\n$u_{n+1} = qu_{n}$, et $u_{n} = u_{0}q^{n}$.\n\nNotation : $u_{n+1}$ est le terme de RANG n + 1. On remplace n par n + 1 dans la formule : ce n’est pas $u_{n} + 1$.\nPour $u_{n} = 2n^{2} + 1$ : $u_{n+1} = 2(n + 1)^{2} + 1$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Arithmétique : un escalier, on monte de r à chaque marche. Géométrique : on multiplie, comme un capital qui gagne un pourcentage chaque année.',
        },
      ],
      exemple: { enonce: 'u₀ = 3 et raison 2 : calcule u₁₀ dans les deux cas.', etapes: ['Arithmétique : u₁₀ = 3 + 10 × 2 = 23.', 'Géométrique : u₁₀ = 3 × $2^{10}$ = 3 × 1024 = 3072.', 'Même départ, même raison, mais multiplier fait grandir bien plus vite.'] },
    },
    {
      id: 'e-sommes',
      titre: 'Compter les termes, puis sommer',
      approches: [
        {
          titre: 'Les deux formules de somme',
          texte: 'D’abord compter : de $u_{p}$ à $u_{n}$, il y a n − p + 1 termes. De u₀ à u₃₀ : 31 termes (on compte le 0).\n\nArithmétique : S = (nombre de termes) × $\\frac{\\text{premier} + \\text{dernier}}{2}$.\n\nGéométrique (q ≠ 1) : S = premier × $\\frac{1 − q^{N}}{1 − q}$, avec N le nombre de termes.\nPar exemple 1 + q + … + $q^{n}$ a n + 1 termes : $\\frac{1 − q^{n+1}}{1 − q}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour une somme arithmétique : on fait la moyenne du premier et du dernier, et on multiplie par le nombre de termes. Le piège commun aux deux : bien compter les termes.',
        },
      ],
      exemple: { enonce: 'uₙ = 2n + 5. Calcule u₀ + u₁ + … + u₃₀.', etapes: ['Nombre de termes : 30 − 0 + 1 = 31.', 'Premier : u₀ = 5 ; dernier : u₃₀ = 65.', 'S = 31 × (5 + 65)/2 = 31 × 35 = 1085.'] },
    },
    {
      id: 'e-arith-geo',
      titre: 'Suites arithmético-géométriques',
      approches: [
        {
          titre: 'La méthode, et pourquoi',
          texte: 'Pour $u_{n+1} = au_{n} + b$ avec a ≠ 1 :\n1. Chercher ℓ tel que ℓ = aℓ + b (le « point fixe »).\n2. Poser $v_{n} = u_{n} − ℓ$. Alors (vₙ) est géométrique de raison a.\n3. $v_{n} = v_{0}a^{n}$, puis $u_{n} = ℓ + v_{0}a^{n}$.\n\nPourquoi : $u_{n+1} − ℓ$ = $au_{n} + b − (aℓ + b)$ = $a(u_{n} − ℓ)$. La constante b disparaît, il ne reste qu’une multiplication par a.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La suite n’est ni arithmétique ni géométrique. On la « décale » de ℓ, et le décalage la rend géométrique, qu’on sait traiter.',
        },
      ],
      exemple: { enonce: '$u_{0} = 5$, $u_{n+1} = 0,5u_{n} + 2$ : exprime uₙ.', etapes: ['Point fixe : ℓ = 0,5ℓ + 2, donc 0,5ℓ = 2, ℓ = 4.', 'vₙ = uₙ − 4 est géométrique de raison 0,5, et v₀ = 5 − 4 = 1.', 'vₙ = $0,5^{n}$, donc $u_{n} = 4 + 0,5^{n}$.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Notations et comptes',
          texte: '$u_{n+1}$ : remplacer n par n + 1. Nombre de termes de $u_{p}$ à $u_{n}$ : n − p + 1.',
        },
        {
          titre: 'Arithmético-géométrique',
          texte: 'Point fixe ℓ, suite auxiliaire $v_{n} = u_{n} − ℓ$ géométrique de raison a, puis retour à uₙ.',
        },
      ],
      exemple: { enonce: '1 + 2 + 4 + … + $2^{10}$.', etapes: ['11 termes (exposants 0 à 10).', 'S = $\\frac{1 − 2^{11}}{1 − 2}$ = 2047.'] },
    },
    {
      id: 'x-indice',
      titre: 'uₙ₊₁ n’est pas uₙ + 1',
      approches: [
        {
          titre: 'Sur un exemple',
          texte: 'uₙ = $n^{2}$ : $u_{4}$ = 16, alors que $u_{3} + 1$ = 10. Le terme suivant n’est pas « le terme plus 1 ».\n\nPour uₙ = $2n^{2} + 1$ : $u_{n+1} = 2(n + 1)^{2} + 1$, et non $2n^{2} + 2$.',
        },
        {
          titre: 'La méthode',
          texte: 'Recopier l’expression de uₙ en remplaçant CHAQUE n par (n + 1), avec des parenthèses.',
        },
      ],
      exemple: { enonce: 'uₙ = 5n − 2.', etapes: ['$u_{n+1}$ = 5(n + 1) − 2.', '= 5n + 3.'] },
    },
    {
      id: 'x-termes',
      titre: 'Compter les termes',
      approches: [
        {
          titre: 'Le piège',
          texte: 'De $u_{0}$ à $u_{30}$, il y a 31 termes, pas 30 : on compte aussi $u_{0}$. De $u_{1}$ à $u_{20}$, il y en a 20.\n\nRègle : de $u_{p}$ à $u_{n}$, n − p + 1 termes.',
        },
        {
          titre: 'Pour une somme géométrique',
          texte: '1 + 2 + … + $2^{10}$ contient 11 termes (exposants 0, 1, …, 10). Le numérateur est donc 1 − $2^{11}$, pas 1 − $2^{10}$.',
        },
      ],
      exemple: { enonce: 'u₅ + u₆ + … + u₂₀.', etapes: ['20 − 5 + 1 = 16 termes.'] },
    },
  ],

  hypotheses: [
    { id: 'indice', erreurId: 'maths.suites.notation-indice', libelle: 'tu as peut-être confondu le terme de rang n + 1 avec le terme de rang n augmenté de 1', sondes: ['s-indice'], explication: 'x-indice', transferts: ['t-indice'] },
    { id: 'termes', erreurId: 'maths.suites.nombre-termes', libelle: 'tu as peut-être compté un terme de moins dans la somme', sondes: ['s-termes'], explication: 'x-termes', transferts: ['t-termes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-geo', 'v-def'] },
      enonce: '(uₙ) est arithmétique de raison r. Pour tout entier n, uₙ est égal à :',
      format: { kind: 'choix', choix: ['$u_{0} + nr$', '$u_{0} + (n + 1)r$', '$u_{0}r^{n}$', '$nu_{0} + r$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'terme-general', contexte: 'arithmetique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as compté n + 1 pas : de u₀ à uₙ il y a n pas de r. Exemple : u₁ = u₀ + r.' },
        { si: { choix: 2 }, texte: 'Tu as choisi u₀rⁿ : c’est la formule d’une suite GÉOMÉTRIQUE.' },
        { si: { choix: 3 }, texte: 'Tu as multiplié u₀ par n : c’est r qu’on ajoute n fois, pas u₀.' },
      ],
      retourJuste: 'Oui : on ajoute r, n fois.',
      retourFaux: 'De $u_{0}$ à $u_{n}$, on ajoute n fois la raison : $u_{n} = u_{0} + nr$.',
    },
    {
      id: 'q-indice',
      accompagnement: { nouveauxCas: ['v-def', 'v-indice'] },
      enonce: 'uₙ = $2n^{2} + 1$. Exprime $u_{n+1}$ en fonction de n.',
      format: { kind: 'expression', attendu: '2(n+1)^2+1', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'notation-indice', contexte: 'carre' } },
      aide: 'Écris par exemple 3(n+1)^2-4.',
      diagnostics: [{ si: { valeur: '2n^2+2' }, hypotheses: ['indice'] }],
      retourJuste: 'Oui : on remplace n par n + 1.',
      retourFaux: 'On remplace n par (n + 1) : $u_{n+1} = 2(n + 1)^{2} + 1$. ($2n^{2} + 2$ est $u_{n} + 1$.)',
    },
    // Phase I : question de compréhension sur les sommes (compter les termes), pour que l'objectif « somme de termes
    // consécutifs » soit évaluable aux trois niveaux. Rédigée par MHÉVORA, à relire par un enseignant.
    {
      id: 'q-termes',
      accompagnement: { nouveauxCas: ['v-indice', 'v-termes'] },
      enonce: 'Combien de termes la somme u₀ + u₁ + … + u₃₀ contient-elle ?',
      format: { kind: 'choix', choix: ['31', '30', '29'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'compter-termes', contexte: '0-a-30' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 30 : tu as oublié u₀. De 0 à 30, il y a 30 − 0 + 1 = 31 termes.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 29 : de 0 à 30, il y a 31 termes (on compte le premier et le dernier).' },
      ],
      retourJuste: 'Oui : de 0 à 30, il y a 30 − 0 + 1 = 31 termes.',
      retourFaux: 'De u₀ à u₃₀ : 30 − 0 + 1 = 31 termes (on compte u₀).',
    },
    {
      id: 'q-geo',
      accompagnement: { nouveauxCas: ['v-indice', 'v-geo'] },
      enonce: 'Pour q ≠ 1, la somme 1 + q + $q^{2}$ + … + $q^{n}$ vaut :',
      format: { kind: 'choix', choix: ['$\\frac{1 − q^{n+1}}{1 − q}$', '$\\frac{1 − q^{n}}{1 − q}$', '$\\frac{q^{n}}{1 − q}$', '$(n + 1)q^{n}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'somme-geometrique', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis $q^{n}$ : de q⁰ à qⁿ il y a n + 1 termes, donc $q^{n+1}$.' },
        { si: { choix: 2 }, texte: 'Tu as oublié le « 1 − » au numérateur : la formule est $\\frac{1 − q^{n+1}}{1 − q}$.' },
        { si: { choix: 3 }, texte: 'Tu as multiplié le dernier terme par le nombre de termes : les termes ne sont pas égaux.' },
      ],
      retourJuste: 'Oui : n + 1 termes.',
      retourFaux: 'La somme contient n + 1 termes (exposants 0 à n) : $\\frac{1 − q^{n+1}}{1 − q}$.',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-indice', 'v-somme'] },
      enonce: 'uₙ = 2n + 5. Calcule S = u₀ + u₁ + … + u₃₀.',
      format: { kind: 'nombre', attendu: '1085' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme-arithmetique', contexte: '2n+5' } },
      diagnostics: [{ si: { valeur: '1050' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : 31 × 70 / 2.',
      retourFaux: '31 termes, premier 5, dernier 65 : S = 31 × 70 / 2 = 1085.',
    },
    {
      id: 'q-somme-geo',
      accompagnement: { nouveauxCas: ['v-pb-point-fixe', 'v-somme-geo'] },
      enonce: 'Calcule 1 + 2 + 4 + … + $2^{10}$.',
      format: { kind: 'nombre', attendu: '2047' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme-geo-calcul', contexte: 'puissances-2' } },
      diagnostics: [{ si: { valeur: '1023' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : $2^{11}$ − 1.',
      retourFaux: '11 termes de raison 2 : S = $\\frac{1 − 2^{11}}{1 − 2}$ = 2047.',
    },
    {
      id: 'q-pb-point-fixe',
      contexte: 'c-ag',
      accompagnement: { nouveauxCas: ['v-somme', 'v-pb-point-fixe'] },
      enonce: 'Trouve le réel ℓ tel que ℓ = 0,5ℓ + 2.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'point-fixe', contexte: 'ag' } },
      retourJuste: 'Oui : 0,5ℓ = 2.',
      retourFaux: 'ℓ − 0,5ℓ = 2, soit 0,5ℓ = 2 et ℓ = 4.',
    },
    {
      id: 'q-pb-raison',
      contexte: 'c-ag',
      accompagnement: { nouveauxCas: ['v-somme', 'v-pb-raison'] },
      enonce: 'On pose $v_{n} = u_{n} − 4$. La suite (vₙ) est géométrique de raison :',
      format: { kind: 'choix', choix: ['0,5', '2', '4', '−4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'suite-auxiliaire', contexte: 'ag' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris b = 2 : la constante disparaît. La raison de (vₙ) est le coefficient a = 0,5.' },
        { si: { choix: 2 }, texte: 'Tu as pris ℓ = 4 : ℓ sert au décalage. La raison est a = 0,5.' },
        { si: { choix: 3 }, texte: 'Tu as pris −4 : c’est le décalage. La raison est le coefficient devant uₙ, 0,5.' },
      ],
      retourJuste: 'Oui : $v_{n+1}$ = 0,5$v_{n}$.',
      retourFaux: '$v_{n+1}$ = $0,5u_{n} + 2 − 4$ = $0,5(u_{n} − 4)$ = 0,5$v_{n}$ : raison 0,5.',
    },
    {
      id: 'q-pb-terme',
      contexte: 'c-ag',
      accompagnement: { nouveauxCas: ['v-somme-geo', 't-indice'] },
      enonce: 'Avec $v_{0}$ = 1, exprime uₙ en fonction de n.',
      format: { kind: 'expression', attendu: '4+0.5^n', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'terme-ag', contexte: 'ag' } },
      aide: 'Écris par exemple 3+0.2^n.',
      diagnostics: [{ si: { valeur: '4+0.5^(n+1)' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : uₙ = 4 + vₙ.',
      retourFaux: '$v_{n}$ = 1 × $0,5^{n}$, donc $u_{n}$ = 4 + $0,5^{n}$. Contrôle : $u_{0}$ = 5.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-geo', 't-termes'] },
      enonce: '(uₙ) est géométrique de raison q. Pour tout entier n, uₙ est égal à :',
      format: { kind: 'choix', choix: ['$u_{0}q^{n}$', '$u_{0}q^{n+1}$', '$u_{0} + nq$', '$nqu_{0}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'terme-general', contexte: 'geometrique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'On multiplie n fois par q : $u_{n} = u_{0}q^{n}$.',
    },
    {
      id: 'v-geo',
      accompagnement: { nouveauxCas: ['v-indice', 't-indice'] },
      enonce: '(uₙ) est arithmétique. La somme $u_{0} + u_{1} + … + u_{n}$ vaut :',
      format: { kind: 'choix', choix: ['$(n + 1) × \\frac{u_{0} + u_{n}}{2}$', '$n × \\frac{u_{0} + u_{n}}{2}$', '$\\frac{u_{0} + u_{n}}{2}$', '$\\frac{n(n + 1)}{2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'somme-geometrique', contexte: 'arithmetique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : n + 1 termes.',
      retourFaux: 'n + 1 termes, multipliés par la moyenne du premier et du dernier.',
    },
    {
      id: 'v-indice',
      accompagnement: { nouveauxCas: ['v-def', 't-termes'] },
      enonce: 'uₙ = $3^{n} − n$. Exprime $u_{n+1}$ en fonction de n.',
      format: { kind: 'expression', attendu: '3^(n+1)-(n+1)', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'notation-indice', contexte: 'puissance' } },
      aide: 'Écris par exemple 2^(n+1)-(n+1).',
      diagnostics: [{ si: { valeur: '3^n-n+1' }, hypotheses: ['indice'] }],
      retourJuste: 'Oui.',
      retourFaux: '$u_{n+1}$ = $3^{n+1}$ − (n + 1). ($3^{n} − n + 1$ est $u_{n} + 1$.)',
    },
    {
      id: 'v-termes',
      accompagnement: { nouveauxCas: ['v-indice', 't-termes'] },
      enonce: 'Combien de termes la somme u₃ + u₄ + … + u₁₂ contient-elle ?',
      format: { kind: 'choix', choix: ['10', '9', '11'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'compter-termes', contexte: '3-a-12' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : 12 − 3 + 1 = 10.',
      retourFaux: 'De u₃ à u₁₂ : 12 − 3 + 1 = 10 termes.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-indice', 't-termes'] },
      enonce: 'uₙ = 3n − 1. Calcule S = u₁ + u₂ + … + u₂₀.',
      format: { kind: 'nombre', attendu: '610' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme-arithmetique', contexte: '3n-1' } },
      diagnostics: [{ si: { valeur: '579.5' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : 20 × 61 / 2.',
      retourFaux: 'De u₁ à u₂₀ : 20 termes, premier 2, dernier 59. S = 20 × 61 / 2 = 610.',
    },
    {
      id: 'v-somme-geo',
      accompagnement: { nouveauxCas: ['v-pb-point-fixe', 't-indice'] },
      enonce: 'Calcule 3 + 6 + 12 + … + 3 × $2^{8}$.',
      format: { kind: 'nombre', attendu: '1533' },
      evaluation: { niveau: 'application', situation: { capacite: 'somme-geo-calcul', contexte: '3-fois-puissances-2' } },
      diagnostics: [{ si: { valeur: '765' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : 3 × ($2^{9}$ − 1).',
      retourFaux: '9 termes (exposants 0 à 8), premier 3, raison 2 : S = 3 × $\\frac{1 − 2^{9}}{1 − 2}$ = 1533.',
    },
    {
      id: 'v-pb-point-fixe',
      contexte: 'c-ag2',
      accompagnement: { nouveauxCas: ['v-somme', 't-termes'] },
      enonce: 'Trouve le réel ℓ tel que ℓ = 3ℓ − 4.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'point-fixe', contexte: 'ag2' } },
      retourJuste: 'Oui.',
      retourFaux: '−2ℓ = −4, donc ℓ = 2.',
    },
    {
      id: 'v-pb-raison',
      contexte: 'c-ag2',
      accompagnement: { nouveauxCas: ['v-somme', 't-indice'] },
      enonce: 'On pose $v_{n} = u_{n} − 2$. La suite (vₙ) est géométrique de raison :',
      format: { kind: 'choix', choix: ['3', '−4', '2', '−2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'suite-auxiliaire', contexte: 'ag2' } },
      retourJuste: 'Oui.',
      retourFaux: '$v_{n+1}$ = $3u_{n} − 4 − 2$ = $3(u_{n} − 2)$ = 3$v_{n}$ : raison 3.',
    },
    {
      id: 'v-pb-terme',
      contexte: 'c-ag2',
      accompagnement: { nouveauxCas: ['v-somme-geo', 't-termes'] },
      enonce: 'Avec $v_{0}$ = −1, exprime uₙ en fonction de n.',
      format: { kind: 'expression', attendu: '2-3^n', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'terme-ag', contexte: 'ag2' } },
      aide: 'Écris par exemple 5-2^n.',
      diagnostics: [{ si: { valeur: '2-3^(n+1)' }, hypotheses: ['termes'] }],
      retourJuste: 'Oui. Contrôle : u₀ = 1.',
      retourFaux: '$v_{n}$ = −$3^{n}$, donc $u_{n}$ = 2 − $3^{n}$. Contrôle : $u_{0}$ = 1.',
    },

    // ─── Transferts ───
    {
      id: 't-indice',
      enonce: 'uₙ = 5n − 2. $u_{n+1}$ est égal à :',
      format: { kind: 'choix', choix: ['5n + 3', '5n − 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'notation-indice', contexte: 'affine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indice'] }],
      retourJuste: 'Oui : 5(n + 1) − 2.',
      retourFaux: '$u_{n+1}$ = 5(n + 1) − 2 = 5n + 3. (5n − 1 est $u_{n}$ + 1.)',
    },
    {
      id: 't-termes',
      enonce: 'Combien de termes la somme u₅ + u₆ + … + u₂₀ contient-elle ?',
      format: { kind: 'choix', choix: ['16', '15'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'compter-termes', contexte: '5-a-20' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['termes'] }],
      retourJuste: 'Oui : 20 − 5 + 1.',
      retourFaux: '20 − 5 + 1 = 16 termes.',
    },

    // ─── Sondes ───
    {
      id: 's-indice',
      enonce: 'uₙ = $n^{2}$. A-t-on $u_{4}$ = $u_{3}$ + 1 ?',
      format: { kind: 'choix', choix: ['Non : 16 ≠ 10', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'indice', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '$u_{4}$ = 16 et $u_{3}$ + 1 = 10.',
    },
    {
      id: 's-termes',
      enonce: 'De $u_{0}$ à $u_{10}$, combien y a-t-il de termes ?',
      format: { kind: 'choix', choix: ['11', '10'], bonne: 0 },
      sonde: { hypothese: 'termes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : on compte u₀.',
      retourFaux: '11 : u₀, u₁, …, u₁₀.',
    },
  ],
};
