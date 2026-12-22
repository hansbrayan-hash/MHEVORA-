import type { Figure } from '@/math/figure';
import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE M1-2 — Terminale C, Mathématiques, Dérivabilité : le nombre dérivé.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Ce n'est PAS une suite de calculs de dérivées : on construit le sens avant la
 * technique, puis on l'utilise.
 *   découverte (vitesse moyenne → vitesse à un instant) → taux de variation → sécante → tangente → définition (limite
 *   du taux) → calcul par la définition → lecture graphique → équation de la tangente → dérivabilité (contre-exemple
 *   |x|) → application (mouvement) → nouveau cas autonome (fonction inverse).
 *
 * Les formules de dérivation (dérivées usuelles, règles) relèvent d'autres sous-chapitres : ici, tout nombre dérivé
 * se calcule par la définition, ou se lit sur une figure, ou est donné.
 *
 * Toutes les valeurs ont été vérifiées par calcul (voir src/tutor/derive.test.ts, qui recalcule chaque réponse par la
 * définition). Identifiants stables : ils sont enregistrés dans le journal des élèves.
 */

const r = String.raw;

const PARABOLE_SECANTE: Figure = {
  description: 'Courbe de la fonction carré. Le point A a pour abscisse 1, le point M pour abscisse 2. La droite (AM) est une sécante ; la tangente en A est en pointillé.',
  cadre: { x: [-1, 3], y: [-1, 6] },
  axes: true,
  elements: [
    { k: 'courbe', f: 'x^2' },
    { k: 'droite', par: [1, 1], vers: [2, 4], ton: 'second', nom: '(AM)' },
    { k: 'droite', par: [1, 1], vers: [2, 3], pointille: true, ton: 'accent', nom: 'T' },
    { k: 'point', en: [1, 1], nom: 'A' },
    { k: 'point', en: [2, 4], nom: 'M' },
  ],
};

const COURBE_TANGENTE: Figure = {
  description: 'Courbe d’une fonction f et sa tangente au point A d’abscisse 1. La tangente passe par A(1 ; 3) et par le point B(3 ; 7).',
  cadre: { x: [-1, 4], y: [0, 9] },
  axes: true,
  grille: true,
  elements: [
    { k: 'courbe', f: 'x^2+2' },
    { k: 'droite', par: [1, 3], vers: [3, 7], ton: 'accent' },
    { k: 'point', en: [1, 3], nom: 'A' },
    { k: 'point', en: [3, 7], nom: 'B' },
  ],
};

const COURBE_TANGENTE_DESCENDANTE: Figure = {
  description: 'Courbe d’une fonction f et sa tangente au point A d’abscisse 1. La tangente passe par A(1 ; 3) et par le point B(2 ; 1).',
  cadre: { x: [-1, 3], y: [-1, 5] },
  axes: true,
  grille: true,
  elements: [
    { k: 'courbe', f: '4-x^2' },
    { k: 'droite', par: [1, 3], vers: [2, 1], ton: 'accent' },
    { k: 'point', en: [1, 3], nom: 'A' },
    { k: 'point', en: [2, 1], nom: 'B' },
  ],
};

const VALEUR_ABSOLUE: Figure = {
  description: 'Courbe de la fonction valeur absolue : deux demi-droites qui se rejoignent en un coin à l’origine.',
  cadre: { x: [-3, 3], y: [-1, 3] },
  axes: true,
  orthonorme: true,
  elements: [{ k: 'courbe', f: 'abs(x)' }, { k: 'point', en: [0, 0], nom: 'O' }],
};

export const SEANCE_MATHS_DERIVATION_NOMBRE_DERIVE: Seance = {
  id: 'seance-maths-derivation-nombre-derive',
  titre: 'Le nombre dérivé',
  objectif: 'Comprendre le nombre dérivé comme limite d’un taux de variation et comme pente d’une tangente, le calculer par la définition, et s’en servir (tangente, vitesse).',
  subjectId: 'maths',
  chapterId: 'derivation',
  notions: ['derivee', 'tangente'],
  competencyId: 'maths.derivation.nombre-derive',
  sousChapitre: 'maths/derivation/nombre-derive',
  review: 'pending',
  variantes: {
    'q-taux': ['v-taux'],
    'q-secante': ['v-secante'],
    'q-definition': ['v-definition'],
    'q-simplifier': ['v-simplifier'],
    'q-limite': ['v-limite'],
    'q-lecture': ['v-lecture'],
    'q-tangente': ['v-tangente'],
    'q-derivabilite': ['v-derivabilite'],
    'q-vitesse': ['v-vitesse'],
    'q-inverse': ['v-inverse'],
  },
  limite: 'Cette séance vérifie que tu comprends le nombre dérivé et que tu sais le calculer et l’utiliser. Elle ne remplace pas une rédaction complète : écris tes calculs de limite sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-decouverte' },
    { kind: 'question', id: 'q-taux' },
    { kind: 'explication', id: 'e-secante' },
    { kind: 'question', id: 'q-secante' },
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-simplifier' },
    { kind: 'question', id: 'q-limite' },
    { kind: 'question', id: 'q-lecture' },
    { kind: 'explication', id: 'e-tangente' },
    { kind: 'question', id: 'q-tangente' },
    { kind: 'explication', id: 'e-derivabilite' },
    { kind: 'question', id: 'q-derivabilite' },
    { kind: 'question', id: 'q-vitesse' },
    { kind: 'question', id: 'q-inverse' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  // ─── Énoncés partagés ────────────────────────────────────────────────────────
  contextes: [
    {
      id: 'c-definition',
      titre: 'Calcul par la définition',
      texte: r`Soit $f(x) = x^2 + x$ et $a = 2$.

Pour $h \neq 0$, on calcule le taux de variation de $f$ entre $2$ et $2 + h$ :

$\dfrac{f(2+h) - f(2)}{h}$`,
    },
    {
      id: 'c-vitesse',
      titre: 'Un mobile sur une droite',
      texte: r`Un mobile se déplace sur une droite. Sa position à l’instant $t$ (en secondes) est $x(t) = 2t^2$ (en mètres).`,
    },
    {
      id: 'c-definition-cube',
      titre: 'Calcul par la définition',
      texte: r`Soit $g(x) = x^3$ et $a = 1$. On rappelle que $(1+h)^3 = 1 + 3h + 3h^2 + h^3$.

Pour $h \neq 0$, on calcule $\dfrac{g(1+h) - g(1)}{h}$.`,
    },
    {
      id: 'c-reservoir',
      titre: 'Un réservoir qui se vide',
      texte: r`Le volume d’eau d’un réservoir, en litres, est $V(t) = 100 - t^2$, où $t$ est le temps en minutes ($0 \leq t \leq 10$).`,
    },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-decouverte',
      titre: 'Vitesse moyenne, vitesse à un instant',
      approches: [
        {
          titre: 'Une bille qui tombe',
          texte: r`Une bille lâchée sans vitesse parcourt environ $d(t) = 5t^2$ mètres en $t$ secondes.

Entre $t = 1$ et $t = 3$, elle parcourt $45 - 5 = 40$ m en $2$ s : sa vitesse moyenne est $\dfrac{40}{2} = 20$ m/s.

Mais à l’instant $t = 1$, va-t-elle à 20 m/s ? Prenons des intervalles de plus en plus courts. Entre $1$ et $1,1$ : $\dfrac{6,05 - 5}{0,1} = 10,5$ m/s. Entre $1$ et $1,01$ : $10,05$ m/s. Les vitesses moyennes s’approchent de $10$ m/s : c’est la vitesse à l’instant $t = 1$.`,
        },
        {
          titre: 'Le taux de variation',
          texte: r`Pour une fonction $f$ et deux nombres $a \neq b$, le taux de variation de $f$ entre $a$ et $b$ est :

$\dfrac{f(b) - f(a)}{b - a}$

C’est la variation de $f$ divisée par la variation de $x$. Pour la bille, c’est une vitesse moyenne : des mètres divisés par des secondes.

Ne pas diviser par $b - a$, c’est donner seulement la variation de $f$ (40 m), pas un taux (20 m/s).`,
        },
      ],
      exemple: {
        enonce: r`Taux de variation de $f(x) = 3x^2$ entre $1$ et $2$.`,
        etapes: [r`$f(2) = 12$ et $f(1) = 3$.`, r`Variation de $f$ : $12 - 3 = 9$. Variation de $x$ : $2 - 1 = 1$.`, r`Taux : $\dfrac{9}{1} = 9$.`],
      },
    },
    {
      id: 'e-secante',
      titre: 'De la sécante à la tangente',
      approches: [
        {
          titre: 'Ce que le taux représente sur la courbe',
          texte: r`Sur la courbe de $f$, prenons $A(a ; f(a))$ et $M(b ; f(b))$. Le taux $\dfrac{f(b) - f(a)}{b - a}$ est le coefficient directeur de la droite $(AM)$, une sécante.

Quand $b$ se rapproche de $a$, le point $M$ glisse vers $A$ le long de la courbe, et la sécante tourne autour de $A$. Elle se rapproche d’une droite limite : la tangente à la courbe en $A$.`,
          figure: PARABOLE_SECANTE,
        },
        {
          titre: 'Moyen et instantané',
          texte: r`Le taux entre $a$ et $b$ est une pente MOYENNE (une vitesse moyenne) : il dépend des deux points.

La pente de la tangente en $A$ ne dépend que de $a$ : c’est une pente INSTANTANÉE (la vitesse à un instant). Les deux sont différentes en général : sur la figure, la sécante $(AM)$ a pour pente $3$, la tangente en $A$ a pour pente $2$.`,
          figure: PARABOLE_SECANTE,
        },
      ],
      exemple: {
        enonce: r`Pente de la sécante entre les points d’abscisses $1$ et $2$ de la courbe de $x^2$.`,
        etapes: [r`$A(1 ; 1)$ et $M(2 ; 4)$.`, r`Pente : $\dfrac{4 - 1}{2 - 1} = 3$.`, r`La tangente en $A$ est moins inclinée : sa pente est $2$.`],
      },
    },
    {
      id: 'e-definition',
      titre: 'La définition du nombre dérivé',
      approches: [
        {
          titre: 'La limite du taux',
          texte: r`On écrit $b = a + h$, avec $h \neq 0$. Le taux devient $\dfrac{f(a+h) - f(a)}{h}$.

Si ce taux a une limite FINIE quand $h$ tend vers $0$, on dit que $f$ est dérivable en $a$. Cette limite est le nombre dérivé de $f$ en $a$, noté $f'(a)$.

C’est la pente de la tangente en $A$, et la vitesse à l’instant $a$ quand $f$ est une position.`,
        },
        {
          titre: 'La méthode de calcul',
          texte: r`1. Calculer $f(a+h)$ en développant.

2. Calculer $f(a+h) - f(a)$ : les termes sans $h$ s’annulent.

3. Diviser par $h$ (on peut, car $h \neq 0$) et simplifier.

4. Faire tendre $h$ vers $0$ dans l’expression simplifiée.

On ne remplace pas $h$ par $0$ avant d’avoir simplifié : on obtiendrait $\dfrac{0}{0}$, qui n’a pas de sens.`,
        },
      ],
      exemple: {
        enonce: r`Nombre dérivé de $f(x) = x^2$ en $a = 3$.`,
        etapes: [
          r`$f(3+h) = 9 + 6h + h^2$.`,
          r`$f(3+h) - f(3) = 6h + h^2$.`,
          r`Pour $h \neq 0$ : $\dfrac{6h + h^2}{h} = 6 + h$.`,
          r`Quand $h$ tend vers $0$, $6 + h$ tend vers $6$.`,
          r`Donc $f$ est dérivable en 3 et $f'(3) = 6$.`,
        ],
      },
    },
    {
      id: 'e-tangente',
      titre: 'L’équation de la tangente',
      approches: [
        {
          titre: 'Une droite, un point, une pente',
          texte: r`La tangente en $A(a ; f(a))$ est la droite qui passe par $A$ et qui a pour coefficient directeur $f'(a)$.

Son équation : $y = f'(a)(x - a) + f(a)$.

Contrôle : pour $x = a$, on trouve $y = f(a)$. La droite passe bien par $A$.`,
        },
        {
          titre: 'Pourquoi « x − a »',
          texte: r`Une droite de pente $m$ qui passe par $(0 ; p)$ s’écrit $y = mx + p$. Mais la tangente passe par le point d’abscisse $a$, pas par le point d’abscisse $0$.

Le terme $(x - a)$ mesure l’écart horizontal à partir de $A$. Écrire $y = f'(a)x + f(a)$ donne une droite de la bonne pente, mais qui ne passe pas par $A$ (sauf si $a = 0$).`,
        },
      ],
      exemple: {
        enonce: r`Tangente en $a = 3$ sachant $f(3) = 9$ et $f'(3) = 6$.`,
        etapes: [r`$y = 6(x - 3) + 9$.`, r`$y = 6x - 18 + 9 = 6x - 9$.`, r`Contrôle en $x = 3$ : $6 \times 3 - 9 = 9 = f(3)$.`],
      },
    },
    {
      id: 'e-derivabilite',
      titre: 'Toutes les fonctions ne sont pas dérivables',
      approches: [
        {
          titre: 'Le coin de la valeur absolue',
          texte: r`Pour $f(x) = |x|$ en $0$, le taux vaut $\dfrac{|h|}{h}$.

Si $h > 0$, il vaut $1$. Si $h < 0$, il vaut $-1$. Il n’a pas de limite quand $h$ tend vers $0$ : $f$ n’est pas dérivable en $0$. La courbe a un coin : pas de tangente unique.

Pourtant, $f$ est continue en $0$ : la courbe ne fait pas de saut.`,
          figure: VALEUR_ABSOLUE,
        },
        {
          titre: 'Continuité et dérivabilité',
          texte: r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.

La réciproque est fausse : une fonction continue peut ne pas être dérivable (un coin, ou une tangente verticale comme $\sqrt{x}$ en $0$).

Pour savoir si $f$ est dérivable en $a$, on étudie la limite du taux, pas la continuité.`,
        },
      ],
      exemple: {
        enonce: r`$f(x) = \sqrt{x}$ est-elle dérivable en $0$ ?`,
        etapes: [r`Pour $h > 0$ : $\dfrac{\sqrt{h} - 0}{h} = \dfrac{1}{\sqrt{h}}$.`, r`Quand $h$ tend vers $0$, $\dfrac{1}{\sqrt{h}}$ tend vers $+\infty$.`, r`Pas de limite finie : $f$ n’est pas dérivable en $0$ (la tangente y est verticale).`],
      },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois visages du nombre dérivé',
          texte: r`Le nombre dérivé $f'(a)$ est :

1. la limite du taux $\dfrac{f(a+h) - f(a)}{h}$ quand $h$ tend vers $0$ ;

2. la pente de la tangente à la courbe au point d’abscisse $a$ ;

3. la vitesse instantanée quand $f$ est une position (plus généralement, la vitesse de variation de $f$ en $a$).`,
        },
        {
          titre: 'Les pièges',
          texte: r`Un taux se divise par la variation de $x$.

Une pente moyenne (sécante) n’est pas une pente instantanée (tangente).

$f(a)$ est une valeur, $f'(a)$ est une pente : ce ne sont pas les mêmes nombres.

Tangente : $y = f'(a)(x - a) + f(a)$, sans oublier $-a$.

Continue ne veut pas dire dérivable.`,
        },
      ],
      exemple: {
        enonce: r`À l’abscisse 2 : $f(2) = 5$ et $f'(2) = 3$. Que lit-on ?`,
        etapes: [r`Le point $A(2 ; 5)$ est sur la courbe.`, r`La tangente en $A$ a pour pente $3$ : $y = 3(x - 2) + 5 = 3x - 1$.`],
      },
    },

    // Explications ciblées (une par hypothèse).
    {
      id: 'x-taux',
      titre: 'Un taux se divise par la variation de x',
      approches: [
        {
          titre: 'Des mètres par seconde',
          texte: r`Une vitesse se donne en m/s : des mètres DIVISÉS par des secondes. De même, un taux de variation est une variation de $f$ divisée par une variation de $x$.

$f(b) - f(a)$ seul n’est qu’une différence : il dit de combien $f$ a changé, pas à quelle « vitesse ».`,
        },
        {
          titre: 'Un contrôle simple',
          texte: r`Pour une fonction affine $f(x) = mx + p$, le taux doit valoir $m$ quels que soient $a$ et $b$.

Avec $f(x) = 2x$ entre $0$ et $5$ : $f(5) - f(0) = 10$, mais le taux est $\dfrac{10}{5} = 2$, la pente de la droite. Sans la division, on ne retrouve pas la pente.`,
        },
      ],
      exemple: {
        enonce: r`Taux de variation de $f(x) = x^2$ entre $2$ et $5$.`,
        etapes: [r`$f(5) - f(2) = 25 - 4 = 21$.`, r`$5 - 2 = 3$.`, r`Taux : $\dfrac{21}{3} = 7$.`],
      },
    },
    {
      id: 'x-secante',
      titre: 'Moyen n’est pas instantané',
      approches: [
        {
          titre: 'Le compteur et le trajet',
          texte: r`Un trajet de 120 km en 2 heures donne une vitesse moyenne de 60 km/h. Le compteur, lui, a pu indiquer 0, 90 ou 110 km/h selon les moments.

La vitesse moyenne correspond à une sécante ; la vitesse du compteur, à la tangente. On l’obtient par une limite, quand la durée tend vers $0$.`,
        },
        {
          titre: 'Sur la courbe',
          texte: r`La sécante passe par deux points de la courbe ; sa pente dépend des deux.

La tangente en $A$ « touche » la courbe en $A$ ; sa pente $f'(a)$ ne dépend que de $a$. Pour l’obtenir, on fait tendre le second point vers $A$.`,
        },
      ],
      exemple: {
        enonce: r`Position $x(t) = t^2$. Vitesse moyenne entre $0$ et $2$, et vitesse à $t = 2$.`,
        etapes: [r`Moyenne : $\dfrac{4 - 0}{2} = 2$ m/s.`, r`À l’instant 2 : $\dfrac{(2+h)^2 - 4}{h} = 4 + h$, qui tend vers $4$.`, r`Vitesse à $t = 2$ : $4$ m/s, le double de la vitesse moyenne.`],
      },
    },
    {
      id: 'x-valeur',
      titre: 'Une valeur n’est pas une pente',
      approches: [
        {
          titre: 'Où se lit chaque nombre',
          texte: r`$f(a)$ se lit sur l’axe des ordonnées : c’est la HAUTEUR du point $A$.

$f'(a)$ se lit sur la tangente : c’est sa PENTE, de combien elle monte quand on avance de 1 vers la droite.

Un point peut être très haut avec une tangente horizontale ($f'(a) = 0$), ou très bas avec une tangente raide.`,
        },
        {
          titre: 'En physique',
          texte: r`Si $x(t)$ est une position, $x(3)$ est l’endroit où se trouve le mobile à $t = 3$, en mètres. $x'(3)$ est sa vitesse à cet instant, en m/s.

Ce ne sont même pas les mêmes unités : on ne peut pas confondre les deux.`,
        },
      ],
      exemple: {
        enonce: r`Sur une courbe, $A(1 ; 3)$ et la tangente en $A$ passe par $B(3 ; 7)$. Lire $f(1)$ et $f'(1)$.`,
        etapes: [r`$f(1) = 3$ : l’ordonnée de $A$.`, r`$f'(1) = \dfrac{7 - 3}{3 - 1} = 2$ : la pente de la tangente.`],
      },
    },
    {
      id: 'x-tangente',
      titre: 'La tangente passe par A',
      approches: [
        {
          titre: 'Toujours contrôler en x = a',
          texte: r`L’équation $y = f'(a)(x - a) + f(a)$ donne $y = f(a)$ quand $x = a$ : la droite passe par $A$.

Avec $y = f'(a)x + f(a)$, on obtient en $x = a$ : $y = f'(a) \times a + f(a)$, qui n’est pas $f(a)$ en général. Cette droite a la bonne pente, mais elle est décalée.`,
        },
        {
          titre: 'Partir du point',
          texte: r`On peut aussi écrire $y = mx + p$ avec $m = f'(a)$, puis trouver $p$ en écrivant que $A$ est sur la droite : $f(a) = m \times a + p$, donc $p = f(a) - m a$.

On retrouve la même équation que $y = f'(a)(x - a) + f(a)$.`,
        },
      ],
      exemple: {
        enonce: r`Tangente en $a = 2$, avec $f(2) = 1$ et $f'(2) = 3$.`,
        etapes: [r`$y = 3(x - 2) + 1 = 3x - 5$.`, r`Contrôle en $x = 2$ : $6 - 5 = 1 = f(2)$.`, r`Avec l’oubli de $-a$, $y = 3x + 1$ donnerait $7$ en $x = 2$ : faux.`],
      },
    },
    {
      id: 'x-continuite',
      titre: 'Continue ne veut pas dire dérivable',
      approches: [
        {
          titre: 'Un coin',
          texte: r`La courbe de $|x|$ n’a pas de saut en $0$ : la fonction est continue. Mais elle a un coin : à droite elle monte avec la pente $1$, à gauche elle descend avec la pente $-1$.

Le taux n’a pas de limite : il n’existe pas de nombre dérivé en $0$.`,
          figure: VALEUR_ABSOLUE,
        },
        {
          titre: 'Le sens de l’implication',
          texte: r`Le théorème dit : dérivable en $a$ ⟹ continue en $a$.

Il ne dit pas l’inverse. Pour démontrer la dérivabilité, il faut calculer la limite du taux ; la continuité seule n’apporte rien.`,
        },
      ],
      exemple: {
        enonce: r`$f(x) = |x - 2|$ est-elle dérivable en $2$ ?`,
        etapes: [r`Taux en $2$ : $\dfrac{|h|}{h}$, qui vaut $1$ ou $-1$ selon le signe de $h$.`, r`Pas de limite : $f$ n’est pas dérivable en $2$, bien qu’elle y soit continue.`],
      },
    },
  ],

  // ─── Hypothèses ──────────────────────────────────────────────────────────────
  hypotheses: [
    { id: 'taux-sans-division', erreurId: 'maths.derivation.taux-sans-division', libelle: 'tu as peut-être calculé la variation de f sans la diviser par la variation de x', sondes: ['s-division'], explication: 'x-taux', transferts: ['t-taux-2', 't-moyenne'] },
    { id: 'secante-tangente', erreurId: 'maths.derivation.moyen-pour-instantane', libelle: 'tu as peut-être confondu une pente moyenne (sécante, vitesse moyenne) avec une pente instantanée (tangente, nombre dérivé)', sondes: ['s-secante'], explication: 'x-secante', transferts: ['t-instant'] },
    { id: 'valeur-pente', erreurId: 'maths.derivation.valeur-pour-nombre-derive', libelle: 'tu as peut-être confondu la valeur f(a) avec le nombre dérivé f′(a)', sondes: ['s-valeur'], explication: 'x-valeur', transferts: ['t-valeur', 't-inverse-2'] },
    { id: 'tangente-sans-a', erreurId: 'maths.derivation.tangente-sans-a', libelle: 'tu as peut-être écrit la tangente y = f′(a)x + f(a), en oubliant « x − a »', sondes: ['s-tangente'], explication: 'x-tangente', transferts: ['t-approx', 't-tangente-2'] },
    { id: 'continue-derivable', erreurId: 'maths.derivation.continue-donc-derivable', libelle: 'tu as peut-être pensé qu’une fonction continue est forcément dérivable', sondes: ['s-continuite'], explication: 'x-continuite', transferts: ['t-deriv-2', 't-lien'] },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Parcours principal.
    {
      id: 'q-taux',
      accompagnement: { nouveauxCas: ['t-pente', 't-taux-2'] },
      enonce: r`Soit $f(x) = x^2$. Quel est le taux de variation de $f$ entre $1$ et $3$ ?`,
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-taux', contexte: 'fonction-carre' } },
      aide: r`Calcule $f(3) - f(1)$, puis divise par $3 - 1$.`,
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{9 - 1}{2} = 4$.`,
      retourFaux: r`$f(3) - f(1) = 9 - 1 = 8$ est la variation de $f$. Le taux la divise par la variation de $x$ : $\dfrac{8}{3 - 1} = 4$.`,
    },
    {
      id: 'q-secante',
      accompagnement: { nouveauxCas: ['t-instant', 't-pente'] },
      enonce: r`Sur la courbe de $f$, les points $A$ et $M$ ont pour abscisses $1$ et $3$. Que représente le taux de variation de $f$ entre $1$ et $3$ ?`,
      format: {
        kind: 'choix',
        choix: [r`Le coefficient directeur de la droite $(AM)$`, r`Le coefficient directeur de la tangente en $A$`, r`L’ordonnée du point $M$`, r`La longueur du segment $[AM]$`],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-taux', contexte: 'secante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['secante-tangente'] }, { si: { choix: 2 }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Exact : le taux est la pente de la sécante $(AM)$. La tangente en $A$ s’obtient quand $M$ se rapproche de $A$.`,
      retourFaux: r`Le taux $\dfrac{f(3) - f(1)}{3 - 1}$ est la pente de la sécante $(AM)$, qui passe par les deux points. La tangente en $A$ est la position limite de cette sécante quand $M$ se rapproche de $A$.`,
    },
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['t-lien'] },
      enonce: r`Que désigne le nombre dérivé $f'(a)$ ?`,
      format: {
        kind: 'choix',
        choix: [
          r`La limite finie, quand $h$ tend vers $0$, du taux $\dfrac{f(a+h) - f(a)}{h}$`,
          r`Le taux $\dfrac{f(a+1) - f(a)}{1}$, entre $a$ et $a + 1$`,
          r`La valeur $f(a)$ de la fonction en $a$`,
          r`La limite de $f(a+h) - f(a)$ quand $h$ tend vers $0$`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-definition', contexte: 'forme-en-h' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['secante-tangente'] }, { si: { choix: 2 }, hypotheses: ['valeur-pente'] }, { si: { choix: 3 }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $f'(a)$ est la limite du taux quand $h$ tend vers $0$, si cette limite existe et est finie.`,
      retourFaux: r`$f'(a)$ est la limite, quand $h$ tend vers $0$, du taux $\dfrac{f(a+h) - f(a)}{h}$. Un taux entre $a$ et $a + 1$ est une pente moyenne ; $f(a)$ est une valeur ; sans division par $h$, la limite vaut $0$ dès que $f$ est continue.`,
    },
    {
      id: 'q-simplifier',
      contexte: 'c-definition',
      accompagnement: { nouveauxCas: ['t-limite-2', 't-inverse-2'] },
      enonce: r`Pour $h \neq 0$, ce taux est égal à :`,
      format: { kind: 'choix', choix: [r`$5 + h$`, r`$h^2 + 5h$`, r`$1 + h$`, r`$5$`], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-quotient', contexte: 'polynome' } },
      aide: r`Développe : $(2+h)^2 = 4 + 4h + h^2$. Donc $f(2+h) = 6 + 5h + h^2$.`,
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $f(2+h) - f(2) = 5h + h^2$, et en divisant par $h$ : $5 + h$.`,
      retourFaux: r`$f(2+h) = 6 + 5h + h^2$ et $f(2) = 6$, donc $f(2+h) - f(2) = 5h + h^2$. Divisé par $h$ : $5 + h$. Attention : $(2+h)^2 = 4 + 4h + h^2$, pas $4 + h^2$.`,
    },
    {
      id: 'q-limite',
      contexte: 'c-definition',
      accompagnement: { nouveauxCas: ['t-valeur', 't-inverse-2'] },
      enonce: r`On a trouvé $5 + h$. En déduire $f'(2)$.`,
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'passer-a-la-limite', contexte: 'polynome' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : quand $h$ tend vers $0$, $5 + h$ tend vers $5$. Donc $f'(2) = 5$.`,
      retourFaux: r`$f'(2)$ est la limite de $5 + h$ quand $h$ tend vers $0$ : c’est $5$. (Attention : $f(2) = 6$ est la valeur de $f$, pas son nombre dérivé.)`,
    },
    {
      id: 'q-lecture',
      figure: COURBE_TANGENTE,
      accompagnement: { nouveauxCas: ['t-valeur', 't-tangente-point'] },
      enonce: r`La droite tracée est la tangente à la courbe de $f$ au point $A$ d’abscisse $1$. Que vaut $f'(1)$ ?`,
      format: { kind: 'choix', choix: [r`$2$`, r`$3$`, r`$7$`, r`$\dfrac{1}{2}$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-graphique', contexte: 'tangente-montante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : la tangente passe par $A(1 ; 3)$ et $B(3 ; 7)$, sa pente est $\dfrac{7 - 3}{3 - 1} = 2$.`,
      retourFaux: r`$f'(1)$ est la pente de la tangente : $\dfrac{7 - 3}{3 - 1} = 2$. Le nombre $3$ est $f(1)$, l’ordonnée de $A$. $\dfrac{1}{2}$ serait l’inverse de la pente.`,
    },
    {
      id: 'q-tangente',
      accompagnement: { nouveauxCas: ['t-tangente-point', 't-tangente-2'] },
      enonce: r`On sait que $f(1) = 1$ et $f'(1) = 3$. Donne l’équation réduite de la tangente au point d’abscisse $1$ : écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '3x-2' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-tangente', contexte: 'valeurs-donnees' } },
      aide: r`Utilise $y = f'(a)(x - a) + f(a)$ avec $a = 1$.`,
      diagnostics: [{ si: { valeur: '3x+1' }, hypotheses: ['tangente-sans-a'] }, { si: { valeur: 'x+2' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : $y = 3(x - 1) + 1 = 3x - 2$. En $x = 1$, on retrouve $y = 1$.`,
      retourFaux: r`$y = f'(1)(x - 1) + f(1)$, soit $y = 3(x - 1) + 1 = 3x - 2$. Contrôle : en $x = 1$, $y = 1 = f(1)$.`,
    },
    {
      id: 'q-derivabilite',
      figure: VALEUR_ABSOLUE,
      accompagnement: { nouveauxCas: ['t-lien', 't-deriv-2'] },
      enonce: r`La fonction $f(x) = |x|$ est-elle dérivable en $0$ ?`,
      format: {
        kind: 'choix',
        choix: [
          r`Non : le taux vaut $1$ si $h > 0$ et $-1$ si $h < 0$`,
          'Oui, puisqu’elle est continue en 0',
          r`Oui, et $f'(0) = 0$`,
          'Non, car elle n’est pas continue en 0',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-derivabilite', contexte: 'valeur-absolue' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continue-derivable'] }],
      retourJuste: r`Exact : le taux $\dfrac{|h|}{h}$ n’a pas de limite. La fonction est continue en $0$, mais pas dérivable : la courbe a un coin.`,
      retourFaux: r`Le taux $\dfrac{|h|}{h}$ vaut $1$ à droite et $-1$ à gauche : il n’a pas de limite, donc $f$ n’est pas dérivable en $0$. Elle y est pourtant continue : continue ne veut pas dire dérivable.`,
    },
    {
      id: 'q-vitesse',
      contexte: 'c-vitesse',
      accompagnement: { nouveauxCas: ['t-instant', 't-moyenne'] },
      enonce: r`Quelle est sa vitesse à l’instant $t = 3$ s, en m/s ?`,
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'interpreter-derivee', contexte: 'mouvement' } },
      aide: r`Calcule $\dfrac{x(3+h) - x(3)}{h}$, simplifie, puis fais tendre $h$ vers $0$.`,
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['secante-tangente'] }, { si: { valeur: '18' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : $\dfrac{x(3+h) - x(3)}{h} = 12 + 2h$, qui tend vers $12$. La vitesse à $t = 3$ s est $12$ m/s.`,
      retourFaux: r`$x(3+h) = 18 + 12h + 2h^2$, donc le taux vaut $12 + 2h$, qui tend vers $12$ m/s. ($6$ m/s est la vitesse moyenne entre $0$ et $3$ ; $18$ m est la position.)`,
    },
    {
      id: 'q-inverse',
      accompagnement: { nouveauxCas: ['t-limite-2', 't-inverse-2'] },
      enonce: r`Soit $f(x) = \dfrac{1}{x}$. Calcule $f'(2)$ par la définition (réponse exacte).`,
      format: { kind: 'nombre', attendu: '-1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-nombre-derive', contexte: 'fonction-inverse' } },
      aide: r`$\dfrac{1}{2+h} - \dfrac{1}{2} = \dfrac{2 - (2+h)}{2(2+h)}$. Divise ensuite par $h$.`,
      diagnostics: [{ si: { valeur: '1/2' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : le taux vaut $\dfrac{-1}{2(2+h)}$, qui tend vers $-\dfrac{1}{4}$.`,
      retourFaux: r`$\dfrac{1}{2+h} - \dfrac{1}{2} = \dfrac{-h}{2(2+h)}$. Divisé par $h$ : $\dfrac{-1}{2(2+h)}$, qui tend vers $-\dfrac{1}{4}$. La fonction décroît : la pente est négative.`,
    },

    // Variantes (passages suivants) : même niveau, autre situation.
    {
      id: 'v-taux',
      accompagnement: { nouveauxCas: ['t-pente', 't-taux-2'] },
      enonce: r`Soit $g(x) = x^3$. Quel est le taux de variation de $g$ entre $-1$ et $2$ ?`,
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-taux', contexte: 'fonction-cube' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $\dfrac{8 - (-1)}{2 - (-1)} = \dfrac{9}{3} = 3$.`,
      retourFaux: r`$g(2) - g(-1) = 8 - (-1) = 9$, et $2 - (-1) = 3$. Le taux est $\dfrac{9}{3} = 3$.`,
    },
    {
      id: 'v-secante',
      accompagnement: { nouveauxCas: ['t-instant', 't-pente'] },
      enonce: r`$x(t)$ est la position d’un mobile. Sur la courbe de $x$, à quoi correspond la vitesse moyenne entre $t = 1$ et $t = 3$ ?`,
      format: {
        kind: 'choix',
        choix: ['À la pente de la sécante entre les points d’abscisses 1 et 3', 'À la pente de la tangente au point d’abscisse 1', 'À l’ordonnée du point d’abscisse 3', 'À l’aire sous la courbe entre 1 et 3'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-taux', contexte: 'vitesse-moyenne' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['secante-tangente'] }, { si: { choix: 2 }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Exact : $\dfrac{x(3) - x(1)}{3 - 1}$ est la pente de la sécante. La tangente donnerait la vitesse à un instant.`,
      retourFaux: r`La vitesse moyenne $\dfrac{x(3) - x(1)}{3 - 1}$ est la pente de la sécante entre les deux points. La pente de la tangente en $1$ est la vitesse à l’instant $t = 1$.`,
    },
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['t-lien'] },
      enonce: r`On pose $x = a + h$. Quand $f$ est dérivable en $a$, laquelle de ces écritures est égale à $f'(a)$ ?`,
      format: {
        kind: 'choix',
        choix: [
          r`$\lim\limits_{x \to a} \dfrac{f(x) - f(a)}{x - a}$`,
          r`$\dfrac{f(x) - f(a)}{x - a}$ pour $x = a + 1$`,
          r`$\lim\limits_{x \to a} f(x)$`,
          r`$\lim\limits_{x \to a} \left(f(x) - f(a)\right)$`,
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'enoncer-definition', contexte: 'forme-en-x' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['secante-tangente'] }, { si: { choix: 2 }, hypotheses: ['valeur-pente'] }, { si: { choix: 3 }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : avec $x = a + h$, « $h$ tend vers $0$ » devient « $x$ tend vers $a$ », et $h = x - a$.`,
      retourFaux: r`Avec $x = a + h$, on a $h = x - a$, et $h \to 0$ équivaut à $x \to a$ : $f'(a)$ est la limite de $\dfrac{f(x) - f(a)}{x - a}$ quand $x$ tend vers $a$.`,
    },
    {
      id: 'v-simplifier',
      contexte: 'c-definition-cube',
      accompagnement: { nouveauxCas: ['t-limite-2', 't-inverse-2'] },
      enonce: r`Pour $h \neq 0$, ce taux est égal à :`,
      format: { kind: 'choix', choix: [r`$3 + 3h + h^2$`, r`$3h + 3h^2 + h^3$`, r`$3$`, r`$1 + h^2$`], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-quotient', contexte: 'cube' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $g(1+h) - g(1) = 3h + 3h^2 + h^3$, divisé par $h$ : $3 + 3h + h^2$.`,
      retourFaux: r`$g(1+h) - g(1) = 3h + 3h^2 + h^3$. On divise par $h$ : $3 + 3h + h^2$. Le nombre $3$ est la limite, pas le taux.`,
    },
    {
      id: 'v-limite',
      accompagnement: { nouveauxCas: ['t-valeur', 't-inverse-2'] },
      enonce: r`Soit $f(x) = \sqrt{x}$. Pour $h \neq 0$, on admet que $\dfrac{f(4+h) - f(4)}{h} = \dfrac{1}{\sqrt{4+h} + 2}$. Que vaut $f'(4)$ ?`,
      format: { kind: 'nombre', attendu: '1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'passer-a-la-limite', contexte: 'racine-carree' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : quand $h$ tend vers $0$, $\sqrt{4+h} + 2$ tend vers $4$, donc le taux tend vers $\dfrac{1}{4}$.`,
      retourFaux: r`Quand $h$ tend vers $0$, $\sqrt{4+h}$ tend vers $2$ : le taux tend vers $\dfrac{1}{2 + 2} = \dfrac{1}{4}$. ($2 = f(4)$ est la valeur de $f$.)`,
    },
    {
      id: 'v-lecture',
      figure: COURBE_TANGENTE_DESCENDANTE,
      accompagnement: { nouveauxCas: ['t-valeur', 't-tangente-point'] },
      enonce: r`La droite tracée est la tangente à la courbe de $f$ au point $A$ d’abscisse $1$. Que vaut $f'(1)$ ?`,
      format: { kind: 'choix', choix: [r`$-2$`, r`$3$`, r`$2$`, r`$-\dfrac{1}{2}$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-graphique', contexte: 'tangente-descendante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : la tangente descend ; de $A(1 ; 3)$ à $B(2 ; 1)$, sa pente est $\dfrac{1 - 3}{2 - 1} = -2$.`,
      retourFaux: r`La pente de la tangente est $\dfrac{1 - 3}{2 - 1} = -2$ : elle est négative, car la droite descend. $3$ est $f(1)$, l’ordonnée de $A$.`,
    },
    {
      id: 'v-tangente',
      accompagnement: { nouveauxCas: ['t-tangente-point', 't-tangente-2'] },
      enonce: r`On sait que $f(2) = 5$ et $f'(2) = -1$. Donne l’équation réduite de la tangente au point d’abscisse $2$ : écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '-x+7' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-tangente', contexte: 'pente-negative' } },
      diagnostics: [{ si: { valeur: '-x+5' }, hypotheses: ['tangente-sans-a'] }, { si: { valeur: '5x-11' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : $y = -(x - 2) + 5 = -x + 7$. En $x = 2$ : $y = 5$.`,
      retourFaux: r`$y = f'(2)(x - 2) + f(2)$, soit $y = -(x - 2) + 5 = -x + 7$. Contrôle : en $x = 2$, $y = 5 = f(2)$.`,
    },
    {
      id: 'v-derivabilite',
      accompagnement: { nouveauxCas: ['t-lien', 't-deriv-2'] },
      enonce: r`La fonction $f(x) = \sqrt{x}$, définie et continue sur $[0 ; +\infty[$, est-elle dérivable en $0$ ?`,
      format: {
        kind: 'choix',
        choix: [r`Non : le taux $\dfrac{1}{\sqrt{h}}$ tend vers $+\infty$`, 'Oui, puisqu’elle est continue en 0', r`Oui, et $f'(0) = 0$`, 'Non, car elle n’est pas définie en 0'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-derivabilite', contexte: 'racine-carree' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continue-derivable'] }],
      retourJuste: r`Exact : pour $h > 0$, le taux vaut $\dfrac{1}{\sqrt{h}}$, qui n’a pas de limite finie. La tangente en $0$ est verticale.`,
      retourFaux: r`Pour $h > 0$, $\dfrac{\sqrt{h} - 0}{h} = \dfrac{1}{\sqrt{h}}$, qui tend vers $+\infty$ : pas de limite finie, pas de nombre dérivé. La fonction est pourtant continue (et définie) en $0$.`,
    },
    {
      id: 'v-vitesse',
      contexte: 'c-reservoir',
      accompagnement: { nouveauxCas: ['t-instant', 't-moyenne'] },
      enonce: r`À quelle vitesse le volume varie-t-il à l’instant $t = 4$ min, en L/min ? (Un nombre négatif indique que le volume diminue.)`,
      format: { kind: 'nombre', attendu: '-8' },
      evaluation: { niveau: 'application', situation: { capacite: 'interpreter-derivee', contexte: 'reservoir' } },
      diagnostics: [{ si: { valeur: '84' }, hypotheses: ['valeur-pente'] }, { si: { valeur: '-4' }, hypotheses: ['secante-tangente'] }],
      retourJuste: r`Oui : $\dfrac{V(4+h) - V(4)}{h} = -8 - h$, qui tend vers $-8$ : le réservoir perd 8 L par minute à cet instant.`,
      retourFaux: r`$V(4+h) - V(4) = -8h - h^2$, donc le taux vaut $-8 - h$, qui tend vers $-8$ L/min. ($84$ L est le volume à $t = 4$ ; $-4$ L/min est la variation moyenne entre $0$ et $4$.)`,
    },
    {
      id: 'v-inverse',
      accompagnement: { nouveauxCas: ['t-limite-2', 't-inverse-2'] },
      enonce: r`Soit $f(x) = \dfrac{x}{x+1}$. Calcule $f'(0)$ par la définition (réponse exacte).`,
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-nombre-derive', contexte: 'quotient' } },
      aide: r`$f(0) = 0$, donc le taux vaut $\dfrac{f(h)}{h}$.`,
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : $\dfrac{f(h) - f(0)}{h} = \dfrac{1}{h+1}$, qui tend vers $1$.`,
      retourFaux: r`$f(h) - f(0) = \dfrac{h}{h+1}$. Divisé par $h$ : $\dfrac{1}{h+1}$, qui tend vers $1$. ($0 = f(0)$ est la valeur de $f$.)`,
    },

    // Nouveaux cas et transferts (évalués, hors du parcours).
    {
      id: 't-pente',
      enonce: r`Soit $f(x) = 3x + 1$. Le taux de variation de $f$ entre deux nombres distincts quelconques vaut :`,
      format: { kind: 'choix', choix: [r`$3$`, r`$1$`, 'Il dépend des deux nombres choisis', r`$3x + 1$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'interpreter-taux', contexte: 'fonction-affine' } },
      retourJuste: r`Oui : $\dfrac{(3b + 1) - (3a + 1)}{b - a} = 3$. Pour une fonction affine, toutes les sécantes sont la droite elle-même.`,
      retourFaux: r`$\dfrac{(3b + 1) - (3a + 1)}{b - a}$ se simplifie en $\dfrac{3(b - a)}{b - a} = 3$ : c’est la pente de la droite, quels que soient les nombres.`,
    },
    {
      id: 't-taux-2',
      enonce: r`Une ville passe de $12\,000$ habitants en 2010 à $15\,000$ habitants en 2016. Quel est le taux de variation moyen de la population, en habitants par an ?`,
      format: { kind: 'nombre', attendu: '500' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-taux', contexte: 'population' } },
      diagnostics: [{ si: { valeur: '3000' }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $\dfrac{15\,000 - 12\,000}{2016 - 2010}$, soit $\dfrac{3\,000}{6} = 500$ habitants par an.`,
      retourFaux: r`La population augmente de $3\,000$ habitants en $6$ ans : le taux est $\dfrac{3\,000}{6} = 500$ habitants par an.`,
    },
    {
      id: 't-moyenne',
      enonce: r`Une bille tombe : $d(t) = 5t^2$ (en mètres, $t$ en secondes). Quelle est sa vitesse moyenne entre $t = 2$ et $t = 4$, en m/s ?`,
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-vitesse-moyenne', contexte: 'chute' } },
      diagnostics: [{ si: { valeur: '60' }, hypotheses: ['taux-sans-division'] }],
      retourJuste: r`Oui : $\dfrac{80 - 20}{4 - 2} = 30$ m/s.`,
      retourFaux: r`$d(4) - d(2) = 80 - 20 = 60$ m, parcourus en $2$ s : la vitesse moyenne est $\dfrac{60}{2} = 30$ m/s.`,
    },
    {
      id: 't-instant',
      enonce: 'Le compteur d’une voiture indique 80 km/h à 10 h 00. Que représente ce nombre ?',
      format: {
        kind: 'choix',
        choix: ['La vitesse à 10 h 00 : le nombre dérivé de la position à cet instant', 'La vitesse moyenne de tout le trajet', 'La distance parcourue en une heure à partir de 10 h 00', 'La position de la voiture à 10 h 00'],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer-moyen-instantane', contexte: 'compteur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['secante-tangente'] }],
      retourJuste: 'Exact : le compteur donne une vitesse instantanée, la limite des vitesses moyennes sur des durées de plus en plus courtes.',
      retourFaux: 'Le compteur donne la vitesse à l’instant 10 h 00 : la limite des vitesses moyennes sur des durées de plus en plus courtes, c’est-à-dire le nombre dérivé de la position. La vitesse moyenne du trajet peut être très différente.',
    },
    {
      id: 't-valeur',
      enonce: r`On sait que $f(2) = 7$ et $f'(2) = -1$. Quel est le coefficient directeur de la tangente à la courbe de $f$ au point d’abscisse $2$ ?`,
      format: { kind: 'choix', choix: [r`$-1$`, r`$7$`, r`$2$`, r`$-7$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer-f-fprime', contexte: 'valeurs-donnees' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : la pente de la tangente est $f'(2) = -1$. Le point de contact est $(2 ; 7)$.`,
      retourFaux: r`La pente de la tangente est le nombre dérivé $f'(2) = -1$. $f(2) = 7$ donne la hauteur du point de contact, pas la pente.`,
    },
    {
      id: 't-tangente-point',
      enonce: r`La tangente en $A(1 ; 3)$ a pour coefficient directeur $2$. Passe-t-elle par le point $B(4 ; 9)$ ?`,
      format: { kind: 'choix', choix: [r`Oui, car $3 + 2 \times 3 = 9$`, r`Non, car $2 \times 4 + 3 = 11$`, 'On ne peut pas savoir sans l’expression de f'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'utiliser-tangente', contexte: 'point-de-passage' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tangente-sans-a'] }],
      retourJuste: r`Oui : la tangente est $y = 2(x - 1) + 3$ ; en $x = 4$, $y = 9$.`,
      retourFaux: r`La tangente est $y = 2(x - 1) + 3 = 2x + 1$. En $x = 4$ : $y = 9$, donc $B$ est sur la tangente. Écrire $2x + 3$ oublie que la droite passe par $A$, d’abscisse $1$.`,
    },
    {
      id: 't-tangente-2',
      enonce: r`On sait que $f(2) = -1$ et $f'(2) = 4$. Donne l’équation réduite de la tangente au point d’abscisse $2$ : écris l’expression de $y$.`,
      format: { kind: 'expression', attendu: '4x-9' },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-tangente', contexte: 'ordonnee-negative' } },
      diagnostics: [{ si: { valeur: '4x-1' }, hypotheses: ['tangente-sans-a'] }],
      retourJuste: r`Oui : $y = 4(x - 2) - 1 = 4x - 9$.`,
      retourFaux: r`$y = 4(x - 2) + (-1) = 4x - 9$. Contrôle : en $x = 2$, $y = -1 = f(2)$.`,
    },
    {
      id: 't-approx',
      enonce: r`On sait que $f(2) = 5$ et $f'(2) = 3$. En utilisant la tangente en $2$, donne une valeur approchée de $f(2,1)$.`,
      format: { kind: 'nombre', attendu: '5.3' },
      evaluation: { niveau: 'application', situation: { capacite: 'approximation-affine', contexte: 'valeur-proche' } },
      diagnostics: [{ si: { valeur: '11.3' }, hypotheses: ['tangente-sans-a'] }],
      retourJuste: r`Oui : $y = 3(x - 2) + 5$ ; en $x = 2,1$ : $3 \times 0,1 + 5 = 5,3$.`,
      retourFaux: r`La tangente est $y = 3(x - 2) + 5$. En $x = 2,1$ : $3 \times 0,1 + 5 = 5,3$. Près de $2$, la courbe et sa tangente sont très proches.`,
    },
    {
      id: 't-limite-2',
      enonce: r`Pour $h \neq 0$, on a trouvé $\dfrac{f(1+h) - f(1)}{h} = 4 + 3h$. Que vaut $f'(1)$ ?`,
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'passer-a-la-limite', contexte: 'quotient-donne' } },
      retourJuste: r`Oui : $4 + 3h$ tend vers $4$ quand $h$ tend vers $0$.`,
      retourFaux: r`On fait tendre $h$ vers $0$ : $4 + 3h$ tend vers $4$. ($7$ serait la valeur pour $h = 1$, qui n’est pas une limite.)`,
    },
    {
      id: 't-inverse-2',
      enonce: r`Soit $f(x) = x^2 - 4x$. Calcule $f'(2)$ par la définition.`,
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-nombre-derive', contexte: 'polynome-sommet' } },
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['valeur-pente'] }],
      retourJuste: r`Oui : $f(2+h) - f(2) = h^2$, le taux vaut $h$, qui tend vers $0$. La tangente est horizontale : c’est le sommet de la parabole.`,
      retourFaux: r`$f(2+h) = h^2 - 4$ et $f(2) = -4$ : le taux vaut $\dfrac{h^2}{h} = h$, qui tend vers $0$. ($-4 = f(2)$ est la valeur de $f$.)`,
    },
    {
      id: 't-deriv-2',
      enonce: r`La courbe d’une fonction continue présente un coin au point d’abscisse $1$ : à gauche, la pente vaut $2$ ; à droite, elle vaut $-1$. La fonction est-elle dérivable en $1$ ?`,
      format: { kind: 'choix', choix: ['Non : le taux a deux limites différentes, à gauche et à droite', 'Oui, puisqu’elle est continue', 'Oui, et le nombre dérivé vaut 1/2, la moyenne des deux pentes', 'On ne peut rien dire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-derivabilite', contexte: 'point-anguleux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continue-derivable'] }],
      retourJuste: 'Exact : pour être dérivable, il faut UNE limite du taux. Deux pentes différentes : un coin, pas de tangente.',
      retourFaux: 'Le taux tend vers 2 à gauche et vers −1 à droite : il n’a pas de limite, donc pas de nombre dérivé. La continuité ne suffit pas.',
    },
    {
      id: 't-lien',
      enonce: 'Laquelle de ces affirmations est vraie ?',
      format: {
        kind: 'choix',
        choix: ['Si f est dérivable en a, alors f est continue en a', 'Si f est continue en a, alors f est dérivable en a', 'Continuité et dérivabilité en a, c’est la même chose', 'Une fonction dérivable en a peut ne pas être continue en a'],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'relier-continuite-derivabilite', contexte: 'theoreme' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['continue-derivable'] }, { si: { choix: 2 }, hypotheses: ['continue-derivable'] }],
      retourJuste: 'Exact : dérivable entraîne continue. La réciproque est fausse (exemple : |x| en 0).',
      retourFaux: 'Dérivable en a entraîne continue en a. L’inverse est faux : |x| est continue en 0 mais pas dérivable.',
    },

    // Sondes (une par hypothèse) : elles ne prouvent rien sur la notion.
    {
      id: 's-division',
      enonce: r`Entre $x = 0$ et $x = 4$, une fonction passe de $1$ à $9$. Son taux de variation entre $0$ et $4$ vaut :`,
      format: { kind: 'choix', choix: [r`$2$`, r`$8$`, r`$9$`], bonne: 0 },
      sonde: { hypothese: 'taux-sans-division', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : $\dfrac{9 - 1}{4 - 0} = 2$.`,
      retourFaux: r`Le taux est $\dfrac{9 - 1}{4 - 0} = 2$ : la variation de la fonction divisée par celle de $x$.`,
    },
    {
      id: 's-secante',
      enonce: 'La vitesse moyenne d’un cycliste entre 9 h et 11 h est de 20 km/h. Peut-on en déduire sa vitesse à 10 h ?',
      format: { kind: 'choix', choix: ['Non, pas en général', 'Oui : 20 km/h', 'Oui : 10 km/h'], bonne: 0 },
      sonde: { hypothese: 'secante-tangente', pour: [{ choix: 1 }] },
      retourJuste: 'Exact : il a pu s’arrêter ou accélérer. Une vitesse moyenne ne donne pas la vitesse à un instant.',
      retourFaux: 'Non : le cycliste a pu s’arrêter, puis rouler vite. La vitesse moyenne ne donne pas la vitesse à un instant précis.',
    },
    {
      id: 's-valeur',
      enonce: r`Au point d’abscisse $4$ : $f(4) = 10$ et $f'(4) = 3$. Quelle est la pente de la tangente en ce point ?`,
      format: { kind: 'choix', choix: [r`$3$`, r`$10$`, r`$4$`], bonne: 0 },
      sonde: { hypothese: 'valeur-pente', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : la pente est $f'(4) = 3$.`,
      retourFaux: r`La pente de la tangente est $f'(4) = 3$ ; $10$ est la hauteur du point.`,
    },
    {
      id: 's-tangente',
      enonce: r`La tangente en $A(3 ; 5)$ a pour coefficient directeur $2$. Laquelle de ces droites passe par $A$ ?`,
      format: { kind: 'choix', choix: [r`$y = 2(x - 3) + 5$`, r`$y = 2x + 5$`], bonne: 0 },
      sonde: { hypothese: 'tangente-sans-a', pour: [{ choix: 1 }] },
      retourJuste: r`Oui : en $x = 3$, $2 \times 0 + 5 = 5$.`,
      retourFaux: r`En $x = 3$, $y = 2x + 5$ donne $11$, pas $5$. C’est $y = 2(x - 3) + 5$ qui passe par $A$.`,
    },
    {
      id: 's-continuite',
      enonce: r`La fonction $|x|$ est continue en $0$. Sa courbe a-t-elle une tangente en $0$ ?`,
      format: { kind: 'choix', choix: ['Non : la courbe a un coin', 'Oui, puisque la fonction est continue', 'Oui : l’axe des abscisses'], bonne: 0 },
      sonde: { hypothese: 'continue-derivable', pour: [{ choix: 1 }] },
      retourJuste: 'Exact : deux pentes différentes (1 et −1), donc pas de tangente.',
      retourFaux: 'La courbe monte avec la pente 1 à droite et descend avec la pente −1 à gauche : un coin, pas de tangente. La continuité ne suffit pas.',
    },
  ],
};
