import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Équations différentielles, sous-chapitre « Équations du 2nd ordre » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Équation caractéristique, trois cas selon Δ, oscillateur y″ + ω²y = 0,
 * second membre : solution particulière (sous la forme indiquée) + solutions sans second membre.
 * Erreurs suivies : β (ou ω) mal calculé ; forme indiquée de la solution particulière ignorée (erreur existante
 * maths.equa-diff.forme-indiquee-ignoree, complétée).
 * Vérifications : src/tutor/equadiff.test.ts.
 */

export const SEANCE_MATHS_EQUADIFF_SECOND_ORDRE: Seance = {
  id: 'seance-maths-equadiff-second-ordre',
  titre: 'Équations du second ordre',
  subjectId: 'maths',
  objectif: 'Résoudre y″ + ay′ + by = 0 selon le signe de Δ, puis une équation avec second membre.',
  objectifs: [
    'Écrire l’équation caractéristique.',
    'Résoudre selon le signe de Δ (racines réelles, double, complexes).',
    'Résoudre une équation avec second membre.',
  ],
  chapterId: 'equa-diff',
  notions: ['equa-diff'],
  competencyId: 'maths.equadiff.resoudre',
  sousChapitre: 'maths/equa-diff/equations-2nd-ordre',
  review: 'pending',
  variantes: {
    'q-caracteristique': ['v-caracteristique'],
    'q-cas': ['v-cas'],
    'q-oscillateur': ['v-oscillateur'],
    'q-structure': ['v-structure'],
    'q-reelles': ['v-reelles'],
    'q-complexe': ['v-complexe'],
    'q-pb-particuliere': ['v-pb-particuliere'],
    'q-pb-generale': ['v-pb-generale'],
  },
  limite: 'La résolution complète se rédige sur papier : ici on vérifie l’équation caractéristique, la forme des solutions et la solution particulière.',

  deroule: [
    { kind: 'explication', id: 'e-caracteristique' },
    { kind: 'question', id: 'q-caracteristique' },
    { kind: 'question', id: 'q-cas' },
    { kind: 'question', id: 'q-reelles' },
    { kind: 'explication', id: 'e-complexes' },
    { kind: 'question', id: 'q-complexe' },
    { kind: 'question', id: 'q-oscillateur' },
    { kind: 'explication', id: 'e-second-membre' },
    { kind: 'question', id: 'q-structure' },
    { kind: 'question', id: 'q-pb-particuliere' },
    { kind: 'question', id: 'q-pb-generale' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Un second membre affine', texte: '(E) : y″ − 3y′ + 2y = 4x. L’énoncé indique de chercher une solution particulière de la forme $y_{0}$(x) = mx + p.' },
    { id: 'c-f', titre: 'Un second membre constant', texte: '(F) : y″ + 4y = 8. L’énoncé indique de chercher une solution particulière constante.' },
  ],

  explications: [
    {
      id: 'e-caracteristique',
      titre: 'L’équation caractéristique',
      approches: [
        {
          titre: 'Les deux cas réels',
          texte: 'À y″ + ay′ + by = 0 on associe l’équation caractéristique r² + ar + b = 0 (on remplace y″ par r², y′ par r, y par 1). On calcule Δ.\n\nΔ > 0, deux racines r₁ et r₂ : y = $Ae^{r_{1}x} + Be^{r_{2}x}$.\nΔ = 0, une racine double r : y = $(Ax + B)e^{rx}$.\n\nPourquoi : $e^{rx}$ est solution exactement quand r² + ar + b = 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On cherche des solutions en forme d’exponentielle $e^{rx}$. En remplaçant, tout se ramène à une équation du second degré en r.',
        },
      ],
      exemple: { enonce: 'Résous y″ − y′ − 6y = 0.', etapes: ['Équation caractéristique : r² − r − 6 = 0.', 'Δ = 1 + 24 = 25 : r = (1 ± 5)/2, soit r₁ = 3 et r₂ = −2.', 'y = $Ae^{3x} + Be^{−2x}$, A et B réels.'] },
    },
    {
      id: 'e-complexes',
      titre: 'Le cas Δ < 0',
      approches: [
        {
          titre: 'Racines complexes α ± iβ',
          texte: 'Si Δ < 0, les racines sont α ± iβ, avec α = −a/2 et β = $\\frac{\\sqrt{−Δ}}{2}$ (et non $\\sqrt{−Δ}$).\nLes solutions sont : y = $e^{αx}(A\\cos βx + B\\sin βx)$.\n\nCas particulier y″ + ω²y = 0 : y = A cos ωx + B sin ωx. Dans y″ + 9y = 0, ω = 3 (la racine de 9), pas 9.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Quand les racines sont complexes, la partie réelle α donne l’exponentielle devant, la partie imaginaire β donne la « vitesse » du cosinus et du sinus.',
        },
      ],
      exemple: { enonce: 'Résous y″ + 2y′ + 5y = 0.', etapes: ['r² + 2r + 5 = 0 : Δ = 4 − 20 = −16.', 'r = (−2 ± 4i)/2 = −1 ± 2i : α = −1 et β = 2.', 'y = $e^{−x}(A\\cos 2x + B\\sin 2x)$.'] },
    },
    {
      id: 'e-second-membre',
      titre: 'Avec un second membre',
      approches: [
        {
          titre: 'Particulière plus homogène',
          texte: 'Solutions de y″ + ay′ + by = g(x) : une solution particulière $y_{0}$, PLUS toutes les solutions de l’équation sans second membre.\n\nL’énoncé indique la forme de $y_{0}$ (mx + p, constante…). On l’injecte dans l’équation et on identifie les coefficients.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On trouve UNE solution qui fait apparaître le second membre, puis on lui ajoute la famille des solutions « à zéro ».',
        },
      ],
      exemple: { enonce: '(E) : y″ − 3y′ + 2y = 4x, avec $y_{0}$ = mx + p.', etapes: ['$y_{0}$′ = m, $y_{0}$″ = 0 : 0 − 3m + 2(mx + p) = 4x.', 'On identifie : 2m = 4 et −3m + 2p = 0, donc m = 2 et p = 3.', 'Sans second membre : r² − 3r + 2 = 0 donne r = 1 ou 2.', 'y = $Ae^{x} + Be^{2x}$ + 2x + 3.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Sans second membre',
          texte: 'Équation caractéristique, signe de Δ, forme des solutions. β = $\\frac{\\sqrt{−Δ}}{2}$ ; pour y″ + $ω^{2}$y = 0, ω est la racine du coefficient.',
        },
        {
          titre: 'Avec second membre',
          texte: 'Solution particulière sous la forme indiquée, plus les solutions sans second membre.',
        },
      ],
      exemple: { enonce: '(E) : y″ − 3y′ + 2y = 4x.', etapes: ['$y_{0}$ = 2x + 3.', 'r = 1 ou r = 2.', 'y = $Ae^{x} + Be^{2x}$ + 2x + 3.'] },
    },
    {
      id: 'x-beta',
      titre: 'β et ω',
      approches: [
        {
          titre: 'Revenir aux racines',
          texte: 'y″ + 9y = 0 : $r^{2}$ + 9 = 0, r = ±3i. Donc β = 3 : y = A cos 3x + B sin 3x. Avec cos 9x, y″ = −81y, pas −9y.\n\n$r^{2} + 2r + 5$ = 0 : Δ = −16, r = $\\frac{−2 ± 4i}{2}$ = −1 ± 2i. β = 2, pas 4.',
        },
        {
          titre: 'Un contrôle',
          texte: 'Dérive deux fois cos(βx) : on obtient $−β^{2}$cos(βx). Le coefficient de y doit être $β^{2}$.',
        },
      ],
      exemple: { enonce: 'y″ + 25y = 0.', etapes: ['r = ±5i.', 'y = A cos 5x + B sin 5x.'] },
    },
    {
      id: 'x-indiquee',
      titre: 'Utiliser la forme indiquée',
      approches: [
        {
          titre: 'Pourquoi l’énoncé la donne',
          texte: 'Trouver seul la forme d’une solution particulière n’est pas au programme : l’énoncé la fournit. L’ignorer, c’est se priver de la méthode attendue.\n\nAvec $y_{0}$ = mx + p, il faut garder les DEUX coefficients : $y_{0}$ = 2x ne convient pas pour (E).',
        },
        {
          titre: 'La méthode',
          texte: 'Dériver la forme proposée, l’injecter dans l’équation, puis identifier les coefficients des deux membres.',
        },
      ],
      exemple: { enonce: 'y″ + y = 3 cos 2x, $y_{0}$ = k cos 2x.', etapes: ['$y_{0}$″ = −4k cos 2x.', '−4k + k = 3 : k = −1.'] },
    },
  ],

  hypotheses: [
    { id: 'beta', erreurId: 'maths.equa-diff.beta-mal-calcule', libelle: 'tu as peut-être pris le carré ou le double de la pulsation au lieu de la pulsation elle-même', sondes: ['s-beta'], explication: 'x-beta', transferts: ['t-beta'] },
    { id: 'indiquee', erreurId: 'maths.equa-diff.forme-indiquee-ignoree', libelle: 'tu as peut-être cherché la solution particulière sans utiliser complètement la forme indiquée', sondes: ['s-indiquee'], explication: 'x-indiquee', transferts: ['t-indiquee'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-caracteristique',
      accompagnement: { nouveauxCas: ['v-cas', 'v-caracteristique'] },
      enonce: 'L’équation caractéristique de y″ + ay′ + by = 0 est :',
      format: { kind: 'choix', choix: ['$r^{2} + ar + b$ = 0', '$ar^{2} + br$ = 0', 'r + a = b', '$r^{2}$ = ar + b'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'caracteristique', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le coefficient de r² est celui de y″, qui vaut 1 : r² + ar + b.' },
        { si: { choix: 2 }, texte: 'y″ correspond à r², y′ à r, y à 1 : r² + ar + b = 0.' },
        { si: { choix: 3 }, texte: 'Attention aux signes : tout est du même côté, r² + ar + b = 0.' },
      ],
      retourJuste: 'Oui : y″ ↔ $r^{2}$, y′ ↔ r, y ↔ 1.',
      retourFaux: 'On remplace y″ par $r^{2}$, y′ par r et y par 1 : $r^{2} + ar + b$ = 0.',
    },
    {
      id: 'q-cas',
      accompagnement: { nouveauxCas: ['v-caracteristique', 'v-cas'] },
      enonce: 'L’équation caractéristique a une racine double r (Δ = 0). Les solutions sont :',
      format: { kind: 'choix', choix: ['$(Ax + B)e^{rx}$', '$Ae^{rx} + Be^{rx}$', '$Ae^{rx}$', 'A cos rx + B sin rx'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'cas-delta', contexte: 'nul' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'A$e^{rx}$ + B$e^{rx}$ = (A + B)$e^{rx}$ : une seule constante en fait. Il faut le facteur x : (Ax + B)$e^{rx}$.' },
        { si: { choix: 2 }, texte: 'Il manque une constante : au second ordre, on en a deux, A et B.' },
        { si: { choix: 3 }, texte: 'Cosinus et sinus viennent du cas Δ < 0.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Racine double : y = $(Ax + B)e^{rx}$. ($Ae^{rx} + Be^{rx}$ ne contient qu’une constante, A + B.)',
    },
    {
      id: 'q-reelles',
      accompagnement: { nouveauxCas: ['v-cas', 'v-reelles'] },
      enonce: 'Les solutions de y″ − y′ − 6y = 0 sont :',
      format: { kind: 'choix', choix: ['$Ae^{3x} + Be^{−2x}$', '$Ae^{−3x} + Be^{2x}$', '$(Ax + B)e^{3x}$', 'A cos 3x + B sin 2x'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reelles', contexte: 'trois-moins-deux' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé les signes : r² − r − 6 = (r − 3)(r + 2), racines 3 et −2.' },
        { si: { choix: 2 }, texte: 'Δ = 25 > 0 : deux racines distinctes, pas de racine double.' },
        { si: { choix: 3 }, texte: 'Δ > 0 : on a des exponentielles, pas des cosinus.' },
      ],
      retourJuste: 'Oui : $r^{2} − r − 6$ = (r − 3)(r + 2).',
      retourFaux: '$r^{2} − r − 6$ = 0 a pour racines 3 et −2.',
    },
    {
      id: 'q-complexe',
      accompagnement: { nouveauxCas: ['v-reelles', 'v-complexe'] },
      enonce: 'Les solutions de y″ + 2y′ + 5y = 0 sont :',
      format: { kind: 'choix', choix: ['$e^{−x}(A\\cos 2x + B\\sin 2x)$', '$e^{−x}(A\\cos 4x + B\\sin 4x)$', '$e^{2x}(A\\cos x + B\\sin x)$', '$Ae^{−x} + Be^{2x}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'complexes', contexte: 'moins-un-deux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris β = √(−Δ) = 4 : il faut diviser par 2, β = 2.' },
        { si: { choix: 2 }, texte: 'Tu as échangé α et β : α = −1 (partie réelle), β = 2.' },
        { si: { choix: 3 }, texte: 'Δ < 0 : les solutions ont des cosinus et sinus.' },
      ],
      retourJuste: 'Oui : r = −1 ± 2i.',
      retourFaux: 'Δ = −16, r = $\\frac{−2 ± 4i}{2}$ = −1 ± 2i : α = −1, β = 2.',
    },
    {
      id: 'q-oscillateur',
      accompagnement: { nouveauxCas: ['v-complexe', 'v-oscillateur'] },
      enonce: 'Les solutions de y″ + 9y = 0 sont :',
      format: { kind: 'choix', choix: ['A cos 3x + B sin 3x', 'A cos 9x + B sin 9x', '$Ae^{3x} + Be^{−3x}$', 'A cos 3x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'oscillateur', contexte: 'neuf' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris ω = 9 : ω² = 9, donc ω = 3.' },
        { si: { choix: 2 }, texte: 'r² + 9 = 0 a des racines complexes ±3i : cosinus et sinus, pas d’exponentielles.' },
        { si: { choix: 3 }, texte: 'Il manque B sin 3x : deux constantes au second ordre.' },
      ],
      retourJuste: 'Oui : ω = 3, $ω^{2}$ = 9.',
      retourFaux: 'y″ + $ω^{2}$y = 0 avec $ω^{2}$ = 9 : ω = 3.',
    },
    {
      id: 'q-structure',
      accompagnement: { nouveauxCas: ['v-oscillateur', 'v-structure'] },
      enonce: '$y_{0}$ est une solution particulière de y″ + ay′ + by = g(x). Toutes les solutions s’obtiennent :',
      format: { kind: 'choix', choix: ['en ajoutant à $y_{0}$ les solutions de y″ + ay′ + by = 0', '$y_{0}$ est la seule solution', 'en multipliant $y_{0}$ par une constante', 'en ajoutant une constante à $y_{0}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'structure', contexte: 'general' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il y a une infinité de solutions : on ajoute à y₀ toutes les solutions sans second membre.' },
        { si: { choix: 2 }, texte: 'Multiplier y₀ par une constante ne donne pas une solution en général : le second membre serait multiplié aussi.' },
        { si: { choix: 3 }, texte: 'Il faut ajouter les solutions de l’équation sans second membre, pas une constante quelconque.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Solution particulière + solutions de l’équation sans second membre.',
    },
    {
      id: 'q-pb-particuliere',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-structure', 'v-pb-particuliere'] },
      enonce: 'Donne $y_{0}$(x).',
      format: { kind: 'expression', attendu: '2x+3' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'e' } },
      aide: 'Écris par exemple 3x-1.',
      diagnostics: [{ si: { valeur: '2x' }, hypotheses: ['indiquee'] }],
      retourJuste: 'Oui : −6 + 4x + 6 = 4x.',
      retourFaux: '−3m + 2(mx + p) = 4x : 2m = 4 et −3m + 2p = 0, donc m = 2 et p = 3.',
    },
    {
      id: 'q-pb-generale',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-structure', 't-indiquee'] },
      enonce: 'Les solutions de (E) sont :',
      format: { kind: 'choix', choix: ['$Ae^{x} + Be^{2x}$ + 2x + 3', '$Ae^{x} + Be^{2x}$', '2x + 3', '$Ae^{−x} + Be^{−2x}$ + 2x + 3'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'generale', contexte: 'e' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié la solution particulière 2x + 3.' },
        { si: { choix: 2 }, texte: 'Il manque les solutions sans second membre A$e^{x}$ + B$e^{2x}$.' },
        { si: { choix: 3 }, texte: 'Les racines de r² − 3r + 2 = 0 sont 1 et 2, pas −1 et −2.' },
      ],
      retourJuste: 'Oui : r = 1 ou r = 2, plus $y_{0}$.',
      retourFaux: '$r^{2} − 3r + 2$ = 0 : r = 1 ou 2. On ajoute $y_{0}$ = 2x + 3.',
    },

    // ─── Variantes ───
    {
      id: 'v-caracteristique',
      accompagnement: { nouveauxCas: ['v-cas', 't-beta'] },
      enonce: 'L’équation caractéristique de y″ − 4y′ + 3y = 0 est :',
      format: { kind: 'choix', choix: ['$r^{2} − 4r + 3$ = 0', '$r^{2} + 4r + 3$ = 0', '$3r^{2} − 4r + 1$ = 0', 'r − 4 = 3'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'caracteristique', contexte: 'nombres' } },
      retourJuste: 'Oui.',
      retourFaux: '$r^{2} − 4r + 3$ = 0.',
    },
    {
      id: 'v-cas',
      accompagnement: { nouveauxCas: ['v-caracteristique', 't-indiquee'] },
      enonce: 'L’équation caractéristique a deux racines complexes α ± iβ. Les solutions sont :',
      format: { kind: 'choix', choix: ['$e^{αx}(A\\cos βx + B\\sin βx)$', '$e^{βx}(A\\cos αx + B\\sin αx)$', '$Ae^{αx} + Be^{βx}$', '$(Ax + B)e^{αx}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'cas-delta', contexte: 'negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La partie réelle α va dans l’exponentielle, la partie imaginaire β dans cos et sin.',
    },
    {
      id: 'v-reelles',
      accompagnement: { nouveauxCas: ['v-cas', 't-beta'] },
      enonce: 'Les solutions de y″ − 5y′ + 4y = 0 sont :',
      format: { kind: 'choix', choix: ['$Ae^{x} + Be^{4x}$', '$Ae^{−x} + Be^{−4x}$', '$(Ax + B)e^{4x}$', 'A cos x + B sin 4x'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reelles', contexte: 'un-quatre' } },
      retourJuste: 'Oui.',
      retourFaux: '$r^{2} − 5r + 4$ = (r − 1)(r − 4).',
    },
    {
      id: 'v-complexe',
      accompagnement: { nouveauxCas: ['v-reelles', 't-indiquee'] },
      enonce: 'Les solutions de y″ − 2y′ + 10y = 0 sont :',
      format: { kind: 'choix', choix: ['$e^{x}(A\\cos 3x + B\\sin 3x)$', '$e^{x}(A\\cos 6x + B\\sin 6x)$', '$e^{3x}(A\\cos x + B\\sin x)$', '$e^{−x}(A\\cos 3x + B\\sin 3x)$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'complexes', contexte: 'un-trois' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      retourJuste: 'Oui : r = 1 ± 3i.',
      retourFaux: 'Δ = 4 − 40 = −36, r = $\\frac{2 ± 6i}{2}$ = 1 ± 3i.',
    },
    {
      id: 'v-oscillateur',
      accompagnement: { nouveauxCas: ['v-complexe', 't-indiquee'] },
      enonce: 'Les solutions de y″ + 16y = 0 sont :',
      format: { kind: 'choix', choix: ['A cos 4x + B sin 4x', 'A cos 16x + B sin 16x', '$Ae^{4x} + Be^{−4x}$', 'A sin 4x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'oscillateur', contexte: 'seize' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      retourJuste: 'Oui.',
      retourFaux: '$ω^{2}$ = 16 : ω = 4.',
    },
    {
      id: 'v-structure',
      accompagnement: { nouveauxCas: ['v-oscillateur', 't-beta'] },
      enonce: '$y_{0}$ est solution de y″ + y = 2x et $y_{1}$ est solution de y″ + y = 0. La fonction $y_{0} + y_{1}$ est solution de :',
      format: { kind: 'choix', choix: ['y″ + y = 2x', 'y″ + y = 0', 'y″ + y = 4x', 'aucune des deux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'structure', contexte: 'somme' } },
      retourJuste: 'Oui : 2x + 0.',
      retourFaux: '$(y_{0} + y_{1})$″ + $(y_{0} + y_{1})$ = 2x + 0 = 2x.',
    },
    {
      id: 'v-pb-particuliere',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-structure', 't-indiquee'] },
      enonce: 'Quelle est la solution particulière constante ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'f' } },
      retourJuste: 'Oui : 4 × 2 = 8.',
      retourFaux: 'y₀″ = 0, donc 4$y_{0}$ = 8 et $y_{0}$ = 2.',
    },
    {
      id: 'v-pb-generale',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-structure', 't-beta'] },
      enonce: 'Les solutions de (F) sont :',
      format: { kind: 'choix', choix: ['A cos 2x + B sin 2x + 2', 'A cos 4x + B sin 4x + 2', 'A cos 2x + B sin 2x', '$Ae^{2x} + Be^{−2x}$ + 2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'generale', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ω = 2 ; on ajoute $y_{0}$ = 2.',
    },

    // ─── Transferts ───
    {
      id: 't-beta',
      enonce: 'Les solutions de y″ + 25y = 0 sont :',
      format: { kind: 'choix', choix: ['A cos 5x + B sin 5x', 'A cos 25x + B sin 25x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'oscillateur', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ω = 5.',
    },
    {
      id: 't-indiquee',
      enonce: 'L’énoncé dit : « chercher une solution particulière de y″ + y = 3 cos 2x de la forme k cos 2x ». Que fais-tu ?',
      format: { kind: 'choix', choix: ['J’injecte k cos 2x dans l’équation et je trouve k', 'Je cherche une autre forme qui me paraît plus simple'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'particuliere', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indiquee'] }],
      retourJuste: 'Oui : −4k + k = 3, k = −1.',
      retourFaux: 'On suit l’indication : −4k cos 2x + k cos 2x = 3 cos 2x, donc k = −1.',
    },

    // ─── Sondes ───
    {
      id: 's-beta',
      enonce: 'Les racines de $r^{2}$ + 4 = 0 sont :',
      format: { kind: 'choix', choix: ['±2i', '±4i'], bonne: 0 },
      sonde: { hypothese: 'beta', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '$r^{2}$ = −4 : r = ±2i.',
    },
    {
      id: 's-indiquee',
      enonce: 'Quand l’énoncé indique la forme d’une solution particulière :',
      format: { kind: 'choix', choix: ['on l’utilise entièrement', 'on peut la simplifier ou l’ignorer'], bonne: 0 },
      sonde: { hypothese: 'indiquee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On l’utilise telle quelle, avec tous ses coefficients.',
    },
  ],
};
