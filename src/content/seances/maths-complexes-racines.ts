import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Racines n-ièmes » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. zⁿ = a (a ≠ 0) a exactement n solutions, de même module ⁿ√|a|, dont les
 * arguments sont espacés de 2π/n : leurs images forment un polygone régulier. Le cours ne traite en détail que les
 * racines de l'unité (couverture « partielle ») : la séance ajoute le cas zⁿ = r·e^(iθ) par la forme exponentielle.
 * Erreurs suivies : croire qu'il n'y a que deux solutions (ou une) ; garder r comme module au lieu de ⁿ√r.
 * Vérifications : src/tutor/complexes.test.ts (racines recalculées et élevées à la puissance n).
 */

export const SEANCE_MATHS_CPLX_RACINES: Seance = {
  id: 'seance-maths-cplx-racines',
  titre: 'Les racines n-ièmes',
  subjectId: 'maths',
  objectif: 'Savoir combien de solutions a zⁿ = a, les trouver avec la forme exponentielle et les placer sur un cercle.',
  objectifs: [
    'Les racines n-ièmes de l’unité : combien, lesquelles.',
    'Les placer sur un cercle (polygone régulier).',
    'Résoudre zⁿ = a avec la forme exponentielle.',
  ],
  chapterId: 'complexes',
  notions: ['equations-complexes'],
  competencyId: 'maths.complexes.equation',
  sousChapitre: 'maths/complexes/racines-n-iemes',
  review: 'pending',
  variantes: {
    'q-nombre': ['v-nombre'],
    'q-formule': ['v-formule'],
    'q-figure': ['v-figure'],
    'q-somme': ['v-somme'],
    'q-module': ['v-module'],
    'q-argument': ['v-argument'],
    'q-pb-nombre': ['v-pb-nombre'],
    'q-pb-racine': ['v-pb-racine'],
  },
  limite: 'Les angles demandés sont dans ]−π ; π] ; la liste complète des racines s’écrit sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-unite' },
    { kind: 'question', id: 'q-nombre' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'question', id: 'q-figure' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'explication', id: 'e-general' },
    { kind: 'question', id: 'q-module' },
    { kind: 'question', id: 'q-argument' },
    { kind: 'question', id: 'q-pb-nombre' },
    { kind: 'question', id: 'q-pb-racine' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-moins4', titre: 'L’équation z⁴ = −4', texte: 'On cherche les nombres complexes z tels que z⁴ = −4. On a −4 = $4e^{iπ}$.' },
    { id: 'c-moins8', titre: 'L’équation z³ = −8', texte: 'On cherche les nombres complexes z tels que z³ = −8. On a −8 = $8e^{iπ}$.' },
  ],

  explications: [
    {
      id: 'e-unite',
      titre: 'Les racines de l’unité',
      approches: [
        {
          titre: 'n solutions, sur un cercle',
          texte: 'Pour n ≥ 2, zⁿ = 1 a exactement n solutions : z_k = $e^{2ikπ/n}$, k = 0, 1, …, n − 1.\nPour n = 4 : 1, i, −1, −i. Pour n = 3 : 1, j = $e^{2iπ/3}$ et j².\n\nSur le dessin : elles sont sur le cercle de centre O et de rayon 1, espacées de 2π/n. Ce sont les sommets d’un polygone régulier à n côtés.\n\nLeur somme vaut 0 : par exemple 1 + j + j² = 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On partage le tour complet (2π) en n parts égales, en partant de 1. Chaque point obtenu, élevé à la puissance n, fait n fois sa part : un tour complet, donc 1.',
        },
      ],
      exemple: { enonce: 'Racines 4-ièmes de l’unité.', etapes: ['z_k = $e^{2ikπ/4}$ = $e^{ikπ/2}$, k = 0 à 3.', 'On tourne de π/2 à chaque fois : 1, i, −1, −i.', 'Ce sont les sommets d’un carré inscrit dans le cercle unité, et 1 + i − 1 − i = 0.'] },
    },
    {
      id: 'e-general',
      titre: 'Résoudre zⁿ = a',
      approches: [
        {
          titre: 'Module, puis arguments',
          texte: 'On écrit a = r·$e^{iθ}$ et on cherche z = ρ·$e^{iφ}$.\nzⁿ = ρⁿ·$e^{inφ}$, donc il faut ρⁿ = r et nφ = θ + 2kπ.\n\nModule : ρ = ⁿ√r (le même pour toutes les solutions).\nArguments : φ = θ/n + 2kπ/n, pour k = 0, …, n − 1.\n\nIl y a n solutions, sur un cercle de rayon ⁿ√r.',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est comme pour zⁿ = 1, mais le cercle a pour rayon ⁿ√r, et on part de l’angle θ/n au lieu de 0.',
        },
      ],
      exemple: { enonce: 'Résous z³ = 8i.', etapes: ['8i = 8·$e^{iπ/2}$ : r = 8 et θ = π/2.', 'Module : ρ = ³√8 = 2.', 'Arguments : π/6 + 2kπ/3, soit π/6, 5π/6 et 3π/2 (= −π/2).', 'Solutions : 2·$e^{iπ/6}$, 2·$e^{5iπ/6}$ et −2i.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: '1. Écrire a = r·$e^{iθ}$. 2. Module des solutions : ⁿ√r. 3. Arguments : θ/n + 2kπ/n, k de 0 à n − 1.\n\nExactement n solutions, toutes de même module.',
        },
        {
          titre: 'Contrôle',
          texte: 'Élever une solution à la puissance n doit redonner a. Les images forment un polygone régulier : ni plus, ni moins de n sommets.',
        },
      ],
      exemple: { enonce: 'Vérifie que −2i est solution de z³ = 8i.', etapes: ['(−2i)³ = −8i³ = −8 × (−i) = 8i.'] },
    },
    {
      id: 'x-nombre',
      titre: 'n solutions, pas deux',
      approches: [
        {
          titre: 'Pourquoi n',
          texte: 'Dans ℝ, x⁶ = 1 n’a que 1 et −1. Dans ℂ, z⁶ = 1 en a six : $e^{ikπ/3}$, k = 0 à 5.\n\nLe nombre de solutions est le degré n, comme pour une équation du second degré (deux solutions).',
        },
        {
          titre: 'D’où viennent les autres',
          texte: 'nφ = θ + 2kπ : en divisant par n, les k = 0, 1, …, n − 1 donnent n angles différents (à 2π près).',
        },
      ],
      exemple: { enonce: 'Solutions de z⁴ = 1.', etapes: ['$e^{ikπ/2}$, k = 0 à 3 :', '1, i, −1, −i : quatre solutions.'] },
    },
    {
      id: 'x-module',
      titre: 'Le module des solutions',
      approches: [
        {
          titre: 'Prendre la racine',
          texte: 'Si zⁿ = a, alors |z|ⁿ = |a|, donc |z| = ⁿ√|a|. Pour z³ = 8i : |z|³ = 8, donc |z| = 2, pas 8.',
        },
        {
          titre: 'Contrôle',
          texte: 'Avec |z| = 8, on aurait |z³| = 512, et non 8.',
        },
      ],
      exemple: { enonce: 'Module des solutions de z⁵ = 32i.', etapes: ['|z|⁵ = 32.', '|z| = 2.'] },
    },
  ],

  hypotheses: [
    { id: 'nombre', erreurId: 'maths.complexes.racines-nombre-solutions', libelle: 'tu as peut-être pensé que zⁿ = a n’a qu’une ou deux solutions, comme dans ℝ', sondes: ['s-nombre'], explication: 'x-nombre', transferts: ['t-nombre'] },
    { id: 'module', erreurId: 'maths.complexes.racines-module-non-extrait', libelle: 'tu as peut-être gardé |a| comme module des solutions, sans prendre la racine n-ième', sondes: ['s-module'], explication: 'x-module', transferts: ['t-module'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-nombre',
      accompagnement: { nouveauxCas: ['v-formule', 'v-nombre'] },
      enonce: 'Pour n ≥ 2, combien de solutions l’équation zⁿ = 1 a-t-elle dans ℂ ?',
      format: { kind: 'choix', choix: ['n', '2', '1', 'une infinité'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nombre-racines', contexte: 'unite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nombre'] }, { si: { choix: 2 }, hypotheses: ['nombre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 2 : c’est vrai pour n = 2 seulement (1 et −1). Pour z⁴ = 1, il y en a 4 : 1, i, −1, −i.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 1 : dans ℝ, seul 1 (ou ±1) marche. Dans ℂ, il y en a n.' },
        { si: { choix: 3 }, texte: 'Tu as répondu une infinité : les angles 2kπ/n reviennent au même point au bout de n valeurs de k.' },
      ],
      retourJuste: 'Oui : $e^{2ikπ/n}$, k = 0 à n − 1.',
      retourFaux: 'zⁿ = 1 a exactement n solutions dans ℂ : $e^{2ikπ/n}$, k = 0, 1, …, n − 1.',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-figure', 'v-formule'] },
      enonce: 'Quelles sont les solutions de zⁿ = 1 ?',
      format: { kind: 'choix', choix: ['$e^{2ikπ/n}$, k = 0, 1, …, n − 1', '$e^{2ikπ}$, k ∈ ℤ', '1 et −1', 'k/n, k = 0, …, n − 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-racines', contexte: 'unite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nombre'] }, { si: { choix: 2 }, hypotheses: ['nombre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as écrit $e^{2ikπ}$ : ça vaut toujours 1. Il faut partager le tour en n : 2kπ/n.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 1 et −1 : ce sont les seules réelles, mais il y a aussi des racines complexes.' },
        { si: { choix: 3 }, texte: 'Tu as choisi k/n : ce sont des réels entre 0 et 1, leurs puissances ne donnent pas 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'z = $e^{iφ}$ avec nφ = 2kπ, donc φ = 2kπ/n. $e^{2ikπ}$ vaut toujours 1 : on n’aurait qu’une solution.',
    },
    {
      id: 'q-figure',
      accompagnement: { nouveauxCas: ['v-somme', 'v-figure'] },
      enonce: 'Les images des solutions de z⁵ = 1 sont :',
      format: { kind: 'choix', choix: ['les sommets d’un pentagone régulier inscrit dans le cercle de centre O et de rayon 1', 'cinq points alignés sur l’axe réel', 'cinq points d’un cercle de rayon 5', 'deux points : 1 et −1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'figure-racines', contexte: 'n5' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['nombre'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi des points alignés : les racines sont sur un cercle, pas sur une droite.' },
        { si: { choix: 2 }, texte: 'Tu as choisi le rayon 5 : le module des solutions est 1, car 1⁵ = 1.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 1 et −1 : (−1)⁵ = −1, donc −1 n’est même pas solution.' },
      ],
      retourJuste: 'Oui : module 1, arguments espacés de 2π/5.',
      retourFaux: 'Toutes ont pour module 1 et leurs arguments sont espacés de 2π/5 : un pentagone régulier sur le cercle unité.',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-module', 'v-somme'] },
      enonce: 'j = $e^{2iπ/3}$. Que vaut 1 + j + j² ?',
      format: { kind: 'choix', choix: ['0', '1', '3', 'j'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'somme-racines', contexte: 'n3' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 1 : les trois points forment un triangle équilatéral centré en O. Ils s’équilibrent : la somme vaut 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu 3 : ce serait vrai si j valait 1. Mais j est un autre point du cercle.' },
        { si: { choix: 3 }, texte: 'Tu as répondu j : les trois racines s’équilibrent autour de O, leur somme est 0.' },
      ],
      retourJuste: 'Oui : les sommets d’un triangle équilatéral centré en O s’équilibrent.',
      retourFaux: '1 + j + j² = (1 − j³)/(1 − j) = 0, car j³ = 1. Géométriquement, les trois vecteurs s’équilibrent.',
    },
    {
      id: 'q-module',
      accompagnement: { nouveauxCas: ['v-argument', 't-module'] },
      enonce: 'Quel est le module commun des solutions de z³ = 8i ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-racines', contexte: 'z3=8i' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['module'] }],
      retourJuste: 'Oui : |z|³ = 8.',
      retourFaux: '|z|³ = |8i| = 8, donc |z| = ³√8 = 2.',
    },
    {
      id: 'q-argument',
      accompagnement: { nouveauxCas: ['v-pb-nombre', 'v-argument'] },
      enonce: 'Parmi les solutions de z³ = 8i, quel est le plus petit argument strictement positif (dans ]0 ; π]) ? Écris par exemple π/5.',
      format: { kind: 'expression', attendu: 'π/6' },
      evaluation: { niveau: 'application', situation: { capacite: 'argument-racines', contexte: 'z3=8i' } },
      retourJuste: 'Oui : (π/2)/3 = π/6.',
      retourFaux: '8i = $8e^{iπ/2}$ : les arguments sont π/6 + 2kπ/3, soit π/6, 5π/6 et 3π/2 ≡ −π/2. Le plus petit positif est π/6.',
    },
    {
      id: 'q-pb-nombre',
      contexte: 'c-moins4',
      accompagnement: { nouveauxCas: ['v-pb-racine', 'v-pb-nombre'] },
      enonce: 'Combien de solutions l’équation z⁴ = −4 a-t-elle dans ℂ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nombre-racines', contexte: 'z4=-4' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['nombre'] }, { si: { valeur: '0' }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui : quatre racines quatrièmes.',
      retourFaux: 'zⁿ = a avec a ≠ 0 a toujours n solutions dans ℂ : ici 4 (aucune n’est réelle, mais elles existent).',
    },
    {
      id: 'q-pb-racine',
      contexte: 'c-moins4',
      accompagnement: { nouveauxCas: ['v-module', 't-nombre'] },
      enonce: 'Donne, sous la forme a + ib, la solution de z⁴ = −4 dont la partie réelle et la partie imaginaire sont positives.',
      format: { kind: 'complexe', attendu: '1+i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-racine', contexte: 'z4=-4' } },
      retourJuste: 'Oui : √2·$e^{iπ/4}$ = 1 + i, et (1 + i)⁴ = (2i)² = −4.',
      retourFaux: 'Module ⁴√4 = √2, arguments π/4 + kπ/2. Pour π/4 : √2(√2/2 + i√2/2) = 1 + i. Vérification : (1 + i)² = 2i, (2i)² = −4.',
    },

    // ─── Variantes ───
    {
      id: 'v-nombre',
      accompagnement: { nouveauxCas: ['v-formule', 't-nombre'] },
      enonce: 'Combien de solutions l’équation z⁵ = 3 + i a-t-elle dans ℂ ?',
      format: { kind: 'choix', choix: ['5', '2', '1', 'aucune'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nombre-racines', contexte: 'z5=3+i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nombre'] }, { si: { choix: 2 }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui.',
      retourFaux: 'zⁿ = a, a ≠ 0, a exactement n solutions : ici 5.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-figure', 't-nombre'] },
      enonce: 'Quelles sont les solutions de z³ = 1 ?',
      format: { kind: 'choix', choix: ['1, $e^{2iπ/3}$ et $e^{4iπ/3}$', '1 seulement', '1 et −1', '1, i et −1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-racines', contexte: 'n3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nombre'] }, { si: { choix: 2 }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui : 1, j et j².',
      retourFaux: '$e^{2ikπ/3}$ pour k = 0, 1, 2 : 1, j = $e^{2iπ/3}$ et j² = $e^{4iπ/3}$. (−1)³ = −1 : −1 n’est pas solution.',
    },
    {
      id: 'v-figure',
      accompagnement: { nouveauxCas: ['v-somme', 't-nombre'] },
      enonce: 'Les images des solutions de z⁶ = 1 sont :',
      format: { kind: 'choix', choix: ['les sommets d’un hexagone régulier inscrit dans le cercle de centre O et de rayon 1', 'six points d’un cercle de rayon 6', 'deux points : 1 et −1', 'six points alignés'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'figure-racines', contexte: 'n6' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui : arguments espacés de π/3.',
      retourFaux: 'Module 1, arguments kπ/3 : un hexagone régulier sur le cercle unité.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-module', 't-module'] },
      enonce: 'Que vaut la somme des quatre solutions de z⁴ = 1 ?',
      format: { kind: 'choix', choix: ['0', '4', '1', '−1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'somme-racines', contexte: 'n4' } },
      retourJuste: 'Oui : 1 + i − 1 − i = 0.',
      retourFaux: 'Les solutions sont 1, i, −1, −i : leur somme est 0.',
    },
    {
      id: 'v-module',
      accompagnement: { nouveauxCas: ['v-argument', 't-module'] },
      enonce: 'Quel est le module commun des solutions de z⁴ = 81 ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-racines', contexte: 'z4=81' } },
      diagnostics: [{ si: { valeur: '81' }, hypotheses: ['module'] }],
      retourJuste: 'Oui : ⁴√81 = 3.',
      retourFaux: '|z|⁴ = 81, donc |z| = 3.',
    },
    {
      id: 'v-argument',
      accompagnement: { nouveauxCas: ['v-pb-nombre', 't-module'] },
      enonce: 'Parmi les solutions de z⁴ = 16i, quel est le plus petit argument strictement positif (dans ]0 ; π]) ?',
      format: { kind: 'expression', attendu: 'π/8' },
      evaluation: { niveau: 'application', situation: { capacite: 'argument-racines', contexte: 'z4=16i' } },
      retourJuste: 'Oui : (π/2)/4 = π/8.',
      retourFaux: '16i = $16e^{iπ/2}$ : arguments π/8 + kπ/2. Le plus petit positif est π/8.',
    },
    {
      id: 'v-pb-nombre',
      contexte: 'c-moins8',
      accompagnement: { nouveauxCas: ['v-pb-racine', 't-nombre'] },
      enonce: 'Combien de solutions l’équation z³ = −8 a-t-elle dans ℂ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nombre-racines', contexte: 'z3=-8' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['nombre'] }, { si: { valeur: '2' }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui : −2, 1 + i√3 et 1 − i√3.',
      retourFaux: 'Dans ℝ, seule −2 convient ; dans ℂ il y a 3 solutions : −2, 1 + i√3, 1 − i√3.',
    },
    {
      id: 'v-pb-racine',
      contexte: 'c-moins8',
      accompagnement: { nouveauxCas: ['v-module', 't-module'] },
      enonce: 'Donne la solution réelle de z³ = −8.',
      format: { kind: 'complexe', attendu: '-2', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-racine', contexte: 'z3=-8' } },
      diagnostics: [{ si: { valeur: '-8' }, hypotheses: ['module'] }],
      retourJuste: 'Oui : (−2)³ = −8.',
      retourFaux: 'Module ³√8 = 2 et argument π : $2e^{iπ}$ = −2. Vérification : (−2)³ = −8.',
    },

    // ─── Transferts ───
    {
      id: 't-nombre',
      enonce: 'Un élève affirme : « z⁶ = 1 n’a que deux solutions dans ℂ : 1 et −1 ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : il y en a six, $e^{ikπ/3}$ pour k = 0 à 5', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-nombre', contexte: 'z6=1' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nombre'] }],
      retourJuste: 'Oui : 1 et −1 sont les seules réelles.',
      retourFaux: '1 et −1 sont les seules solutions RÉELLES. Dans ℂ, il y en a six.',
    },
    {
      id: 't-module',
      enonce: 'Quel est le module commun des solutions de z⁵ = 32i ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'module-racines', contexte: 'z5=32i' } },
      diagnostics: [{ si: { valeur: '32' }, hypotheses: ['module'] }],
      retourJuste: 'Oui : ⁵√32 = 2.',
      retourFaux: '|z|⁵ = 32, donc |z| = 2.',
    },

    // ─── Sondes ───
    {
      id: 's-nombre',
      enonce: 'Combien de solutions l’équation z³ = 1 a-t-elle dans ℂ ?',
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      sonde: { hypothese: 'nombre', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Trois : 1, j et j².',
    },
    {
      id: 's-module',
      enonce: 'Si z³ = 8i, que vaut |z| ?',
      format: { kind: 'choix', choix: ['2', '8'], bonne: 0 },
      sonde: { hypothese: 'module', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '|z|³ = 8 donc |z| = 2.',
    },
  ],
};
