import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-1 — Terminale C, Mathématiques, Suites : le raisonnement par récurrence.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : raisonnement et démonstration (gabarit « raisonnement-preuve », content/parcours/methodes.ts).
 * Déroulé validé par le propriétaire le 20 décembre 2026 (docs/maths/m1-cahier-des-charges.md) :
 *   découverte (des cas vérifiés ne prouvent rien) → structure (dominos, implication) → ordre des étapes →
 *   démonstration modèle → preuve à compléter → fausse preuve à critiquer → production guidée → nouveau cas.
 *
 * PASSAGES SUIVANTS (validé le 21 décembre 2026) : un élève qui refait la séance reçoit, à la place de chaque question
 * du parcours, une VARIANTE pas encore vue (champ `variantes`) : même niveau, autre situation, autre raisonnement.
 * Les questions sur les puissances (t-pui-1, t-pui-2) sont des prérequis : elles ne comptent pas pour l'objectif.
 *
 * LIMITE CONNUE : l'application observe la structure et les étapes clés d'une preuve (ordre, rôle de chaque étape,
 * justification d'un passage, calcul de l'hérédité), pas une rédaction libre complète. La rédaction intégrale se fait
 * sur papier.
 *
 * Toutes les affirmations numériques ont été vérifiées par calcul (n² − n + 41 premier pour n = 0…40 et égal à 41² pour
 * n = 41 ; 4ⁿ + 1 a toujours pour reste 2 dans la division par 3 ; 4ⁿ − 1 et 6ⁿ − 1 divisibles par 3 et par 5 ; formules
 * explicites des suites). Identifiants stables : ils sont enregistrés dans le journal des élèves.
 */

const r = String.raw;

export const SEANCE_MATHS_SUITES_RECURRENCE: Seance = {
  id: 'seance-maths-suites-recurrence',
  titre: 'Le raisonnement par récurrence',
  objectif: 'Comprendre pourquoi des cas vérifiés ne suffisent pas, connaître le rôle de l’initialisation et de l’hérédité, et mener l’hérédité d’une récurrence en utilisant l’hypothèse.',
  subjectId: 'maths',
  chapterId: 'suites',
  notions: ['recurrence'],
  competencyId: 'maths.suites.recurrence',
  sousChapitre: 'maths/suites/raisonnement-recurrence',
  review: 'pending',
  // Passages suivants : une question pas encore vue remplace chaque question du parcours (même niveau, autre situation).
  variantes: {
    'q-decouverte': ['v-decouverte'],
    'q-hypothese': ['v-hypothese'],
    'q-ordre': ['v-ordre'],
    'q-modele': ['v-modele'],
    'q-completer': ['v-completer'],
    'q-fausse-preuve': ['v-fausse-preuve'],
    'q-div-calcul': ['v-div-calcul'],
    'q-div-conclure': ['v-div-conclure'],
    'q-suite-calcul': ['v-suite-calcul'],
    'q-suite-conclure': ['v-suite-conclure'],
  },
  // Compétence « Raisonner par récurrence » : une preuve par question ; les calculs de puissances n'en sont pas.
  preuvesDeCompetence: { prerequis: ['t-pui-1', 't-pui-2'] },
  limite: 'Cette séance vérifie la structure d’une démonstration et ses étapes clés, pas une rédaction complète. Rédige tes démonstrations sur papier et fais-les relire par ton professeur : c’est la seule façon de vérifier ta rédaction.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'question', id: 'q-decouverte' },
    { kind: 'explication', id: 'e-structure' },
    { kind: 'question', id: 'q-hypothese' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'explication', id: 'e-modele' },
    { kind: 'question', id: 'q-modele' },
    { kind: 'question', id: 'q-completer' },
    { kind: 'question', id: 'q-fausse-preuve' },
    { kind: 'question', id: 'q-div-calcul' },
    { kind: 'question', id: 'q-div-conclure' },
    { kind: 'question', id: 'q-suite-calcul' },
    { kind: 'question', id: 'q-suite-conclure' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés ────────────────────────────────────────────────────────
  contextes: [
    {
      id: 'c-modele',
      titre: 'Démonstration modèle : l’hérédité',
      texte: r`Propriété $P(n)$ : $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$.

Supposons $P(n)$ vraie pour un entier $n \geq 1$ fixé. Alors :

$1 + 2 + \cdots + n + (n+1)$

$= \frac{n(n+1)}{2} + (n+1)$

$= \frac{(n+1)(n+2)}{2}$

Donc $P(n+1)$ est vraie.`,
    },
    {
      id: 'c-inegalite',
      titre: 'Preuve à compléter',
      texte: r`On veut démontrer : pour tout entier $n \geq 0$, $2^n \geq n + 1$.

Initialisation : $2^0 = 1$ et $0 + 1 = 1$, donc $P(0)$ est vraie.

Hérédité : supposons $2^n \geq n + 1$ pour un entier $n \geq 0$ fixé. Alors :

$2^{n+1} = 2 \times 2^n \geq$ [ … ]

Or $2(n+1) = 2n + 2 \geq n + 2$, car $n \geq 0$. Donc $2^{n+1} \geq n + 2$ : $P(n+1)$ est vraie.

Conclusion : par récurrence, $2^n \geq n + 1$ pour tout entier $n \geq 0$.`,
    },
    {
      id: 'c-fausse-preuve',
      titre: 'Une démonstration à vérifier',
      texte: r`Affirmation : pour tout entier $n \geq 0$, 3 divise $4^n + 1$.

« Hérédité : supposons que 3 divise $4^n + 1$ pour un entier $n$ fixé. Alors $4^{n+1} + 1 = 4(4^n + 1) - 3$. Comme 3 divise $4(4^n + 1)$ et 3 divise 3, alors 3 divise $4^{n+1} + 1$.

Conclusion : par récurrence, 3 divise $4^n + 1$ pour tout entier $n$. »`,
    },
    {
      id: 'c-divisibilite',
      titre: 'À toi de mener l’hérédité',
      texte: r`On veut démontrer : pour tout entier $n \geq 0$, 3 divise $4^n - 1$.

Initialisation : $4^0 - 1 = 0$, et 3 divise 0. $P(0)$ est vraie.

Hérédité : supposons que 3 divise $4^n - 1$ pour un entier $n \geq 0$ fixé. On cherche à montrer que 3 divise $4^{n+1} - 1$.`,
    },
    {
      id: 'c-suite',
      titre: 'Une suite définie par récurrence',
      texte: r`Soit la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$.

On veut démontrer par récurrence que $u_n = 2^{n+1} - 1$ pour tout entier $n \geq 0$.`,
    },
    {
      id: 'c-inegalite-3',
      titre: 'Preuve à compléter',
      texte: r`On veut démontrer : pour tout entier $n \geq 1$, $3^n \geq 2n + 1$.

Initialisation : $3^1 = 3$ et $2 \times 1 + 1 = 3$, donc $P(1)$ est vraie.

Hérédité : supposons $3^n \geq 2n + 1$ pour un entier $n \geq 1$ fixé. Alors :

$3^{n+1} = 3 \times 3^n \geq$ [ … ] $= 6n + 3$

Or $6n + 3 \geq 2n + 3 = 2(n+1) + 1$. Donc $P(n+1)$ est vraie.`,
    },
    {
      id: 'c-encadrement',
      titre: 'Encadrer une suite',
      texte: r`Soit $u_0 = 0$ et $u_{n+1} = \frac{1}{2}u_n + 1$. On veut démontrer : pour tout entier $n$, $0 \leq u_n \leq 2$.

Hérédité : supposons $0 \leq u_n \leq 2$ pour un entier $n$ fixé. Alors $1 \leq \frac{1}{2}u_n + 1 \leq 2$, c’est-à-dire $1 \leq u_{n+1} \leq 2$, donc $0 \leq u_{n+1} \leq 2$.`,
    },
    {
      id: 'c-suite-2',
      titre: 'Une autre suite',
      texte: r`Soit la suite définie par $u_0 = 2$ et $u_{n+1} = 3u_n - 2$.

On veut démontrer par récurrence que $u_n = 3^n + 1$ pour tout entier $n \geq 0$.`,
    },
    // Énoncés des variantes (passages suivants) : d'autres situations, pas les mêmes exercices avec d'autres nombres.
    {
      id: 'c-modele-2',
      titre: 'Démonstration modèle : une suite',
      texte: r`Soit $u_0 = 5$ et $u_{n+1} = 2u_n$. Propriété $P(n)$ : $u_n = 5 \times 2^n$.

Supposons $P(n)$ vraie pour un entier $n \geq 0$ fixé. Alors :

(1) $u_{n+1} = 2u_n$

(2) $u_{n+1} = 2 \times 5 \times 2^n$

(3) $u_{n+1} = 5 \times 2^{n+1}$

Donc $P(n+1)$ est vraie.`,
    },
    {
      id: 'c-majoration',
      titre: 'Preuve à compléter',
      texte: r`Soit $u_0 = 1$ et $u_{n+1} = \sqrt{u_n + 2}$. On veut démontrer : pour tout entier $n$, $u_n \leq 2$.

Initialisation : $u_0 = 1 \leq 2$, donc $P(0)$ est vraie.

Hérédité : supposons $u_n \leq 2$ pour un entier $n$ fixé.

[ … ]

La fonction racine carrée est croissante, donc $\sqrt{u_n + 2} \leq \sqrt{4}$, c’est-à-dire $u_{n+1} \leq 2$ : $P(n+1)$ est vraie.`,
    },
    {
      id: 'c-fausse-2',
      titre: 'Une démonstration à vérifier',
      texte: r`Affirmation : pour tout entier $n \geq 1$, $2^n \geq n^2$.

« Initialisation : $2^1 = 2 \geq 1 = 1^2$.

Hérédité : supposons $2^n \geq n^2$ pour un entier $n \geq 1$ fixé. Alors $2^{n+1} = 2 \times 2^n \geq 2n^2$, et $2n^2 \geq (n+1)^2$, donc $2^{n+1} \geq (n+1)^2$.

Conclusion : par récurrence, $2^n \geq n^2$ pour tout $n \geq 1$. »`,
    },
    {
      id: 'c-div-3',
      titre: 'À toi de mener l’hérédité',
      texte: r`On veut démontrer : pour tout entier $n \geq 0$, 3 divise $n^3 - n$.

Initialisation : $0^3 - 0 = 0$, et 3 divise 0. $P(0)$ est vraie.

Hérédité : supposons que 3 divise $n^3 - n$ pour un entier $n \geq 0$ fixé. On cherche à montrer que 3 divise $(n+1)^3 - (n+1)$.`,
    },
    {
      id: 'c-suite-3',
      titre: 'Une suite définie par récurrence',
      texte: r`Soit la suite définie par $u_0 = 0$ et $u_{n+1} = u_n + 2n + 1$.

On veut démontrer par récurrence que $u_n = n^2$ pour tout entier $n \geq 0$.`,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Des cas vérifiés suffisent-ils ?',
      approches: [
        {
          titre: 'Une formule qui semble toujours marcher',
          texte: r`Calcule $n^2 - n + 41$ pour les premiers entiers : $n = 0$ donne $41$, $n = 2$ donne $43$, $n = 3$ donne $47$, $n = 4$ donne $53$. Tous ces nombres sont premiers.

On peut continuer jusqu’à $n = 40$ : on obtient chaque fois un nombre premier. Cela fait 41 cas vérifiés, sans une seule exception.`,
        },
        {
          titre: 'Ce que le calcul ne dit pas',
          texte: r`Un entier naturel $n$ peut prendre une infinité de valeurs. Vérifier 41 cas, ou un million, laisse toujours une infinité de cas non vérifiés.

Pour affirmer qu’une propriété est vraie pour tout entier $n$, il faut un raisonnement qui couvre tous les cas à la fois. Le raisonnement par récurrence est l’un d’eux.`,
        },
      ],
      exemple: {
        enonce: r`La propriété « $n^2 - n + 41$ est premier » est-elle vraie pour $n = 41$ ?`,
        etapes: [r`$41^2 - 41 + 41 = 41^2$.`, r`$41^2 = 41 \times 41 = 1681$ : ce nombre est divisible par 41.`, r`Il n’est pas premier : la propriété est fausse pour $n = 41$, après 41 succès.`],
      },
    },
    {
      id: 'e-structure',
      titre: 'La structure d’une récurrence',
      approches: [
        {
          titre: 'Les dominos',
          texte: r`Imagine une rangée infinie de dominos. Pour être sûr qu’ils tombent tous, deux choses suffisent : le premier domino tombe ; et chaque domino, s’il tombe, fait tomber le suivant.

La première condition, c’est l’initialisation : on vérifie $P(n_0)$. La seconde, c’est l’hérédité : si $P(n)$ est vraie, alors $P(n+1)$ est vraie.

Avec les deux, tous les dominos tombent : c’est la conclusion. Si l’une des deux manque, on ne peut rien conclure.`,
        },
        {
          titre: 'Une implication',
          texte: r`L’hérédité démontre une implication : « si $P(n)$ est vraie, alors $P(n+1)$ est vraie ». Elle n’affirme pas que $P(n)$ est vraie.

On écrit : « Supposons $P(n)$ vraie pour un entier $n \geq n_0$ fixé. » On ne suppose pas la propriété pour tous les entiers : ce serait supposer ce qu’on veut démontrer. On prend UN entier $n$, quelconque, et on montre que $P(n+1)$ en découle.

L’initialisation donne le point de départ $P(n_0)$. L’implication fait passer de $n_0$ à $n_0 + 1$, puis à $n_0 + 2$, et ainsi de suite.`,
        },
      ],
      exemple: {
        enonce: 'Quelles sont les parties d’une démonstration par récurrence ?',
        etapes: [r`Énoncer la propriété $P(n)$.`, r`Initialisation : vérifier $P(n_0)$.`, r`Hérédité : supposer $P(n)$ pour un entier $n \geq n_0$ fixé, et démontrer $P(n+1)$.`, r`Conclusion : par récurrence, $P(n)$ est vraie pour tout $n \geq n_0$.`],
      },
    },
    {
      id: 'e-modele',
      titre: 'Une démonstration modèle',
      approches: [
        {
          titre: 'La démonstration commentée',
          texte: r`On démontre : pour tout $n \geq 1$, $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$.

Initialisation. Pour $n = 1$ : à gauche $1$, à droite $\frac{1 \times 2}{2} = 1$. Donc $P(1)$ est vraie.

Hérédité. Supposons $P(n)$ vraie pour un entier $n \geq 1$ fixé. Alors $1 + \cdots + n + (n+1) = \frac{n(n+1)}{2} + (n+1)$ : c’est ici qu’on utilise l’hypothèse. En factorisant par $(n+1)$, on obtient $\frac{(n+1)(n+2)}{2}$ : c’est $P(n+1)$.

Conclusion. Par récurrence, $P(n)$ est vraie pour tout $n \geq 1$.`,
        },
        {
          titre: 'Ce que chaque étape apporte',
          texte: r`L’initialisation est un simple calcul : on vérifie le premier cas.

Dans l’hérédité, le travail consiste à faire apparaître l’expression de rang $n$ dans celle de rang $n + 1$. Ici, $1 + 2 + \cdots + (n+1)$ contient $1 + 2 + \cdots + n$ : l’hypothèse permet de la remplacer par $\frac{n(n+1)}{2}$.

Sans ce remplacement, l’hypothèse ne sert à rien et l’hérédité n’est pas démontrée.`,
        },
      ],
      exemple: {
        enonce: r`Démontre : pour tout $n \geq 1$, $2 + 4 + \cdots + 2n = n(n+1)$.`,
        etapes: [
          r`Initialisation : pour $n = 1$, $2 = 1 \times 2$. $P(1)$ est vraie.`,
          r`Hérédité : supposons $2 + 4 + \cdots + 2n = n(n+1)$ pour un entier $n \geq 1$ fixé.`,
          r`Alors $2 + \cdots + 2n + 2(n+1)$ vaut $n(n+1) + 2(n+1)$, grâce à l’hypothèse.`,
          r`$n(n+1) + 2(n+1) = (n+1)(n+2)$ : c’est $P(n+1)$.`,
          r`Conclusion : par récurrence, la formule est vraie pour tout $n \geq 1$.`,
        ],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le schéma de rédaction',
          texte: r`1. Énoncer la propriété $P(n)$.

2. Initialisation : vérifier $P(n_0)$ par un calcul.

3. Hérédité : « Supposons $P(n)$ vraie pour un entier $n \geq n_0$ fixé », puis démontrer $P(n+1)$ en utilisant cette hypothèse.

4. Conclusion : « Par récurrence, $P(n)$ est vraie pour tout $n \geq n_0$. »`,
        },
        {
          titre: 'Les pièges à éviter',
          texte: r`Des cas vérifiés ne sont pas une preuve : un seul contre-exemple suffit à montrer qu’une propriété est fausse, mais aucun nombre d’exemples ne montre qu’elle est vraie pour tout $n$.

Une hérédité juste sans initialisation ne prouve rien.

Dans l’hérédité, on suppose $P(n)$ pour un seul entier fixé, et cette hypothèse doit servir dans le calcul.`,
        },
      ],
      exemple: {
        enonce: r`Que faut-il vérifier à l’initialisation pour démontrer une propriété pour tout $n \geq 3$ ?`,
        etapes: [r`Le premier rang concerné est $n_0 = 3$.`, r`On vérifie donc $P(3)$ : vérifier $P(0)$ ne servirait à rien ici.`],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-verif',
      titre: 'Des exemples ne prouvent pas une propriété générale',
      approches: [
        {
          titre: 'Le contre-exemple de 41',
          texte: r`La formule $n^2 - n + 41$ donne un nombre premier pour $n = 0, 1, \ldots, 40$ : 41 succès. Pourtant, pour $n = 41$, on obtient $41^2$, qui n’est pas premier.

Des cas vérifiés, même nombreux, ne disent rien des cas suivants.`,
        },
        {
          titre: 'Ce qu’un exemple peut prouver',
          texte: r`Un exemple peut prouver qu’une propriété est fausse : c’est un contre-exemple. Il ne peut jamais prouver qu’elle est vraie pour tous les entiers, car il en reste toujours une infinité.

Pour « pour tout $n$ », il faut un raisonnement, par exemple une récurrence : initialisation, puis hérédité.`,
        },
      ],
      exemple: {
        enonce: r`A-t-on $2^n > n^2$ pour tout entier $n \geq 1$ ?`,
        etapes: [r`Pour $n = 1$ : $2 > 1$, c’est vrai.`, r`Pour $n = 2$ : $4 > 4$ est faux.`, r`Un seul contre-exemple suffit : la propriété est fausse pour tout $n \geq 1$. Des exemples réussis ne l’auraient jamais prouvée.`],
      },
    },
    {
      id: 'x-init',
      titre: 'Sans initialisation, l’hérédité ne prouve rien',
      approches: [
        {
          titre: 'Les dominos',
          texte: r`Des dominos bien placés, dont chacun ferait tomber le suivant, restent debout si personne ne pousse le premier.

L’hérédité, c’est « chacun fait tomber le suivant ». L’initialisation, c’est « le premier tombe ». Sans elle, aucun domino ne tombe.`,
        },
        {
          titre: 'Une hérédité juste pour une propriété fausse',
          texte: r`Prends « 3 divise $4^n + 1$ ». L’hérédité est juste : $4^{n+1} + 1 = 4(4^n + 1) - 3$.

Mais $4^0 + 1 = 2$, et 3 ne divise pas 2. En fait, $4^n + 1$ a toujours pour reste 2 dans la division par 3 : la propriété est fausse pour tout $n$, malgré une hérédité vraie.`,
        },
      ],
      exemple: {
        enonce: r`Propriété : « $n = n + 1$ ». L’hérédité est-elle vraie ? La propriété ?`,
        etapes: [r`Si $n = n + 1$, en ajoutant 1 : $n + 1 = n + 2$. L’hérédité est vraie.`, r`Initialisation : $0 = 1$ est faux.`, r`La propriété est fausse pour tout $n$ : l’hérédité seule ne prouvait rien.`],
      },
    },
    {
      id: 'x-hypothese',
      titre: 'On suppose P(n) pour un seul entier',
      approches: [
        {
          titre: 'Supposer n’est pas affirmer',
          texte: r`Dans l’hérédité, on ne sait pas encore si $P(n)$ est vraie. On démontre seulement : « si $P(n)$ est vraie, alors $P(n+1)$ l’est aussi ».

Pour cela, on fixe UN entier $n$, quelconque, et on suppose $P(n)$ pour cet entier-là.`,
        },
        {
          titre: 'Le piège du cercle',
          texte: r`Écrire « supposons $P(n)$ vraie pour tout $n$ », c’est supposer exactement ce qu’on veut démontrer. On tourne en rond : la conclusion serait déjà dans l’hypothèse.

La bonne phrase : « Supposons $P(n)$ vraie pour un entier $n \geq n_0$ fixé, et montrons $P(n+1)$. »`,
        },
      ],
      exemple: {
        enonce: r`Écris le début de l’hérédité pour $P(n)$ : « $2^n \geq n + 1$ ».`,
        etapes: [r`Supposons $2^n \geq n + 1$ pour un entier $n \geq 0$ fixé.`, r`Montrons que $2^{n+1} \geq n + 2$.`, r`À ne pas écrire : « supposons $2^n \geq n + 1$ pour tout $n$ », qui suppose le résultat.`],
      },
    },
    {
      id: 'x-heredite',
      titre: 'Dans l’hérédité, l’hypothèse doit servir',
      approches: [
        {
          titre: 'Chercher le rang n dans le rang n + 1',
          texte: r`Pour démontrer $P(n+1)$, on part de l’expression de rang $n + 1$ et on y cherche celle de rang $n$.

Par exemple, $1 + 2 + \cdots + n + (n+1)$ contient $1 + 2 + \cdots + n$. On remplace ce morceau grâce à l’hypothèse, puis on calcule.`,
        },
        {
          titre: 'Ce qui se passe sans l’hypothèse',
          texte: r`Si l’on ne se sert pas de $P(n)$, on ne démontre pas l’implication « $P(n) \Rightarrow P(n+1)$ ». Admettre $P(n+1)$ sans calcul, ou calculer avant d’avoir posé l’hypothèse, ce n’est pas une hérédité.

Repère toujours la ligne où l’hypothèse est utilisée : c’est le cœur de la preuve.`,
        },
      ],
      exemple: {
        enonce: r`Hérédité de : $1 + 3 + \cdots + (2n - 1) = n^2$.`,
        etapes: [r`Supposons $1 + 3 + \cdots + (2n-1) = n^2$ pour un entier $n \geq 1$ fixé.`, r`$1 + 3 + \cdots + (2n-1) + (2n+1)$ vaut $n^2 + (2n+1)$ : on a utilisé l’hypothèse.`, r`$n^2 + 2n + 1 = (n+1)^2$ : c’est $P(n+1)$.`],
      },
    },
    {
      id: 'x-puissance',
      titre: 'Multiplier une puissance par son nombre',
      approches: [
        {
          titre: 'Compter les facteurs',
          texte: r`$4^n$ est un produit de $n$ facteurs égaux à 4. Multiplier par 4 ajoute un facteur : $4 \times 4^n = 4^{n+1}$.

En revanche, $16^n = (4 \times 4)^n$ contient $2n$ facteurs 4. Ce n’est pas $4^{n+1}$, sauf pour $n = 1$.`,
        },
        {
          titre: 'Contrôler sur un exemple',
          texte: r`Un exemple suffit à montrer que deux expressions sont différentes. Pour $n = 2$ : $4 \times 4^2 = 64 = 4^3$, alors que $16^2 = 256$.

Donc $4 \times 4^n$ n’est pas $16^n$. La règle est $a \times a^n = a^{n+1}$ : on garde le même nombre et on ajoute 1 à l’exposant.`,
        },
      ],
      exemple: {
        enonce: r`Écris $2 \times 2^{n+1}$ comme une puissance de 2.`,
        etapes: [r`On ajoute un facteur 2 : $2 \times 2^{n+1} = 2^{n+2}$.`, r`Contrôle pour $n = 1$ : $2 \times 2^2 = 8 = 2^3$.`],
      },
    },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal.
    {
      id: 'q-decouverte',
      accompagnement: { raisonnement: 'r-decouverte', nouveauxCas: ['t-verif-2', 't-verif-1'] },
      enonce: r`$n^2 - n + 41$ est premier pour $n = 0, 1, \ldots, 40$. Que peut-on en conclure ?`,
      format: {
        kind: 'choix',
        choix: [
          'Rien pour les autres entiers : il faudrait une démonstration',
          'La propriété est vraie pour tout n : 41 cas, c’est beaucoup',
          'Elle est vraie pour tout n si on vérifie aussi n = 41 et n = 42',
          'Elle est fausse, puisqu’elle n’est pas démontrée',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-une-preuve', contexte: 'cas-verifies' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif-numerique'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu « 41 cas, c’est beaucoup » : il reste une infinité de cas. Et justement, pour n = 41, on obtient 41², qui n’est pas premier.' },
        { si: { choix: 2 }, texte: 'Tu as proposé de vérifier n = 41 et 42 : on ajoute deux cas, il en reste toujours une infinité. (Et n = 41 échoue.)' },
        { si: { choix: 3 }, texte: 'Tu as répondu « fausse car pas démontrée » : non démontrée ne veut pas dire fausse. On ne peut simplement rien conclure.' },
      ],
      retourJuste: r`Oui. Et c’est même plus net : pour $n = 41$, on obtient $41^2 - 41 + 41 = 41^2$, qui n’est pas premier. Des cas vérifiés ne prouvent rien pour les autres.`,
      retourFaux: r`Des cas vérifiés ne disent rien des autres entiers : pour $n = 41$, on obtient $41^2$, qui n’est pas premier. Une propriété non démontrée n’est pas fausse pour autant : on ne sait pas, tant qu’on n’a ni preuve ni contre-exemple.`,
    },
    {
      id: 'q-hypothese',
      accompagnement: { raisonnement: 'r-hypothese', prerequis: { question: 'p-implication', explication: 'e-structure' }, nouveauxCas: ['t-hyp-2', 't-hyp-1'] },
      enonce: 'Dans l’hérédité d’une récurrence, que suppose-t-on ?',
      format: {
        kind: 'choix',
        choix: [r`$P(n)$ vraie pour un entier $n \geq n_0$ fixé`, r`$P(n)$ vraie pour tout entier $n$`, r`$P(n+1)$ vraie`, r`$P(n_0)$ vraie`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-role-etape', contexte: 'heredite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as supposé P(n) pour TOUT n : c’est supposer ce qu’on veut démontrer. On prend UN entier n fixé.' },
        { si: { choix: 2 }, texte: 'Tu as supposé P(n + 1) : c’est ce qu’on doit DÉMONTRER dans l’hérédité.' },
        { si: { choix: 3 }, texte: 'Tu as choisi P(n₀) : c’est l’initialisation, qu’on vérifie par un calcul. L’hérédité suppose P(n).' },
      ],
      retourJuste: r`Exact : on fixe un entier $n$ quelconque, on suppose $P(n)$, et on démontre $P(n+1)$.`,
      retourFaux: r`On suppose $P(n)$ pour un entier $n \geq n_0$ fixé, puis on démontre $P(n+1)$. Supposer $P(n)$ pour tout $n$ reviendrait à supposer le résultat ; $P(n+1)$ est ce qu’on démontre ; $P(n_0)$ se vérifie à l’initialisation.`,
    },
    {
      id: 'q-ordre',
      accompagnement: { raisonnement: 'r-ordre', nouveauxCas: ['t-hyp-1', 't-ordre-2'] },
      enonce: r`Remets dans l’ordre cette démonstration de $1 + 3 + \cdots + (2n-1) = n^2$ pour $n \geq 1$. (On rédige l’initialisation avant l’hérédité.)`,
      format: {
        kind: 'ordre',
        etapes: [
          r`Soit $P(n)$ : « $1 + 3 + \cdots + (2n-1) = n^2$ ».`,
          r`Pour $n = 1$, les deux membres valent 1 : $P(1)$ est vraie.`,
          r`Supposons $P(n)$ vraie pour un entier $n \geq 1$ fixé.`,
          r`Alors $1 + \cdots + (2n-1) + (2n+1)$ vaut $n^2 + 2n + 1$, soit $(n+1)^2$ : $P(n+1)$ est vraie.`,
          r`Par récurrence, $P(n)$ est vraie pour tout $n \geq 1$.`,
        ],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordonner-preuve', contexte: 'somme-impairs' } },
      diagnostics: [{ si: { avant: 3, apres: 2 }, hypotheses: ['heredite-sans-hypothese'] }, { si: { avant: 4, apres: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Bien : la propriété, l’initialisation, l’hypothèse, le calcul qui l’utilise, puis la conclusion.',
      retourFaux: 'L’ordre attendu : la propriété ; l’initialisation (n = 1) ; l’hypothèse « supposons P(n) » ; le calcul qui utilise cette hypothèse ; enfin la conclusion. On ne calcule pas avant d’avoir posé l’hypothèse, et on ne conclut qu’à la fin.',
    },
    {
      id: 'q-modele',
      contexte: 'c-modele',
      accompagnement: { raisonnement: 'r-modele', nouveauxCas: ['t-her-2', 't-her-1'] },
      enonce: 'À quel moment de cette hérédité utilise-t-on l’hypothèse de récurrence ?',
      format: {
        kind: 'choix',
        choix: [
          r`Quand on remplace $1 + 2 + \cdots + n$ par $\frac{n(n+1)}{2}$`,
          r`Quand on vérifie que $1 = \frac{1 \times 2}{2}$`,
          r`Nulle part : on calcule directement $1 + 2 + \cdots + (n+1)$`,
          'Seulement dans la conclusion',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-etape', contexte: 'egalite-somme' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['heredite-sans-hypothese'] }],
      retourJuste: r`Exact : l’hypothèse sert à remplacer $1 + 2 + \cdots + n$ par $\frac{n(n+1)}{2}$. C’est la ligne clé de l’hérédité.`,
      retourFaux: r`L’hypothèse est utilisée quand on remplace $1 + 2 + \cdots + n$ par $\frac{n(n+1)}{2}$. La vérification pour $n = 1$ est l’initialisation, pas l’hérédité.`,
    },
    {
      id: 'q-completer',
      contexte: 'c-inegalite',
      accompagnement: { raisonnement: 'r-completer', prerequis: { question: 'p-puissance-2', explication: 'x-puissance' }, nouveauxCas: ['t-her-1', 't-completer-2'] },
      enonce: 'Quelle expression complète le trou, en utilisant l’hypothèse de récurrence ?',
      format: { kind: 'choix', choix: [r`$2(n+1)$`, r`$n + 2$`, r`$2^n + 1$`, r`$4^n$`], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'completer-preuve', contexte: 'inegalite-puissance' } },
      aide: r`Pars de $2 \times 2^n$ et remplace $2^n$ par ce que l’hypothèse permet d’écrire : $2^n \geq n + 1$.`,
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }, { si: { choix: 3 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Oui : comme $2^n \geq n + 1$, en multipliant par 2 (positif), $2 \times 2^n \geq 2(n+1)$.`,
      retourFaux: r`L’hypothèse dit $2^n \geq n + 1$. En multipliant par 2 : $2 \times 2^n \geq 2(n+1)$. Écrire directement $n + 2$, c’est écrire le résultat à démontrer sans le justifier.`,
    },
    {
      id: 'q-fausse-preuve',
      contexte: 'c-fausse-preuve',
      accompagnement: { raisonnement: 'r-fausse', prerequis: { question: 'p-implication', explication: 'e-structure' }, nouveauxCas: ['t-init-2', 't-fausse-2'] },
      enonce: 'Cette démonstration est-elle correcte ?',
      format: {
        kind: 'choix',
        choix: [
          r`Non : l’initialisation manque, et elle échoue : $4^0 + 1 = 2$, que 3 ne divise pas`,
          'Oui : l’hérédité est juste, donc la propriété est vraie',
          'Non : l’hérédité est fausse',
          'Elle sera correcte si on vérifie aussi quelques valeurs de n',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'divisibilite-fausse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 3 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact. L’hérédité est juste, mais sans initialisation elle ne prouve rien. Ici l’initialisation échoue, et en fait $4^n + 1$ a toujours pour reste 2 dans la division par 3.`,
      retourFaux: r`L’hérédité est juste : $4(4^n + 1) - 3 = 4^{n+1} + 1$. Mais l’initialisation manque : $4^0 + 1 = 2$, que 3 ne divise pas. La propriété est fausse pour tout $n$ ($4^n + 1$ a toujours pour reste 2).`,
    },
    {
      id: 'q-div-calcul',
      contexte: 'c-divisibilite',
      accompagnement: { raisonnement: 'r-div', prerequis: { question: 'p-puissance', explication: 'x-puissance' }, nouveauxCas: ['t-pui-2', 't-div-2'] },
      enonce: r`Complète l’égalité $4^{n+1} - 1 = 4(4^n - 1) + \ldots$ : quel nombre manque ?`,
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'divisibilite' } },
      aide: r`Développe $4(4^n - 1)$ : tu obtiens $4^{n+1} - 4$. Que faut-il ajouter pour arriver à $4^{n+1} - 1$ ?`,
      retourJuste: r`Oui : $4(4^n - 1) + 3 = 4^{n+1} - 4 + 3 = 4^{n+1} - 1$. On a fait apparaître $4^n - 1$, l’expression de l’hypothèse.`,
      retourFaux: r`$4(4^n - 1) = 4^{n+1} - 4$. Pour obtenir $4^{n+1} - 1$, il faut ajouter $3$ : $4^{n+1} - 1 = 4(4^n - 1) + 3$.`,
    },
    {
      id: 'q-div-conclure',
      contexte: 'c-divisibilite',
      accompagnement: { raisonnement: 'r-div-conclure', nouveauxCas: ['t-her-2', 't-her-1'] },
      enonce: r`Sachant que $4^{n+1} - 1 = 4(4^n - 1) + 3$, pourquoi 3 divise-t-il $4^{n+1} - 1$ ?`,
      format: {
        kind: 'choix',
        choix: [
          r`3 divise $4^n - 1$ (hypothèse), donc $4(4^n - 1)$ ; et 3 divise 3 : il divise la somme`,
          r`Parce que $4^{n+1} - 1 = 16^n - 1$, qui est divisible par 3`,
          'Parce que pour n = 1, 2 et 3 on trouve 3, 15 et 63, tous divisibles par 3',
          r`Parce que 3 divise $4^{n+1}$`,
        ],
        bonne: 0,
      },
      // Justifier pourquoi 3 divise la somme : c'est une justification d'étape (compréhension), pas une application.
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-etape', contexte: 'divisibilite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact : c’est l’hypothèse qui donne « 3 divise $4^n - 1$ ». Avec l’initialisation, la récurrence est complète : 3 divise $4^n - 1$ pour tout $n$.`,
      retourFaux: r`L’hypothèse donne : 3 divise $4^n - 1$, donc 3 divise $4(4^n - 1)$. Comme 3 divise aussi 3, il divise la somme $4^{n+1} - 1$. Attention : $4^{n+1}$ n’est pas $16^n$, et des valeurs calculées ne sont pas une preuve.`,
    },
    {
      id: 'q-suite-calcul',
      contexte: 'c-suite',
      accompagnement: { raisonnement: 'r-suite', prerequis: { question: 'p-puissance-2', explication: 'x-puissance' }, nouveauxCas: ['t-pui-1', 't-suite-2'] },
      enonce: r`Hérédité : on suppose $u_n = 2^{n+1} - 1$. Calcule $u_{n+1}$ et écris-le en fonction de $n$.`,
      format: { kind: 'expression', attendu: '2^(n+2)-1', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'suite-recurrente' } },
      aide: r`$u_{n+1} = 2u_n + 1$ : remplace $u_n$ par $2^{n+1} - 1$, développe, puis écris $2 \times 2^{n+1}$ comme une puissance de 2.`,
      diagnostics: [{ si: { valeur: '4^(n+1)-1' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Oui : $u_{n+1} = 2(2^{n+1} - 1) + 1$, soit $2^{n+2} - 2 + 1 = 2^{n+2} - 1$. C’est bien la formule au rang $n + 1$.`,
      retourFaux: r`$u_{n+1} = 2u_n + 1 = 2(2^{n+1} - 1) + 1$, donc $u_{n+1} = 2 \times 2^{n+1} - 1 = 2^{n+2} - 1$. Attention : $2 \times 2^{n+1} = 2^{n+2}$, pas $4^{n+1}$.`,
    },
    {
      id: 'q-suite-conclure',
      contexte: 'c-suite',
      accompagnement: { nouveauxCas: ['t-init-2', 't-init-1'] },
      enonce: 'L’hérédité est faite. Que manque-t-il pour conclure ?',
      format: {
        kind: 'choix',
        choix: [
          r`L’initialisation : vérifier que $u_0 = 2^1 - 1$`,
          'Rien : l’hérédité suffit',
          r`Calculer $u_1$, $u_2$ et $u_3$ pour confirmer`,
          r`Supposer que $u_n = 2^{n+1} - 1$ pour tout $n$`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'suite-recurrente' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: r`Exact : $u_0 = 1$ et $2^1 - 1 = 1$. Initialisation et hérédité : par récurrence, $u_n = 2^{n+1} - 1$ pour tout $n$.`,
      retourFaux: r`Il manque l’initialisation : $u_0 = 1 = 2^1 - 1$. Sans elle, l’hérédité ne prouve rien ; des valeurs calculées ne la remplacent pas ; et supposer la formule pour tout $n$, c’est supposer le résultat.`,
    },

    // Nouveaux cas et transferts : questions évaluées hors du parcours, dans d'autres situations.
    {
      id: 't-verif-1',
      enonce: r`On constate que $n^2 + n$ est pair pour $n = 0, 1, \ldots, 10$. Que faut-il pour l’affirmer pour tout entier $n$ ?`,
      format: { kind: 'choix', choix: ['Une démonstration, par exemple par récurrence', 'Rien de plus : 11 cas suffisent', 'Vérifier jusqu’à n = 100', 'Rien : c’est évident, car n² est toujours pair'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-une-preuve', contexte: 'conjecture-parite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif-numerique'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact. (Ici, la propriété est vraie : $n^2 + n = n(n+1)$, produit de deux entiers consécutifs, dont l’un est pair.)`,
      retourFaux: r`Des cas vérifiés ne suffisent pas, même 100. Il faut une démonstration. Ici, $n^2 + n = n(n+1)$ : l’un des deux entiers consécutifs est pair. Et $n^2$ n’est pas toujours pair : $3^2 = 9$.`,
    },
    {
      id: 't-verif-2',
      enonce: r`Pour démontrer que $u_n \leq 3$ pour tout $n$, Awa calcule $u_0, u_1, \ldots, u_{10}$ à la calculatrice : tous sont inférieurs à 3. Sa démonstration est-elle valable ?`,
      format: { kind: 'choix', choix: ['Non : elle n’a vérifié que 11 cas', 'Oui, si tous ses calculs sont justes', 'Non : il fallait calculer jusqu’à u₁₀₀', 'Oui, car la suite semble croissante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'tableau-valeurs' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif-numerique'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      retourJuste: 'Exact : 11 calculs, même justes, ne disent rien de u₁₁, u₁₂… Il faut une récurrence.',
      retourFaux: 'Des calculs, même justes et nombreux (jusqu’à u₁₀₀), ne couvrent pas tous les entiers. Pour « pour tout n », il faut une démonstration, par exemple une récurrence.',
    },
    {
      id: 't-init-1',
      enonce: r`Propriété $P(n)$ : « $n + 1 \leq n$ ». Si $n + 1 \leq n$, alors en ajoutant 1, $n + 2 \leq n + 1$. Que peut-on dire ?`,
      format: {
        kind: 'choix',
        choix: [r`L’hérédité est vraie, mais $P(0)$ est fausse : rien n’est démontré`, r`$P(n)$ est vraie pour tout $n$, puisque l’hérédité est vraie`, 'L’hérédité est fausse', r`$P(n)$ est vraie à partir d’un certain rang`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'propriete-toujours-fausse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 3 }, hypotheses: ['sans-initialisation'] }],
      retourJuste: r`Exact : $0 + 1 \leq 0$ est faux. La propriété est fausse pour tout $n$, malgré une hérédité vraie.`,
      retourFaux: r`L’hérédité est vraie, mais aucun rang ne vérifie $n + 1 \leq n$ : sans initialisation, l’hérédité ne prouve rien. La propriété est fausse pour tout $n$.`,
    },
    {
      id: 't-init-2',
      enonce: r`On veut démontrer une propriété pour tout entier $n \geq 4$. Que vérifie-t-on à l’initialisation ?`,
      format: { kind: 'choix', choix: [r`$P(4)$`, r`$P(0)$`, 'Rien : l’hérédité suffit', r`$P(n)$ pour tout $n \geq 4$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-role-etape', contexte: 'initialisation-rang' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : on vérifie le premier rang concerné, ici n = 4.',
      retourFaux: r`On vérifie le premier rang concerné : $P(4)$. Sans initialisation, rien n’est prouvé ; et « $P(n)$ pour tout $n \geq 4$ », c’est la conclusion, pas l’initialisation.`,
    },
    {
      id: 't-fausse-2',
      enonce: r`« $n^2 + n + 1$ est pair pour tout $n$. Hérédité : $(n+1)^2 + (n+1) + 1$ s’écrit $(n^2 + n + 1) + 2(n+1)$, somme de deux nombres pairs. » Quelle étape est fausse ?`,
      format: { kind: 'choix', choix: [r`L’initialisation : $P(0)$ est fausse, car $1$ est impair`, 'L’hérédité', 'Aucune : la propriété est démontrée', 'Seulement la conclusion'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'parite-fausse' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['sans-initialisation'] }],
      retourJuste: r`Exact : l’hérédité est juste, mais $0^2 + 0 + 1 = 1$ est impair. En fait $n^2 + n + 1$ est toujours impair.`,
      retourFaux: r`L’hérédité est juste, mais l’initialisation échoue : $0^2 + 0 + 1 = 1$, impair. Sans initialisation, rien n’est démontré : $n^2 + n + 1$ est en fait toujours impair.`,
    },
    {
      id: 't-hyp-1',
      enonce: 'Quelle phrase commence correctement une hérédité ?',
      format: {
        kind: 'choix',
        choix: [r`Supposons $P(n)$ vraie pour un entier $n \geq 0$ fixé, et montrons $P(n+1)$.`, r`Supposons $P(n)$ vraie pour tout entier $n$.`, r`Montrons que $P(n)$ est vraie pour tout $n$.`, r`Supposons $P(n+1)$ vraie, et montrons $P(n)$.`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'rediger-heredite', contexte: 'phrase-heredite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : un entier fixé, l’hypothèse P(n), et le but P(n + 1).',
      retourFaux: r`La bonne phrase : « Supposons $P(n)$ vraie pour un entier $n \geq 0$ fixé, et montrons $P(n+1)$. » Supposer $P(n)$ pour tout $n$, c’est supposer le résultat.`,
    },
    {
      id: 't-hyp-2',
      enonce: r`Koffi écrit : « Supposons $P(n)$ vraie pour tout $n$. Alors $P(n+1)$ est vraie, car $n + 1$ est un entier. Donc $P(n)$ est vraie pour tout $n$. » Que lui reprocher ?`,
      format: { kind: 'choix', choix: ['Il suppose ce qu’il veut démontrer', 'Rien : c’est correct', 'Il aurait dû calculer quelques exemples', r`Il aurait dû écrire $P(n-1)$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'hypothese-circulaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      retourJuste: 'Exact : sa conclusion est déjà dans son hypothèse. Il tourne en rond.',
      retourFaux: r`Koffi suppose « $P(n)$ pour tout $n$ » : c’est exactement la conclusion. Il faut supposer $P(n)$ pour UN entier fixé, puis démontrer $P(n+1)$ par un calcul. Des exemples ne remplaceraient pas cette preuve.`,
    },
    {
      id: 't-her-1',
      contexte: 'c-encadrement',
      enonce: r`D’où vient l’encadrement $1 \leq \frac{1}{2}u_n + 1 \leq 2$ ?`,
      format: {
        kind: 'choix',
        choix: [r`De l’hypothèse $0 \leq u_n \leq 2$, multipliée par $\frac{1}{2}$ puis augmentée de 1`, r`Du calcul de $u_1 = 1$`, r`On l’admet, car $u_{n+1}$ est un terme de la suite`, 'De la conclusion de la récurrence'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-etape', contexte: 'encadrement-suite' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['heredite-sans-hypothese'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: r`Exact : $0 \leq u_n \leq 2$ donne $0 \leq \frac{1}{2}u_n \leq 1$, puis $1 \leq \frac{1}{2}u_n + 1 \leq 2$.`,
      retourFaux: r`C’est l’hypothèse qui sert : $0 \leq u_n \leq 2$, multiplié par $\frac{1}{2}$, donne $0 \leq \frac{1}{2}u_n \leq 1$ ; en ajoutant 1, $1 \leq u_{n+1} \leq 2$. On ne l’admet pas, et on ne se sert pas de la conclusion.`,
    },
    {
      id: 't-her-2',
      enonce: r`Pour démontrer $1 + 2 + 4 + \cdots + 2^n = 2^{n+1} - 1$, l’hérédité part de $1 + 2 + \cdots + 2^n + 2^{n+1}$. Que devient cette somme quand on utilise l’hypothèse ?`,
      format: { kind: 'choix', choix: [r`$(2^{n+1} - 1) + 2^{n+1}$`, r`$2^{n+1} + 2^{n+1}$`, r`On ne peut pas la simplifier : on admet le résultat`, r`$1 + 2^{n+1}$`], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'utiliser-hypothese', contexte: 'somme-geometrique' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['heredite-sans-hypothese'] }],
      retourJuste: r`Exact : puis $(2^{n+1} - 1) + 2^{n+1}$ vaut $2 \times 2^{n+1} - 1 = 2^{n+2} - 1$. C’est $P(n+1)$.`,
      retourFaux: r`L’hypothèse remplace $1 + 2 + \cdots + 2^n$ par $2^{n+1} - 1$. On obtient $(2^{n+1} - 1) + 2^{n+1} = 2^{n+2} - 1$ : c’est $P(n+1)$.`,
    },
    {
      id: 't-ordre-2',
      enonce: r`Pour $u_0 = 0$ et $u_{n+1} = \frac{1}{2}u_n + 1$, remets les étapes dans l’ordre. (On rédige l’initialisation avant l’hérédité.)`,
      format: {
        kind: 'ordre',
        etapes: [
          r`Soit $P(n)$ : « $0 \leq u_n \leq 2$ ».`,
          r`$u_0 = 0$, donc $P(0)$ est vraie.`,
          r`Supposons $P(n)$ vraie pour un entier $n$ fixé.`,
          r`En multipliant par $\frac{1}{2}$ puis en ajoutant 1 : $1 \leq u_{n+1} \leq 2$, donc $P(n+1)$ est vraie.`,
          r`Par récurrence, $0 \leq u_n \leq 2$ pour tout $n$.`,
        ],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordonner-preuve', contexte: 'encadrement-suite' } },
      diagnostics: [{ si: { avant: 3, apres: 2 }, hypotheses: ['heredite-sans-hypothese'] }, { si: { avant: 4, apres: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Bien : propriété, initialisation, hypothèse, calcul qui l’utilise, conclusion.',
      retourFaux: 'L’ordre attendu : la propriété ; l’initialisation ; « supposons P(n) » ; le calcul qui part de cette hypothèse ; la conclusion.',
    },
    {
      id: 't-completer-2',
      contexte: 'c-inegalite-3',
      enonce: 'Quelle expression complète le trou, en utilisant l’hypothèse de récurrence ?',
      format: { kind: 'choix', choix: [r`$3(2n+1)$`, r`$2(n+1) + 1$`, r`$3^n + 3$`, r`$9^n$`], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'completer-preuve', contexte: 'inegalite-puissance-3' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }, { si: { choix: 3 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $3^n \geq 2n + 1$, multiplié par 3, donne $3 \times 3^n \geq 3(2n+1) = 6n + 3$.`,
      retourFaux: r`L’hypothèse donne $3^n \geq 2n + 1$ ; en multipliant par 3 : $3 \times 3^n \geq 3(2n+1)$. Écrire $2(n+1) + 1$, c’est écrire le but sans le justifier ; et $3 \times 3^n = 3^{n+1}$, pas $9^n$.`,
    },
    {
      id: 't-div-2',
      enonce: r`Pour démontrer que 5 divise $6^n - 1$, l’hérédité utilise $6^{n+1} - 1 = 6(6^n - 1) + \ldots$ Quel nombre manque ?`,
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'divisibilite-6n' } },
      retourJuste: r`Exact : $6(6^n - 1) + 5 = 6^{n+1} - 6 + 5 = 6^{n+1} - 1$. Avec l’hypothèse, 5 divise les deux termes.`,
      retourFaux: r`$6(6^n - 1) = 6^{n+1} - 6$. Pour obtenir $6^{n+1} - 1$, il faut ajouter $5$.`,
    },
    {
      id: 't-pui-1',
      enonce: r`Simplifie $3 \times 3^n$.`,
      format: { kind: 'choix', choix: [r`$3^{n+1}$`, r`$9^n$`, r`$3^{2n}$`, r`$9^{n+1}$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'calculer-puissance', contexte: 'produit-puissance' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }, { si: { choix: 2 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : un facteur 3 de plus, donc $3^{n+1}$.`,
      retourFaux: r`$3 \times 3^n$ ajoute un facteur 3 : $3^{n+1}$. Contrôle pour $n = 2$ : $3 \times 9 = 27 = 3^3$, alors que $9^2 = 81$.`,
    },
    {
      id: 't-pui-2',
      enonce: r`Écris $2^{n+1}$ à l’aide de $2^n$.`,
      format: { kind: 'choix', choix: [r`$2 \times 2^n$`, r`$2^n + 2$`, r`$4^n$`, r`$(2^n)^2$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'calculer-puissance', contexte: 'decomposer-puissance' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $2^{n+1} = 2 \times 2^n$. C’est ce qu’on utilise dans l’hérédité.`,
      retourFaux: r`$2^{n+1}$ a un facteur 2 de plus que $2^n$ : $2^{n+1} = 2 \times 2^n$. Contrôle pour $n = 2$ : $2^3 = 8 = 2 \times 4$, alors que $4^2 = 16$.`,
    },
    {
      id: 't-suite-2',
      contexte: 'c-suite-2',
      enonce: r`Hérédité : on suppose $u_n = 3^n + 1$. Calcule $u_{n+1}$ et écris-le en fonction de $n$.`,
      format: { kind: 'expression', attendu: '3^(n+1)+1', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'suite-recurrente-2' } },
      diagnostics: [{ si: { valeur: '9^n+1' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $u_{n+1} = 3(3^n + 1) - 2$, soit $3^{n+1} + 3 - 2 = 3^{n+1} + 1$.`,
      retourFaux: r`$u_{n+1} = 3u_n - 2 = 3(3^n + 1) - 2$, donc $u_{n+1} = 3^{n+1} + 1$. Attention : $3 \times 3^n = 3^{n+1}$, pas $9^n$.`,
    },

    // Variantes : posées À LA PLACE des questions du parcours quand l'élève refait la séance (champ `variantes`).
    // Même niveau, autre situation : un autre raisonnement ou un autre contexte, jamais les mêmes calculs avec d'autres
    // nombres. Elles sont évaluées et comptent pour l'objectif de la séance (une fois par question).
    {
      id: 'v-decouverte',
      accompagnement: { raisonnement: 'r-decouverte', nouveauxCas: ['t-verif-2', 't-verif-1'] },
      enonce: r`On conjecture que $2^n \geq n^2$ pour tout entier $n$. C’est vrai pour $n = 0, 1, 2$, mais pour $n = 3$ : $2^3 = 8$ et $3^2 = 9$. Que peut-on dire de la conjecture ?`,
      format: {
        kind: 'choix',
        choix: [
          'Elle est fausse : un seul contre-exemple suffit',
          'Elle est vraie : elle marche dans 3 cas sur 4',
          'On ne peut rien dire sans démonstration par récurrence',
          'Elle est vraie, sauf erreur de calcul',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-une-preuve', contexte: 'contre-exemple' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact : pour « pour tout $n$ », un seul cas faux suffit à conclure que c’est faux. À l’inverse, des cas vrais ne suffisent jamais à prouver.`,
      retourFaux: r`Un seul contre-exemple suffit : $8 < 9$, donc « $2^n \geq n^2$ pour tout $n$ » est faux. Des cas vrais ne prouvent rien ; un cas faux prouve que c’est faux.`,
    },
    {
      id: 'v-hypothese',
      accompagnement: { raisonnement: 'r-hypothese', prerequis: { question: 'p-implication', explication: 'e-structure' }, nouveauxCas: ['t-hyp-2', 't-hyp-1'] },
      enonce: 'Dans l’hérédité d’une récurrence, que cherche-t-on à démontrer ?',
      format: {
        kind: 'choix',
        choix: [r`$P(n+1)$, en utilisant $P(n)$`, r`$P(n)$ pour tout entier $n$`, r`$P(n_0)$, le premier rang`, r`$P(n)$, en utilisant $P(n+1)$`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-role-etape', contexte: 'but-heredite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: r`Exact : on part de $P(n)$, supposée vraie pour un entier fixé, et on démontre $P(n+1)$.`,
      retourFaux: r`L’hérédité démontre $P(n+1)$ en utilisant $P(n)$. « $P(n)$ pour tout $n$ » est la conclusion finale ; $P(n_0)$ se vérifie à l’initialisation.`,
    },
    {
      id: 'v-ordre',
      accompagnement: { raisonnement: 'r-fausse', nouveauxCas: ['t-ordre-2', 't-init-1'] },
      enonce: r`Le plan d’une récurrence : (1) on écrit $P(n)$ ; (2) on suppose $P(n)$ pour un entier $n$ fixé ; (3) on démontre $P(n+1)$ ; (4) on conclut. Quelle étape manque ?`,
      format: {
        kind: 'choix',
        choix: ['L’initialisation, entre (1) et (2)', 'Aucune : le plan est complet', 'Le calcul de quelques valeurs, pour vérifier', r`Supposer $P(n)$ pour tout $n$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'completer-plan', contexte: 'plan-recurrence' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : sans initialisation, l’hérédité ne fait démarrer aucun domino.',
      retourFaux: 'Il manque l’initialisation : vérifier la propriété au premier rang. Des valeurs calculées ne la remplacent pas, et supposer P(n) pour tout n, c’est supposer le résultat.',
    },
    {
      id: 'v-modele',
      contexte: 'c-modele-2',
      accompagnement: { nouveauxCas: ['t-her-2', 't-her-1'] },
      enonce: 'Quelle ligne de cette hérédité utilise l’hypothèse de récurrence ?',
      format: {
        kind: 'choix',
        choix: [r`La ligne (2) : on remplace $u_n$ par $5 \times 2^n$`, 'La ligne (1) : c’est la définition de la suite', 'La ligne (3) : on regroupe les puissances de 2', 'Aucune : on calcule directement'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-etape', contexte: 'suite-geometrique' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['heredite-sans-hypothese'] }],
      retourJuste: r`Exact : la ligne (1) vient de la définition de la suite, la ligne (3) d’une règle de calcul ; seule la ligne (2) utilise $u_n = 5 \times 2^n$.`,
      retourFaux: r`La ligne (1) est la définition de la suite ; la ligne (3) une règle sur les puissances. C’est la ligne (2) qui utilise l’hypothèse : on remplace $u_n$ par $5 \times 2^n$.`,
    },
    {
      id: 'v-completer',
      contexte: 'c-majoration',
      accompagnement: { nouveauxCas: ['t-her-1', 't-completer-2'] },
      enonce: 'Quelle phrase complète le trou ?',
      format: {
        kind: 'choix',
        choix: [
          r`D’après l’hypothèse, $u_n \leq 2$, donc $u_n + 2 \leq 4$.`,
          r`Comme $u_{n+1} \leq 2$, on a $u_n + 2 \leq 4$.`,
          r`On calcule $u_1 = \sqrt{3}$, qui est inférieur à 2.`,
          r`$u_n + 2 \leq 4$ pour tout entier $n$.`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'application', situation: { capacite: 'completer-preuve', contexte: 'majoration-racine' } },
      aide: r`Pars de l’hypothèse $u_n \leq 2$ et ajoute 2 aux deux membres.`,
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['hypothese-pour-tout'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: r`Exact : l’hypothèse donne $u_n + 2 \leq 4$, puis la croissance de la racine carrée donne $u_{n+1} \leq 2$.`,
      retourFaux: r`Il faut partir de l’hypothèse : $u_n \leq 2$, donc $u_n + 2 \leq 4$. Utiliser $u_{n+1} \leq 2$, c’est utiliser ce qu’on veut démontrer ; calculer $u_1$ ne prouve rien pour tout $n$.`,
    },
    {
      id: 'v-fausse-preuve',
      contexte: 'c-fausse-2',
      accompagnement: { raisonnement: 'r-fausse', prerequis: { question: 'p-implication', explication: 'e-structure' }, nouveauxCas: ['t-init-2', 't-fausse-2'] },
      enonce: 'Cette démonstration est-elle correcte ?',
      format: {
        kind: 'choix',
        choix: [
          r`Non : l’hérédité est fausse, car $2n^2 \geq (n+1)^2$ est faux pour $n = 2$`,
          'Non : l’initialisation est fausse',
          'Oui : initialisation et hérédité sont faites',
          'Elle sera correcte si on vérifie aussi quelques valeurs de n',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer-preuve', contexte: 'heredite-fausse' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact : pour $n = 2$, $2 \times 4 = 8 < 9$. L’affirmation est d’ailleurs fausse : $2^3 = 8 < 9 = 3^2$.`,
      retourFaux: r`L’initialisation est juste ($2 \geq 1$), mais l’hérédité utilise $2n^2 \geq (n+1)^2$, faux pour $n = 2$ ($8 < 9$). Avoir écrit les deux étapes ne suffit pas : chaque étape doit être juste.`,
    },
    {
      id: 'v-div-calcul',
      contexte: 'c-div-3',
      accompagnement: { nouveauxCas: ['t-her-2', 't-div-2'] },
      enonce: r`Complète : $(n+1)^3 - (n+1) = (n^3 - n) + \ldots$ Écris ce qui manque, en fonction de $n$.`,
      format: { kind: 'expression', attendu: '3n^2+3n', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'divisibilite-polynome' } },
      aide: r`Développe $(n+1)^3 = n^3 + 3n^2 + 3n + 1$, retire $n + 1$, puis isole $n^3 - n$.`,
      retourJuste: r`Exact : $(n+1)^3 - (n+1) = n^3 + 3n^2 + 3n - n$, soit $(n^3 - n) + 3n^2 + 3n$. On a fait apparaître $n^3 - n$, l’expression de l’hypothèse.`,
      retourFaux: r`$(n+1)^3 = n^3 + 3n^2 + 3n + 1$. En retirant $n + 1$ : $n^3 + 3n^2 + 2n$, soit $(n^3 - n) + 3n^2 + 3n$. Il manque $3n^2 + 3n$.`,
    },
    {
      id: 'v-div-conclure',
      contexte: 'c-div-3',
      accompagnement: { raisonnement: 'r-div-conclure', nouveauxCas: ['t-her-2', 't-her-1'] },
      enonce: r`On sait que $(n+1)^3 - (n+1) = (n^3 - n) + 3(n^2 + n)$. Pourquoi 3 divise-t-il le membre de gauche ?`,
      format: {
        kind: 'choix',
        choix: [
          r`3 divise $n^3 - n$ (hypothèse) et $3(n^2 + n)$ : il divise la somme`,
          'Parce que pour n = 1, 2 et 3 on trouve 0, 6 et 24',
          r`Parce que 3 divise $(n+1)^3$`,
          r`Parce que $n^3 - n$ est divisible par 3 pour tout $n$`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier-etape', contexte: 'divisibilite-polynome' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['verif-numerique'] }, { si: { choix: 3 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: r`Exact : l’hypothèse donne « 3 divise $n^3 - n$ », et $3(n^2 + n)$ est un multiple de 3. Avec l’initialisation, la récurrence est complète.`,
      retourFaux: r`L’hypothèse dit seulement : 3 divise $n^3 - n$ pour l’entier $n$ fixé. Comme $3(n^2 + n)$ est un multiple de 3, 3 divise la somme. Des valeurs calculées ne sont pas une preuve ; « pour tout $n$ », c’est la conclusion.`,
    },
    {
      id: 'v-suite-calcul',
      contexte: 'c-suite-3',
      accompagnement: { nouveauxCas: ['t-her-2', 't-suite-2'] },
      enonce: r`Hérédité : on suppose $u_n = n^2$. Calcule $u_{n+1}$ et écris-le en fonction de $n$.`,
      format: { kind: 'expression', attendu: '(n+1)^2', variable: 'n', domaine: [0, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-heredite', contexte: 'suite-somme' } },
      aide: r`$u_{n+1} = u_n + 2n + 1$ : remplace $u_n$ par $n^2$, puis reconnais une identité remarquable.`,
      retourJuste: r`Exact : $u_{n+1} = n^2 + 2n + 1 = (n+1)^2$. C’est bien la formule au rang $n + 1$.`,
      retourFaux: r`$u_{n+1} = u_n + 2n + 1 = n^2 + 2n + 1$, et $n^2 + 2n + 1 = (n+1)^2$. C’est la formule au rang $n + 1$.`,
    },
    {
      id: 'v-suite-conclure',
      contexte: 'c-suite-3',
      accompagnement: { nouveauxCas: ['t-init-2', 't-init-1'] },
      enonce: r`L’initialisation ($u_0 = 0 = 0^2$) et l’hérédité sont faites. Quelle est la bonne conclusion ?`,
      format: {
        kind: 'choix',
        choix: [
          r`Par récurrence, $u_n = n^2$ pour tout entier $n \geq 0$`,
          r`$u_n = n^2$ pour les rangs déjà calculés seulement`,
          r`$u_{n+1} = (n+1)^2$ pour un $n$ fixé : rien de plus`,
          r`Il faut encore calculer $u_{10}$ pour conclure`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'conclure-preuve', contexte: 'suite-somme' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['verif-numerique'] }],
      retourJuste: r`Exact : initialisation et hérédité réunies donnent la propriété pour tout entier $n \geq 0$.`,
      retourFaux: r`Avec l’initialisation et l’hérédité, la conclusion porte sur TOUS les entiers : $u_n = n^2$ pour tout $n \geq 0$. Aucun calcul supplémentaire n’est nécessaire.`,
    },

    // Sondes : chacune vérifie une hypothèse ; elles ne prouvent rien sur la notion.
    {
      id: 's-verif-1',
      sonde: { hypothese: 'verif-numerique', pour: [{ choix: 1 }] },
      enonce: r`Un élève vérifie que $2^n > n^2$ pour $n = 5, 6, \ldots, 20$. A-t-il démontré que $2^n > n^2$ pour tout $n \geq 5$ ?`,
      format: { kind: 'choix', choix: ['Non : il n’a vérifié que des cas particuliers', 'Oui : 16 cas suffisent', 'Non : il fallait commencer à n = 0'], bonne: 0 },
      retourJuste: 'Exact : ce sont des cas particuliers, pas une démonstration.',
      retourFaux: 'Des cas particuliers, même nombreux, ne prouvent pas une propriété pour tous les entiers.',
    },
    {
      id: 's-verif-2',
      sonde: { hypothese: 'verif-numerique', pour: [{ choix: 1 }] },
      enonce: 'Un ordinateur a vérifié une propriété pour le premier million d’entiers. Est-ce une démonstration pour tout entier ?',
      format: { kind: 'choix', choix: ['Non', 'Oui', 'Oui, si l’ordinateur ne s’est pas trompé'], bonne: 0 },
      retourJuste: 'Exact : il reste une infinité d’entiers non vérifiés.',
      retourFaux: 'Non : un million de cas laisse une infinité de cas non vérifiés.',
    },
    {
      id: 's-init-1',
      sonde: { hypothese: 'sans-initialisation', pour: [{ choix: 1 }] },
      enonce: r`On a démontré seulement : pour tout $n$, $P(n) \Rightarrow P(n+1)$. A-t-on démontré $P(n)$ pour tout $n$ ?`,
      format: { kind: 'choix', choix: ['Non : il manque un rang de départ', 'Oui', 'Oui, à partir de n = 1'], bonne: 0 },
      retourJuste: 'Exact : il faut aussi l’initialisation.',
      retourFaux: 'Non : l’implication ne transmet que ce qui est déjà vrai. Il faut un rang de départ vérifié.',
    },
    {
      id: 's-init-2',
      sonde: { hypothese: 'sans-initialisation', pour: [{ choix: 1 }] },
      enonce: 'Des dominos sont alignés et chacun ferait tomber le suivant. Personne ne pousse le premier. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Aucun domino ne tombe', 'Ils tombent tous', 'La moitié tombe'], bonne: 0 },
      retourJuste: 'Exact : sans premier domino poussé, rien ne tombe.',
      retourFaux: 'Aucun ne tombe : il faut que le premier tombe. C’est le rôle de l’initialisation.',
    },
    {
      id: 's-hyp-1',
      sonde: { hypothese: 'hypothese-pour-tout', pour: [{ choix: 1 }] },
      enonce: r`Commencer l’hérédité par « supposons $P(n)$ vraie pour tout $n$ », c’est supposer…`,
      format: { kind: 'choix', choix: ['…ce qu’on veut démontrer', '…l’hypothèse de récurrence, comme il faut', '…l’initialisation'], bonne: 0 },
      retourJuste: 'Exact : ce serait supposer le résultat.',
      retourFaux: r`C’est supposer le résultat lui-même. L’hypothèse de récurrence porte sur un seul entier $n$ fixé.`,
    },
    {
      id: 's-hyp-2',
      sonde: { hypothese: 'hypothese-pour-tout', pour: [{ choix: 1 }] },
      enonce: r`Dans l’hérédité, que désigne $n$ ?`,
      format: { kind: 'choix', choix: ['Un entier fixé, quelconque', 'Tous les entiers à la fois', 'Le premier rang'], bonne: 0 },
      retourJuste: 'Exact : un entier fixé, qu’on ne choisit pas.',
      retourFaux: r`Dans l’hérédité, $n$ est un entier fixé, quelconque : on montre que $P(n)$ entraîne $P(n+1)$ pour cet entier.`,
    },
    {
      id: 's-her-1',
      sonde: { hypothese: 'heredite-sans-hypothese', pour: [{ choix: 2 }] },
      enonce: r`Dans $1 + 2 + \cdots + n + (n+1)$, quelle partie l’hypothèse permet-elle de remplacer ?`,
      format: { kind: 'choix', choix: [r`$1 + 2 + \cdots + n$`, r`$(n+1)$`, 'Aucune : on ne s’en sert pas'], bonne: 0 },
      retourJuste: 'Exact : c’est la somme de rang n.',
      retourFaux: r`L’hypothèse porte sur $1 + 2 + \cdots + n$ : c’est cette partie qu’on remplace.`,
    },
    {
      id: 's-her-2',
      sonde: { hypothese: 'heredite-sans-hypothese', pour: [{ choix: 1 }] },
      enonce: r`Pour démontrer $P(n+1)$ dans l’hérédité, on part…`,
      format: { kind: 'choix', choix: [r`…de l’expression de rang $n+1$, où l’on fait apparaître celle de rang $n$`, r`…de $P(n+1)$, qu’on admet`, r`…du rang $n = 0$`], bonne: 0 },
      retourJuste: 'Exact : puis on utilise l’hypothèse sur la partie de rang n.',
      retourFaux: r`On part de l’expression de rang $n+1$ et on y fait apparaître celle de rang $n$, pour utiliser l’hypothèse. On n’admet jamais $P(n+1)$.`,
    },
    {
      id: 's-pui-1',
      sonde: { hypothese: 'puissance-produit', pour: [{ valeur: '1024' }] },
      enonce: r`Calcule $2 \times 2^5$.`,
      format: { kind: 'nombre', attendu: '64' },
      retourJuste: r`Exact : $2 \times 32 = 64 = 2^6$.`,
      retourFaux: r`$2^5 = 32$, donc $2 \times 2^5 = 64 = 2^6$.`,
    },
    {
      id: 's-pui-2',
      sonde: { hypothese: 'puissance-produit', pour: [{ choix: 1 }] },
      enonce: r`Simplifie $5 \times 5^n$.`,
      format: { kind: 'choix', choix: [r`$5^{n+1}$`, r`$25^n$`, r`$5^n + 5$`], bonne: 0 },
      retourJuste: r`Exact : $5^{n+1}$.`,
      retourFaux: r`Un facteur 5 de plus : $5 \times 5^n = 5^{n+1}$.`,
    },

    // Questions d'appui : raisonnement (après une erreur non reconnue) — rien n'est compté comme preuve.
    {
      id: 'r-decouverte',
      appui: 'raisonnement',
      enonce: 'Une propriété n’est pas encore démontrée. Est-elle fausse pour autant ?',
      format: { kind: 'choix', choix: ['Non : on ne sait pas encore', 'Oui', 'Oui, si on a vérifié moins de 10 cas'], bonne: 0 },
      retourJuste: 'Exact : sans preuve ni contre-exemple, on ne sait pas.',
      retourFaux: 'Non démontrée ne veut pas dire fausse : pour dire « fausse », il faut un contre-exemple.',
    },
    {
      id: 'r-hypothese',
      appui: 'raisonnement',
      enonce: 'Dans une récurrence, à quoi sert l’hérédité ?',
      format: { kind: 'choix', choix: ['À montrer que si P(n) est vraie, alors P(n + 1) l’est aussi', 'À vérifier le premier rang', 'À montrer que P(n) est vraie pour tout n, directement'], bonne: 0, },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : c’est une implication, de P(n) vers P(n + 1).',
      retourFaux: 'L’hérédité démontre l’implication « P(n) ⇒ P(n + 1) ». Le premier rang, c’est l’initialisation.',
    },
    {
      id: 'r-ordre',
      appui: 'raisonnement',
      enonce: 'Dans une hérédité, que fait-on en premier ?',
      format: { kind: 'choix', choix: ['On pose l’hypothèse « supposons P(n) »', 'On calcule l’expression de rang n + 1', 'On écrit la conclusion'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['heredite-sans-hypothese'] }, { si: { choix: 2 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : l’hypothèse d’abord, puis le calcul qui l’utilise.',
      retourFaux: 'On pose d’abord l’hypothèse, puis on calcule en l’utilisant. La conclusion vient tout à la fin.',
    },
    {
      id: 'r-modele',
      appui: 'raisonnement',
      enonce: r`Que dit l’hypothèse de récurrence dans cette démonstration ?`,
      format: { kind: 'choix', choix: [r`$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ pour un $n$ fixé`, r`$1 = \frac{1 \times 2}{2}$`, r`$1 + 2 + \cdots + (n+1) = \frac{(n+1)(n+2)}{2}$`], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['hypothese-pour-tout'] }],
      retourJuste: 'Exact : c’est cette égalité, au rang n, qu’on utilise.',
      retourFaux: r`L’hypothèse est l’égalité au rang $n$. L’égalité au rang $n + 1$ est ce qu’on démontre.`,
    },
    {
      id: 'r-completer',
      appui: 'raisonnement',
      enonce: r`Si $a \geq b$, que peut-on dire de $2a$ et $2b$ ?`,
      format: { kind: 'choix', choix: [r`$2a \geq 2b$`, r`$2a \leq 2b$`, 'On ne peut rien dire'], bonne: 0 },
      retourJuste: 'Exact : multiplier par un nombre positif conserve l’ordre.',
      retourFaux: r`Multiplier par 2, positif, conserve l’ordre : $2a \geq 2b$. Avec $a = 2^n$ et $b = n + 1$ : $2 \times 2^n \geq 2(n+1)$.`,
    },
    {
      id: 'r-fausse',
      appui: 'raisonnement',
      enonce: 'Pour qu’une récurrence soit complète, que faut-il ?',
      format: { kind: 'choix', choix: ['Une initialisation vérifiée et une hérédité démontrée', 'Une hérédité démontrée suffit', 'Une initialisation et des exemples'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sans-initialisation'] }, { si: { choix: 2 }, hypotheses: ['verif-numerique'] }],
      retourJuste: 'Exact : les deux sont obligatoires.',
      retourFaux: 'Il faut les deux : l’initialisation (vérifiée) et l’hérédité (démontrée). Des exemples ne remplacent pas l’hérédité.',
    },
    {
      id: 'r-div',
      appui: 'raisonnement',
      enonce: r`Que vaut $4(4^n - 1)$ ?`,
      format: { kind: 'choix', choix: [r`$4^{n+1} - 4$`, r`$4^{n+1} - 1$`, r`$16^n - 4$`, r`$4^n - 4$`], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $4 \times 4^n - 4 = 4^{n+1} - 4$.`,
      retourFaux: r`On distribue : $4 \times 4^n - 4 \times 1 = 4^{n+1} - 4$.`,
    },
    {
      id: 'r-div-conclure',
      appui: 'raisonnement',
      enonce: 'Si 3 divise a et 3 divise b, que peut-on dire de a + b ?',
      format: { kind: 'choix', choix: ['3 divise a + b', '3 ne divise pas a + b', 'On ne peut rien dire'], bonne: 0 },
      retourJuste: 'Exact : a = 3k et b = 3k′ donnent a + b = 3(k + k′).',
      retourFaux: 'Si a = 3k et b = 3k′, alors a + b = 3(k + k′) : 3 divise a + b.',
    },
    {
      id: 'r-suite',
      appui: 'raisonnement',
      enonce: r`Que vaut $2 \times 2^{n+1}$ ?`,
      format: { kind: 'choix', choix: [r`$2^{n+2}$`, r`$4^{n+1}$`, r`$2^{2n+2}$`], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : un facteur 2 de plus.`,
      retourFaux: r`Un facteur 2 de plus : $2 \times 2^{n+1} = 2^{n+2}$.`,
    },

    // Questions d'appui : prérequis (après « Je ne sais pas »).
    {
      id: 'p-implication',
      appui: 'prerequis',
      enonce: '« S’il pleut, le sol est mouillé. » Cette phrase affirme-t-elle qu’il pleut ?',
      format: { kind: 'choix', choix: ['Non : elle dit seulement ce qui se passe s’il pleut', 'Oui', 'Oui, et que le sol est mouillé'], bonne: 0 },
      retourJuste: 'Exact : une implication ne dit pas que sa condition est vraie. L’hérédité, c’est pareil.',
      retourFaux: 'Une implication « si A, alors B » ne dit pas que A est vrai. L’hérédité « si P(n), alors P(n + 1) » ne dit pas que P(n) est vraie.',
    },
    {
      id: 'p-puissance',
      appui: 'prerequis',
      enonce: r`Rappel : que vaut $4 \times 4^n$ ?`,
      format: { kind: 'choix', choix: [r`$4^{n+1}$`, r`$16^n$`, r`$4^{4n}$`], bonne: 0 },
      retourJuste: r`Exact : $4 \times 4^n = 4^{n+1}$.`,
      retourFaux: r`Multiplier par 4 ajoute un facteur 4 : $4 \times 4^n = 4^{n+1}$.`,
    },
    {
      id: 'p-puissance-2',
      appui: 'prerequis',
      enonce: r`Rappel : que vaut $2 \times 2^n$ ?`,
      format: { kind: 'choix', choix: [r`$2^{n+1}$`, r`$4^n$`, r`$2^{2n}$`], bonne: 0 },
      retourJuste: r`Exact : $2 \times 2^n = 2^{n+1}$.`,
      retourFaux: r`Multiplier par 2 ajoute un facteur 2 : $2 \times 2^n = 2^{n+1}$.`,
    },
  ],

  // ─── Hypothèses (erreurs du catalogue) ───────────────────────────────────────
  hypotheses: [
    { id: 'verif-numerique', erreurId: 'maths.suites.verification-comme-preuve', libelle: 'tu as peut-être pensé que des cas vérifiés suffisent à démontrer une propriété pour tout entier', sondes: ['s-verif-1', 's-verif-2'], explication: 'x-verif', transferts: ['t-verif-1', 't-verif-2'] },
    { id: 'sans-initialisation', erreurId: 'maths.suites.recurrence-sans-initialisation', libelle: 'tu as peut-être pensé qu’une hérédité juste suffit, sans initialisation', sondes: ['s-init-1', 's-init-2'], explication: 'x-init', transferts: ['t-init-1', 't-fausse-2'] },
    { id: 'hypothese-pour-tout', erreurId: 'maths.suites.hypothese-pour-tout-n', libelle: 'tu as peut-être supposé la propriété pour tous les entiers, c’est-à-dire supposé ce qu’il fallait démontrer', sondes: ['s-hyp-1', 's-hyp-2'], explication: 'x-hypothese', transferts: ['t-hyp-1', 't-hyp-2'] },
    { id: 'heredite-sans-hypothese', erreurId: 'maths.suites.heredite-sans-hypothese', libelle: 'tu as peut-être mené l’hérédité sans utiliser l’hypothèse de récurrence', sondes: ['s-her-1', 's-her-2'], explication: 'x-heredite', transferts: ['t-her-2', 't-her-1'] },
    { id: 'puissance-produit', erreurId: 'maths.suites.produit-de-puissances', libelle: 'tu as peut-être écrit 4 × 4ⁿ = 16ⁿ au lieu de 4ⁿ⁺¹', sondes: ['s-pui-1', 's-pui-2'], explication: 'x-puissance', transferts: ['t-pui-1', 't-pui-2'] },
  ],
};
