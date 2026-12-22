import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Intégrales, sous-chapitre « Relation de Chasles » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Chasles, bornes inversées, combinaison d'intervalles qui se raccordent,
 * découpage d'une intégrale de valeur absolue.
 * Erreurs suivies : combiner des intervalles qui ne se raccordent pas ; intégrer |u| comme u sans découper.
 * Vérifications : src/tutor/integrales.test.ts.
 */

export const SEANCE_MATHS_INTEGRALES_CHASLES: Seance = {
  id: 'seance-maths-integrales-chasles',
  titre: 'La relation de Chasles',
  subjectId: 'maths',
  objectif: 'Découper ou regrouper des intégrales avec la relation de Chasles, notamment pour une valeur absolue.',
  objectifs: [
    'Découper ou regrouper des intégrales avec la relation de Chasles.',
    'Inverser les bornes.',
    'Intégrer une valeur absolue en découpant.',
  ],
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.calcul',
  sousChapitre: 'maths/integrales/relation-chasles',
  review: 'pending',
  variantes: {
    'q-def': ['v-def'],
    'q-inverser': ['v-inverser'],
    'q-ordre': ['v-ordre'],
    'q-raccord': ['v-raccord'],
    'q-combiner': ['v-combiner'],
    'q-abs': ['v-abs'],
    'q-pb-morceau': ['v-pb-morceau'],
    'q-pb-total': ['v-pb-total'],
  },
  limite: 'Le découpage s’écrit sur papier ; ici on vérifie chaque morceau puis le total.',

  deroule: [
    { kind: 'explication', id: 'e-chasles' },
    { kind: 'question', id: 'q-def' },
    { kind: 'question', id: 'q-inverser' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'question', id: 'q-combiner' },
    { kind: 'question', id: 'q-raccord' },
    { kind: 'explication', id: 'e-abs' },
    { kind: 'question', id: 'q-abs' },
    { kind: 'question', id: 'q-pb-morceau' },
    { kind: 'question', id: 'q-pb-total' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-i', titre: 'Une valeur absolue', texte: 'I = $\\int_{-1}^{2} |x|\\,dx$. Sur [−1 ; 0], |x| = −x ; sur [0 ; 2], |x| = x.' },
    { id: 'c-j', titre: 'Une autre valeur absolue', texte: 'J = $\\int_{0}^{4} |x − 1|\\,dx$. Sur [0 ; 1], |x − 1| = 1 − x ; sur [1 ; 4], |x − 1| = x − 1.' },
  ],

  explications: [
    {
      id: 'e-chasles',
      titre: 'La relation de Chasles',
      approches: [
        {
          titre: 'L’énoncé, et les bornes inversées',
          texte: '$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ + $\\int_{b}^{c} f$, que b soit entre a et c ou non.\nLa borne d’arrivée du premier morceau est la borne de départ du second : les morceaux se RACCORDENT en b.\n\nCas c = a : $\\int_{a}^{b} f$ + $\\int_{b}^{a} f$ = $\\int_{a}^{a} f$ = 0.\nDonc $\\int_{b}^{a} f$ = $−\\int_{a}^{b} f$ : inverser les bornes change le signe.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme un trajet : aller de 0 à 2, puis de 2 à 5, c’est aller de 0 à 5. Il faut que le deuxième morceau commence là où le premier s’arrête.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{5} f$ = 7 et $\\int_{0}^{2} f$ = 3 : calcule $\\int_{2}^{5} f$.', etapes: ['Chasles : $\\int_{0}^{5} f$ = $\\int_{0}^{2} f$ + $\\int_{2}^{5} f$.', 'Donc 7 = 3 + $\\int_{2}^{5} f$.', '$\\int_{2}^{5} f$ = 4.'] },
    },
    {
      id: 'e-abs',
      titre: 'Intégrer une valeur absolue',
      approches: [
        {
          titre: 'Découper là où le signe change',
          texte: '|u| vaut u là où u ≥ 0, et −u là où u ≤ 0.\n1. On cherche où u s’annule.\n2. On découpe l’intervalle en ce point (Chasles).\n3. Sur chaque morceau, on enlève la valeur absolue avec le bon signe, et on calcule.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La valeur absolue change de formule en un point. On coupe en deux à cet endroit, et chaque moitié devient une intégrale ordinaire.',
        },
      ],
      exemple: { enonce: '$\\int_{-1}^{2} |x|\\,dx$.', etapes: ['|x| change de formule en 0 : on découpe en 0.', 'Sur [−1 ; 0], |x| = −x : $\\int_{-1}^{0} (−x)\\,dx$ = [−x²/2] = 0 − (−1/2) = 1/2.', 'Sur [0 ; 2], |x| = x : $\\int_{0}^{2} x\\,dx$ = 2.', 'Total : 1/2 + 2 = 5/2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Chasles',
          texte: 'Les morceaux doivent se raccorder : fin de l’un = début de l’autre. Bornes inversées : signe opposé.',
        },
        {
          titre: 'Valeur absolue ou fonction par morceaux',
          texte: 'Découper aux points où l’expression change, calculer chaque morceau, additionner.',
        },
      ],
      exemple: { enonce: 'J = $\\int_{0}^{4} |x − 1|\\,dx$.', etapes: ['$\\int_{0}^{1} (1 − x)\\,dx$ = $\\frac{1}{2}$.', '$\\int_{1}^{4} (x − 1)\\,dx$ = $\\frac{9}{2}$.', 'J = 5.'] },
    },
    {
      id: 'x-raccord',
      titre: 'Les morceaux doivent se raccorder',
      approches: [
        {
          titre: 'Chevauchement ou trou',
          texte: '$\\int_{0}^{3} f$ + $\\int_{2}^{5} f$ compte deux fois [2 ; 3] : ce n’est pas $\\int_{0}^{5} f$.\n\n$\\int_{0}^{1} f$ + $\\int_{2}^{3} f$ oublie [1 ; 2] : ce n’est pas $\\int_{0}^{3} f$.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Avant d’additionner, vérifie que la borne d’ARRIVÉE du premier morceau est la borne de DÉPART du second.',
        },
      ],
      exemple: { enonce: '$\\int_{0}^{2} f$ = 1, $\\int_{3}^{5} f$ = 2.', etapes: ['Il manque [2 ; 3].', 'On ne peut pas conclure sur $\\int_{0}^{5} f$.'] },
    },
    {
      id: 'x-abs',
      titre: '|x| n’est pas x',
      approches: [
        {
          titre: 'Le piège',
          texte: '$\\int_{-1}^{2} x\\,dx$ = $\\frac{3}{2}$, mais $\\int_{-1}^{2} |x|\\,dx$ = $\\frac{5}{2}$. Sur [−1 ; 0], |x| = −x est positif : son intégrale compte en plus, pas en moins.',
        },
        {
          titre: 'Un contrôle',
          texte: '|x| ≥ 0 : son intégrale (bornes dans l’ordre) est positive. $\\int_{-3}^{3} |x|\\,dx$ ne peut pas valoir 0.',
        },
      ],
      exemple: { enonce: '$\\int_{-3}^{3} |x|\\,dx$.', etapes: ['Chaque moitié vaut $\\frac{9}{2}$.', 'Total : 9.'] },
    },
  ],

  hypotheses: [
    { id: 'raccord', erreurId: 'maths.integrales.chasles-sans-raccord', libelle: 'tu as peut-être additionné deux intégrales dont les intervalles ne se raccordent pas', sondes: ['s-raccord'], explication: 'x-raccord', transferts: ['t-raccord'] },
    { id: 'abs', erreurId: 'maths.integrales.valeur-absolue-sans-decoupage', libelle: 'tu as peut-être intégré la valeur absolue comme l’expression sans barres, sans découper', sondes: ['s-abs'], explication: 'x-abs', transferts: ['t-abs'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-def',
      accompagnement: { nouveauxCas: ['v-inverser', 'v-def'] },
      enonce: 'La relation de Chasles s’écrit :',
      format: { kind: 'choix', choix: ['$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ + $\\int_{b}^{c} f$', '$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ − $\\int_{b}^{c} f$', '$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ + $\\int_{a}^{c} f$', '$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ × $\\int_{b}^{c} f$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['raccord'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as soustrait : les deux morceaux s’ajoutent.' },
        { si: { choix: 2 }, texte: 'Le deuxième morceau doit partir de b, pas de a : sinon [a ; c] est compté deux fois.' },
        { si: { choix: 3 }, texte: 'Tu as multiplié : Chasles est une SOMME de morceaux.' },
      ],
      retourJuste: 'Oui : les morceaux se raccordent en b.',
      retourFaux: '$\\int_{a}^{c} f$ = $\\int_{a}^{b} f$ + $\\int_{b}^{c} f$.',
    },
    {
      id: 'q-inverser',
      accompagnement: { nouveauxCas: ['v-def', 'v-inverser'] },
      enonce: '$\\int_{1}^{3} f(x)\\,dx$ = 5. Que vaut $\\int_{3}^{1} f(x)\\,dx$ ?',
      format: { kind: 'nombre', attendu: '-5' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'inverser', contexte: 'cinq' } },
      retourJuste: 'Oui.',
      retourFaux: 'Bornes inversées : signe opposé, −5.',
    },
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['v-inverser', 'v-ordre'] },
      enonce: 'L’égalité $\\int_{0}^{3} f$ = $\\int_{0}^{5} f$ + $\\int_{5}^{3} f$ est-elle vraie, alors que 5 n’est pas entre 0 et 3 ?',
      format: { kind: 'choix', choix: ['Oui : b n’a pas besoin d’être entre a et c', 'Non : il faut 0 ≤ 5 ≤ 3', 'Seulement si f est positive'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre', contexte: 'b-dehors' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'b n’a pas besoin d’être entre a et c : on va de 0 à 5, puis on revient de 5 à 3. Les morceaux se raccordent.' },
        { si: { choix: 2 }, texte: 'Le signe de f ne joue aucun rôle dans Chasles.' },
      ],
      retourJuste: 'Oui : les morceaux se raccordent en 5.',
      retourFaux: 'Chasles vaut pour tout b de l’intervalle de continuité : on va de 0 à 5, puis de 5 à 3.',
    },
    {
      id: 'q-combiner',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-combiner'] },
      enonce: '$\\int_{0}^{5} f$ = 7 et $\\int_{0}^{2} f$ = 3. Que vaut $\\int_{2}^{5} f$ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'combiner', contexte: 'soustraire' } },
      diagnostics: [{ si: { valeur: '10' }, hypotheses: ['raccord'] }],
      retourJuste: 'Oui : 7 = 3 + $\\int_{2}^{5} f$.',
      retourFaux: '$\\int_{0}^{5} f$ = $\\int_{0}^{2} f$ + $\\int_{2}^{5} f$, donc $\\int_{2}^{5} f$ = 7 − 3 = 4.',
    },
    {
      id: 'q-raccord',
      accompagnement: { nouveauxCas: ['v-combiner', 'v-raccord'] },
      enonce: '$\\int_{0}^{3} f$ = 5 et $\\int_{2}^{5} f$ = 4. Peut-on en déduire $\\int_{0}^{5} f$ ?',
      format: { kind: 'choix', choix: ['Non : [2 ; 3] serait compté deux fois', 'Oui : elle vaut 9'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'raccord', contexte: 'chevauchement' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['raccord'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les morceaux ne se raccordent pas : le premier s’arrête en 3, le second part de 2. [2 ; 3] serait compté deux fois.' },
      ],
      retourJuste: 'Oui : les morceaux ne se raccordent pas.',
      retourFaux: 'Les intervalles se chevauchent sur [2 ; 3] : la somme ne donne pas $\\int_{0}^{5} f$.',
    },
    {
      id: 'q-abs',
      accompagnement: { nouveauxCas: ['v-raccord', 'v-abs'] },
      enonce: 'Calcule $\\int_{-2}^{2} |x|\\,dx$.',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-absolue', contexte: 'symetrique' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui : 2 + 2.',
      retourFaux: 'Découpe en 0 : $\\int_{-2}^{0} (−x)\\,dx$ + $\\int_{0}^{2} x\\,dx$ = 2 + 2 = 4.',
    },
    {
      id: 'q-pb-morceau',
      contexte: 'c-i',
      accompagnement: { nouveauxCas: ['v-combiner', 'v-pb-morceau'] },
      enonce: 'Calcule $\\int_{-1}^{0} |x|\\,dx$.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'morceau', contexte: 'i' } },
      diagnostics: [{ si: { valeur: '-1/2' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui : $[−\\frac{x^{2}}{2}]_{-1}^{0}$ = $\\frac{1}{2}$.',
      retourFaux: 'Sur [−1 ; 0], |x| = −x : $[−\\frac{x^{2}}{2}]_{-1}^{0}$ = 0 + $\\frac{1}{2}$ = $\\frac{1}{2}$.',
    },
    {
      id: 'q-pb-total',
      contexte: 'c-i',
      accompagnement: { nouveauxCas: ['v-abs', 't-raccord'] },
      enonce: 'Calcule I.',
      format: { kind: 'nombre', attendu: '5/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'total', contexte: 'i' } },
      diagnostics: [{ si: { valeur: '3/2' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui : $\\frac{1}{2}$ + 2.',
      retourFaux: 'I = $\\frac{1}{2}$ + $\\int_{0}^{2} x\\,dx$ = $\\frac{1}{2}$ + 2 = $\\frac{5}{2}$.',
    },

    // ─── Variantes ───
    {
      id: 'v-def',
      accompagnement: { nouveauxCas: ['v-inverser', 't-abs'] },
      enonce: 'Complète : $\\int_{1}^{4} f$ = $\\int_{1}^{2} f$ + …',
      format: { kind: 'choix', choix: ['$\\int_{2}^{4} f$', '$\\int_{1}^{4} f$', '$\\int_{4}^{2} f$', '$\\int_{3}^{4} f$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'completer' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['raccord'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le second morceau part de 2, là où le premier s’arrête : $\\int_{2}^{4} f$.',
    },
    {
      id: 'v-inverser',
      accompagnement: { nouveauxCas: ['v-def', 't-raccord'] },
      enonce: '$\\int_{-2}^{0} g(x)\\,dx$ = −3. Que vaut $\\int_{0}^{-2} g(x)\\,dx$ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'inverser', contexte: 'moins-trois' } },
      retourJuste: 'Oui.',
      retourFaux: 'Signe opposé : 3.',
    },
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-inverser', 't-abs'] },
      enonce: 'L’égalité $\\int_{2}^{4} f$ = $\\int_{2}^{1} f$ + $\\int_{1}^{4} f$ est-elle vraie ?',
      format: { kind: 'choix', choix: ['Oui : les morceaux se raccordent en 1', 'Non : il faut 2 ≤ 1 ≤ 4', 'Seulement si f est croissante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre', contexte: 'b-avant' } },
      retourJuste: 'Oui.',
      retourFaux: 'On va de 2 à 1, puis de 1 à 4 : Chasles s’applique.',
    },
    {
      id: 'v-combiner',
      accompagnement: { nouveauxCas: ['v-ordre', 't-raccord'] },
      enonce: '$\\int_{1}^{3} f$ = −2 et $\\int_{3}^{6} f$ = 5. Que vaut $\\int_{1}^{6} f$ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'combiner', contexte: 'ajouter' } },
      retourJuste: 'Oui : −2 + 5.',
      retourFaux: 'Les morceaux se raccordent en 3 : −2 + 5 = 3.',
    },
    {
      id: 'v-raccord',
      accompagnement: { nouveauxCas: ['v-combiner', 't-abs'] },
      enonce: '$\\int_{0}^{2} f$ = 1 et $\\int_{3}^{5} f$ = 2. Peut-on en déduire $\\int_{0}^{5} f$ ?',
      format: { kind: 'choix', choix: ['Non : il manque [2 ; 3]', 'Oui : elle vaut 3'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'raccord', contexte: 'trou' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['raccord'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le morceau [2 ; 3] manque.',
    },
    {
      id: 'v-abs',
      accompagnement: { nouveauxCas: ['v-raccord', 't-raccord'] },
      enonce: 'Calcule $\\int_{-1}^{3} |x|\\,dx$.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-absolue', contexte: 'dissymetrique' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui : $\\frac{1}{2}$ + $\\frac{9}{2}$.',
      retourFaux: '$\\int_{-1}^{0} (−x)\\,dx$ + $\\int_{0}^{3} x\\,dx$ = $\\frac{1}{2}$ + $\\frac{9}{2}$ = 5.',
    },
    {
      id: 'v-pb-morceau',
      contexte: 'c-j',
      accompagnement: { nouveauxCas: ['v-combiner', 't-abs'] },
      enonce: 'Calcule $\\int_{0}^{1} |x − 1|\\,dx$.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'morceau', contexte: 'j' } },
      diagnostics: [{ si: { valeur: '-1/2' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sur [0 ; 1], |x − 1| = 1 − x : $[x − \\frac{x^{2}}{2}]_{0}^{1}$ = $\\frac{1}{2}$.',
    },
    {
      id: 'v-pb-total',
      contexte: 'c-j',
      accompagnement: { nouveauxCas: ['v-abs', 't-raccord'] },
      enonce: 'Calcule J.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'total', contexte: 'j' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['abs'] }],
      retourJuste: 'Oui : $\\frac{1}{2}$ + $\\frac{9}{2}$.',
      retourFaux: 'J = $\\frac{1}{2}$ + $\\int_{1}^{4} (x − 1)\\,dx$ = $\\frac{1}{2}$ + $\\frac{9}{2}$ = 5.',
    },

    // ─── Transferts ───
    {
      id: 't-raccord',
      enonce: '$\\int_{0}^{1} h$ = 2 et $\\int_{2}^{3} h$ = 3. Que vaut $\\int_{0}^{3} h$ ?',
      format: { kind: 'choix', choix: ['On ne peut pas conclure', '5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'raccord', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['raccord'] }],
      retourJuste: 'Oui : [1 ; 2] manque.',
      retourFaux: 'Le morceau [1 ; 2] manque.',
    },
    {
      id: 't-abs',
      enonce: 'Que vaut $\\int_{-3}^{3} |x|\\,dx$ ?',
      format: { kind: 'choix', choix: ['9', '0'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-absolue', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['abs'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chaque moitié vaut $\\frac{9}{2}$ : 9. Une fonction positive n’a pas une intégrale nulle ici.',
    },

    // ─── Sondes ───
    {
      id: 's-raccord',
      enonce: 'Pour additionner $\\int_{a}^{b} f$ et $\\int_{c}^{d} f$ avec Chasles, il faut :',
      format: { kind: 'choix', choix: ['b = c', 'seulement que les intervalles se touchent ou se chevauchent'], bonne: 0 },
      sonde: { hypothese: 'raccord', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il faut b = c : la fin de l’un est le début de l’autre.',
    },
    {
      id: 's-abs',
      enonce: 'Pour x = −2, |x| vaut :',
      format: { kind: 'choix', choix: ['2', '−2'], bonne: 0 },
      sonde: { hypothese: 'abs', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : |x| = −x quand x < 0.',
      retourFaux: '|−2| = 2.',
    },
  ],
};
