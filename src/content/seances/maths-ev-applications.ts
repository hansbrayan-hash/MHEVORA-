import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Applications linéaires (noyau, image, théorème
 * du rang) » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Reconnaître une application linéaire, calculer une image par linéarité,
 * déterminer noyau et image, et relier leurs dimensions par le théorème du rang (dim E = dim Ker f + dim Im f).
 * Erreurs suivies : prendre une application affine (constante ajoutée) pour linéaire ; écrire le théorème du rang
 * avec la dimension de l’espace d’arrivée.
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_APPLICATIONS: Seance = {
  id: 'seance-maths-ev-applications',
  titre: 'Applications linéaires : noyau, image, rang',
  subjectId: 'maths',
  objectif: 'Reconnaître une application linéaire, calculer son noyau et son image, et utiliser le théorème du rang.',
  objectifs: [
    'Reconnaître une application linéaire.',
    'Calculer le noyau, et savoir ce qu’il dit (injectivité).',
    'Utiliser le théorème du rang pour l’image.',
  ],
  chapterId: 'espaces-vectoriels',
  notions: ['application-lineaire'],
  competencyId: 'maths.ev.lineaire',
  sousChapitre: 'maths/espaces-vectoriels/applications-lineaires',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-injective': ['v-injective'],
    'q-rang': ['v-rang'],
    'q-calcul': ['v-calcul'],
    'q-noyau': ['v-noyau'],
    'q-pb-noyau': ['v-pb-noyau'],
    'q-pb-image': ['v-pb-image'],
  },
  limite: 'La séance vérifie les dimensions et les calculs ; l’écriture d’une base du noyau et de l’image se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-noyau-image' },
    { kind: 'question', id: 'q-injective' },
    { kind: 'question', id: 'q-noyau' },
    { kind: 'explication', id: 'e-rang' },
    { kind: 'question', id: 'q-rang' },
    { kind: 'question', id: 'q-pb-noyau' },
    { kind: 'question', id: 'q-pb-image' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'L’application f', texte: 'f : ℝ³ → ℝ² est définie par f(x ; y ; z) = (x + y − z ; 2x + 2y − 2z). On admet que f est linéaire.' },
    { id: 'c-g', titre: 'L’application g', texte: 'g : ℝ³ → ℝ² est définie par g(x ; y ; z) = (x − z ; y + z). On admet que g est linéaire.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Une application qui respecte les combinaisons',
      approches: [
        {
          titre: 'La définition, et comment la reconnaître',
          texte: 'f : E → F est linéaire si f(u + v) = f(u) + f(v) et f(λu) = λf(u), pour tous u, v et tout réel λ.\nConséquence : f(0) = 0. Si f(0) ≠ 0, f n’est pas linéaire.\n\nDans ℝⁿ : chaque coordonnée de l’image doit être une combinaison des variables, SANS constante ni produit.\n(2x − y ; 3y) : oui. (x + 1 ; y) : non (constante). (xy ; x) ou (x² ; y) : non (produit).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une application linéaire « passe à travers » les sommes et les multiplications par un nombre. Dans les formules, on ne voit que des termes du type 2x, −y, 3z : pas de +1, pas de x², pas de xy.',
        },
      ],
      exemple: { enonce: 'f linéaire, f(1 ; 0) = (2 ; 1) et f(0 ; 1) = (−1 ; 3). Calcule f(3 ; −2).', etapes: ['On décompose : (3 ; −2) = 3(1 ; 0) − 2(0 ; 1).', 'f est linéaire : f(3 ; −2) = 3f(1 ; 0) − 2f(0 ; 1).', '= (6 ; 3) − (−2 ; 6) = (8 ; −3).'] },
    },
    {
      id: 'e-noyau-image',
      titre: 'Noyau et image',
      approches: [
        {
          titre: 'Deux sous-espaces',
          texte: 'Le noyau : Ker f = {u ∈ E : f(u) = 0}, les vecteurs envoyés sur 0. C’est un sous-espace de E.\nL’image : Im f = {f(u) : u ∈ E}, tout ce que f peut atteindre. C’est un sous-espace de F.\n\nf est injective si et seulement si Ker f = {0}.\nPourquoi : si deux vecteurs ont la même image, leur différence est envoyée sur 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le noyau, c’est ce que f « écrase » sur 0. Si f n’écrase que 0, deux vecteurs différents ne peuvent pas avoir la même image : f est injective.',
        },
      ],
      exemple: { enonce: 'f(x ; y ; z) = (x + y ; y − z) : noyau.', etapes: ['On résout f(u) = 0 : x + y = 0 et y − z = 0.', 'x = −y et z = y : (x ; y ; z) = y(−1 ; 1 ; 1).', 'Ker f est une droite : dimension 1. f n’est pas injective.'] },
    },
    {
      id: 'e-rang',
      titre: 'Le théorème du rang',
      approches: [
        {
          titre: 'L’énoncé',
          texte: 'Si E est de dimension finie : dim E = dim Ker f + dim Im f.\n\nC’est la dimension de l’espace de DÉPART qui intervient, pas celle de l’espace d’arrivée.\n\nExemple : f : ℝ³ → ℝ² avec dim Ker f = 1. Alors dim Im f = 3 − 1 = 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les dimensions du départ se partagent : une partie est « écrasée » (le noyau), le reste « arrive » (l’image). Rien ne se perd, rien ne se crée.',
        },
      ],
      exemple: { enonce: 'f(x ; y ; z) = (x + y ; y − z) : dimension de l’image.', etapes: ['On a trouvé dim Ker f = 1.', 'Rang : dim Im f = dim ℝ³ − dim Ker f = 3 − 1 = 2.', 'Im f est de dimension 2 dans ℝ² : c’est ℝ² tout entier, f est surjective.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Noyau : résoudre f(u) = 0 et compter les paramètres. Image : appliquer dim Im f = dim E − dim Ker f, ou lire les vecteurs f(e₁), f(e₂), … qui l’engendrent.',
        },
        {
          titre: 'Les deux pièges',
          texte: 'Une constante ajoutée rend l’application affine, pas linéaire. Le théorème du rang porte sur l’espace de départ.',
        },
      ],
      exemple: { enonce: 'g(x ; y ; z) = (x − z ; y + z).', etapes: ['Ker g : x = z, y = −z, soit z(1 ; −1 ; 1) : dimension 1.', 'dim Im g = 3 − 1 = 2 = dim ℝ² : g est surjective.'] },
    },
    {
      id: 'x-affine',
      titre: 'Affine n’est pas linéaire',
      approches: [
        {
          titre: 'Le test de 0',
          texte: 'f(x ; y) = (2x + 1 ; y) donne f(0 ; 0) = (1 ; 0) ≠ (0 ; 0). Or toute application linéaire envoie 0 sur 0. Elle n’est pas linéaire.',
        },
        {
          titre: 'Avec la définition',
          texte: 'f(2u) devrait valoir 2f(u). Avec u = (0 ; 0) : f(0 ; 0) = (1 ; 0) mais 2f(0 ; 0) = (2 ; 0). La propriété est fausse.',
        },
      ],
      exemple: { enonce: 'x ↦ 3x + 2, de ℝ dans ℝ ?', etapes: ['f(0) = 2 ≠ 0.', 'Pas linéaire (elle est affine).'] },
    },
    {
      id: 'x-rang',
      titre: 'Le rang regarde le départ',
      approches: [
        {
          titre: 'Pourquoi le départ',
          texte: 'Chaque vecteur de E est « compté » : soit il part dans le noyau, soit il contribue à l’image. C’est donc dim E qui se partage entre Ker f et Im f.',
        },
        {
          titre: 'Un exemple qui tranche',
          texte: 'f : ℝ³ → ℝ² avec dim Ker f = 1. Alors dim Im f = 3 − 1 = 2. Avec l’espace d’arrivée, on trouverait 2 − 1 = 1 : faux.',
        },
      ],
      exemple: { enonce: 'f : ℝ⁴ → ℝ³, dim Im f = 3. dim Ker f ?', etapes: ['dim ℝ⁴ = dim Ker f + dim Im f.', '4 = dim Ker f + 3 : dim Ker f = 1.'] },
    },
  ],

  hypotheses: [
    { id: 'affine', erreurId: 'maths.ev.application-affine-lineaire', libelle: 'tu as peut-être accepté comme linéaire une application qui ajoute une constante', sondes: ['s-affine'], explication: 'x-affine', transferts: ['t-affine'] },
    { id: 'rang', erreurId: 'maths.ev.rang-espace-arrivee', libelle: 'tu as peut-être utilisé la dimension de l’espace d’arrivée dans le théorème du rang', sondes: ['s-rang'], explication: 'x-rang', transferts: ['t-rang'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-definition'] },
      enonce: 'f : E → F est linéaire si, pour tous vecteurs u, v et tout réel λ :',
      format: { kind: 'choix', choix: ['f(u + v) = f(u) + f(v) et f(λu) = λf(u)', 'f(u + v) = f(u) × f(v)', 'f(0) = 0 seulement', 'f(λu) = f(u) + λ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-lineaire', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi un produit : f transforme une somme en SOMME, pas en produit.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « f(0) = 0 seulement » : c’est une conséquence, pas la définition. (x ; y) ↦ (x² ; y) vérifie f(0) = 0 et n’est pas linéaire.' },
        { si: { choix: 3 }, texte: 'Tu as choisi f(λu) = f(u) + λ : multiplier u par λ doit MULTIPLIER l’image par λ.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Linéaire : f(u + v) = f(u) + f(v) et f(λu) = λf(u). f(0) = 0 en est une conséquence, pas la définition.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-injective', 'v-reconnaitre'] },
      enonce: 'Laquelle de ces applications de ℝ² dans ℝ² est linéaire ?',
      format: { kind: 'choix', choix: ['(x ; y) ↦ (2x − y ; 3y)', '(x ; y) ↦ (x + 1 ; y)', '(x ; y) ↦ (xy ; x)', '(x ; y) ↦ (x² ; y)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-lineaire', contexte: 'R2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['affine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi (x + 1 ; y) : la constante +1 donne f(0 ; 0) = (1 ; 0) ≠ 0.' },
        { si: { choix: 2 }, texte: 'Tu as choisi (xy ; x) : le produit xy n’est pas linéaire. f(2u) donnerait 4xy, pas 2xy.' },
        { si: { choix: 3 }, texte: 'Tu as choisi (x² ; y) : x² n’est pas linéaire. f(2u) donnerait 4x², pas 2x².' },
      ],
      retourJuste: 'Oui : combinaisons de x et y, sans constante ni produit.',
      retourFaux: '(x + 1 ; y) envoie (0 ; 0) sur (1 ; 0) ; xy et x² ne respectent pas f(λu) = λf(u). Seule (2x − y ; 3y) est linéaire.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-injective', 'v-calcul'] },
      enonce: 'f est linéaire, f(1 ; 0) = (2 ; 1) et f(0 ; 1) = (−1 ; 3). Quelle est la deuxième coordonnée de f(3 ; −2) ?',
      format: { kind: 'nombre', attendu: '-3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-linearite', contexte: 'R2' } },
      retourJuste: 'Oui : f(3 ; −2) = (8 ; −3).',
      retourFaux: 'f(3 ; −2) = 3f(1 ; 0) − 2f(0 ; 1) = (6 ; 3) − (−2 ; 6) = (8 ; −3).',
    },
    {
      id: 'q-injective',
      accompagnement: { nouveauxCas: ['v-rang', 'v-injective'] },
      enonce: 'f : E → F est linéaire et Ker f = {0}. Que peut-on en déduire ?',
      format: { kind: 'choix', choix: ['f est injective', 'f est surjective', 'f est nulle', 'Im f = {0}'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'injectivite', contexte: 'noyau-nul' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « surjective » : le noyau parle d’injectivité. La surjectivité se lit sur l’image.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « f nulle » : f nulle a pour noyau E tout entier, pas {0}.' },
        { si: { choix: 3 }, texte: 'Tu as choisi Im f = {0} : c’est le cas de f nulle. Ker f = {0} dit au contraire que f n’écrase que 0.' },
      ],
      retourJuste: 'Oui : f(u) = f(v) donne f(u − v) = 0, donc u = v.',
      retourFaux: 'f(u) = f(v) ⇔ f(u − v) = 0 ⇔ u − v ∈ Ker f. Si Ker f = {0}, alors u = v : f est injective.',
    },
    {
      id: 'q-rang',
      accompagnement: { nouveauxCas: ['v-noyau', 'v-rang'] },
      enonce: 'f : ℝ³ → ℝ² est linéaire et dim Ker f = 1. Quelle est la dimension de Im f ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'theoreme-rang', contexte: 'R3-R2' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['rang'] }],
      retourJuste: 'Oui : 3 = 1 + dim Im f.',
      retourFaux: 'Théorème du rang avec l’espace de départ : dim ℝ³ = dim Ker f + dim Im f, donc 3 = 1 + dim Im f et dim Im f = 2.',
    },
    {
      id: 'q-noyau',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-noyau'] },
      enonce: 'h : ℝ³ → ℝ² est définie par h(x ; y ; z) = (x + y ; y − z). Quelle est la dimension de Ker h ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-noyau', contexte: 'h' } },
      retourJuste: 'Oui : Ker h est la droite engendrée par (−1 ; 1 ; 1).',
      retourFaux: 'h(x ; y ; z) = 0 : x = −y et z = y. (x ; y ; z) = y(−1 ; 1 ; 1) : dimension 1.',
    },
    {
      id: 'q-pb-noyau',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-rang', 'v-pb-noyau'] },
      enonce: 'Quelle est la dimension de Ker f ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-noyau', contexte: 'f' } },
      retourJuste: 'Oui : les deux équations se réduisent à x + y − z = 0.',
      retourFaux: 'f(u) = 0 ⇔ x + y − z = 0 (la seconde équation est le double de la première). z = x + y : deux paramètres, dim Ker f = 2.',
    },
    {
      id: 'q-pb-image',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-calcul', 't-rang'] },
      enonce: 'En utilisant le théorème du rang, quelle est la dimension de Im f ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'theoreme-rang', contexte: 'f' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['rang'] }],
      retourJuste: 'Oui : 3 − 2 = 1. Im f est la droite engendrée par (1 ; 2).',
      retourFaux: 'dim ℝ³ = dim Ker f + dim Im f : 3 = 2 + dim Im f, donc dim Im f = 1. Toutes les images sont des multiples de (1 ; 2).',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-affine'] },
      enonce: 'Si f est linéaire, que vaut f(0) ?',
      format: { kind: 'choix', choix: ['Le vecteur nul', 'Cela dépend de f', 'f(1)', 'Il n’est pas défini'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-lineaire', contexte: 'image-nul' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['affine'] }],
      retourJuste: 'Oui : f(0) = f(0 · u) = 0 · f(u) = 0.',
      retourFaux: 'f(0) = f(0 · u) = 0 · f(u) = 0 : toute application linéaire envoie 0 sur 0.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-injective', 't-rang'] },
      enonce: 'Laquelle de ces applications de ℝ² dans ℝ² est linéaire ?',
      format: { kind: 'choix', choix: ['(x ; y) ↦ (x − y ; 0)', '(x ; y) ↦ (x ; y + 2)', '(x ; y) ↦ (|x| ; y)', '(x ; y) ↦ (sin x ; y)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-lineaire', contexte: 'R2-bis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['affine'] }],
      retourJuste: 'Oui.',
      retourFaux: '(x ; y + 2) envoie 0 sur (0 ; 2) ; |x| et sin x ne respectent pas f(λu) = λf(u). Seule (x − y ; 0) est linéaire.',
    },
    {
      id: 'v-injective',
      accompagnement: { nouveauxCas: ['v-rang', 't-affine'] },
      enonce: 'f est linéaire et Ker f est la droite engendrée par (1 ; −1). f est-elle injective ?',
      format: { kind: 'choix', choix: ['Non : f(1 ; −1) = f(0 ; 0) = 0', 'Oui : son noyau n’est qu’une droite', 'Oui : f est linéaire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'injectivite', contexte: 'noyau-droite' } },
      retourJuste: 'Oui : deux vecteurs différents ont la même image.',
      retourFaux: 'Injective ⇔ Ker f = {0}. Ici (1 ; −1) ≠ (0 ; 0) mais tous deux ont pour image 0 : f n’est pas injective.',
    },
    {
      id: 'v-rang',
      accompagnement: { nouveauxCas: ['v-noyau', 't-affine'] },
      enonce: 'f : ℝ⁴ → ℝ³ est linéaire et dim Im f = 3. Quelle est la dimension de Ker f ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'theoreme-rang', contexte: 'R4-R3' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['rang'] }],
      retourJuste: 'Oui : 4 = dim Ker f + 3.',
      retourFaux: 'dim ℝ⁴ = dim Ker f + dim Im f : 4 = dim Ker f + 3, donc dim Ker f = 1. (L’espace d’arrivée ℝ³ n’intervient pas.)',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-injective', 't-rang'] },
      enonce: 'f est linéaire, f(1 ; 0) = (1 ; 4) et f(0 ; 1) = (2 ; −1). Quelle est la première coordonnée de f(−1 ; 3) ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-linearite', contexte: 'R2-bis' } },
      retourJuste: 'Oui : f(−1 ; 3) = (5 ; −7).',
      retourFaux: 'f(−1 ; 3) = −f(1 ; 0) + 3f(0 ; 1) = (−1 ; −4) + (6 ; −3) = (5 ; −7).',
    },
    {
      id: 'v-noyau',
      accompagnement: { nouveauxCas: ['v-calcul', 't-affine'] },
      enonce: 'φ : ℝ³ → ℝ est définie par φ(x ; y ; z) = x + y + z. Quelle est la dimension de Ker φ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-noyau', contexte: 'phi' } },
      retourJuste: 'Oui : le plan x + y + z = 0.',
      retourFaux: 'Ker φ : z = −x − y, deux paramètres libres. dim Ker φ = 2 (et dim Im φ = 1 : Im φ = ℝ).',
    },
    {
      id: 'v-pb-noyau',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-rang', 't-affine'] },
      enonce: 'Quelle est la dimension de Ker g ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calcul-noyau', contexte: 'g' } },
      retourJuste: 'Oui : Ker g est la droite engendrée par (1 ; −1 ; 1).',
      retourFaux: 'g(u) = 0 : x = z et y = −z. (x ; y ; z) = z(1 ; −1 ; 1) : dimension 1.',
    },
    {
      id: 'v-pb-image',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-calcul', 't-rang'] },
      enonce: 'En utilisant le théorème du rang, quelle est la dimension de Im g ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'theoreme-rang', contexte: 'g' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['rang'] }],
      retourJuste: 'Oui : 3 − 1 = 2, donc Im g = ℝ² : g est surjective.',
      retourFaux: 'dim ℝ³ = dim Ker g + dim Im g : 3 = 1 + dim Im g, donc dim Im g = 2.',
    },

    // ─── Transferts ───
    {
      id: 't-affine',
      enonce: 'L’application x ↦ 3x + 2, de ℝ dans ℝ, est-elle linéaire ?',
      format: { kind: 'choix', choix: ['Non : elle envoie 0 sur 2', 'Oui : c’est une fonction affine'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-lineaire', contexte: 'R-affine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['affine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'f(0) = 2 ≠ 0 : elle n’est pas linéaire. Les applications linéaires de ℝ dans ℝ sont les x ↦ ax.',
    },
    {
      id: 't-rang',
      enonce: 'f : ℝ⁵ → ℝ² est linéaire et dim Ker f = 3. Quelle est la dimension de Im f ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'theoreme-rang', contexte: 'R5-R2' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['rang'] }],
      retourJuste: 'Oui : 5 − 3 = 2.',
      retourFaux: 'dim ℝ⁵ = dim Ker f + dim Im f : 5 = 3 + dim Im f, donc 2.',
    },

    // ─── Sondes ───
    {
      id: 's-affine',
      enonce: 'L’application (x ; y) ↦ (x + 1 ; y) envoie-t-elle (0 ; 0) sur (0 ; 0) ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'affine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle l’envoie sur (1 ; 0), elle n’est donc pas linéaire.',
      retourFaux: 'Non : (0 + 1 ; 0) = (1 ; 0).',
    },
    {
      id: 's-rang',
      enonce: 'Pour f : E → F linéaire, dim Ker f + dim Im f est égal à :',
      format: { kind: 'choix', choix: ['dim E', 'dim F'], bonne: 0 },
      sonde: { hypothese: 'rang', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : la dimension de l’espace de départ.',
      retourFaux: 'C’est dim E, la dimension de l’espace de départ.',
    },
  ],
};
