import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Statistique à deux variables, sous-chapitre « Point moyen » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. G(x̄ ; ȳ), moyennes pondérées par les effectifs, G n'est pas forcément un
 * point du nuage, effet d'une translation, droite d'ajustement passant par G.
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : moyenne non pondérée (valeurs distinctes) ; milieu des valeurs extrêmes pris pour la moyenne.
 * Vérifications : src/tutor/statistiques.test.ts.
 */

export const SEANCE_MATHS_STATISTIQUES_POINT_MOYEN: Seance = {
  id: 'seance-maths-statistiques-point-moyen',
  titre: 'Le point moyen',
  subjectId: 'maths',
  objectif: 'Calculer les coordonnées du point moyen d’une série double, avec ou sans effectifs, et s’en servir.',
  objectifs: [
    'Calculer les coordonnées du point moyen G.',
    'Savoir ce qu’il représente (et ce qu’il n’est pas).',
    'Le calculer avec des effectifs, et s’en servir pour une droite d’ajustement.',
  ],
  chapterId: 'statistiques',
  notions: ['serie-double'],
  competencyId: 'maths.stats.ajustement',
  sousChapitre: 'maths/statistiques/point-moyen',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-droite': ['v-droite'],
    'q-dans-nuage': ['v-dans-nuage'],
    'q-translation': ['v-translation'],
    'q-calcul': ['v-calcul'],
    'q-ordonnee': ['v-ordonnee'],
    'q-pb-x': ['v-pb-x'],
    'q-pb-y': ['v-pb-y'],
  },
  limite: 'Les sommes se posent sur papier ou à la calculatrice : ici on vérifie les coordonnées obtenues.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-dans-nuage' },
    { kind: 'question', id: 'q-translation' },
    { kind: 'explication', id: 'e-effectifs' },
    { kind: 'question', id: 'q-pb-x' },
    { kind: 'question', id: 'q-pb-y' },
    { kind: 'question', id: 'q-droite' },
    { kind: 'question', id: 'q-ordonnee' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-p', titre: 'Une série avec effectifs (données fictives)', texte: 'Sur 4 jours, on relève la pluie x (en cm) et le nombre y de clients d’un marché (en centaines).\n\n(1 ; 4) : 2 jours\n(2 ; 4) : 1 jour\n(5 ; 7) : 1 jour' },
    { id: 'c-q', titre: 'Une autre série avec effectifs (données fictives)', texte: 'Sur 5 semaines, on relève le prix x d’un article (en centaines de FCFA) et les ventes y (en dizaines).\n\n(0 ; 10) : 3 semaines\n(2 ; 7) : 1 semaine\n(6 ; 2) : 1 semaine' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Le point moyen G',
      approches: [
        {
          titre: 'La définition, et ce qu’il représente',
          texte: 'Le point moyen G a pour coordonnées les moyennes des deux caractères :\nG($\\bar{x}$ ; $\\bar{y}$), avec $\\bar{x} = \\frac{1}{n}\\sum x_{i}$ et $\\bar{y} = \\frac{1}{n}\\sum y_{i}$.\n\nG est le « centre » du nuage. Ce n’est pas forcément un point du nuage, ni le milieu des points extrêmes.\n\nSi on ajoute 2 à tous les xᵢ, $\\bar{x}$ augmente de 2 : G se décale de 2 vers la droite, $\\bar{y}$ ne bouge pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'G est le point d’équilibre du nuage : son abscisse est la moyenne des x, son ordonnée la moyenne des y.',
        },
      ],
      exemple: { enonce: 'x : 2 ; 5 ; 8 ; 9 et y : 1 ; 3 ; 4 ; 8.', etapes: ['$\\bar{x}$ = (2 + 5 + 8 + 9)/4 = 24/4 = 6.', '$\\bar{y}$ = (1 + 3 + 4 + 8)/4 = 16/4 = 4.', 'G(6 ; 4), qui n’est aucun des quatre points.'] },
    },
    {
      id: 'e-effectifs',
      titre: 'Avec des effectifs, et à quoi sert G',
      approches: [
        {
          titre: 'Pondérer, puis utiliser G',
          texte: 'Quand un couple revient plusieurs fois, chaque valeur compte autant de fois que son effectif :\n$\\bar{x} = \\frac{1}{N}\\sum n_{i}x_{i}$, où N est l’effectif total.\nFaire la moyenne des valeurs sans les effectifs oublie que certains couples comptent plusieurs fois.\n\nUsage : les droites d’ajustement (régression) passent toujours par G. Si y = ax + b passe par G, alors $\\bar{y}$ = a$\\bar{x}$ + b, ce qui donne b.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un couple qui revient 2 fois compte double dans la moyenne. Et G sert de point d’appui à la droite d’ajustement.',
        },
      ],
      exemple: { enonce: '(1 ; 4) deux fois, (2 ; 4) une fois, (5 ; 7) une fois : calcule $\\bar{x}$.', etapes: ['Effectif total : N = 2 + 1 + 1 = 4.', 'Somme pondérée : 2 × 1 + 1 × 2 + 1 × 5 = 9.', '$\\bar{x}$ = 9/4 (et non (1 + 2 + 5)/3).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le calcul',
          texte: 'G($\\bar{x}$ ; $\\bar{y}$) : somme des valeurs (pondérées par les effectifs) divisée par l’effectif total.',
        },
        {
          titre: 'L’usage',
          texte: 'Les droites d’ajustement passent par G : cela permet de trouver b dans y = ax + b, ou de vérifier ses calculs.',
        },
      ],
      exemple: { enonce: 'y = 2x + b passe par G(3 ; 7).', etapes: ['7 = 2 × 3 + b.', 'b = 1.'] },
    },
    {
      id: 'x-ponderee',
      titre: 'Compter chaque valeur autant de fois que son effectif',
      approches: [
        {
          titre: 'Le piège',
          texte: 'Série c-q : (0 ; 10) revient 3 fois. N = 5, et $\\bar{x} = \\frac{3 × 0 + 2 + 6}{5} = \\frac{8}{5}$.\n\n$\\frac{0 + 2 + 6}{3}$ = $\\frac{8}{3}$ fait comme si chaque couple n’était là qu’une fois.',
        },
        {
          titre: 'Un contrôle',
          texte: 'On divise par l’effectif TOTAL N (somme des effectifs), pas par le nombre de couples différents.',
        },
      ],
      exemple: { enonce: 'x = 1 (3 fois) et x = 5 (1 fois).', etapes: ['N = 4.', '$\\bar{x} = \\frac{3 + 5}{4}$ = 2.'] },
    },
    {
      id: 'x-milieu',
      titre: 'La moyenne n’est pas le milieu des extrêmes',
      approches: [
        {
          titre: 'Un exemple',
          texte: 'x : 2 ; 5 ; 8 ; 9. Le milieu de 2 et 9 est 5,5, mais la moyenne est $\\frac{24}{4}$ = 6.\n\nLa moyenne utilise TOUTES les valeurs ; le milieu n’utilise que la plus petite et la plus grande.',
        },
        {
          titre: 'La méthode',
          texte: 'Additionner toutes les valeurs, puis diviser par leur nombre.',
        },
      ],
      exemple: { enonce: 'x : 1 ; 3 ; 4 ; 12.', etapes: ['Milieu des extrêmes : 6,5.', 'Moyenne : $\\frac{20}{4}$ = 5.'] },
    },
  ],

  hypotheses: [
    { id: 'ponderee', erreurId: 'maths.statistiques.moyenne-non-ponderee', libelle: 'tu as peut-être fait la moyenne des valeurs sans tenir compte des effectifs', sondes: ['s-ponderee'], explication: 'x-ponderee', transferts: ['t-ponderee'] },
    { id: 'milieu', erreurId: 'maths.statistiques.milieu-extremes', libelle: 'tu as peut-être pris le milieu de la plus petite et de la plus grande valeur', sondes: ['s-milieu'], explication: 'x-milieu', transferts: ['t-milieu'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-droite', 'v-definition'] },
      enonce: 'Le point moyen d’une série double a pour coordonnées :',
      format: { kind: 'choix', choix: ['($\\bar{x}$ ; $\\bar{y}$)', '($\\bar{y}$ ; $\\bar{x}$)', 'le point du nuage le plus central', 'le milieu du premier et du dernier point'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'general' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['milieu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’ordre compte : x d’abord (abscisse), y ensuite.' },
        { si: { choix: 2 }, texte: 'G n’est pas forcément un point du nuage : on le calcule avec les moyennes.' },
        { si: { choix: 3 }, texte: 'Le milieu des extrêmes ne tient pas compte des autres points.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'G($\\bar{x}$ ; $\\bar{y}$) : les moyennes des deux caractères.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-ordonnee', 'v-calcul'] },
      enonce: 'x : 2 ; 5 ; 8 ; 9. Calcule $\\bar{x}$.',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne', contexte: 'quatre-valeurs' } },
      diagnostics: [{ si: { valeur: '5,5' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $\\frac{24}{4}$.',
      retourFaux: '2 + 5 + 8 + 9 = 24 et 24 ÷ 4 = 6.',
    },
    {
      id: 'q-dans-nuage',
      accompagnement: { nouveauxCas: ['v-translation', 'v-dans-nuage'] },
      enonce: 'Le nuage a pour points (1 ; 1), (2 ; 5) et (6 ; 3). Le point moyen G :',
      format: { kind: 'choix', choix: ['est G(3 ; 3), qui n’est pas un point du nuage', 'est forcément l’un des trois points', 'est (2 ; 5), le point du milieu', 'n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'position', contexte: 'trois-points' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['milieu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'G se calcule avec les moyennes : (1 + 2 + 6)/3 = 3 et (1 + 5 + 3)/3 = 3. (3 ; 3) n’est pas un des trois points.' },
        { si: { choix: 2 }, texte: 'Le « point du milieu » n’est pas le point moyen : on fait les moyennes.' },
        { si: { choix: 3 }, texte: 'Tout nuage a un point moyen.' },
      ],
      retourJuste: 'Oui : $\\bar{x} = \\frac{9}{3}$, $\\bar{y} = \\frac{9}{3}$.',
      retourFaux: '$\\bar{x}$ = 3 et $\\bar{y}$ = 3 : G(3 ; 3), qui n’est pas un point du nuage.',
    },
    {
      id: 'q-translation',
      accompagnement: { nouveauxCas: ['v-dans-nuage', 'v-translation'] },
      enonce: 'Le point moyen d’une série est G(4 ; 10). On ajoute 2 à toutes les valeurs de x. Le nouveau point moyen est :',
      format: { kind: 'choix', choix: ['(6 ; 10)', '(4 ; 12)', '(6 ; 12)', '(4 ; 10)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'x-plus-deux' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'On a changé x, pas y : seul $\\bar{x}$ augmente de 2.' },
        { si: { choix: 2 }, texte: '$\\bar{y}$ ne change pas, puisqu’on n’a pas touché aux y.' },
        { si: { choix: 3 }, texte: 'Ajouter 2 à tous les x augmente leur moyenne de 2.' },
      ],
      retourJuste: 'Oui : $\\bar{x}$ augmente de 2, $\\bar{y}$ ne change pas.',
      retourFaux: 'Seules les valeurs de x changent : $\\bar{x}$ = 6, $\\bar{y}$ = 10.',
    },
    {
      id: 'q-pb-x',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-x'] },
      enonce: 'Calcule $\\bar{x}$.',
      format: { kind: 'nombre', attendu: '9/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'p' } },
      aide: 'Tu peux écrire une fraction, par exemple 7/3.',
      diagnostics: [{ si: { valeur: '8/3' }, hypotheses: ['ponderee'] }, { si: { valeur: '3' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $\\frac{2 + 2 + 5}{4}$.',
      retourFaux: 'N = 4 : $\\bar{x} = \\frac{2 × 1 + 2 + 5}{4} = \\frac{9}{4}$.',
    },
    {
      id: 'q-pb-y',
      contexte: 'c-p',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-y'] },
      enonce: 'Calcule $\\bar{y}$.',
      format: { kind: 'nombre', attendu: '19/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'p-y' } },
      aide: 'Tu peux écrire une fraction, par exemple 7/3.',
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['ponderee'] }, { si: { valeur: '11/2' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\bar{y} = \\frac{2 × 4 + 4 + 7}{4} = \\frac{19}{4}$.',
    },
    {
      id: 'q-droite',
      accompagnement: { nouveauxCas: ['v-definition', 'v-droite'] },
      enonce: 'La droite de régression de y en x passe toujours par :',
      format: { kind: 'choix', choix: ['le point moyen G', 'l’origine du repère', 'le premier point du nuage', 'le point le plus haut du nuage'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'droite-par-G', contexte: 'y-en-x' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Rien n’oblige la droite à passer par l’origine. Elle passe par G.' },
        { si: { choix: 2 }, texte: 'Le premier point n’a rien de spécial : la droite passe par G.' },
        { si: { choix: 3 }, texte: 'La droite passe par le centre du nuage, G.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les droites de régression passent par G($\\bar{x}$ ; $\\bar{y}$).',
    },
    {
      id: 'q-ordonnee',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-ordonnee'] },
      enonce: 'Une droite d’ajustement a pour équation y = 2x + b et passe par G(3 ; 7). Calcule b.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee-origine', contexte: 'pente-deux' } },
      retourJuste: 'Oui : 7 = 6 + b.',
      retourFaux: 'G est sur la droite : 7 = 2 × 3 + b, donc b = 1.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-droite', 't-milieu'] },
      enonce: 'Pour obtenir l’ordonnée du point moyen, on calcule :',
      format: { kind: 'choix', choix: ['la moyenne des yᵢ', 'la moyenne des xᵢ', 'la plus grande valeur de y', 'le milieu de la plus petite et de la plus grande valeur de y'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'ordonnee' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’ordonnée de G est $\\bar{y}$.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-ordonnee', 't-ponderee'] },
      enonce: 'x : 1 ; 3 ; 4 ; 12. Calcule $\\bar{x}$.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne', contexte: 'valeur-extreme' } },
      diagnostics: [{ si: { valeur: '6,5' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $\\frac{20}{4}$.',
      retourFaux: '1 + 3 + 4 + 12 = 20, et 20 ÷ 4 = 5.',
    },
    {
      id: 'v-dans-nuage',
      accompagnement: { nouveauxCas: ['v-translation', 't-milieu'] },
      enonce: 'Le nuage a pour points (0 ; 2), (1 ; 0), (5 ; 1). Les coordonnées de G sont :',
      format: { kind: 'choix', choix: ['(2 ; 1)', '(1 ; 0)', '(2,5 ; 1)', '(5 ; 1)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'position', contexte: 'trois-points-b' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : G n’est pas un point du nuage.',
      retourFaux: '$\\bar{x} = \\frac{6}{3}$ = 2 et $\\bar{y} = \\frac{3}{3}$ = 1.',
    },
    {
      id: 'v-translation',
      accompagnement: { nouveauxCas: ['v-dans-nuage', 't-ponderee'] },
      enonce: 'Le point moyen d’une série est G(5 ; 8). On retire 3 à toutes les valeurs de y. Le nouveau point moyen est :',
      format: { kind: 'choix', choix: ['(5 ; 5)', '(2 ; 8)', '(2 ; 5)', '(5 ; 8)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'translation', contexte: 'y-moins-trois' } },
      retourJuste: 'Oui.',
      retourFaux: '$\\bar{y}$ diminue de 3, $\\bar{x}$ ne change pas.',
    },
    {
      id: 'v-pb-x',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-calcul', 't-ponderee'] },
      enonce: 'Calcule $\\bar{x}$.',
      format: { kind: 'nombre', attendu: '8/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'q' } },
      aide: 'Tu peux écrire une fraction, par exemple 7/3.',
      diagnostics: [{ si: { valeur: '8/3' }, hypotheses: ['ponderee'] }, { si: { valeur: '3' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'N = 5 : $\\bar{x} = \\frac{3 × 0 + 2 + 6}{5} = \\frac{8}{5}$.',
    },
    {
      id: 'v-pb-y',
      contexte: 'c-q',
      accompagnement: { nouveauxCas: ['v-calcul', 't-milieu'] },
      enonce: 'Calcule $\\bar{y}$.',
      format: { kind: 'nombre', attendu: '39/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'q-y' } },
      aide: 'Tu peux écrire une fraction, par exemple 7/3.',
      diagnostics: [{ si: { valeur: '19/3' }, hypotheses: ['ponderee'] }, { si: { valeur: '6' }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui.',
      retourFaux: '$\\bar{y} = \\frac{3 × 10 + 7 + 2}{5} = \\frac{39}{5}$.',
    },
    {
      id: 'v-droite',
      accompagnement: { nouveauxCas: ['v-definition', 't-ponderee'] },
      enonce: 'On a calculé une droite de régression y = 1,5x + 2 et le point moyen G(2 ; 6). Que conclure ?',
      format: { kind: 'choix', choix: ['Il y a une erreur : la droite devrait passer par G', 'Tout va bien', 'G est mal placé dans le nuage, c’est normal', 'On ne peut rien vérifier'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'droite-par-G', contexte: 'controle' } },
      retourJuste: 'Oui : 1,5 × 2 + 2 = 5 ≠ 6.',
      retourFaux: 'La droite doit passer par G ; or 1,5 × 2 + 2 = 5, pas 6 : il y a une erreur.',
    },
    {
      id: 'v-ordonnee',
      accompagnement: { nouveauxCas: ['v-calcul', 't-milieu'] },
      enonce: 'Une droite d’ajustement a pour équation y = −0,5x + b et passe par G(4 ; 6). Calcule b.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'ordonnee-origine', contexte: 'pente-negative' } },
      retourJuste: 'Oui : 6 = −2 + b.',
      retourFaux: '6 = −0,5 × 4 + b = −2 + b, donc b = 8.',
    },

    // ─── Transferts ───
    {
      id: 't-ponderee',
      enonce: 'Dans une classe, 3 élèves ont 2 frères et sœurs et 1 élève en a 6. Le nombre moyen de frères et sœurs est :',
      format: { kind: 'choix', choix: ['3', '4'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'effectifs', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ponderee', 'milieu'] }],
      retourJuste: 'Oui : $\\frac{3 × 2 + 6}{4}$.',
      retourFaux: '$\\frac{3 × 2 + 1 × 6}{4} = \\frac{12}{4}$ = 3.',
    },
    {
      id: 't-milieu',
      enonce: 'Températures relevées : 20 ; 21 ; 22 ; 33 (°C). La température moyenne est :',
      format: { kind: 'choix', choix: ['24', '26,5'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'moyenne', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu'] }],
      retourJuste: 'Oui : $\\frac{96}{4}$.',
      retourFaux: '20 + 21 + 22 + 33 = 96 et 96 ÷ 4 = 24. 26,5 est le milieu de 20 et 33.',
    },

    // ─── Sondes ───
    {
      id: 's-ponderee',
      enonce: 'Une valeur apparaît 3 fois dans une série. Dans la moyenne, elle compte :',
      format: { kind: 'choix', choix: ['3 fois', '1 fois'], bonne: 0 },
      sonde: { hypothese: 'ponderee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle compte autant de fois qu’elle apparaît.',
    },
    {
      id: 's-milieu',
      enonce: 'La moyenne de 1 ; 2 ; 9 est-elle égale à 5, le milieu de 1 et 9 ?',
      format: { kind: 'choix', choix: ['Non, elle vaut 4', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'milieu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : $\\frac{12}{3}$ = 4.',
      retourFaux: '$\\frac{1 + 2 + 9}{3}$ = 4, pas 5.',
    },
  ],
};
