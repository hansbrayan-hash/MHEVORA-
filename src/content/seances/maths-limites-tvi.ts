import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Limites et continuité, sous-chapitre « Théorème des valeurs intermédiaires » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Le TVI (continuité ⇒ existence), son corollaire avec la stricte monotonie
 * (existence et unicité), le dénombrement de solutions par changements de signe, et l’encadrement d’une solution.
 * Erreurs suivies : déduire l’unicité du seul TVI (erreur déjà répertoriée, maths.limites.tvi-unicite, complétée
 * par cette séance) ; appliquer le TVI à une fonction non continue sur l’intervalle.
 * Vérifications : src/tutor/limites.test.ts.
 */

export const SEANCE_MATHS_LIMITES_TVI: Seance = {
  id: 'seance-maths-limites-tvi',
  titre: 'Le théorème des valeurs intermédiaires',
  subjectId: 'maths',
  objectif: 'Démontrer qu’une équation a au moins une solution, ou une seule, sur un intervalle, et encadrer cette solution.',
  objectifs: [
    'Énoncer le théorème des valeurs intermédiaires (TVI).',
    'Distinguer « au moins une » et « une seule » solution.',
    'Compter les solutions avec des changements de signe.',
    'Encadrer une solution.',
  ],
  chapterId: 'limites',
  notions: ['continuite'],
  competencyId: 'maths.limites.tvi',
  sousChapitre: 'maths/limites/theoreme-valeurs-intermediaires',
  review: 'pending',
  variantes: {
    'q-enonce': ['v-enonce'],
    'q-hypothese': ['v-hypothese'],
    'q-unicite': ['v-unicite'],
    'q-continuite': ['v-continuite'],
    'q-compter': ['v-compter'],
    'q-encadrer': ['v-encadrer'],
    'q-pb-produit': ['v-pb-produit'],
    'q-pb-conclure': ['v-pb-conclure'],
  },
  limite: 'Les encadrements se font à 0,1 près, en calculant quelques valeurs (calculatrice autorisée).',

  deroule: [
    { kind: 'explication', id: 'e-tvi' },
    { kind: 'question', id: 'q-enonce' },
    { kind: 'question', id: 'q-hypothese' },
    { kind: 'explication', id: 'e-unicite' },
    { kind: 'question', id: 'q-unicite' },
    { kind: 'question', id: 'q-continuite' },
    { kind: 'explication', id: 'e-utiliser' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'explication', id: 'e-encadrer' },
    { kind: 'question', id: 'q-encadrer' },
    { kind: 'question', id: 'q-pb-produit' },
    { kind: 'question', id: 'q-pb-conclure' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'L’équation f(x) = 0', texte: 'f est définie sur [1 ; 2] par $f(x) = x^{3} + x − 3$. On a f′(x) = $3x^{2}$ + 1.' },
    { id: 'c-g', titre: 'L’équation g(x) = 0', texte: 'g est définie sur [−1 ; 0] par $g(x) = x^{5} + x + 1$. On a g′(x) = $5x^{4}$ + 1.' },
  ],

  explications: [
    {
      id: 'e-tvi',
      titre: 'Une courbe sans saut traverse',
      approches: [
        {
          titre: 'Le théorème, et pourquoi',
          texte: 'Si f est CONTINUE sur [a ; b], alors pour tout k compris entre f(a) et f(b), l’équation f(x) = k a AU MOINS une solution dans [a ; b].\n\nPourquoi : une courbe tracée sans lever le crayon, qui part de f(a) et arrive à f(b), passe forcément par toutes les hauteurs entre les deux.\n\nCas le plus utilisé : si f(a) et f(b) sont de signes contraires, f s’annule au moins une fois.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour aller d’une rive à l’autre d’une rivière sans sauter, il faut traverser l’eau. Si f(a) < 0 et f(b) > 0, la courbe doit traverser l’axe des abscisses.',
        },
      ],
      exemple: { enonce: 'f(x) = x³ + x − 1 sur [0 ; 1].', etapes: ['f est continue (c’est un polynôme).', 'f(0) = −1 < 0 et f(1) = 1 > 0 : signes contraires.', 'TVI : f(x) = 0 a au moins une solution dans [0 ; 1].'] },
    },
    {
      id: 'e-unicite',
      titre: 'Au moins une, ou une seule ?',
      approches: [
        {
          titre: 'Ajouter la monotonie',
          texte: 'Le TVI dit seulement « AU MOINS une » solution : la courbe peut traverser plusieurs fois.\n\nPour dire « EXACTEMENT une », il faut en plus que f soit STRICTEMENT MONOTONE sur [a ; b] : une courbe qui monte toujours ne peut traverser qu’une fois.\n\nAttention aussi : sans continuité, le TVI ne s’applique pas. 1/x passe de −1 à 1 sur [−1 ; 1] sans jamais s’annuler (elle saute en 0).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Continue : la courbe traverse au moins une fois. Strictement croissante : elle ne peut pas revenir en arrière, donc une seule fois.',
        },
      ],
      exemple: { enonce: 'f(x) = x³ + x − 1 sur [0 ; 1] : une seule solution ?', etapes: ['Existence : f continue, f(0) < 0 < f(1).', 'f′(x) = 3x² + 1 > 0 : f est strictement croissante.', 'Donc la solution est unique.'] },
    },
    {
      id: 'e-utiliser',
      titre: 'Compter les solutions',
      approches: [
        {
          titre: 'Les changements de signe',
          texte: 'On calcule f en quelques points. Chaque changement de signe entre deux valeurs voisines donne au moins une solution entre elles (f continue).\n\nExemple : f(x) = x³ − 3x + 1. f(−2) = −1, f(−1) = 3, f(0) = 1, f(1) = −1, f(2) = 3. Trois changements de signe : au moins trois solutions.\n\nEt un polynôme de degré 3 a au plus 3 racines : il y en a exactement 3.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On fait un petit tableau de valeurs. Chaque fois que le signe change, la courbe a traversé l’axe : c’est une solution.',
        },
      ],
      exemple: { enonce: 'f(x) = x² − 2 sur [0 ; 2].', etapes: ['f(0) = −2, f(1) = −1, f(2) = 2.', 'Le signe change entre 1 et 2.', 'Une solution entre 1 et 2 (c’est √2 ≈ 1,41).'] },
    },
    {
      id: 'e-encadrer',
      titre: 'Encadrer une solution',
      approches: [
        {
          titre: 'De 0,1 en 0,1',
          texte: 'Pour encadrer α à 0,1 près, on calcule f de 0,1 en 0,1 et on repère le changement de signe.\n\nExemple : x³ + 2x − 2 = 0 sur [0 ; 1]. f(0,7) = −0,257 et f(0,8) = 0,112. Le signe change : 0,7 < α < 0,8.',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est un jeu de « plus chaud, plus froid » : on avance par petits pas jusqu’à voir le signe changer. La solution est entre ces deux pas.',
        },
      ],
      exemple: { enonce: 'Encadrer √2 à 0,1 près avec f(x) = x² − 2.', etapes: ['f(1,4) = 1,96 − 2 = −0,04 < 0.', 'f(1,5) = 2,25 − 2 = 0,25 > 0.', 'Donc 1,4 < √2 < 1,5.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Rédiger',
          texte: 'Existence : f continue sur [a ; b] et k entre f(a) et f(b). Unicité : f strictement monotone. Les deux arguments sont DISTINCTS.',
        },
        {
          titre: 'Vérifier la continuité',
          texte: 'Sans continuité sur tout l’intervalle, le TVI ne s’applique pas : 1/x passe de −1 à 1 sur [−1 ; 1] sans jamais s’annuler.',
        },
      ],
      exemple: { enonce: 'f(x) = $x^{3}$ + x − 3 sur [1 ; 2].', etapes: ['Continue, f(1) = −1 < 0 < 7 = f(2) : existence.', 'f′ > 0 : unicité.'] },
    },
    {
      id: 'x-unicite',
      titre: 'Au moins une, pas forcément une seule',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: 'f(x) = $x^{3}$ − 3x + 1 sur [−2 ; 2] : f(−2) = −1 < 0 et f(2) = 3 > 0. Le TVI donne au moins une solution… et il y en a TROIS.\n\nLe TVI seul ne permet jamais de dire « une seule ».',
        },
        {
          titre: 'Ce qu’il faut ajouter',
          texte: 'L’unicité vient de la stricte monotonie : une fonction strictement croissante ne peut pas prendre deux fois la même valeur.',
        },
      ],
      exemple: { enonce: 'f continue sur [0 ; 3], f(0) = 2, f(3) = −1, sans autre information.', etapes: ['Au moins une solution de f(x) = 0.', 'On ne sait pas combien.'] },
    },
    {
      id: 'x-continuite',
      titre: 'Pas de continuité, pas de TVI',
      approches: [
        {
          titre: 'Un contre-exemple',
          texte: 'f(x) = 1/x : f(−1) = −1 et f(1) = 1 sont de signes contraires, mais 1/x ne s’annule jamais. Elle n’est pas continue sur [−1 ; 1] (pas même définie en 0) : la courbe « saute » de −∞ à +∞.',
        },
        {
          titre: 'Le réflexe',
          texte: 'Avant d’appliquer le TVI, vérifier que f est définie ET continue sur TOUT l’intervalle [a ; b].',
        },
      ],
      exemple: { enonce: 'f(x) = 1/(x − 1) sur [0 ; 2].', etapes: ['f(0) = −1, f(2) = 1.', 'Non définie en 1 : le TVI ne s’applique pas.', 'Et en effet f ne s’annule pas.'] },
    },
  ],

  hypotheses: [
    { id: 'unicite', erreurId: 'maths.limites.tvi-unicite', libelle: 'tu as peut-être conclu à une solution unique avec le seul théorème des valeurs intermédiaires', sondes: ['s-unicite'], explication: 'x-unicite', transferts: ['t-unicite'] },
    { id: 'continuite', erreurId: 'maths.limites.tvi-continuite-oubliee', libelle: 'tu as peut-être appliqué le théorème sans vérifier la continuité sur tout l’intervalle', sondes: ['s-continuite'], explication: 'x-continuite', transferts: ['t-continuite'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-enonce',
      accompagnement: { nouveauxCas: ['v-hypothese', 'v-enonce'] },
      enonce: 'f est continue sur [a ; b] et k est compris entre f(a) et f(b). Le théorème des valeurs intermédiaires affirme que l’équation f(x) = k :',
      format: { kind: 'choix', choix: ['a au moins une solution dans [a ; b]', 'a exactement une solution dans [a ; b]', 'n’a pas de solution', 'a au plus une solution'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-tvi', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « exactement une » : le TVI ne dit pas ça. La courbe peut traverser plusieurs fois. Pour « une seule », il faut aussi la stricte monotonie.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « pas de solution » : au contraire, une courbe sans saut passe par toutes les hauteurs entre f(a) et f(b).' },
        { si: { choix: 3 }, texte: 'Tu as choisi « au plus une » : c’est l’inverse. Le TVI garantit qu’il y en a, au moins une.' },
      ],
      retourJuste: 'Oui : au moins une.',
      retourFaux: 'Le TVI donne l’existence : AU MOINS une solution. « Exactement une » demande en plus la stricte monotonie.',
    },
    {
      id: 'q-hypothese',
      accompagnement: { nouveauxCas: ['v-unicite', 'v-hypothese'] },
      enonce: 'Quelle hypothèse sur f le théorème des valeurs intermédiaires exige-t-il sur [a ; b] ?',
      format: { kind: 'choix', choix: ['f est continue sur [a ; b]', 'f est strictement croissante', 'f(a) = 0', 'f est un polynôme'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'hypotheses-tvi', contexte: 'continuite' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « strictement croissante » : elle sert pour l’UNICITÉ, pas pour le TVI. L’hypothèse du TVI, c’est la continuité.' },
        { si: { choix: 2 }, texte: 'Tu as choisi f(a) = 0 : ce n’est pas une hypothèse du théorème.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « polynôme » : un polynôme est continu, mais le TVI marche pour toute fonction continue.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'L’hypothèse du TVI est la continuité sur [a ; b]. La stricte monotonie sert pour l’unicité.',
    },
    {
      id: 'q-unicite',
      accompagnement: { nouveauxCas: ['v-continuite', 'v-unicite'] },
      enonce: 'f est continue sur [0 ; 1], f(0) < 0 et f(1) > 0. On ne sait rien d’autre. Que peut-on conclure pour l’équation f(x) = 0 sur [0 ; 1] ?',
      format: { kind: 'choix', choix: ['Elle a au moins une solution', 'Elle a exactement une solution', 'Elle n’a pas de solution', 'On ne peut rien conclure'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclusion-tvi', contexte: 'existence' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « exactement une » : on ne sait pas si f est monotone. La courbe pourrait traverser 3 fois.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « pas de solution » : f continue passe de négatif à positif, elle traverse forcément.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « rien » : si, le TVI s’applique (f continue, signes contraires).' },
      ],
      retourJuste: 'Oui : rien ne garantit qu’il n’y en a qu’une.',
      retourFaux: 'Le TVI donne au moins une solution. Sans monotonie, il peut y en avoir plusieurs.',
    },
    {
      id: 'q-continuite',
      accompagnement: { nouveauxCas: ['v-compter', 'v-continuite'] },
      enonce: 'f(x) = 1/x : f(−1) = −1 et f(1) = 1. L’équation f(x) = 0 a-t-elle une solution dans [−1 ; 1] ?',
      format: { kind: 'choix', choix: ['Non : f n’est pas continue sur [−1 ; 1], et 1/x ne s’annule jamais', 'Oui, d’après le TVI', 'Oui : x = 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypotheses-tvi', contexte: 'inverse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continuite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui par le TVI : le TVI exige la continuité sur tout [−1 ; 1]. Or 1/x n’est pas définie en 0, elle saute.' },
        { si: { choix: 2 }, texte: 'Tu as répondu x = 0 : 1/0 n’existe pas. 1/x ne vaut jamais 0.' },
      ],
      retourJuste: 'Oui : le TVI ne s’applique pas.',
      retourFaux: 'f n’est pas définie en 0, donc pas continue sur [−1 ; 1] : le TVI ne s’applique pas. Et 1/x ≠ 0 pour tout x.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-unicite', 'v-compter'] },
      enonce: 'f(x) = $x^{3} − 3x + 1$. Combien l’équation f(x) = 0 a-t-elle de solutions dans [−2 ; 2] ? (Calcule f(−2), f(−1), f(0), f(1), f(2).)',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: 'x3-3x+1' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui : trois changements de signe, et au plus trois racines.',
      retourFaux: 'f(−2) = −1, f(−1) = 3, f(0) = 1, f(1) = −1, f(2) = 3 : trois changements de signe, donc au moins 3 solutions ; un polynôme de degré 3 en a au plus 3.',
    },
    {
      id: 'q-encadrer',
      accompagnement: { nouveauxCas: ['v-continuite', 'v-encadrer'] },
      enonce: 'L’équation $x^{3} + 2x − 2 = 0$ a une unique solution α dans [0 ; 1]. Donne le nombre a tel que a < α < a + 0,1 (a a un chiffre après la virgule).',
      format: { kind: 'nombre', attendu: '0.7' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer', contexte: 'x3+2x-2' } },
      retourJuste: 'Oui : f(0,7) < 0 < f(0,8).',
      retourFaux: 'f(0,7) = 0,343 + 1,4 − 2 = −0,257 < 0 et f(0,8) = 0,512 + 1,6 − 2 = 0,112 > 0 : 0,7 < α < 0,8.',
    },
    {
      id: 'q-pb-produit',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-continuite', 'v-pb-produit'] },
      enonce: 'Calcule f(1) × f(2).',
      format: { kind: 'nombre', attendu: '-7' },
      evaluation: { niveau: 'application', situation: { capacite: 'changement-signe', contexte: 'f' } },
      retourJuste: 'Oui : négatif, donc changement de signe.',
      retourFaux: 'f(1) = 1 + 1 − 3 = −1 et f(2) = 8 + 2 − 3 = 7 : le produit vaut −7 < 0.',
    },
    {
      id: 'q-pb-conclure',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-compter', 't-unicite'] },
      enonce: 'Que peut-on conclure pour l’équation f(x) = 0 sur [1 ; 2], et pourquoi ?',
      format: { kind: 'choix', choix: ['Une unique solution : f est continue, strictement croissante (f′ > 0), et change de signe', 'Une unique solution, car f(1) et f(2) sont de signes contraires', 'Au moins deux solutions', 'Aucune solution'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclusion-tvi', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui : les trois arguments sont nécessaires.',
      retourFaux: 'Le changement de signe (avec la continuité) donne l’existence ; c’est f′(x) = $3x^{2}$ + 1 > 0 qui donne l’unicité.',
    },

    // ─── Variantes ───
    {
      id: 'v-enonce',
      accompagnement: { nouveauxCas: ['v-hypothese', 't-continuite'] },
      enonce: 'f est continue et strictement décroissante sur [0 ; 2], f(0) = 5 et f(2) = 1. L’équation f(x) = 3 :',
      format: { kind: 'choix', choix: ['a exactement une solution dans [0 ; 2]', 'a au moins deux solutions', 'n’a pas de solution', 'a une solution qui vaut 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enonce-tvi', contexte: 'bijection' } },
      retourJuste: 'Oui : continuité et stricte monotonie, avec 3 entre 1 et 5.',
      retourFaux: '3 est entre f(2) = 1 et f(0) = 5 : au moins une solution (TVI), et une seule car f est strictement décroissante.',
    },
    {
      id: 'v-hypothese',
      accompagnement: { nouveauxCas: ['v-unicite', 't-unicite'] },
      enonce: 'Pour affirmer que f(x) = k a UNE SEULE solution dans [a ; b], il faut, en plus de la continuité et de k entre f(a) et f(b) :',
      format: { kind: 'choix', choix: ['que f soit strictement monotone sur [a ; b]', 'rien de plus', 'que f(a) = 0', 'que f soit positive'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'hypotheses-tvi', contexte: 'unicite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’unicité demande la stricte monotonie : sans elle, la courbe peut couper plusieurs fois la droite y = k.',
    },
    {
      id: 'v-unicite',
      accompagnement: { nouveauxCas: ['v-continuite', 't-continuite'] },
      enonce: 'f est continue sur [−1 ; 4], f(−1) = 3 et f(4) = −2. On ne sait rien d’autre. Pour l’équation f(x) = 0 sur [−1 ; 4] :',
      format: { kind: 'choix', choix: ['il y a au moins une solution', 'il y a exactement une solution', 'il n’y a pas de solution', 'il y a exactement deux solutions'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclusion-tvi', contexte: 'existence-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Continuité et changement de signe : au moins une solution. Le nombre exact est inconnu sans monotonie.',
    },
    {
      id: 'v-continuite',
      accompagnement: { nouveauxCas: ['v-compter', 't-unicite'] },
      enonce: 'f(x) = 1/(x − 1) : f(0) = −1 et f(2) = 1. L’équation f(x) = 0 a-t-elle une solution dans [0 ; 2] ?',
      format: { kind: 'choix', choix: ['Non : f n’est pas continue en 1, et elle ne s’annule jamais', 'Oui, d’après le TVI', 'Oui : x = 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypotheses-tvi', contexte: 'inverse-decalee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continuite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f n’est pas définie en 1 : pas continue sur [0 ; 2], le TVI ne s’applique pas. Et 1/(x − 1) ≠ 0.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-unicite', 't-continuite'] },
      enonce: 'f(x) = $x^{3} − 6x^{2} + 9x − 1$. Combien l’équation f(x) = 0 a-t-elle de solutions dans [0 ; 4] ? (Calcule f(0), f(1), f(2), f(3), f(4).)',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-solutions', contexte: 'x3-6x2' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f(0) = −1, f(1) = 3, f(2) = 1, f(3) = −1, f(4) = 3 : trois changements de signe, et au plus trois racines : 3 solutions.',
    },
    {
      id: 'v-encadrer',
      accompagnement: { nouveauxCas: ['v-continuite', 't-unicite'] },
      enonce: 'L’équation $x^{3} + x − 5 = 0$ a une unique solution α dans [1 ; 2]. Donne le nombre a tel que a < α < a + 0,1 (a a un chiffre après la virgule).',
      format: { kind: 'nombre', attendu: '1.5' },
      evaluation: { niveau: 'application', situation: { capacite: 'encadrer', contexte: 'x3+x-5' } },
      retourJuste: 'Oui : f(1,5) < 0 < f(1,6).',
      retourFaux: 'f(1,5) = 3,375 + 1,5 − 5 = −0,125 < 0 et f(1,6) = 4,096 + 1,6 − 5 = 0,696 > 0 : 1,5 < α < 1,6.',
    },
    {
      id: 'v-pb-produit',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-continuite', 't-unicite'] },
      enonce: 'Calcule g(−1) × g(0).',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'changement-signe', contexte: 'g' } },
      retourJuste: 'Oui.',
      retourFaux: 'g(−1) = −1 − 1 + 1 = −1 et g(0) = 1 : le produit vaut −1 < 0.',
    },
    {
      id: 'v-pb-conclure',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-compter', 't-continuite'] },
      enonce: 'Que peut-on conclure pour l’équation g(x) = 0 sur [−1 ; 0], et pourquoi ?',
      format: { kind: 'choix', choix: ['Une unique solution : g est continue, strictement croissante (g′ > 0), et change de signe', 'Une unique solution, car g(−1) et g(0) sont de signes contraires', 'Au moins deux solutions', 'Aucune solution'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclusion-tvi', contexte: 'g' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le changement de signe donne l’existence ; g′(x) = $5x^{4}$ + 1 > 0 donne l’unicité.',
    },

    // ─── Transferts ───
    {
      id: 't-unicite',
      enonce: 'f est continue sur [0 ; 3], f(0) = 2 et f(3) = −1, et f n’est pas monotone. Combien de solutions a f(x) = 0 sur [0 ; 3] ?',
      format: { kind: 'choix', choix: ['Au moins une, sans pouvoir dire combien', 'Exactement une'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclusion-tvi', contexte: 'non-monotone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unicite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sans monotonie, le TVI donne seulement « au moins une » solution.',
    },
    {
      id: 't-continuite',
      enonce: 'f(x) = 1/(x + 2) : f(−3) = −1 et f(0) = 1/2. Peut-on conclure, par le TVI, que f s’annule sur [−3 ; 0] ?',
      format: { kind: 'choix', choix: ['Non : f n’est pas continue sur [−3 ; 0] (valeur interdite −2)', 'Oui, d’après le TVI'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'hypotheses-tvi', contexte: 'inverse-moins-2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continuite'] }],
      retourJuste: 'Oui : et en effet 1/(x + 2) ne s’annule jamais.',
      retourFaux: 'f n’est pas définie en −2, qui est dans [−3 ; 0] : le TVI ne s’applique pas. Et 1/(x + 2) ≠ 0 pour tout x.',
    },

    // ─── Sondes ───
    {
      id: 's-unicite',
      enonce: 'Une fonction continue qui passe de −1 à 3 peut-elle s’annuler trois fois entre les deux ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'unicite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle peut monter, redescendre, remonter.',
      retourFaux: 'Oui : $x^{3}$ − 3x + 1 sur [−2 ; 2] le fait.',
    },
    {
      id: 's-continuite',
      enonce: 'La fonction 1/x passe de −1 (en −1) à 1 (en 1). S’annule-t-elle entre les deux ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'continuite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle ne s’annule jamais, faute de continuité en 0.',
      retourFaux: '1/x ≠ 0 pour tout x : elle « saute » en 0.',
    },
  ],
};
