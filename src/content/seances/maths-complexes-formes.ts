import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Formes trigonométrique et exponentielle » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. z = r·e^(iθ) avec r = |z| > 0 et θ = arg z ; on passe d'une forme à l'autre,
 * on multiplie (modules multipliés, arguments ajoutés) et on calcule des puissances (Moivre : rⁿ·e^(inθ)).
 * Erreurs suivies : un « module » négatif devant l'exponentielle ; la puissance appliquée à l'angle mais pas au module.
 * Vérifications : src/tutor/complexes.test.ts (formes recalculées numériquement).
 */

export const SEANCE_MATHS_CPLX_FORMES: Seance = {
  id: 'seance-maths-cplx-formes',
  titre: 'Formes trigonométrique et exponentielle',
  subjectId: 'maths',
  objectif: 'Écrire un nombre complexe sous forme exponentielle, revenir à la forme algébrique, et calculer produits et puissances sous cette forme.',
  objectifs: [
    'Écrire un nombre complexe sous forme exponentielle r·e^{iθ}.',
    'Revenir à la forme algébrique.',
    'Calculer produits, quotients et puissances sous forme exponentielle.',
  ],
  chapterId: 'complexes',
  notions: ['forme-exponentielle'],
  competencyId: 'maths.complexes.forme',
  sousChapitre: 'maths/complexes/formes-trigonometrique-exponentielle',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-ecrire': ['v-ecrire'],
    'q-negatif': ['v-negatif'],
    'q-convertir': ['v-convertir'],
    'q-produit': ['v-produit'],
    'q-puissance': ['v-puissance'],
    'q-pb-forme': ['v-pb-forme'],
    'q-pb-puissance': ['v-pb-puissance'],
  },
  limite: 'Les angles sont pris dans ]−π ; π] dans les propositions ; sur papier, tout argument à 2π près convient.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-ecrire' },
    { kind: 'question', id: 'q-negatif' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-convertir' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'question', id: 'q-puissance' },
    { kind: 'question', id: 'q-pb-forme' },
    { kind: 'question', id: 'q-pb-puissance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-z', titre: 'Le nombre z', texte: 'On pose z = −1 + i√3. On trouve |z| = 2, cos θ = −1/2 et sin θ = √3/2.' },
    { id: 'c-w', titre: 'Le nombre w', texte: 'On pose w = −√3 − i. On trouve |w| = 2, cos θ = −√3/2 et sin θ = −1/2.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Module et argument dans une seule écriture',
      approches: [
        {
          titre: 'Les deux formes',
          texte: 'Avec r = |z| et θ = arg z :\nz = r(cos θ + i sin θ) : forme trigonométrique ;\nz = r·$e^{iθ}$ : forme exponentielle, car $e^{iθ}$ = cos θ + i sin θ.\n\nIci r est un réel STRICTEMENT POSITIF : −2·$e^{iπ/3}$ n’est pas une forme exponentielle.\n\nExemples : i = $e^{iπ/2}$ ; −1 = $e^{iπ}$ ; 3i = 3·$e^{iπ/2}$ ; 1 + i = √2·$e^{iπ/4}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'r·$e^{iθ}$ se lit : « une flèche de longueur r, dans la direction θ ». C’est le module et l’argument rangés dans une seule écriture.',
        },
      ],
      exemple: { enonce: 'Forme exponentielle de −5.', etapes: ['Module : |−5| = 5.', 'Argument : −5 est à gauche de O, donc arg = π.', '−5 = 5·$e^{iπ}$.'] },
    },
    {
      id: 'e-calculer',
      titre: 'Calculer sous forme exponentielle',
      approches: [
        {
          titre: 'Produit, quotient, puissance',
          texte: 'Produit : r·$e^{iθ}$ × r′·$e^{iθ′}$ = rr′·$e^{i(θ + θ′)}$ : modules multipliés, arguments ajoutés.\nQuotient : modules divisés, arguments soustraits.\nPuissance (Moivre) : (r·$e^{iθ}$)ⁿ = rⁿ·$e^{inθ}$.\nExemple : (2·$e^{iπ/3}$)⁶ = 2⁶·$e^{2iπ}$ = 64.\n\nRetour à la forme algébrique : a = r cos θ, b = r sin θ.',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est comme les puissances : $e^{iθ}$ × $e^{iθ′}$ = $e^{i(θ + θ′)}$, on ajoute les exposants. Les longueurs, elles, se multiplient.',
        },
      ],
      exemple: { enonce: 'Forme algébrique de √2·$e^{−iπ/4}$.', etapes: ['a = √2 cos(−π/4) = √2 × √2/2 = 1.', 'b = √2 sin(−π/4) = √2 × (−√2/2) = −1.', 'Donc √2·$e^{−iπ/4}$ = 1 − i.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Passer d’une forme à l’autre',
          texte: 'Algébrique → exponentielle : r = $\\sqrt{a² + b²}$, puis θ par cos θ = a/r, sin θ = b/r.\n\nExponentielle → algébrique : a = r cos θ, b = r sin θ.',
        },
        {
          titre: 'Pourquoi cette forme',
          texte: 'Produits, quotients et puissances deviennent simples. Pour une somme, on revient à la forme algébrique.',
        },
      ],
      exemple: { enonce: 'Calcule (1 + i)⁸.', etapes: ['1 + i = √2·$e^{iπ/4}$.', '(1 + i)⁸ = (√2)⁸·$e^{2iπ}$ = 16.'] },
    },
    {
      id: 'x-negatif',
      titre: 'Devant l’exponentielle : un réel positif',
      approches: [
        {
          titre: 'La règle',
          texte: 'Dans r·$e^{iθ}$, r est le module : r > 0. −$2e^{iπ/3}$ est un nombre complexe juste, mais ce n’est pas sa forme exponentielle.\n\nOn utilise −1 = $e^{iπ}$ : −$2e^{iπ/3}$ = $2e^{iπ}e^{iπ/3}$ = $2e^{4iπ/3}$ = $2e^{−2iπ/3}$.',
        },
        {
          titre: 'Ce que l’on lit',
          texte: 'Avec r > 0, on lit directement |z| = r et arg z = θ. Avec un signe moins, on lirait un module négatif, ce qui n’a pas de sens.',
        },
      ],
      exemple: { enonce: 'Forme exponentielle de −4i.', etapes: ['|−4i| = 4 et arg(−4i) = −π/2.', '−4i = $4e^{−iπ/2}$ (et non −$4e^{iπ/2}$).'] },
    },
    {
      id: 'x-puissance',
      titre: 'La puissance s’applique aussi au module',
      approches: [
        {
          titre: 'La formule',
          texte: '(r·$e^{iθ}$)ⁿ = rⁿ·($e^{iθ}$)ⁿ = rⁿ·$e^{inθ}$. Multiplier l’angle par n ne suffit pas.\n\n($2e^{iπ/3}$)⁶ = $64e^{2iπ}$ = 64, pas 2.',
        },
        {
          titre: 'Contrôle',
          texte: '|zⁿ| = |z|ⁿ : si |z| = 2, alors |z⁶| = 64. Un résultat de module 2 est forcément faux.',
        },
      ],
      exemple: { enonce: '($3e^{iπ/2}$)⁴ ?', etapes: ['3⁴ = 81 et 4 × π/2 = 2π.', '$81e^{2iπ}$ = 81.'] },
    },
  ],

  hypotheses: [
    { id: 'negatif', erreurId: 'maths.complexes.forme-exp-module-negatif', libelle: 'tu as peut-être accepté un nombre négatif devant l’exponentielle comme module', sondes: ['s-negatif'], explication: 'x-negatif', transferts: ['t-negatif'] },
    { id: 'puissance', erreurId: 'maths.complexes.puissance-module-oublie', libelle: 'tu as peut-être multiplié l’angle par n sans élever le module à la puissance n', sondes: ['s-puissance'], explication: 'x-puissance', transferts: ['t-puissance'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-ecrire', 'v-definition'] },
      enonce: 'Pour tout réel θ, $e^{iθ}$ est égal à :',
      format: { kind: 'choix', choix: ['cos θ + i sin θ', 'sin θ + i cos θ', 'cos θ − i sin θ', '$e^{θ}$ · i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-exp', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as inversé : cos θ est la partie réelle (horizontale), sin θ va avec i.' },
        { si: { choix: 2 }, texte: 'Tu as choisi cos θ − i sin θ : c’est $e^{−iθ}$, le conjugué.' },
        { si: { choix: 3 }, texte: 'Tu as choisi $e^{θ}$·i : le i est dans l’exposant, ça change tout. $e^{iθ}$ a toujours un module égal à 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Par définition, $e^{iθ}$ = cos θ + i sin θ : le point de coordonnées (cos θ ; sin θ) sur le cercle unité.',
    },
    {
      id: 'q-ecrire',
      accompagnement: { nouveauxCas: ['v-negatif', 'v-ecrire'] },
      enonce: 'Quelle est la forme exponentielle de 3i ?',
      format: { kind: 'choix', choix: ['$3e^{iπ/2}$', '$3e^{iπ}$', '$e^{3iπ/2}$', '−$3e^{−iπ/2}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-forme', contexte: '3i' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['negatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi l’angle π : c’est la direction de −3, à gauche. 3i est en haut, angle π/2.' },
        { si: { choix: 2 }, texte: 'Tu as mis le 3 dans l’exposant : le module 3 se met devant, pas dans l’angle.' },
        { si: { choix: 3 }, texte: 'Tu as mis un signe moins devant : en forme exponentielle, r doit être positif.' },
      ],
      retourJuste: 'Oui : |3i| = 3 et arg(3i) = π/2.',
      retourFaux: '|3i| = 3 et arg(3i) = π/2 : 3i = $3e^{iπ/2}$. −$3e^{−iπ/2}$ vaut aussi 3i, mais −3 n’est pas un module.',
    },
    {
      id: 'q-negatif',
      accompagnement: { nouveauxCas: ['v-convertir', 'v-negatif'] },
      enonce: 'L’écriture −$2e^{iπ/3}$ est-elle une forme exponentielle ?',
      format: { kind: 'choix', choix: ['Non : il faut r > 0 ; ce nombre vaut $2e^{−2iπ/3}$', 'Oui : r = −2 et θ = π/3', 'Oui : r = 2 et θ = π/3', 'Non : il faudrait θ > 0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-forme', contexte: '-2e^(ipi/3)' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['negatif'] }, { si: { choix: 2 }, hypotheses: ['negatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui avec r = −2 : le module est une longueur, toujours positive.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui avec r = 2 : on ne peut pas oublier le signe moins. −2·$e^{iπ/3}$ et 2·$e^{iπ/3}$ sont opposés.' },
        { si: { choix: 3 }, texte: 'Tu as répondu qu’il faudrait θ > 0 : l’angle peut être négatif. C’est r qui doit être positif.' },
      ],
      retourJuste: 'Oui : −1 = $e^{iπ}$, donc −$2e^{iπ/3}$ = $2e^{4iπ/3}$ = $2e^{−2iπ/3}$.',
      retourFaux: 'Le module doit être positif. −$2e^{iπ/3}$ = $2e^{iπ}$·$e^{iπ/3}$ = $2e^{4iπ/3}$ = $2e^{−2iπ/3}$.',
    },
    {
      id: 'q-convertir',
      accompagnement: { nouveauxCas: ['v-produit', 'v-convertir'] },
      enonce: 'Écris √2·$e^{−iπ/4}$ sous la forme a + ib.',
      format: { kind: 'complexe', attendu: '1-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'vers-algebrique', contexte: 'rac2e^(-ipi/4)' } },
      retourJuste: 'Oui : √2(√2/2 − i√2/2) = 1 − i.',
      retourFaux: 'a = √2 cos(−π/4) = √2 × √2/2 = 1 et b = √2 sin(−π/4) = −1. Donc 1 − i.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-puissance', 'v-produit'] },
      enonce: 'Calcule $3e^{iπ/4}$ × $2e^{iπ/12}$.',
      format: { kind: 'choix', choix: ['$6e^{iπ/3}$', '$5e^{iπ/3}$', '$6e^{iπ/48}$', '$6e^{iπ/6}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit-exp', contexte: '3,2' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as additionné les modules : 3 + 2 = 5. Pour un produit, les modules se MULTIPLIENT : 3 × 2 = 6.' },
        { si: { choix: 2 }, texte: 'Tu as multiplié les angles : pour un produit, les angles s’AJOUTENT : π/4 + π/12 = π/3.' },
        { si: { choix: 3 }, texte: 'Vérifie l’addition des angles : π/4 + π/12 = 3π/12 + π/12 = 4π/12 = π/3.' },
      ],
      retourJuste: 'Oui : 3 × 2 = 6 et π/4 + π/12 = π/3.',
      retourFaux: 'Modules multipliés : 6. Arguments ajoutés : 3π/12 + π/12 = 4π/12 = π/3. Résultat : $6e^{iπ/3}$.',
    },
    {
      id: 'q-puissance',
      accompagnement: { nouveauxCas: ['v-pb-forme', 't-puissance'] },
      enonce: 'z = $2e^{iπ/3}$. Calcule z⁶ (forme algébrique).',
      format: { kind: 'complexe', attendu: '64', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-exp', contexte: '2e^(ipi/3)^6' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : 2⁶·$e^{2iπ}$ = 64.',
      retourFaux: 'z⁶ = 2⁶·$e^{6iπ/3}$ = 64·$e^{2iπ}$ = 64.',
    },
    {
      id: 'q-pb-forme',
      contexte: 'c-z',
      accompagnement: { nouveauxCas: ['v-pb-puissance', 'v-pb-forme'] },
      enonce: 'Quelle est la forme exponentielle de z ?',
      format: { kind: 'choix', choix: ['$2e^{2iπ/3}$', '$2e^{−iπ/3}$', '$4e^{2iπ/3}$', '−$2e^{−iπ/3}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vers-exponentielle', contexte: 'z' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['negatif'] }],
      retourJuste: 'Oui : r = 2 et θ = 2π/3.',
      retourFaux: 'cos θ = −1/2 et sin θ = √3/2 : θ = 2π/3. Donc z = $2e^{2iπ/3}$. (−$2e^{−iπ/3}$ vaut z, mais ce n’est pas une forme exponentielle.)',
    },
    {
      id: 'q-pb-puissance',
      contexte: 'c-z',
      accompagnement: { nouveauxCas: ['v-convertir', 't-puissance'] },
      enonce: 'Calcule z³ (forme algébrique).',
      format: { kind: 'complexe', attendu: '8', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-exp', contexte: 'z^3' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : 2³·$e^{2iπ}$ = 8.',
      retourFaux: 'z³ = 2³·$e^{3 × 2iπ/3}$ = $8e^{2iπ}$ = 8.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-ecrire', 't-negatif'] },
      enonce: 'Que vaut $e^{iπ}$ ?',
      format: { kind: 'choix', choix: ['−1', '1', 'i', '0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-exp', contexte: 'e^(ipi)' } },
      retourJuste: 'Oui : cos π + i sin π = −1.',
      retourFaux: '$e^{iπ}$ = cos π + i sin π = −1 + 0i = −1.',
    },
    {
      id: 'v-ecrire',
      accompagnement: { nouveauxCas: ['v-negatif', 't-negatif'] },
      enonce: 'Quelle est la forme exponentielle de −5 ?',
      format: { kind: 'choix', choix: ['$5e^{iπ}$', '−$5e^{i·0}$', '$5e^{−iπ/2}$', '$e^{5iπ}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-forme', contexte: '-5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['negatif'] }],
      retourJuste: 'Oui : |−5| = 5 et arg(−5) = π.',
      retourFaux: '|−5| = 5 et arg(−5) = π : −5 = $5e^{iπ}$. −$5e^{i·0}$ n’a pas un module positif devant.',
    },
    {
      id: 'v-negatif',
      accompagnement: { nouveauxCas: ['v-convertir', 't-negatif'] },
      enonce: 'Quelle est la forme exponentielle du nombre −$3e^{iπ/4}$ ?',
      format: { kind: 'choix', choix: ['$3e^{−3iπ/4}$', '$3e^{iπ/4}$', '−$3e^{iπ/4}$ : il y est déjà', '$3e^{−iπ/4}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-forme', contexte: '-3e^(ipi/4)' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['negatif'] }],
      retourJuste: 'Oui : −$3e^{iπ/4}$ = $3e^{iπ + iπ/4}$ = $3e^{5iπ/4}$ = $3e^{−3iπ/4}$.',
      retourFaux: '−1 = $e^{iπ}$ : −$3e^{iπ/4}$ = $3e^{5iπ/4}$ = $3e^{−3iπ/4}$.',
    },
    {
      id: 'v-convertir',
      accompagnement: { nouveauxCas: ['v-produit', 't-puissance'] },
      enonce: 'Écris √2·$e^{3iπ/4}$ sous la forme a + ib.',
      format: { kind: 'complexe', attendu: '-1+i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'vers-algebrique', contexte: 'rac2e^(3ipi/4)' } },
      retourJuste: 'Oui : √2(−√2/2 + i√2/2) = −1 + i.',
      retourFaux: 'a = √2 cos(3π/4) = −1 et b = √2 sin(3π/4) = 1. Donc −1 + i.',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-puissance', 't-negatif'] },
      enonce: 'Calcule $2e^{iπ/3}$ / ($4e^{iπ/6}$).',
      format: { kind: 'choix', choix: ['(1/2)$e^{iπ/6}$', '$2e^{iπ/6}$', '(1/2)$e^{iπ/2}$', '(1/2)$e^{2i}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'produit-exp', contexte: 'quotient' } },
      retourJuste: 'Oui : 2/4 = 1/2 et π/3 − π/6 = π/6.',
      retourFaux: 'Modules divisés : 2/4 = 1/2. Arguments soustraits : π/3 − π/6 = π/6.',
    },
    {
      id: 'v-puissance',
      accompagnement: { nouveauxCas: ['v-pb-forme', 't-puissance'] },
      enonce: 'z = $3e^{iπ/2}$. Calcule z⁴ (forme algébrique).',
      format: { kind: 'complexe', attendu: '81', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-exp', contexte: '3e^(ipi/2)^4' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : 3⁴·$e^{2iπ}$ = 81.',
      retourFaux: 'z⁴ = 3⁴·$e^{4iπ/2}$ = 81·$e^{2iπ}$ = 81.',
    },
    {
      id: 'v-pb-forme',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-pb-puissance', 't-negatif'] },
      enonce: 'Quelle est la forme exponentielle de w ?',
      format: { kind: 'choix', choix: ['$2e^{−5iπ/6}$', '$2e^{iπ/6}$', '$4e^{−5iπ/6}$', '−$2e^{iπ/6}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'vers-exponentielle', contexte: 'w' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['negatif'] }],
      retourJuste: 'Oui : r = 2 et θ = −5π/6.',
      retourFaux: 'cos θ = −√3/2 et sin θ = −1/2 : θ = −5π/6. Donc w = $2e^{−5iπ/6}$.',
    },
    {
      id: 'v-pb-puissance',
      contexte: 'c-w',
      accompagnement: { nouveauxCas: ['v-convertir', 't-puissance'] },
      enonce: 'Calcule w⁶ (forme algébrique).',
      format: { kind: 'complexe', attendu: '-64', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-exp', contexte: 'w^6' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : 2⁶·$e^{−5iπ}$ = 64 × (−1) = −64.',
      retourFaux: 'w⁶ = 2⁶·$e^{6 × (−5iπ/6)}$ = 64·$e^{−5iπ}$ = 64 × (−1) = −64.',
    },

    // ─── Transferts ───
    {
      id: 't-negatif',
      enonce: 'Un élève écrit : « forme exponentielle de −4i : −$4e^{iπ/2}$ ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : il faut un module positif ; −4i = $4e^{−iπ/2}$', 'Oui : −$4e^{iπ/2}$ = −4i'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-forme', contexte: '-4i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['negatif'] }],
      retourJuste: 'Oui : l’égalité est juste, mais ce n’est pas une forme exponentielle.',
      retourFaux: '−$4e^{iπ/2}$ vaut bien −4i, mais −4 n’est pas un module. La forme exponentielle est $4e^{−iπ/2}$.',
    },
    {
      id: 't-puissance',
      enonce: 'z = $2e^{iπ/4}$. Calcule z⁴ (forme algébrique).',
      format: { kind: 'complexe', attendu: '-16', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'puissance-exp', contexte: '2e^(ipi/4)^4' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['puissance'] }],
      retourJuste: 'Oui : 2⁴·$e^{iπ}$ = −16.',
      retourFaux: 'z⁴ = 2⁴·$e^{4iπ/4}$ = 16·$e^{iπ}$ = −16.',
    },

    // ─── Sondes ───
    {
      id: 's-negatif',
      enonce: 'Dans une forme exponentielle r·$e^{iθ}$, le nombre r doit être :',
      format: { kind: 'choix', choix: ['strictement positif (c’est le module)', 'un réel quelconque'], bonne: 0 },
      sonde: { hypothese: 'negatif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'r est le module |z| : il est strictement positif.',
    },
    {
      id: 's-puissance',
      enonce: '(r·$e^{iθ}$)ⁿ est égal à :',
      format: { kind: 'choix', choix: ['rⁿ·$e^{inθ}$', 'r·$e^{inθ}$'], bonne: 0 },
      sonde: { hypothese: 'puissance', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La puissance porte sur tout le produit : rⁿ·($e^{iθ}$)ⁿ = rⁿ·$e^{inθ}$.',
    },
  ],
};
