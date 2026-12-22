import type { Figure, Point } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-6 — Terminale C, Mathématiques, Statistique à deux variables : nuage de points et ajustement affine.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : exploitation de données. Le gabarit (src/content/parcours/methodes.ts) demande de LIRE une donnée
 * (tableau ou graphique), de CALCULER un indicateur (variance, covariance, coefficients, corrélation) et
 * d'INTERPRÉTER le résultat avec prudence (sens, limites de l'ajustement).
 * Cahier des charges M1 (docs/maths/m1-cahier-des-charges.md) :
 *   - le transfert autonome se vérifie dans DEUX contextes inédits, de domaines différents, jamais vus dans la
 *     séance : altitude et température (géographie physique), prix d'un billet et spectateurs (économie) ;
 *   - une valeur approchée n'est acceptée que si l'énoncé annonce la précision (« arrondi au centième ») ; toutes les
 *     autres réponses sont comparées exactement.
 * TOUTES LES DONNÉES SONT FICTIVES (dit dans chaque énoncé) ; elles ont été choisies pour des calculs à la main.
 * src/tutor/ajustement.test.ts recalcule chaque indicateur à partir des séries ET des points des figures.
 */

const r = String.raw;

/** Nuage de points d'une série, avec (option) la droite d'ajustement et le point moyen. */
export function nuage(description: string, xs: number[], ys: number[], cadre: Figure['cadre'], graduations: { x: number[]; y: number[] }, droite?: { a: number; b: number; G: Point }): Figure {
  // Graduations écrites : sans elles, on ne lit pas les valeurs (vu à 360 px au pilote M1-6).
  const dx = (cadre.x[1] - cadre.x[0]) / 14;
  const dy = (cadre.y[1] - cadre.y[0]) / 12;
  return {
    description,
    cadre,
    axes: true,
    grille: true,
    elements: [
      ...graduations.x.map((x) => ({ k: 'texte' as const, en: [x, -dy] as Point, t: String(x).replace('.', ','), ton: 'gris' as const })),
      ...graduations.y.map((y) => ({ k: 'texte' as const, en: [-dx, y] as Point, t: String(y), ton: 'gris' as const })),
      ...xs.map((x, k) => ({ k: 'point' as const, en: [x, ys[k]] as Point })),
      ...(droite
        ? [
            { k: 'droite' as const, par: [cadre.x[0], droite.a * cadre.x[0] + droite.b] as Point, vers: [cadre.x[1], droite.a * cadre.x[1] + droite.b] as Point, ton: 'accent' as const },
            { k: 'point' as const, en: droite.G, nom: 'G', ton: 'accent' as const },
          ]
        : []),
    ],
  };
}

// Série A (cours) : heures de révision x et note sur 20 y de cinq élèves.
const XA = [1, 2, 3, 4, 5];
const YA = [4, 8, 10, 10, 13];
// Série B (variantes) : âge d'une voiture x (années) et prix de revente y (millions de FCFA).
const XB = [2, 4, 6, 8, 10];
const YB = [10, 9, 6, 6, 4];
// Transfert 1 (géographie physique) : altitude x (km) et température y (°C).
const XC = [0, 0.5, 1, 1.5, 2];
const YC = [26, 20, 20, 16, 13];
// Transfert 2 (économie) : prix du billet x (centaines de FCFA) et spectateurs y (centaines).
const XD = [2, 3, 4, 5, 6];
const YD = [17, 11, 11, 7, 4];

export const SERIES_AJUSTEMENT = { A: [XA, YA], B: [XB, YB], C: [XC, YC], D: [XD, YD] } as const;

const NUAGE_A = nuage('Nuage de points de la série A : heures de révision en abscisse (de 1 à 5), note sur 20 en ordonnée. Points (1 ; 4), (2 ; 8), (3 ; 10), (4 ; 10), (5 ; 13).', XA, YA, { x: [-0.8, 6], y: [-2, 15] }, { x: [1, 2, 3, 4, 5], y: [5, 10, 15] });
const NUAGE_A_DROITE = nuage('Le même nuage avec la droite d’ajustement y = 2x + 3, qui passe par le point moyen G(3 ; 9).', XA, YA, { x: [-0.8, 6], y: [-2, 15] }, { x: [1, 2, 3, 4, 5], y: [5, 10, 15] }, { a: 2, b: 3, G: [3, 9] });
const NUAGE_B = nuage('Nuage de points de la série B : âge de la voiture en années en abscisse (2 à 10), prix de revente en millions de FCFA en ordonnée. Points (2 ; 10), (4 ; 9), (6 ; 6), (8 ; 6), (10 ; 4).', XB, YB, { x: [-1.6, 12], y: [-1.6, 12] }, { x: [2, 4, 6, 8, 10], y: [5, 10] });
const NUAGE_C = nuage('Nuage de points : altitude en km en abscisse (0 à 2), température en °C en ordonnée. Points (0 ; 26), (0,5 ; 20), (1 ; 20), (1,5 ; 16), (2 ; 13).', XC, YC, { x: [-0.35, 2.5], y: [-4, 30] }, { x: [0.5, 1, 1.5, 2], y: [10, 20, 30] });
const NUAGE_D = nuage('Nuage de points : prix du billet en centaines de FCFA en abscisse (2 à 6), spectateurs en centaines en ordonnée. Points (2 ; 17), (3 ; 11), (4 ; 11), (5 ; 7), (6 ; 4).', XD, YD, { x: [-1, 7], y: [-2.6, 20] }, { x: [2, 4, 6], y: [5, 10, 15, 20] });

export const SEANCE_MATHS_STATISTIQUES_AJUSTEMENT: Seance = {
  id: 'seance-maths-statistiques-ajustement',
  titre: 'Nuage de points et ajustement affine',
  subjectId: 'maths',
  objectif: 'Lire un nuage de points, calculer variance, covariance, droite d’ajustement et coefficient de corrélation, puis interpréter le résultat sans lui faire dire plus que les données.',
  chapterId: 'statistiques',
  notions: ['serie-double', 'ajustement'],
  competencyId: 'maths.stats.ajustement',
  sousChapitre: 'maths/statistiques/ajustement-affine',
  review: 'pending',
  variantes: {
    'q-lire': ['v-lire'],
    'q-variance': ['v-variance'],
    'q-covariance': ['v-covariance'],
    'q-formule': ['v-formule'],
    'q-a': ['v-a'],
    'q-b': ['v-b'],
    'q-estimation': ['v-estimation'],
    'q-r': ['v-r'],
    'q-sens-r': ['v-sens-r'],
    'q-extrapolation': ['v-extrapolation'],
  },
  limite: 'Les séries ont cinq valeurs pour que les calculs se fassent à la main. Avec plus de données, on remplit un tableau (xᵢ², yᵢ², xᵢyᵢ) ou on utilise la calculatrice : cela se travaille sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'question', id: 'q-lire' },
    { kind: 'explication', id: 'e-indicateurs' },
    { kind: 'question', id: 'q-variance' },
    { kind: 'question', id: 'q-covariance' },
    { kind: 'explication', id: 'e-ajustement' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-a' },
    { kind: 'question', id: 'q-b' },
    { kind: 'question', id: 'q-estimation' },
    { kind: 'explication', id: 'e-correlation' },
    { kind: 'question', id: 'q-r' },
    { kind: 'question', id: 'q-sens-r' },
    { kind: 'explication', id: 'e-limites' },
    { kind: 'question', id: 'q-extrapolation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés (séries) ───────────────────────────────────────────────
  contextes: [
    {
      id: 'c-serie-a',
      titre: 'Révisions et notes (données fictives)',
      texte: 'Cinq élèves notent leurs heures de révision x et leur note sur 20 y à un devoir.\n\nx : 1 ; 2 ; 3 ; 4 ; 5\n\ny : 4 ; 8 ; 10 ; 10 ; 13',
      figure: NUAGE_A,
    },
    {
      id: 'c-serie-b',
      titre: 'Âge et prix d’une voiture (données fictives)',
      texte: 'Un garage relève l’âge x (en années) et le prix de revente y (en millions de FCFA) de cinq voitures du même modèle.\n\nx : 2 ; 4 ; 6 ; 8 ; 10\n\ny : 10 ; 9 ; 6 ; 6 ; 4',
      figure: NUAGE_B,
    },
    {
      id: 'c-altitude',
      titre: 'Altitude et température (données fictives)',
      texte: 'Une même matinée, on relève la température y (en °C) à cinq altitudes x (en km) sur le flanc d’une montagne.\n\nx : 0 ; 0,5 ; 1 ; 1,5 ; 2\n\ny : 26 ; 20 ; 20 ; 16 ; 13',
      figure: NUAGE_C,
    },
    {
      id: 'c-spectacle',
      titre: 'Prix du billet et spectateurs (données fictives)',
      texte: 'Une salle essaie cinq prix de billet x (en centaines de FCFA) et compte les spectateurs y (en centaines).\n\nx : 2 ; 3 ; 4 ; 5 ; 6\n\ny : 17 ; 11 ; 11 ; 7 ; 4',
      figure: NUAGE_D,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Deux mesures pour chaque individu',
      approches: [
        {
          titre: 'Le nuage de points',
          texte: 'Pour chaque élève, on a DEUX nombres : ses heures de révision x et sa note y. On place le point (x ; y) : l’ensemble de ces points est le nuage.\n\nIci, les points montent de gauche à droite, presque alignés. Peut-on résumer ce lien par une droite, et s’en servir pour prévoir ?',
          figure: NUAGE_A,
        },
        {
          titre: 'Ce qu’on va faire',
          texte: 'Calculer des indicateurs : point moyen, variances, covariance.\n\nEn déduire une droite d’ajustement, et mesurer avec le coefficient r si elle résume bien le nuage.\n\nPuis interpréter avec prudence : ce que la droite permet de dire, et ce qu’elle ne permet pas.',
        },
      ],
      exemple: {
        enonce: 'Lire le point de l’élève qui a révisé 2 h.',
        etapes: ['On cherche l’abscisse 2 : le point est (2 ; 8).', 'Cet élève a eu 8 sur 20.'],
      },
    },
    {
      id: 'e-indicateurs',
      titre: 'Point moyen, variance, covariance',
      approches: [
        {
          titre: 'Les formules',
          texte: r`Le point moyen est $G(\bar{x} ; \bar{y})$.

$V(x) = \dfrac{1}{n}\sum x_i^2 - \bar{x}^2$ mesure la dispersion des $x_i$.

$\text{cov}(x, y) = \dfrac{1}{n}\sum x_i y_i - \bar{x}\,\bar{y}$ dit si $x$ et $y$ varient dans le même sens (positive) ou en sens contraire (négative).`,
        },
        {
          titre: 'Deux oublis fréquents',
          texte: r`On DIVISE par l’effectif $n$ : une variance est une moyenne.

Puis on RETRANCHE $\bar{x}^2$ (ou $\bar{x}\,\bar{y}$) : sans cela, on obtient la moyenne des carrés (ou des produits), pas la variance (ou la covariance).`,
        },
      ],
      exemple: {
        enonce: 'Série A : moyennes et somme des produits.',
        etapes: [r`$\bar{x} = 15 / 5 = 3$ et $\bar{y} = 45 / 5 = 9$.`, r`$\sum x_i y_i = 4 + 16 + 30 + 40 + 65 = 155$.`, r`$\dfrac{155}{5} = 31$, puis on retranche $3 \times 9 = 27$.`],
      },
    },
    {
      id: 'e-ajustement',
      titre: 'La droite d’ajustement',
      approches: [
        {
          titre: 'Droite de régression de y en x',
          texte: r`Elle a pour équation $y = ax + b$ avec :

$a = \dfrac{\text{cov}(x, y)}{V(x)}$ et $b = \bar{y} - a\bar{x}$.

La seconde formule dit que la droite passe par le point moyen $G$.`,
          figure: NUAGE_A_DROITE,
        },
        {
          titre: 'S’en servir',
          texte: 'On remplace x par une valeur pour ESTIMER y. Par exemple, pour un élève qui révise 3,5 h, la droite donne une note estimée.\n\nC’est une estimation : les vrais points sont au-dessus ou au-dessous de la droite.',
        },
      ],
      exemple: {
        enonce: 'Si cov = 4 et V(x) = 2, avec G(3 ; 9) :',
        etapes: [r`$a = 4 / 2 = 2$.`, r`$b = 9 - 2 \times 3 = 3$ : $y = 2x + 3$.`],
      },
    },
    {
      id: 'e-correlation',
      titre: 'Le coefficient de corrélation',
      approches: [
        {
          titre: 'La formule, et ce qu’il mesure',
          texte: '$r = \\dfrac{\\text{cov}(x, y)}{\\sigma(x)\\,\\sigma(y)}$, avec $\\sigma(x) = \\sqrt{V(x)}$.\n$r$ est toujours entre $-1$ et $1$, et a le signe de la covariance.\n\nPlus |r| est proche de 1, plus les points sont proches d’une droite : l’ajustement affine est justifié. Proche de 0 : pas de lien affine.\n\nr mesure un ALIGNEMENT. Il ne dit pas que x est la CAUSE de y.',
        },
        {
          titre: 'Plus simplement',
          texte: 'r est une note d’alignement entre −1 et 1. Proche de 1 (ou −1) : les points collent à la droite.',
        },
      ],
      exemple: { enonce: 'Série A : V(x) = 2, V(y) = 8,8, cov = 4.', etapes: ['$\\sigma(x)\\,\\sigma(y) = \\sqrt{2 \\times 8,8} = \\sqrt{17,6}$ ≈ 4,20.', '$r = 4 / 4,20 \\approx 0,95$.', 'Proche de 1 : les points sont presque alignés.'] },
    },
    {
      id: 'e-limites',
      titre: 'Ce que la droite ne dit pas',
      approches: [
        {
          titre: 'Rester près des données',
          texte: 'La droite résume des points observés entre 1 h et 5 h. Loin de cet intervalle, rien ne dit que le lien reste le même : c’est une EXTRAPOLATION.\n\nPour 24 h de révision, y = 2 × 24 + 3 = 51 : une note impossible sur 20.',
          figure: NUAGE_A_DROITE,
        },
        {
          titre: 'Lien ou cause ?',
          texte: 'Un bon alignement ne prouve pas que x cause y. Les élèves qui révisent plus ont peut-être aussi plus d’aide à la maison, ou plus de temps.\n\nOn écrit donc « les notes sont liées aux heures de révision », pas « réviser fait monter la note de 2 points par heure pour chacun ».',
        },
      ],
      exemple: {
        enonce: 'Que dire d’une estimation pour 3,5 h ?',
        etapes: ['3,5 h est entre 1 h et 5 h : l’estimation est raisonnable.', 'Elle reste approximative : chaque élève peut s’en écarter.'],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: r`Lire les données, calculer $\bar{x}$, $\bar{y}$.

$V(x)$ et $\text{cov}(x, y)$ : diviser par $n$, puis retrancher le produit des moyennes.

$a = \dfrac{\text{cov}}{V(x)}$ et $b = \bar{y} - a\bar{x}$.

$r$ proche de $\pm 1$ : ajustement justifié.`,
        },
        {
          titre: 'Les pièges',
          texte: 'Oublier de diviser par n, ou de retrancher le produit des moyennes.\n\nDiviser par V(y) au lieu de V(x) pour la droite de y en x.\n\nConclure au-delà des données : extrapoler loin, parler de cause, appliquer la droite à chaque individu.',
        },
      ],
      exemple: {
        enonce: 'Contrôler une droite d’ajustement.',
        etapes: ['Elle doit passer par G : remplacer x par x̄ doit donner ȳ.', 'Le signe de a est celui de la covariance et de r.'],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-moyennes',
      titre: 'Retrancher le produit des moyennes',
      approches: [
        {
          titre: 'Pourquoi on retranche',
          texte: r`$\dfrac{1}{n}\sum x_i^2$ est la moyenne des carrés. Elle est grande dès que les $x_i$ sont grands, même s’ils sont tous égaux.

La variance mesure l’écart AUTOUR de la moyenne : on retire $\bar{x}^2$. De même, la covariance retire $\bar{x}\,\bar{y}$.`,
        },
        {
          titre: 'Un contrôle',
          texte: 'Si tous les xᵢ valaient 5, la dispersion serait nulle. La moyenne des carrés vaudrait 25, et 25 − 5² = 0 : seule la formule complète donne 0.',
        },
      ],
      exemple: {
        enonce: 'Série A : V(x).',
        etapes: [r`$\dfrac{1 + 4 + 9 + 16 + 25}{5} = 11$.`, r`$V(x) = 11 - 3^2 = 2$.`],
      },
    },
    {
      id: 'x-n',
      titre: 'Diviser par l’effectif',
      approches: [
        {
          titre: 'Une variance est une moyenne',
          texte: r`$V(x) = \dfrac{1}{n}\sum (x_i - \bar{x})^2$ : c’est la MOYENNE des carrés des écarts, pas leur somme.

Avec la somme, doubler le nombre de données doublerait la « variance » sans que la dispersion change.`,
        },
        {
          titre: 'Sur la série A',
          texte: r`Écarts à la moyenne : $-2, -1, 0, 1, 2$. Somme des carrés : $4 + 1 + 0 + 1 + 4 = 10$.

On divise par $n = 5$ : $V(x) = 2$. De même, la somme des produits des écarts vaut $20$, et $\text{cov} = 20 / 5 = 4$.`,
        },
      ],
      exemple: {
        enonce: 'Série B : V(x).',
        etapes: [r`Écarts : $-4, -2, 0, 2, 4$ ; carrés : $16 + 4 + 0 + 4 + 16 = 40$.`, r`$V(x) = 40 / 5 = 8$.`],
      },
    },
    {
      id: 'x-variance-y',
      titre: 'Pour y en x, on divise par V(x)',
      approches: [
        {
          titre: 'Ce que mesure a',
          texte: r`$a$ est la variation de $y$ quand $x$ augmente de 1. On compare le lien entre $x$ et $y$ (la covariance) à la dispersion de $x$ : $a = \dfrac{\text{cov}(x, y)}{V(x)}$.

Diviser par $V(y)$ donne la droite de $x$ en $y$, une autre droite.`,
          figure: NUAGE_A_DROITE,
        },
        {
          titre: 'Un contrôle',
          texte: 'Sur la série A, a = 2 : une heure de plus, environ 2 points de plus. Avec V(y), on trouverait environ 0,45 : la droite serait presque plate, loin des points.',
        },
      ],
      exemple: {
        enonce: 'Série A : cov = 4, V(x) = 2, V(y) = 8,8.',
        etapes: [r`$a = 4 / 2 = 2$ (et non $4 / 8,8$).`],
      },
    },
    {
      id: 'x-conclusion',
      titre: 'Ne pas faire dire trop aux données',
      approches: [
        {
          titre: 'Trois excès à éviter',
          texte: 'Extrapoler loin des valeurs observées : la droite ne vaut que près des données.\n\nParler de cause : un alignement n’est pas une preuve que x agit sur y.\n\nAppliquer la droite à chaque individu : elle décrit une tendance, pas un résultat exact pour chacun.',
          figure: NUAGE_A_DROITE,
        },
        {
          titre: 'Une phrase prudente',
          texte: '« Sur ces données, y est fortement lié à x ; la droite permet d’estimer y pour des valeurs de x proches de celles observées. »',
        },
      ],
      exemple: {
        enonce: 'La droite de la série A donne 51 pour 24 h.',
        etapes: ['24 h est très loin de l’intervalle 1 h – 5 h.', 'Le résultat (51 sur 20) montre que le modèle ne s’applique plus.'],
      },
    },
    {
      id: 'x-causalite',
      titre: 'Lien n’est pas cause',
      approches: [
        {
          titre: 'Ce que mesure r',
          texte: 'r mesure à quel point les points sont alignés. Il ne dit rien du POURQUOI.\n\nDeux grandeurs peuvent varier ensemble parce qu’une troisième agit sur les deux (une cause commune), ou par hasard sur peu de données.',
          figure: NUAGE_A,
        },
        {
          titre: 'Comment écrire la conclusion',
          texte: 'On écrit : « sur ces données, y est fortement lié à x ».\n\nOn n’écrit pas : « x est la cause de y », sauf si une autre information (une expérience, un mécanisme connu) l’établit.',
        },
      ],
      exemple: {
        enonce: 'Série A : r ≈ 0,95 entre révisions et notes.',
        etapes: ['Conclusion correcte : les notes sont fortement liées aux heures de révision.', 'Les élèves qui révisent plus ont peut-être aussi plus d’aide : r ne permet pas de trancher.'],
      },
    },
  ],

  // ─── Hypothèses ──────────────────────────────────────────────────────────────
  hypotheses: [
    { id: 'oubli-moyennes', erreurId: 'maths.stats.oubli-produit-moyennes', libelle: 'tu as peut-être oublié de retrancher le carré de la moyenne (ou le produit des moyennes)', sondes: ['s-moyennes'], explication: 'x-moyennes', transferts: ['t-prix-cov'] },
    { id: 'oubli-n', erreurId: 'maths.stats.oubli-division-effectif', libelle: 'tu as peut-être fait la somme des écarts sans diviser par l’effectif', sondes: ['s-effectif'], explication: 'x-n', transferts: ['t-alt-variance'] },
    { id: 'variance-y', erreurId: 'maths.stats.regression-variance-y', libelle: 'tu as peut-être divisé la covariance par V(y) au lieu de V(x)', sondes: ['s-variance-y'], explication: 'x-variance-y', transferts: ['t-alt-a'] },
    { id: 'conclusion-abusive', erreurId: 'maths.stats.conclusion-abusive', libelle: 'tu as peut-être appliqué la droite au-delà de ce que les données permettent (loin des valeurs observées, ou exactement à chaque individu)', sondes: ['s-conclusion'], explication: 'x-conclusion', transferts: ['t-prix-conclusion'] },
    { id: 'causalite', erreurId: 'maths.statistiques.correlation-causalite', libelle: 'tu as peut-être pris une forte corrélation pour la preuve d’une cause', sondes: ['s-causalite'], explication: 'x-causalite', transferts: ['t-prix-cause'] },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal (série A).
    {
      id: 'q-lire',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Quel point du nuage représente l’élève qui a révisé 4 h ?',
      format: { kind: 'choix', choix: ['(4 ; 10)', '(10 ; 4)', '(4 ; 13)', '(5 ; 10)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-donnee', contexte: 'serie-a' } },
      retourJuste: 'Oui : abscisse 4 (heures), ordonnée 10 (note).',
      retourFaux: 'Les heures sont en abscisse, la note en ordonnée : l’élève qui a révisé 4 h a eu 10. Son point est (4 ; 10).',
    },
    {
      id: 'q-variance',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-prix-cov', 't-alt-variance'] },
      enonce: 'Calcule la variance V(x) des heures de révision.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-variance', contexte: 'serie-a' } },
      aide: r`Calcule $\dfrac{1}{5}\sum x_i^2$, puis retranche $\bar{x}^2$.`,
      diagnostics: [{ si: { valeur: '11' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '10' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{55}{5} - 3^2 = 11 - 9 = 2$.`,
      retourFaux: r`$\sum x_i^2 = 55$, donc $\dfrac{55}{5} = 11$ ; on retranche $\bar{x}^2 = 9$ : $V(x) = 2$.`,
    },
    {
      id: 'q-covariance',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-alt-variance', 't-prix-cov'] },
      enonce: 'Calcule la covariance cov(x, y).',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-covariance', contexte: 'serie-a' } },
      aide: r`$\sum x_i y_i = 155$ ; divise par 5, puis retranche $\bar{x}\,\bar{y}$.`,
      diagnostics: [{ si: { valeur: '31' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '20' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{155}{5} - 3 \times 9 = 31 - 27 = 4$.`,
      retourFaux: r`$\dfrac{155}{5} = 31$, puis on retranche $\bar{x}\,\bar{y} = 27$ : $\text{cov}(x, y) = 4$. Positive : $x$ et $y$ augmentent ensemble.`,
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'La droite de régression de y en x a pour coefficient directeur :',
      format: {
        kind: 'choix',
        choix: [r`$a = \dfrac{\text{cov}(x, y)}{V(x)}$`, r`$a = \dfrac{\text{cov}(x, y)}{V(y)}$`, r`$a = \dfrac{V(x)}{\text{cov}(x, y)}$`, r`$a = \bar{y} - \bar{x}$`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-formule', contexte: 'coefficient-a' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['variance-y'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pour la droite de y en x, on divise par V(x), la variance de la variable qu’on connaît.' },
        { si: { choix: 2 }, texte: 'Tu as inversé la fraction : a = cov/V(x).' },
        { si: { choix: 3 }, texte: 'a ne se calcule pas avec les moyennes seules.' },
      ],
      retourJuste: 'Oui : la covariance divisée par la variance de x.',
      retourFaux: r`Pour $y$ en $x$ : $a = \dfrac{\text{cov}(x, y)}{V(x)}$. Diviser par $V(y)$ donne la droite de $x$ en $y$.`,
    },
    {
      id: 'q-a',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-alt-estimation', 't-alt-a'] },
      enonce: 'Avec V(x) = 2, V(y) = 8,8 et cov(x, y) = 4, calcule le coefficient directeur a de la droite de régression de y en x.',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ajustement', contexte: 'serie-a-coefficient' } },
      diagnostics: [{ si: { valeur: '5/11' }, hypotheses: ['variance-y'] }],
      retourJuste: 'Oui : a = 4 / 2 = 2. Une heure de plus, environ 2 points de plus.',
      retourFaux: r`$a = \dfrac{\text{cov}(x, y)}{V(x)} = \dfrac{4}{2} = 2$.`,
    },
    {
      id: 'q-b',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-alt-estimation'] },
      enonce: 'Avec a = 2 et G(3 ; 9), calcule l’ordonnée à l’origine b de la droite.',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ajustement', contexte: 'serie-a-ordonnee' } },
      retourJuste: 'Oui : b = 9 − 2 × 3 = 3. La droite est y = 2x + 3.',
      retourFaux: r`$b = \bar{y} - a\bar{x} = 9 - 2 \times 3 = 3$ : la droite $y = 2x + 3$ passe par $G$.`,
    },
    {
      id: 'q-estimation',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Avec la droite y = 2x + 3, estime la note d’un élève qui révise 3,5 h.',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'estimer', contexte: 'serie-a' } },
      retourJuste: 'Oui : 2 × 3,5 + 3 = 10. 3,5 h est dans l’intervalle observé : l’estimation est raisonnable.',
      retourFaux: 'On remplace x par 3,5 : y = 2 × 3,5 + 3 = 7 + 3 = 10.',
    },
    {
      id: 'q-r',
      contexte: 'c-serie-a',
      accompagnement: { nouveauxCas: ['t-prix-conclusion'] },
      enonce: 'Avec V(x) = 2, V(y) = 8,8 et cov(x, y) = 4, calcule le coefficient de corrélation r, arrondi au centième.',
      format: { kind: 'nombre', attendu: '0.9535', tolerance: 0.005 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-correlation', contexte: 'serie-a' } },
      aide: r`$r = \dfrac{\text{cov}(x, y)}{\sqrt{V(x)}\,\sqrt{V(y)}}$.`,
      retourJuste: r`Oui : $r = \dfrac{4}{\sqrt{17,6}} \approx 0,95$.`,
      retourFaux: r`$\sigma(x)\,\sigma(y) = \sqrt{2 \times 8,8} = \sqrt{17,6} \approx 4,20$, donc $r \approx 0,95$.`,
    },
    {
      id: 'q-sens-r',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Pour la série A, r ≈ 0,95. Que peut-on en conclure ?',
      format: {
        kind: 'choix',
        choix: [
          'Les points sont proches d’une droite : un ajustement affine est justifié',
          'Chaque heure de révision fait gagner exactement 2 points à chaque élève',
          'Les révisions sont la cause des notes, c’est prouvé',
          '95 % des élèves sont sur la droite',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter', contexte: 'correlation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 2 }, hypotheses: ['causalite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La droite est un résumé : chaque élève s’en écarte. Ce n’est pas une règle exacte.' },
        { si: { choix: 2 }, texte: 'r ne prouve aucune cause.' },
        { si: { choix: 3 }, texte: 'r n’est pas un pourcentage d’élèves.' },
      ],
      retourJuste: 'Oui : r mesure l’alignement du nuage, rien de plus.',
      retourFaux: 'r proche de 1 dit seulement que les points sont presque alignés. Il ne prouve pas une cause, ne s’applique pas exactement à chacun, et n’est pas un pourcentage.',
    },
    {
      id: 'q-extrapolation',
      accompagnement: { nouveauxCas: ['t-alt-a', 't-prix-conclusion'] },
      enonce: 'Pour 24 h de révision, la droite y = 2x + 3 donne y = 51. Que penser de ce résultat ?',
      format: {
        kind: 'choix',
        choix: [
          'La droite ne vaut que près des données (1 h à 5 h) : 51 sur 20 montre qu’elle ne s’applique plus',
          'Un élève qui révise 24 h aura 51',
          'Il faut arrondir à 20 : il aura 20',
          'Le calcul de a est forcément faux',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter', contexte: 'extrapolation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 2 }, hypotheses: ['conclusion-abusive'] }],
      retourJuste: 'Oui : c’est une extrapolation loin des données ; le modèle ne dit rien là-bas.',
      retourFaux: '24 h est très loin des valeurs observées. La droite n’a été établie qu’entre 1 h et 5 h : au-delà, rien ne garantit le lien, et 51 sur 20 le montre.',
    },

    // Variantes (2ᵉ passage, un autre jour) : série B.
    {
      id: 'v-lire',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Quel point du nuage représente la voiture de 6 ans ?',
      format: { kind: 'choix', choix: ['(6 ; 6)', '(6 ; 7)', '(6 ; 9)', '(8 ; 6)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-donnee', contexte: 'serie-b' } },
      retourJuste: 'Oui : abscisse 6 (années), ordonnée 6 (millions de FCFA).',
      retourFaux: 'La voiture de 6 ans se vend 6 millions : son point est (6 ; 6). (6 ; 7) serait le point moyen, qui n’est pas une voiture.',
    },
    {
      id: 'v-variance',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-prix-cov', 't-alt-variance'] },
      enonce: 'Calcule la variance V(x) des âges.',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-variance', contexte: 'serie-b' } },
      diagnostics: [{ si: { valeur: '44' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '40' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{220}{5} - 6^2 = 44 - 36 = 8$.`,
      retourFaux: r`$\sum x_i^2 = 220$, donc $\dfrac{220}{5} = 44$ ; on retranche $\bar{x}^2 = 36$ : $V(x) = 8$.`,
    },
    {
      id: 'v-covariance',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-alt-variance', 't-prix-cov'] },
      enonce: 'Calcule la covariance cov(x, y).',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-covariance', contexte: 'serie-b' } },
      diagnostics: [{ si: { valeur: '36' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '-30' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{180}{5} - 6 \times 7 = 36 - 42 = -6$. Négative : le prix baisse quand l’âge augmente.`,
      retourFaux: r`$\sum x_i y_i = 180$, $\dfrac{180}{5} = 36$, puis on retranche $\bar{x}\,\bar{y} = 42$ : $-6$.`,
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'La droite de régression de y en x passe toujours par :',
      format: { kind: 'choix', choix: [r`le point moyen $G(\bar{x} ; \bar{y})$`, 'l’origine du repère', 'le premier point du nuage', 'le point le plus haut du nuage'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-formule', contexte: 'point-moyen' } },
      retourJuste: r`Oui : c’est ce que dit $b = \bar{y} - a\bar{x}$.`,
      retourFaux: r`$b = \bar{y} - a\bar{x}$ s’écrit aussi $\bar{y} = a\bar{x} + b$ : la droite passe par $G$.`,
    },
    {
      id: 'v-a',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-alt-estimation', 't-alt-a'] },
      enonce: 'Avec V(x) = 8, V(y) = 4,8 et cov(x, y) = −6, calcule le coefficient directeur a de la droite de régression de y en x.',
      format: { kind: 'nombre', attendu: '-3/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ajustement', contexte: 'serie-b-coefficient' } },
      diagnostics: [{ si: { valeur: '-5/4' }, hypotheses: ['variance-y'] }],
      retourJuste: 'Oui : a = −6 / 8 = −0,75. Environ 0,75 million de moins par année.',
      retourFaux: r`$a = \dfrac{\text{cov}(x, y)}{V(x)} = \dfrac{-6}{8} = -0,75$.`,
    },
    {
      id: 'v-b',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-alt-estimation'] },
      enonce: 'Avec a = −0,75 et G(6 ; 7), calcule l’ordonnée à l’origine b de la droite.',
      format: { kind: 'nombre', attendu: '23/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ajustement', contexte: 'serie-b-ordonnee' } },
      retourJuste: 'Oui : b = 7 + 0,75 × 6 = 11,5.',
      retourFaux: r`$b = \bar{y} - a\bar{x} = 7 - (-0,75) \times 6$, soit $b = 7 + 4,5 = 11,5$.`,
    },
    {
      id: 'v-estimation',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Avec la droite y = −0,75x + 11,5, estime le prix d’une voiture de 5 ans (en millions de FCFA).',
      format: { kind: 'nombre', attendu: '31/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'estimer', contexte: 'serie-b' } },
      retourJuste: 'Oui : −0,75 × 5 + 11,5 = 7,75 millions.',
      retourFaux: 'On remplace x par 5 : −3,75 + 11,5 = 7,75 millions de FCFA.',
    },
    {
      id: 'v-r',
      contexte: 'c-serie-b',
      accompagnement: { nouveauxCas: ['t-prix-conclusion'] },
      enonce: 'Avec V(x) = 8, V(y) = 4,8 et cov(x, y) = −6, calcule le coefficient de corrélation r, arrondi au centième.',
      format: { kind: 'nombre', attendu: '-0.9682', tolerance: 0.005 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-correlation', contexte: 'serie-b' } },
      retourJuste: r`Oui : $r = \dfrac{-6}{\sqrt{38,4}} \approx -0,97$.`,
      retourFaux: r`$\sqrt{8 \times 4,8} = \sqrt{38,4} \approx 6,20$, donc $r \approx -0,97$, du signe de la covariance.`,
    },
    {
      id: 'v-sens-r',
      accompagnement: { nouveauxCas: ['t-alt-a'] },
      enonce: 'Pour la série B, r ≈ −0,97. Que peut-on en conclure ?',
      format: {
        kind: 'choix',
        choix: [
          'Les points sont proches d’une droite décroissante : un ajustement affine est justifié',
          'Il n’y a aucun lien, car r est négatif',
          'Chaque voiture perd exactement 0,75 million par an',
          'L’âge est la seule cause de la baisse du prix, c’est prouvé',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter', contexte: 'correlation-negative' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 3 }, hypotheses: ['causalite'] }],
      retourJuste: 'Oui : |r| proche de 1, et le signe moins dit que la droite descend.',
      retourFaux: 'r ≈ −0,97 : |r| est proche de 1, les points sont presque alignés sur une droite qui descend. r ne prouve pas une cause et ne s’applique pas exactement à chaque voiture.',
    },
    {
      id: 'v-extrapolation',
      accompagnement: { nouveauxCas: ['t-alt-a', 't-prix-conclusion'] },
      enonce: 'Pour une voiture de 20 ans, la droite y = −0,75x + 11,5 donne y = −3,5. Que penser de ce résultat ?',
      format: {
        kind: 'choix',
        choix: [
          'La droite ne vaut que près des données (2 à 10 ans) : un prix négatif montre qu’elle ne s’applique plus',
          'Le garage devra payer 3,5 millions pour la reprendre',
          'Le calcul de b est forcément faux',
          'Il faut prendre la valeur absolue : 3,5 millions',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter', contexte: 'extrapolation-prix' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 3 }, hypotheses: ['conclusion-abusive'] }],
      retourJuste: 'Oui : 20 ans est loin des âges observés ; un prix négatif signale la fin de validité du modèle.',
      retourFaux: 'La droite résume des voitures de 2 à 10 ans. À 20 ans, on extrapole loin des données : le prix négatif montre que le modèle ne s’applique plus.',
    },

    // Transferts : deux contextes inédits, de domaines différents.
    {
      id: 't-alt-variance',
      contexte: 'c-altitude',
      enonce: 'Calcule la variance V(x) des altitudes.',
      format: { kind: 'nombre', attendu: '1/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-variance', contexte: 'altitude' } },
      diagnostics: [{ si: { valeur: '3/2' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '5/2' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{7,5}{5} - 1^2 = 1,5 - 1 = 0,5$.`,
      retourFaux: r`$\sum x_i^2 = 7,5$, $\dfrac{7,5}{5} = 1,5$, puis on retranche $\bar{x}^2 = 1$ : $V(x) = 0,5$.`,
    },
    {
      id: 't-alt-a',
      contexte: 'c-altitude',
      enonce: 'On donne V(x) = 0,5, V(y) = 19,2 et cov(x, y) = −3. Calcule le coefficient directeur a de la droite de régression de y en x.',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-ajustement', contexte: 'altitude' } },
      diagnostics: [{ si: { valeur: '-5/32' }, hypotheses: ['variance-y'] }],
      retourJuste: 'Oui : a = −3 / 0,5 = −6. Environ 6 °C de moins par kilomètre.',
      retourFaux: r`$a = \dfrac{\text{cov}(x, y)}{V(x)} = \dfrac{-3}{0,5} = -6$.`,
    },
    {
      id: 't-alt-estimation',
      contexte: 'c-altitude',
      enonce: 'La droite d’ajustement est y = −6x + 25. Estime la température à 1,2 km d’altitude (en °C).',
      format: { kind: 'nombre', attendu: '89/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'estimer', contexte: 'altitude' } },
      retourJuste: 'Oui : −6 × 1,2 + 25 = 17,8 °C.',
      retourFaux: 'On remplace x par 1,2 : −7,2 + 25 = 17,8 °C.',
    },
    {
      id: 't-prix-cov',
      contexte: 'c-spectacle',
      enonce: 'Calcule la covariance cov(x, y).',
      format: { kind: 'nombre', attendu: '-6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-covariance', contexte: 'spectacle' } },
      diagnostics: [{ si: { valeur: '34' }, hypotheses: ['oubli-moyennes'] }, { si: { valeur: '-30' }, hypotheses: ['oubli-n'] }],
      retourJuste: r`Oui : $\dfrac{170}{5} - 4 \times 10 = 34 - 40 = -6$.`,
      retourFaux: r`$\sum x_i y_i = 170$, $\dfrac{170}{5} = 34$, puis on retranche $\bar{x}\,\bar{y} = 40$ : $-6$.`,
    },
    {
      id: 't-prix-conclusion',
      contexte: 'c-spectacle',
      enonce: 'La droite d’ajustement est y = −3x + 22. Pour un billet à 800 FCFA (x = 8), elle donne y = −2. Que conclure ?',
      format: {
        kind: 'choix',
        choix: [
          'Le modèle ne vaut que près des prix essayés (200 à 600 FCFA) : on ne peut rien prévoir à 800 FCFA',
          'Il y aura −200 spectateurs',
          'Personne ne viendra : la droite le prouve',
          'Le prix est la seule cause du nombre de spectateurs',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter', contexte: 'spectacle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 2 }, hypotheses: ['conclusion-abusive'] }, { si: { choix: 3 }, hypotheses: ['causalite'] }],
      retourJuste: 'Oui : x = 8 est en dehors des prix observés ; le résultat négatif le confirme.',
      retourFaux: 'Les prix essayés vont de 200 à 600 FCFA. À 800 FCFA, on extrapole : la droite ne dit plus rien de fiable, et un nombre négatif de spectateurs le montre.',
    },

    {
      id: 't-prix-cause',
      contexte: 'c-spectacle',
      enonce: 'Pour cette série, r ≈ −0,97. Quelle phrase peut-on écrire ?',
      format: {
        kind: 'choix',
        choix: [
          'Sur ces essais, le nombre de spectateurs est fortement lié au prix du billet',
          'Il est prouvé que le prix est la seule cause des variations du nombre de spectateurs',
          'r est négatif, donc il n’y a aucun lien entre le prix et les spectateurs',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-correlation', contexte: 'spectacle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['causalite'] }],
      retourJuste: 'Oui : on constate un lien fort ; d’autres causes (jour, programme, météo) restent possibles.',
      retourFaux: 'r ≈ −0,97 montre un lien fort et décroissant. Il ne prouve pas que le prix soit la seule cause : le jour, le programme ou la météo ont pu jouer.',
    },

    // Sondes (jamais des preuves).
    {
      id: 's-moyennes',
      enonce: r`Après avoir calculé $\dfrac{1}{n}\sum x_i^2$, que fait-on pour obtenir $V(x)$ ?`,
      format: { kind: 'choix', choix: [r`On retranche $\bar{x}^2$`, 'Rien : c’est déjà la variance', r`On divise par $\bar{x}$`], bonne: 0 },
      sonde: { hypothese: 'oubli-moyennes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la variance mesure l’écart autour de la moyenne.',
      retourFaux: r`On retranche $\bar{x}^2$ : $V(x) = \dfrac{1}{n}\sum x_i^2 - \bar{x}^2$.`,
    },
    {
      id: 's-effectif',
      enonce: 'Pour la série A, la somme des carrés des écarts à la moyenne vaut 10, pour 5 valeurs. Que vaut V(x) ?',
      format: { kind: 'choix', choix: ['2', '10', '50'], bonne: 0 },
      sonde: { hypothese: 'oubli-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 10 / 5 = 2.',
      retourFaux: 'Une variance est une moyenne : on divise la somme par l’effectif, 10 / 5 = 2.',
    },
    {
      id: 's-variance-y',
      enonce: 'Pour la droite de régression de y en x, on divise la covariance par :',
      format: { kind: 'choix', choix: ['V(x)', 'V(y)', 'V(x) × V(y)'], bonne: 0 },
      sonde: { hypothese: 'variance-y', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : a = cov(x, y) / V(x).',
      retourFaux: 'Pour y en x, on divise par V(x). Diviser par V(y) donne la droite de x en y.',
    },
    {
      id: 's-conclusion',
      enonce: 'Une droite d’ajustement a été obtenue à partir de valeurs de x comprises entre 1 et 5. Peut-on s’en servir pour x = 50 ?',
      format: { kind: 'choix', choix: ['Non : c’est trop loin des données observées', 'Oui : une droite se prolonge sans limite'], bonne: 0 },
      sonde: { hypothese: 'conclusion-abusive', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : le modèle ne vaut que près des données.',
      retourFaux: 'La droite résume des données entre 1 et 5 : à x = 50, on extrapole très loin et le résultat n’est pas fiable.',
    },
    {
      id: 's-causalite',
      enonce: 'Dans une ville, le nombre de glaces vendues et le nombre de coups de soleil ont un coefficient de corrélation proche de 1. Les glaces causent-elles les coups de soleil ?',
      format: { kind: 'choix', choix: ['Non : les deux sont liés au soleil, une cause commune', 'Oui : r proche de 1 le prouve'], bonne: 0 },
      sonde: { hypothese: 'causalite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : une forte corrélation peut venir d’une cause commune.',
      retourFaux: 'Le soleil fait vendre des glaces ET donne des coups de soleil. Les deux varient ensemble sans que l’un cause l’autre.',
    },
  ],
};
