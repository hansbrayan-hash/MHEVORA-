import type { Figure } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-3 — Terminale C, Mathématiques, Calcul intégral : l'intégration par parties.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. Le gabarit (src/content/parcours/methodes.ts) demande de faire CHOISIR la
 * méthode, de faire MENER le calcul par l'élève (réponse écrite, jamais choisie) et de faire REPRENDRE une étape
 * intermédiaire. Déroulé :
 *   découverte (une intégrale de produit qu'on ne sait pas calculer ; la dérivée d'un produit) → la formule et le rôle
 *   de u et de v′ → quand l'employer, comment choisir u → mener le calcul (crochet, signe) → trouver l'étape fausse
 *   d'un calcul → primitives par parties → nouveaux cas autonomes (deux intégrations successives, e⁻ˣ, ln).
 *
 * Toutes les valeurs ont été vérifiées par calcul (src/tutor/parties.test.ts les recalcule par intégration
 * numérique, et vérifie chaque primitive en la dérivant). Identifiants stables : ils sont enregistrés dans le journal.
 */

const r = String.raw;

/** Aire sous la courbe de x ↦ x eˣ entre 0 et 1 (polygone de 11 points sur la courbe). */
const AIRE_X_EXP: Figure = {
  description: 'Courbe de la fonction x ↦ x eˣ entre 0 et 1, et le domaine sous la courbe, au-dessus de l’axe des abscisses : son aire est l’intégrale de 0 à 1 de x eˣ.',
  cadre: { x: [-0.5, 1.5], y: [-0.5, 3.5] },
  axes: true,
  grille: true,
  elements: [
    { k: 'polygone', sommets: [[0, 0], ...[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((x): [number, number] => [x, Math.round(x * Math.exp(x) * 1000) / 1000]), [1, 0]], ton: 'second' },
    { k: 'courbe', f: 'x*exp(x)', de: -0.5, a: 1.2 },
    { k: 'point', en: [1, Math.round(Math.E * 1000) / 1000], nom: 'A' },
  ],
};

export const SEANCE_MATHS_INTEGRALES_PARTIES: Seance = {
  id: 'seance-maths-integrales-parties',
  titre: 'L’intégration par parties',
  subjectId: 'maths',
  objectif: 'Savoir quand intégrer par parties, choisir u et v′, mener le calcul soi-même (crochet et signe compris) et retrouver l’étape fausse d’un calcul.',
  chapterId: 'integrales',
  notions: ['integrale'],
  competencyId: 'maths.integrales.parties',
  sousChapitre: 'maths/integrales/integration-parties',
  review: 'pending',
  variantes: {
    'q-produit': ['v-produit'],
    'q-formule': ['v-formule'],
    'q-methode': ['v-methode'],
    'q-choix-u': ['v-choix-u'],
    'q-calcul-1': ['v-calcul-1'],
    'q-etape': ['v-etape'],
    'q-crochet': ['v-crochet'],
    'q-fin': ['v-fin'],
    'q-calcul-2': ['v-calcul-2'],
    'q-primitive': ['v-primitive'],
  },
  limite: 'Cette séance vérifie que tu sais choisir et mener une intégration par parties. Tu tapes des résultats : écris aussi toutes les étapes sur papier, c’est ce qu’on attend dans une copie.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'explication', id: 'e-formule' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'explication', id: 'e-choix' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'question', id: 'q-choix-u' },
    { kind: 'question', id: 'q-calcul-1' },
    { kind: 'explication', id: 'e-calcul' },
    { kind: 'question', id: 'q-etape' },
    { kind: 'question', id: 'q-crochet' },
    { kind: 'question', id: 'q-fin' },
    { kind: 'question', id: 'q-calcul-2' },
    { kind: 'explication', id: 'e-primitives' },
    { kind: 'question', id: 'q-primitive' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés ────────────────────────────────────────────────────────
  contextes: [
    {
      id: 'c-l',
      titre: 'Un calcul en deux temps',
      texte: r`On veut calculer $L = \int_1^2 x\,e^x\,dx$.

On intègre par parties avec $u(x) = x$ et $v'(x) = e^x$, donc $u'(x) = 1$ et $v(x) = e^x$ :

$L = \left[x\,e^x\right]_1^2 - \int_1^2 e^x\,dx$`,
    },
    {
      id: 'c-m',
      titre: 'Un calcul en deux temps',
      texte: r`On veut calculer $M = \int_1^3 x\,e^x\,dx$.

On intègre par parties avec $u(x) = x$ et $v'(x) = e^x$, donc $u'(x) = 1$ et $v(x) = e^x$ :

$M = \left[x\,e^x\right]_1^3 - \int_1^3 e^x\,dx$`,
    },
    {
      id: 'c-etape',
      titre: 'Un calcul à vérifier',
      texte: r`Un élève calcule $I = \int_0^1 x\,e^x\,dx$.

Étape 1 : $u = x$, $v' = e^x$, donc $u' = 1$ et $v = e^x$.

Étape 2 : $I = \left[x\,e^x\right]_0^1 + \int_0^1 e^x\,dx$.

Étape 3 : $I = e + (e - 1)$.

Étape 4 : $I = 2e - 1$.`,
    },
    {
      id: 'c-etape-2',
      titre: 'Un calcul à vérifier',
      texte: r`Un élève calcule $I = \int_0^1 x\,e^{2x}\,dx$.

Étape 1 : $u = x$ et $v' = e^{2x}$.

Étape 2 : $u' = 1$ et $v = 2e^{2x}$.

Étape 3 : $I = \left[2x\,e^{2x}\right]_0^1 - \int_0^1 2e^{2x}\,dx$.

Étape 4 : $I = 2e^2 - (e^2 - 1) = e^2 + 1$.`,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Une intégrale qu’on ne sait pas encore calculer',
      approches: [
        {
          titre: 'Le problème',
          texte: r`On veut l’aire sous la courbe de $x\,e^x$ entre $0$ et $1$, c’est-à-dire $\int_0^1 x\,e^x\,dx$.

Pour calculer une intégrale, il faut une primitive. Mais $x\,e^x$ est un PRODUIT, et il n’existe pas de formule « primitive d’un produit ». Il faut une autre idée.`,
          figure: AIRE_X_EXP,
        },
        {
          titre: 'L’idée : la dérivée d’un produit',
          texte: r`On sait dériver un produit : $(u\,v)' = u'\,v + u\,v'$.

Avec $u = x$ et $v = e^x$ : $(x\,e^x)' = e^x + x\,e^x$.

Donc $x\,e^x = (x\,e^x)' - e^x$. Ces deux fonctions ont des primitives connues : $x\,e^x$ et $e^x$. On sait maintenant intégrer $x\,e^x$.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $\int_0^1 x\,e^x\,dx$ avec cette idée.`,
        etapes: [
          r`$x\,e^x = (x\,e^x)' - e^x$.`,
          r`$\int_0^1 (x\,e^x)'\,dx = \left[x\,e^x\right]_0^1$, qui vaut $e - 0 = e$.`,
          r`$\int_0^1 e^x\,dx = \left[e^x\right]_0^1 = e - 1$.`,
          r`Donc $\int_0^1 x\,e^x\,dx = e - (e - 1) = 1$ : l’aire vaut $1$ unité d’aire.`,
        ],
      },
    },
    {
      id: 'e-formule',
      titre: 'La formule d’intégration par parties',
      approches: [
        {
          titre: 'La formule',
          texte: r`Si $u$ et $v$ sont dérivables sur $[a ; b]$, avec $u'$ et $v'$ continues :

$\int_a^b u\,v'\,dx$

$= \left[u\,v\right]_a^b - \int_a^b u'\,v\,dx$

On remplace une intégrale par une autre. C’est utile si la nouvelle, $\int u'\,v$, est PLUS SIMPLE que celle de départ.`,
        },
        {
          titre: 'Le rôle de chaque fonction',
          texte: r`On écrit la fonction à intégrer comme un produit $u \times v'$.

$u$ est la fonction qu’on DÉRIVE : elle devient $u'$.

$v'$ est la fonction qu’on INTÈGRE : on en prend une primitive $v$, puis on la contrôle en la dérivant.

Le crochet $\left[u\,v\right]_a^b$ vaut $u(b)\,v(b) - u(a)\,v(a)$, et un signe MOINS précède la nouvelle intégrale.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $\int_0^{\pi/2} x\cos x\,dx$.`,
        etapes: [
          r`$u = x$, $v' = \cos x$ ; donc $u' = 1$, $v = \sin x$.`,
          r`$\left[x\sin x\right]_0^{\pi/2} = \dfrac{\pi}{2} - 0 = \dfrac{\pi}{2}$.`,
          r`$\int_0^{\pi/2} \sin x\,dx = \left[-\cos x\right]_0^{\pi/2} = 1$.`,
          r`Résultat : $\dfrac{\pi}{2} - 1$.`,
        ],
      },
    },
    {
      id: 'e-choix',
      titre: 'Quand l’employer, et comment choisir u',
      approches: [
        {
          titre: 'Quand l’employer',
          texte: r`L’intégration par parties sert pour un PRODUIT de deux fonctions de natures différentes : un polynôme fois $e^x$, $\sin x$ ou $\cos x$ ; un polynôme fois $\ln x$.

Mais d’abord, on cherche une primitive directe : $2x\,e^{x^2}$ est de la forme $u'\,e^u$, de primitive $e^{x^2}$. Pas besoin de parties.

Choisir : $u$ est celle qui se SIMPLIFIE en la dérivant (un polynôme perd un degré, $\ln x$ devient $\dfrac{1}{x}$) ; $v'$ est celle dont on connaît une primitive. Avec $\ln x$, on prend toujours $u = \ln x$.`,
        },
        {
          titre: 'Choisir u et v′',
          texte: r`$u$ : celle qui se SIMPLIFIE en la dérivant. Un polynôme perd un degré ; $\ln x$ devient $\dfrac{1}{x}$.

$v'$ : celle dont on connaît une primitive ($e^x$, $\sin x$, $\cos x$, une puissance de $x$).

Avec $\ln x$, on prend toujours $u = \ln x$ : on ne connaît pas (encore) de primitive de $\ln x$.`,
        },
      ],
      exemple: {
        enonce: r`Choisir $u$ et $v'$ pour $\int_1^e x \ln x\,dx$.`,
        etapes: [
          r`Si $u = \ln x$ et $v' = x$ : $u' = \dfrac{1}{x}$, $v = \dfrac{x^2}{2}$, et $u'\,v = \dfrac{x}{2}$. Simple.`,
          r`Si $u = x$ et $v' = \ln x$ : il faudrait une primitive de $\ln x$. Bloqué.`,
          r`On choisit donc $u = \ln x$ et $v' = x$.`,
        ],
      },
    },
    {
      id: 'e-calcul',
      titre: 'Mener le calcul sans se tromper',
      approches: [
        {
          titre: 'Les deux étapes délicates',
          texte: r`Le crochet : $\left[u\,v\right]_a^b$ vaut $u(b)\,v(b) - u(a)\,v(a)$. On calcule les DEUX valeurs, même quand l’une semble nulle.

Le signe : la formule contient « $-\int u'\,v$ ». Si $u'\,v$ contient déjà un signe moins, on écrit des parenthèses : $-\int(-\cos x)\,dx = +\int \cos x\,dx$.`,
        },
        {
          titre: 'Une astuce : v′ = 1',
          texte: r`Pour $\int \ln x\,dx$, il n’y a qu’une fonction. On écrit $\ln x = \ln x \times 1$, avec $u = \ln x$ et $v' = 1$.

Alors $u' = \dfrac{1}{x}$, $v = x$, et $u'\,v = 1$ : la nouvelle intégrale est très simple.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $J = \int_1^e \ln x\,dx$.`,
        etapes: [
          r`$u = \ln x$, $v' = 1$ ; $u' = \dfrac{1}{x}$, $v = x$.`,
          r`Crochet : $\left[x\ln x\right]_1^e = e\ln e - 1\ln 1 = e$.`,
          r`$J = e - \int_1^e 1\,dx = e - (e - 1) = 1$.`,
        ],
      },
    },
    {
      id: 'e-primitives',
      titre: 'Trouver une primitive par parties',
      approches: [
        {
          titre: 'La même formule, sans bornes',
          texte: r`Pour une primitive, on enlève les bornes : une primitive de $u\,v'$ est $u\,v$ moins une primitive de $u'\,v$.

Exemple : une primitive de $x\cos x$ est $x\sin x - (-\cos x) = x\sin x + \cos x$.`,
        },
        {
          titre: 'Toujours vérifier en dérivant',
          texte: r`Une primitive se vérifie en la dérivant : on doit retrouver la fonction de départ.

$(x\sin x + \cos x)' = \sin x + x\cos x - \sin x = x\cos x$. C’est juste.

Ce contrôle prend une ligne et attrape presque toutes les erreurs de signe.`,
        },
      ],
      exemple: {
        enonce: r`Une primitive de $\ln x$ sur $]0 ; +\infty[$.`,
        etapes: [r`$u = \ln x$, $v' = 1$ : $u' = \dfrac{1}{x}$, $v = x$.`, r`Primitive : $x\ln x - x$.`, r`Contrôle : $(x\ln x - x)' = \ln x + 1 - 1 = \ln x$.`],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: r`1. Vérifier qu’il n’y a pas de primitive directe.

2. Écrire la fonction comme $u \times v'$ : $u$ se simplifie en la dérivant, $v'$ s’intègre facilement.

3. Calculer $u'$ et $v$, et contrôler $v$ en la dérivant.

4. Écrire $\left[u\,v\right]_a^b - \int_a^b u'\,v\,dx$.

5. Calculer le crochet aux DEUX bornes, puis la nouvelle intégrale, avec son signe.`,
        },
        {
          titre: 'Les pièges',
          texte: r`Mauvais choix de $u$ : la nouvelle intégrale est plus compliquée que celle de départ.

$v$ obtenue en dérivant $v'$ au lieu d’en prendre une primitive.

Crochet calculé à une seule borne.

Signe moins oublié ou mal distribué.

Pour $x^2\,e^x$, il faut deux intégrations par parties de suite : le polynôme perd un degré à chaque fois.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $\int_0^1 x^2\,e^x\,dx$, sachant que $\int_0^1 x\,e^x\,dx = 1$.`,
        etapes: [r`$u = x^2$, $v' = e^x$ ; $u' = 2x$, $v = e^x$.`, r`$\left[x^2\,e^x\right]_0^1 - \int_0^1 2x\,e^x\,dx$.`, r`$= e - 2 \times 1 = e - 2$.`],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-choix',
      titre: 'u doit se simplifier en la dérivant',
      approches: [
        {
          titre: 'Ce que devient la nouvelle intégrale',
          texte: r`Pour $\int x\,e^x\,dx$, prendre $u = e^x$ et $v' = x$ donne $u' = e^x$ et $v = \dfrac{x^2}{2}$.

La nouvelle intégrale est $\int \dfrac{x^2}{2}\,e^x\,dx$ : le polynôme a GAGNÉ un degré. C’est pire qu’au départ.

Avec $u = x$, il devient $1$ : la nouvelle intégrale $\int e^x\,dx$ est immédiate.`,
        },
        {
          titre: 'Un test rapide',
          texte: r`Avant de calculer, regarde $u'\,v$. S’il est plus simple que $u\,v'$, le choix est bon. Sinon, échange les rôles.

Un polynôme se met en $u$ (face à $e^x$, $\sin x$, $\cos x$). $\ln x$ se met en $u$ (face à tout le reste).`,
        },
      ],
      exemple: {
        enonce: r`Choisir pour $\int x\sin x\,dx$.`,
        etapes: [r`$u = x$, $v' = \sin x$ : $u'\,v = -\cos x$, simple.`, r`$u = \sin x$, $v' = x$ : $u'\,v = \dfrac{x^2}{2}\cos x$, plus compliqué.`, r`On garde $u = x$.`],
      },
    },
    {
      id: 'x-crochet',
      titre: 'Un crochet se calcule aux deux bornes',
      approches: [
        {
          titre: 'La définition',
          texte: r`$\left[F(x)\right]_a^b = F(b) - F(a)$. C’est une DIFFÉRENCE : la valeur en haut moins la valeur en bas.

Oublier $F(a)$ revient à faire comme si $F(a) = 0$. C’est parfois vrai (en $0$ pour $x\,e^x$, en $1$ pour $x\ln x$), mais pas en général.`,
        },
        {
          titre: 'Écrire les deux valeurs',
          texte: r`Écris toujours la ligne complète avant de simplifier.

Pour $\left[x\,e^x\right]_1^2$ : $2e^2 - 1 \times e^1 = 2e^2 - e$.

Même si une valeur vaut $0$, l’écrire montre au correcteur que tu ne l’as pas oubliée.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $\left[x\sin x\right]_{\pi/2}^{\pi}$.`,
        etapes: [r`En $\pi$ : $\pi\sin\pi = 0$.`, r`En $\dfrac{\pi}{2}$ : $\dfrac{\pi}{2}\sin\dfrac{\pi}{2} = \dfrac{\pi}{2}$.`, r`Crochet : $0 - \dfrac{\pi}{2} = -\dfrac{\pi}{2}$.`],
      },
    },
    {
      id: 'x-signe',
      titre: 'Le signe moins de la formule',
      approches: [
        {
          titre: 'D’où il vient',
          texte: r`$(u\,v)' = u'\,v + u\,v'$, donc $u\,v' = (u\,v)' - u'\,v$.

En intégrant : $\int_a^b u\,v' = \left[u\,v\right]_a^b - \int_a^b u'\,v$. Le moins vient de ce qu’on a fait passer $u'\,v$ de l’autre côté.`,
        },
        {
          titre: 'Des parenthèses',
          texte: r`Quand la nouvelle intégrale contient elle-même un signe, écris des parenthèses.

Si $v = -\cos x$ et $u' = 1$ : $-\int(-\cos x)\,dx = +\int\cos x\,dx$. Le signe moins s’applique à TOUTE l’intégrale.`,
        },
      ],
      exemple: {
        enonce: r`Calculer $\int_0^1 x\,e^x\,dx$ en surveillant le signe.`,
        etapes: [r`$\left[x\,e^x\right]_0^1 - \int_0^1 e^x\,dx$.`, r`$= e - (e - 1)$ : la parenthèse garde le moins sur tout le terme.`, r`$= 1$. Avec un plus, on trouverait $2e - 1$ : faux.`],
      },
    },
    {
      id: 'x-primitive',
      titre: 'v est une primitive de v′',
      approches: [
        {
          titre: 'Intégrer, pas dériver',
          texte: r`Dans la formule, $u$ est dérivée, mais $v'$ est INTÉGRÉE : $v$ est une fonction dont la dérivée est $v'$.

Pour $v' = \sin x$, la dérivée de $\sin x$ est $\cos x$ ; mais une primitive de $\sin x$ est $-\cos x$, car $(-\cos x)' = \sin x$.`,
        },
        {
          titre: 'Le contrôle',
          texte: r`Dès que tu as écrit $v$, dérive-la : tu dois retrouver $v'$.

$v' = e^{2x}$ : $v = \dfrac{1}{2}e^{2x}$, car $\left(\dfrac{1}{2}e^{2x}\right)' = e^{2x}$. Prendre $v = 2e^{2x}$, c’est avoir dérivé.

$v' = x^2$ : $v = \dfrac{x^3}{3}$, pas $2x$.`,
        },
      ],
      exemple: {
        enonce: r`Trouver $v$ quand $v' = e^{-x}$.`,
        etapes: [r`Essai : $v = e^{-x}$. Sa dérivée est $-e^{-x}$ : mauvais signe.`, r`On corrige : $v = -e^{-x}$, de dérivée $e^{-x}$.`],
      },
    },
  ],

  // ─── Hypothèses ──────────────────────────────────────────────────────────────
  hypotheses: [
    { id: 'choix-u', erreurId: 'maths.integrales.ipp-choix-u', libelle: 'tu as peut-être choisi u et v′ à l’envers : la nouvelle intégrale devient alors plus compliquée que celle de départ', sondes: ['s-choix'], explication: 'x-choix', transferts: ['t-choix-2', 't-ln'] },
    { id: 'crochet-borne', erreurId: 'maths.integrales.ipp-crochet-une-borne', libelle: 'tu as peut-être calculé le crochet à la borne du haut seulement, sans retrancher sa valeur à la borne du bas', sondes: ['s-crochet'], explication: 'x-crochet', transferts: ['t-crochet-2'] },
    { id: 'signe', erreurId: 'maths.integrales.ipp-signe', libelle: 'tu as peut-être oublié ou mal distribué le signe moins devant la nouvelle intégrale', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-ln', 't-double'] },
    { id: 'primitive-v', erreurId: 'maths.integrales.ipp-v-derivee', libelle: 'tu as peut-être obtenu v en dérivant v′, au lieu d’en prendre une primitive', sondes: ['s-primitive'], explication: 'x-primitive', transferts: ['t-sin', 't-exp-neg'] },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal.
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['t-methode-2'] },
      enonce: r`Quelle fonction a pour dérivée $e^x + x\,e^x$ ?`,
      format: { kind: 'choix', choix: [r`$x\,e^x$`, r`$e^x$`, r`$\dfrac{x^2}{2}\,e^x$`, r`$(x + 1)\,e^x$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'relier-derivee-produit', contexte: 'x-exp' } },
      retourJuste: r`Oui : $(x\,e^x)' = 1 \times e^x + x \times e^x$. C’est la dérivée d’un produit, l’idée de toute la séance.`,
      retourFaux: r`Avec $(u\,v)' = u'\,v + u\,v'$, $u = x$ et $v = e^x$ : $(x\,e^x)' = e^x + x\,e^x$. La réponse est $x\,e^x$. ($(x + 1)\,e^x$ a pour dérivée $(x + 2)\,e^x$.)`,
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['t-roles'] },
      enonce: r`Complète la formule : $\int_a^b u\,v'\,dx = \;\ldots$`,
      format: {
        kind: 'choix',
        choix: [
          r`$\left[u\,v\right]_a^b - \int_a^b u'\,v\,dx$`,
          r`$\left[u\,v\right]_a^b + \int_a^b u'\,v\,dx$`,
          r`$\left[u\,v\right]_a^b - \int_a^b u'\,v'\,dx$`,
          r`$u'(b)\,v(b) - \int_a^b u'\,v\,dx$`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-formule', contexte: 'avec-bornes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis un + : la formule a un signe MOINS devant la nouvelle intégrale.' },
        { si: { choix: 2 }, texte: 'Dans la nouvelle intégrale, on a u′ × v (v est une primitive de v′), pas u′ × v′.' },
        { si: { choix: 3 }, texte: 'Le crochet est [u v] aux deux bornes, pas u′(b)v(b).' },
      ],
      retourJuste: r`Oui : on dérive $u$, on intègre $v'$, et un signe moins précède la nouvelle intégrale.`,
      retourFaux: r`La formule vient de $(u\,v)' = u'\,v + u\,v'$ : $\int_a^b u\,v' = \left[u\,v\right]_a^b - \int_a^b u'\,v$. Le crochet porte sur $u\,v$ aux deux bornes, et un MOINS précède la nouvelle intégrale.`,
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['t-choix-2'] },
      enonce: 'Laquelle de ces intégrales se calcule par une intégration par parties ?',
      format: {
        kind: 'choix',
        choix: [r`$\int_0^{\pi} x\cos x\,dx$`, r`$\int_0^1 2x\cos(x^2)\,dx$`, r`$\int_0^1 (x^2 + 1)\,dx$`, r`$\int_0^{\pi} \cos x\,dx$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'polynome-trigo' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '2x cos(x²) est de la forme u′ cos u : primitive directe sin(x²), pas besoin de parties.' },
        { si: { choix: 2 }, texte: 'x² + 1 est un polynôme : primitive directe.' },
        { si: { choix: 3 }, texte: 'cos x a une primitive directe, sin x.' },
      ],
      retourJuste: r`Oui : $x\cos x$ est le produit d’un polynôme et d’un cosinus, sans primitive directe. Les autres ont une primitive immédiate.`,
      retourFaux: r`$x\cos x$ est un produit sans primitive directe : c’est le cas de l’intégration par parties. $2x\cos(x^2)$ est de la forme $u'\cos u$, de primitive $\sin(x^2)$ ; les deux autres sont immédiates.`,
    },
    {
      id: 'q-choix-u',
      accompagnement: { nouveauxCas: ['t-methode-2', 't-choix-2'] },
      enonce: r`Pour calculer $\int_1^e x\ln x\,dx$ par parties, quel choix faut-il faire ?`,
      format: {
        kind: 'choix',
        choix: [r`$u = \ln x$ et $v' = x$`, r`$u = x$ et $v' = \ln x$`, 'Les deux choix mènent aussi facilement au résultat', 'On ne peut pas intégrer ce produit par parties'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-u', contexte: 'x-ln' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['choix-u'] }, { si: { choix: 2 }, hypotheses: ['choix-u'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec v′ = ln x, il faudrait une primitive de ln x, qu’on n’a pas encore. Bloqué.' },
        { si: { choix: 2 }, texte: 'Un choix bloque (pas de primitive de ln x) : ils ne sont pas équivalents.' },
        { si: { choix: 3 }, texte: 'On peut : u = ln x se simplifie en 1/x.' },
      ],
      retourJuste: r`Oui : $\ln x$ se simplifie en $\dfrac{1}{x}$, et $u'\,v = \dfrac{1}{x} \times \dfrac{x^2}{2} = \dfrac{x}{2}$ est simple.`,
      retourFaux: r`Avec $v' = \ln x$, il faudrait une primitive de $\ln x$, qu’on n’a pas encore. Avec $u = \ln x$ et $v' = x$ : $u'\,v = \dfrac{x}{2}$, très simple. $\ln x$ se met toujours en $u$.`,
    },
    {
      id: 'q-calcul-1',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-sin'] },
      enonce: r`Calcule $\int_0^{\pi} x\sin x\,dx$ (valeur exacte ; touche $\pi$ du clavier).`,
      format: { kind: 'expression', attendu: 'pi' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-sin' } },
      aide: r`$u = x$ et $v' = \sin x$. Une primitive de $\sin x$ est $-\cos x$.`,
      diagnostics: [{ si: { valeur: '-pi' }, hypotheses: ['primitive-v'] }],
      retourJuste: r`Oui : $\left[-x\cos x\right]_0^{\pi} + \int_0^{\pi} \cos x\,dx = \pi + 0 = \pi$.`,
      retourFaux: r`$u = x$, $v = -\cos x$. $\left[-x\cos x\right]_0^{\pi} = -\pi\cos\pi - 0 = \pi$. Puis $-\int_0^{\pi} (-\cos x)\,dx = \left[\sin x\right]_0^{\pi} = 0$. Total : $\pi$.`,
    },
    {
      id: 'q-etape',
      contexte: 'c-etape',
      accompagnement: { nouveauxCas: ['t-crochet-2'] },
      enonce: 'Ce calcul est faux. À quelle étape se trouve la première erreur ?',
      format: { kind: 'choix', choix: ['Étape 2', 'Étape 1', 'Étape 3', 'Étape 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reprendre-etape', contexte: 'signe-x-exp' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['signe'] }, { si: { choix: 3 }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : la formule demande « $-\int_0^1 e^x\,dx$ ». Avec le bon signe : $I = e - (e - 1) = 1$.`,
      retourFaux: r`L’étape 2 écrit « $+$ » devant la nouvelle intégrale ; la formule demande « $-$ ». Les étapes 3 et 4 calculent correctement… à partir d’une ligne fausse. Le bon résultat est $I = e - (e - 1) = 1$.`,
    },
    {
      id: 'q-crochet',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['t-crochet-2'] },
      enonce: r`Que vaut le crochet $\left[x\,e^x\right]_1^2$ ? (valeur exacte)`,
      format: { kind: 'expression', attendu: '2e^2-e' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-crochet', contexte: 'x-exp-1-2' } },
      aide: r`$\left[F(x)\right]_1^2 = F(2) - F(1)$.`,
      diagnostics: [{ si: { valeur: '2e^2' }, hypotheses: ['crochet-borne'] }],
      retourJuste: r`Oui : $2e^2 - 1 \times e = 2e^2 - e$.`,
      retourFaux: r`$\left[x\,e^x\right]_1^2 = 2e^2 - 1 \times e^1 = 2e^2 - e$. Un crochet est la valeur en haut MOINS la valeur en bas.`,
    },
    {
      id: 'q-fin',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-ln'] },
      enonce: r`Termine le calcul : que vaut $L$ ? (valeur exacte)`,
      format: { kind: 'expression', attendu: 'e^2' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-exp-1-2' } },
      aide: r`$\int_1^2 e^x\,dx = e^2 - e$. N’oublie pas le signe moins devant.`,
      diagnostics: [{ si: { valeur: '3e^2-2e' }, hypotheses: ['signe'] }, { si: { valeur: 'e^2+e' }, hypotheses: ['crochet-borne'] }],
      retourJuste: r`Oui : $L = (2e^2 - e) - (e^2 - e) = e^2$.`,
      retourFaux: r`$L = (2e^2 - e) - \int_1^2 e^x\,dx$, soit $L = (2e^2 - e) - (e^2 - e) = e^2$. La parenthèse garde le moins sur toute la nouvelle intégrale.`,
    },
    {
      id: 'q-calcul-2',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-ln'] },
      enonce: r`Calcule $\int_1^e x\ln x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '(e^2+1)/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-ln' } },
      aide: r`$u = \ln x$, $v' = x$ ; donc $u' = \dfrac{1}{x}$ et $v = \dfrac{x^2}{2}$.`,
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['primitive-v'] }, { si: { valeur: '(3e^2-1)/4' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $\left[\dfrac{x^2}{2}\ln x\right]_1^e - \int_1^e \dfrac{x}{2}\,dx$, soit $\dfrac{e^2}{2} - \dfrac{e^2 - 1}{4} = \dfrac{e^2 + 1}{4}$.`,
      retourFaux: r`Crochet : $\dfrac{e^2}{2}\ln e - \dfrac{1}{2}\ln 1 = \dfrac{e^2}{2}$. Nouvelle intégrale : $\int_1^e \dfrac{x}{2}\,dx = \dfrac{e^2 - 1}{4}$. Résultat : $\dfrac{e^2}{2} - \dfrac{e^2 - 1}{4} = \dfrac{e^2 + 1}{4}$.`,
    },
    {
      id: 'q-primitive',
      accompagnement: { nouveauxCas: ['t-double', 't-primitive-2'] },
      enonce: r`Donne une primitive de $f(x) = x\,e^x$ sur $\mathbb{R}$.`,
      format: { kind: 'expression', attendu: '(x-1)e^x', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive-par-parties', contexte: 'x-exp' } },
      aide: r`$u = x$, $v' = e^x$ : une primitive est $x\,e^x$ moins une primitive de $e^x$.`,
      diagnostics: [{ si: { valeur: '(x+1)e^x' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $x\,e^x - e^x = (x - 1)\,e^x$. Contrôle : la dérivée de $(x - 1)\,e^x$ est $e^x + (x - 1)\,e^x = x\,e^x$.`,
      retourFaux: r`$x\,e^x$ moins une primitive de $e^x$ : $x\,e^x - e^x = (x - 1)\,e^x$. Contrôle en dérivant : $e^x + (x - 1)\,e^x = x\,e^x$. Toute fonction $(x - 1)\,e^x + C$ convient aussi.`,
    },

    // Variantes (2ᵉ passage, un autre jour).
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['t-methode-2'] },
      enonce: r`Quelle fonction a pour dérivée $\sin x + x\cos x$ ?`,
      format: { kind: 'choix', choix: [r`$x\sin x$`, r`$x\cos x$`, r`$-\cos x$`, r`$\dfrac{x^2}{2}\sin x$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'relier-derivee-produit', contexte: 'x-sin' } },
      retourJuste: r`Oui : $(x\sin x)' = 1 \times \sin x + x \times \cos x$.`,
      retourFaux: r`Avec $u = x$ et $v = \sin x$ : $(x\sin x)' = \sin x + x\cos x$. ($x\cos x$ a pour dérivée $\cos x - x\sin x$.)`,
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['t-roles'] },
      enonce: r`Sans bornes : si $u$ et $v$ sont dérivables à dérivées continues, une primitive de $u\,v'$ est…`,
      format: {
        kind: 'choix',
        choix: [r`$u\,v$ moins une primitive de $u'\,v$`, r`$u\,v$ plus une primitive de $u'\,v$`, r`$u'\,v$ moins une primitive de $u\,v'$`, r`une primitive de $u$ fois une primitive de $v'$`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-formule', contexte: 'sans-bornes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : c’est la même formule que pour les intégrales, sans les bornes.`,
      retourFaux: r`De $(u\,v)' = u'\,v + u\,v'$ on tire $u\,v' = (u\,v)' - u'\,v$ : une primitive de $u\,v'$ est $u\,v$ MOINS une primitive de $u'\,v$. Il n’existe pas de « primitive d’un produit = produit des primitives ».`,
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['t-choix-2'] },
      enonce: 'Laquelle de ces intégrales demande une intégration par parties ?',
      format: {
        kind: 'choix',
        choix: [r`$\int_1^e x^2\ln x\,dx$`, r`$\int_1^e \dfrac{\ln x}{x}\,dx$`, r`$\int_0^1 e^{3x}\,dx$`, r`$\int_0^1 (x^3 + x)\,dx$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'polynome-ln' } },
      retourJuste: r`Oui : $x^2\ln x$ est un produit sans primitive directe. $\dfrac{\ln x}{x}$ est de la forme $u'\,u$, de primitive $\dfrac{(\ln x)^2}{2}$.`,
      retourFaux: r`$x^2\ln x$ est un produit sans primitive directe : intégration par parties, avec $u = \ln x$. $\dfrac{\ln x}{x} = \dfrac{1}{x} \times \ln x$ est de la forme $u'\,u$, de primitive $\dfrac{(\ln x)^2}{2}$ : inutile d’intégrer par parties.`,
    },
    {
      id: 'v-choix-u',
      accompagnement: { nouveauxCas: ['t-methode-2', 't-choix-2'] },
      enonce: r`Pour calculer $\int_0^{\pi} (x + 1)\cos x\,dx$ par parties, quel choix faut-il faire ?`,
      format: {
        kind: 'choix',
        choix: [r`$u = x + 1$ et $v' = \cos x$`, r`$u = \cos x$ et $v' = x + 1$`, 'Les deux choix mènent aussi facilement au résultat', 'On ne peut pas intégrer ce produit par parties'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-u', contexte: 'affine-cos' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['choix-u'] }, { si: { choix: 2 }, hypotheses: ['choix-u'] }],
      retourJuste: r`Oui : $x + 1$ devient $1$ en la dérivant, et $u'\,v = \sin x$ est immédiat.`,
      retourFaux: r`Avec $u = \cos x$ et $v' = x + 1$, on obtient $u'\,v = -\sin x \times \left(\dfrac{x^2}{2} + x\right)$ : plus compliqué. Avec $u = x + 1$ : $u'\,v = \sin x$. Le polynôme se met en $u$.`,
    },
    {
      id: 'v-calcul-1',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-sin'] },
      enonce: r`Calcule $\int_0^{\pi} x\cos x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-cos' } },
      aide: r`$u = x$ et $v' = \cos x$, donc $v = \sin x$.`,
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['primitive-v', 'signe'] }],
      retourJuste: r`Oui : $\left[x\sin x\right]_0^{\pi} - \int_0^{\pi} \sin x\,dx = 0 - 2 = -2$.`,
      retourFaux: r`$v = \sin x$. Le crochet $\left[x\sin x\right]_0^{\pi}$ vaut $0$. Puis $-\int_0^{\pi}\sin x\,dx = -\left[-\cos x\right]_0^{\pi} = -2$. Total : $-2$.`,
    },
    {
      id: 'v-etape',
      contexte: 'c-etape-2',
      accompagnement: { nouveauxCas: ['t-crochet-2'] },
      enonce: 'Ce calcul est faux. À quelle étape se trouve la première erreur ?',
      format: { kind: 'choix', choix: ['Étape 2', 'Étape 1', 'Étape 3', 'Étape 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reprendre-etape', contexte: 'primitive-exp-2x' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['primitive-v'] }, { si: { choix: 3 }, hypotheses: ['primitive-v'] }],
      retourJuste: r`Oui : $2e^{2x}$ est la DÉRIVÉE de $e^{2x}$. Une primitive est $v = \dfrac{1}{2}e^{2x}$.`,
      retourFaux: r`À l’étape 2, $v = 2e^{2x}$ a été obtenue en dérivant $e^{2x}$. Il faut une primitive : $v = \dfrac{1}{2}e^{2x}$ (contrôle : sa dérivée est $e^{2x}$). On trouve alors $I = \dfrac{e^2 + 1}{4}$.`,
    },
    {
      id: 'v-crochet',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['t-crochet-2'] },
      enonce: r`Que vaut le crochet $\left[x\,e^x\right]_1^3$ ? (valeur exacte)`,
      format: { kind: 'expression', attendu: '3e^3-e' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-crochet', contexte: 'x-exp-1-3' } },
      diagnostics: [{ si: { valeur: '3e^3' }, hypotheses: ['crochet-borne'] }],
      retourJuste: r`Oui : $3e^3 - 1 \times e = 3e^3 - e$.`,
      retourFaux: r`$\left[x\,e^x\right]_1^3 = 3e^3 - 1 \times e^1 = 3e^3 - e$ : la valeur en haut moins la valeur en bas.`,
    },
    {
      id: 'v-fin',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-ln'] },
      enonce: r`Termine le calcul : que vaut $M$ ? (valeur exacte)`,
      format: { kind: 'expression', attendu: '2e^3' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-exp-1-3' } },
      diagnostics: [{ si: { valeur: '4e^3-2e' }, hypotheses: ['signe'] }, { si: { valeur: '2e^3+e' }, hypotheses: ['crochet-borne'] }],
      retourJuste: r`Oui : $M = (3e^3 - e) - (e^3 - e) = 2e^3$.`,
      retourFaux: r`$M = (3e^3 - e) - \int_1^3 e^x\,dx$, soit $M = (3e^3 - e) - (e^3 - e) = 2e^3$.`,
    },
    {
      id: 'v-calcul-2',
      accompagnement: { nouveauxCas: ['t-primitive-2', 't-ln'] },
      enonce: r`Calcule $\int_1^e x^2\ln x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '(2e^3+1)/9' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x2-ln' } },
      aide: r`$u = \ln x$, $v' = x^2$ ; donc $u' = \dfrac{1}{x}$ et $v = \dfrac{x^3}{3}$.`,
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['primitive-v'] }, { si: { valeur: '(4e^3-1)/9' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $\dfrac{e^3}{3} - \int_1^e \dfrac{x^2}{3}\,dx$, soit $\dfrac{e^3}{3} - \dfrac{e^3 - 1}{9} = \dfrac{2e^3 + 1}{9}$.`,
      retourFaux: r`Crochet : $\left[\dfrac{x^3}{3}\ln x\right]_1^e = \dfrac{e^3}{3}$. Nouvelle intégrale : $\int_1^e \dfrac{x^2}{3}\,dx = \dfrac{e^3 - 1}{9}$. Résultat : $\dfrac{2e^3 + 1}{9}$.`,
    },
    {
      id: 'v-primitive',
      accompagnement: { nouveauxCas: ['t-double', 't-primitive-2'] },
      enonce: r`Donne une primitive de $f(x) = x\cos x$ sur $\mathbb{R}$.`,
      format: { kind: 'expression', attendu: 'x sin(x)+cos(x)', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive-par-parties', contexte: 'x-cos' } },
      diagnostics: [{ si: { valeur: 'x sin(x)-cos(x)' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $x\sin x - (-\cos x) = x\sin x + \cos x$. Contrôle : sa dérivée est $x\cos x$.`,
      retourFaux: r`$u = x$, $v = \sin x$ : $x\sin x$ moins une primitive de $\sin x$, soit $x\sin x - (-\cos x) = x\sin x + \cos x$. Contrôle : $\sin x + x\cos x - \sin x = x\cos x$.`,
    },

    // Nouveaux cas et transferts (évalués, hors du parcours).
    {
      id: 't-roles',
      enonce: r`Dans une intégration par parties de $\int_a^b u\,v'\,dx$, que fait-on de chacune des deux fonctions ?`,
      format: {
        kind: 'choix',
        choix: [r`On dérive $u$ et on prend une primitive de $v'$`, r`On prend une primitive de $u$ et on dérive $v'$`, r`On dérive les deux`, r`On prend une primitive des deux`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-roles', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['primitive-v'] }],
      retourJuste: r`Exact : $u$ devient $u'$, et $v'$ devient $v$, une primitive.`,
      retourFaux: r`On dérive $u$ (elle doit se simplifier) et on prend une PRIMITIVE de $v'$. Dériver $v'$ est l’erreur la plus fréquente.`,
    },
    {
      id: 't-methode-2',
      enonce: 'Laquelle de ces intégrales se calcule directement, SANS intégration par parties ?',
      format: { kind: 'choix', choix: [r`$\int_0^1 2x\,e^{x^2}\,dx$`, r`$\int_0^1 x\,e^x\,dx$`, r`$\int_1^e x\ln x\,dx$`, r`$\int_0^{\pi} x\sin x\,dx$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'forme-u-prime' } },
      retourJuste: r`Oui : $2x\,e^{x^2}$ est de la forme $u'\,e^u$, de primitive $e^{x^2}$. L’intégrale vaut $e - 1$.`,
      retourFaux: r`$2x\,e^{x^2}$ est la dérivée de $e^{x^2}$ : on l’intègre directement ($e - 1$). Les trois autres sont des produits sans primitive directe : on les intègre par parties.`,
    },
    {
      id: 't-choix-2',
      enonce: r`Pour calculer $\int_0^1 x^2\,e^x\,dx$ par parties, quel premier choix faut-il faire ?`,
      format: { kind: 'choix', choix: [r`$u = x^2$ et $v' = e^x$`, r`$u = e^x$ et $v' = x^2$`, r`$u = x$ et $v' = x\,e^x$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-u', contexte: 'x2-exp' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['choix-u'] }],
      retourJuste: r`Oui : $x^2$ devient $2x$, puis une 2ᵉ intégration par parties le fait disparaître.`,
      retourFaux: r`Avec $v' = x^2$, $v = \dfrac{x^3}{3}$ : le degré augmente. Avec $u = x^2$, il baisse à chaque intégration par parties : on en fait deux. Le troisième choix demande une primitive de $x\,e^x$, qu’on n’a pas encore.`,
    },
    {
      id: 't-sin',
      enonce: r`Calcule $\int_0^{\pi/2} x\sin x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-sin-demi-periode' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['primitive-v'] }],
      retourJuste: r`Oui : $\left[-x\cos x\right]_0^{\pi/2} + \int_0^{\pi/2} \cos x\,dx = 0 + 1 = 1$.`,
      retourFaux: r`$v = -\cos x$ (et non $\cos x$). Crochet : $\left[-x\cos x\right]_0^{\pi/2} = 0$. Puis $+\int_0^{\pi/2}\cos x\,dx = 1$. Total : $1$.`,
    },
    {
      id: 't-exp-neg',
      enonce: r`Calcule $\int_0^1 x\,e^{-x}\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '1-2/e' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'x-exp-negative' } },
      diagnostics: [{ si: { valeur: '2/e-1' }, hypotheses: ['primitive-v'] }],
      retourJuste: r`Oui : $\left[-x\,e^{-x}\right]_0^1 + \int_0^1 e^{-x}\,dx$, soit $-\dfrac{1}{e} + 1 - \dfrac{1}{e} = 1 - \dfrac{2}{e}$.`,
      retourFaux: r`Une primitive de $e^{-x}$ est $-e^{-x}$. Crochet : $\left[-x\,e^{-x}\right]_0^1 = -\dfrac{1}{e}$. Puis $+\int_0^1 e^{-x}\,dx = 1 - \dfrac{1}{e}$. Total : $1 - \dfrac{2}{e}$.`,
    },
    {
      id: 't-ln',
      enonce: r`Calcule $\int_1^{e^2} \ln x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: 'e^2+1' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'ln-jusqu-a-e2' } },
      aide: r`Écris $\ln x = \ln x \times 1$ : $u = \ln x$, $v' = 1$.`,
      diagnostics: [{ si: { valeur: '3e^2-1' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $\left[x\ln x\right]_1^{e^2} - \int_1^{e^2} 1\,dx$, soit $2e^2 - (e^2 - 1) = e^2 + 1$.`,
      retourFaux: r`Crochet : $e^2\ln(e^2) - 1\ln 1 = 2e^2$. Nouvelle intégrale : $\int_1^{e^2} 1\,dx = e^2 - 1$, précédée d’un MOINS. Total : $2e^2 - (e^2 - 1) = e^2 + 1$.`,
    },
    {
      id: 't-double',
      enonce: r`Calcule $\int_0^1 x^2\,e^x\,dx$ (valeur exacte). Tu peux utiliser $\int_0^1 x\,e^x\,dx = 1$.`,
      format: { kind: 'expression', attendu: 'e-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'deux-integrations' } },
      diagnostics: [{ si: { valeur: 'e+2' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $\left[x^2\,e^x\right]_0^1 - 2\int_0^1 x\,e^x\,dx = e - 2$.`,
      retourFaux: r`$u = x^2$, $v' = e^x$ : $\left[x^2\,e^x\right]_0^1 - \int_0^1 2x\,e^x\,dx$, soit $e - 2 \times 1 = e - 2$.`,
    },
    {
      id: 't-crochet-2',
      enonce: r`Calcule $\int_{\pi/2}^{\pi} x\cos x\,dx$ (valeur exacte).`,
      format: { kind: 'expression', attendu: '-pi/2-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'mener-calcul', contexte: 'bornes-non-nulles' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['crochet-borne'] }],
      retourJuste: r`Oui : $\left[x\sin x\right]_{\pi/2}^{\pi} - \int_{\pi/2}^{\pi}\sin x\,dx = -\dfrac{\pi}{2} - 1$.`,
      retourFaux: r`Crochet : $\pi\sin\pi - \dfrac{\pi}{2}\sin\dfrac{\pi}{2} = -\dfrac{\pi}{2}$ (la borne du bas compte). Puis $\int_{\pi/2}^{\pi}\sin x\,dx = 1$. Total : $-\dfrac{\pi}{2} - 1$.`,
    },
    {
      id: 't-primitive-2',
      enonce: r`Donne une primitive de $\ln x$ sur $]0 ; +\infty[$.`,
      format: { kind: 'expression', attendu: 'x ln(x)-x', aUneConstantePres: true, domaine: [0.2, 6] },
      evaluation: { niveau: 'application', situation: { capacite: 'primitive-par-parties', contexte: 'ln' } },
      diagnostics: [{ si: { valeur: 'x ln(x)+x' }, hypotheses: ['signe'] }],
      retourJuste: r`Oui : $x\ln x - x$. Contrôle : $(x\ln x - x)' = \ln x + 1 - 1 = \ln x$.`,
      retourFaux: r`$u = \ln x$, $v' = 1$ : $x\ln x$ moins une primitive de $\dfrac{1}{x} \times x = 1$, soit $x\ln x - x$. Contrôle en dérivant : $\ln x$.`,
    },

    // Sondes (jamais des preuves).
    {
      id: 's-choix',
      enonce: r`Pour $\int x\,e^x\,dx$, on pose $u = e^x$ et $v' = x$. La nouvelle intégrale est $\int \dfrac{x^2}{2}\,e^x\,dx$. Ce choix est-il bon ?`,
      format: { kind: 'choix', choix: ['Non : la nouvelle intégrale est plus compliquée', 'Oui : il suffit de recommencer', 'Oui : u et v′ se choisissent au hasard'], bonne: 0 },
      sonde: { hypothese: 'choix-u', pour: [{ choix: 1 }, { choix: 2 }] },
      retourJuste: r`Exact : le polynôme a gagné un degré. Il fallait $u = x$.`,
      retourFaux: r`Recommencer ferait encore monter le degré. Le bon choix est $u = x$, qui devient $1$ en dérivant.`,
    },
    {
      id: 's-crochet',
      enonce: r`Que vaut $\left[x^2\right]_1^3$ ?`,
      format: { kind: 'choix', choix: [r`$8$`, r`$9$`, r`$10$`], bonne: 0 },
      sonde: { hypothese: 'crochet-borne', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : $3^2 - 1^2 = 8$.`,
      retourFaux: r`$\left[x^2\right]_1^3 = 3^2 - 1^2 = 8$ : la valeur en haut moins la valeur en bas.`,
    },
    {
      id: 's-signe',
      enonce: r`Dans la formule d’intégration par parties, quel signe relie le crochet $\left[u\,v\right]_a^b$ et la nouvelle intégrale $\int_a^b u'\,v\,dx$ ?`,
      format: { kind: 'choix', choix: [r`$-$`, r`$+$`, r`$\times$`], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : un signe moins.`,
      retourFaux: r`C’est un signe moins : il vient de $u\,v' = (u\,v)' - u'\,v$.`,
    },
    {
      id: 's-primitive',
      enonce: r`Si $v'(x) = \sin x$, quelle fonction peut-on prendre pour $v$ ?`,
      format: { kind: 'choix', choix: [r`$-\cos x$`, r`$\cos x$`, r`$-\sin x$`], bonne: 0 },
      sonde: { hypothese: 'primitive-v', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : $(-\cos x)' = \sin x$.`,
      retourFaux: r`$\cos x$ est la DÉRIVÉE de $\sin x$. Il faut une primitive : $-\cos x$, car $(-\cos x)' = \sin x$.`,
    },
  ],
};
