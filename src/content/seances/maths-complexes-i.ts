import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PILOTE — Terminale C, Mathématiques, Nombres complexes : le nombre i et la forme algébrique.
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Périmètre volontairement limité (décision du 19 décembre 2026) : pourquoi on introduit i ; i² = −1 ; premières
 * puissances de i ; forme algébrique z = a + bi ; partie réelle et partie imaginaire. Les opérations plus avancées
 * (conjugué, inverse, quotient…) viendront dans les séances suivantes.
 *
 * Les situations d'évaluation diffèrent par la capacité mobilisée et le contexte, pas seulement par les nombres :
 * deux questions de même situation (i⁴ et i⁵) ne comptent que pour UNE situation dans les règles de preuve.
 * Identifiants stables : ils sont enregistrés dans le journal des élèves.
 */

const r = String.raw;

export const SEANCE_MATHS_COMPLEXES_I: Seance = {
  id: 'seance-maths-complexes-i',
  titre: 'Le nombre i et la forme algébrique',
  objectif: 'Savoir pourquoi on introduit i, calculer avec i² = −1 et ses premières puissances, lire la partie réelle et la partie imaginaire d’un nombre complexe.',
  subjectId: 'maths',
  chapterId: 'complexes',
  notions: ['forme-algebrique'],
  competencyId: 'maths.complexes.algebrique',
  sousChapitre: 'maths/complexes/forme-algebrique',
  review: 'pending',
  variantes: {
    'q-pourquoi': ['v-pourquoi'],
    'q-i2': ['v-i2'],
    'q-3i-carre': ['v-3i-carre'],
    'q-i4': ['v-i4'],
    'q-i5': ['v-i5'],
    'q-im-3-4i': ['v-im-3-4i'],
    'q-re-2i-7': ['v-re-2i-7'],
    'q-im-5': ['v-im-5'],
    'q-classer': ['v-classer'],
    'q-equation': ['v-equation'],
  },
  // Phrase propre à cette séance de calcul (conservée telle quelle depuis la phase corrective, étape 42).

  deroule: [
    { kind: 'explication', id: 'e-pourquoi' },
    { kind: 'question', id: 'q-pourquoi' },
    { kind: 'explication', id: 'e-i' },
    { kind: 'question', id: 'q-i2' },
    { kind: 'question', id: 'q-3i-carre' },
    { kind: 'explication', id: 'e-puissances' },
    { kind: 'question', id: 'q-i4' },
    { kind: 'question', id: 'q-i5' },
    { kind: 'explication', id: 'e-forme' },
    { kind: 'question', id: 'q-im-3-4i' },
    { kind: 'question', id: 'q-re-2i-7' },
    { kind: 'question', id: 'q-im-5' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-equation' },
  ],

  // ─── Explications ────────────────────────────────────────────────────────────
  explications: [
    {
      id: 'e-pourquoi',
      titre: 'Pourquoi un nouveau nombre ?',
      approches: [
        {
          titre: 'Par une équation impossible',
          texte: r`Cherche un réel $x$ tel que $x^2 = -1$. Tu n’en trouveras pas : le carré d’un réel est toujours positif ou nul. Par exemple $(-1)^2 = 1$ et $1^2 = 1$.

Les mathématiciens ont alors choisi d’agrandir les nombres : on ajoute un nombre, noté $i$, dont le carré vaut $-1$. Ce n’est pas un réel. Avec lui, l’équation $x^2 = -1$ a des solutions.`,
        },
        {
          titre: 'Par l’histoire',
          texte: r`Au XVIᵉ siècle, en Italie, des mathématiciens résolvaient des équations du troisième degré. Leurs formules faisaient apparaître des racines carrées de nombres négatifs au milieu des calculs, alors que la solution finale était un réel ordinaire.

Rafael Bombelli a eu l’idée de calculer avec ces « nombres impossibles » en suivant des règles précises, et ça marchait. Bien plus tard, au XVIIIᵉ siècle, Leonhard Euler a proposé la lettre $i$ pour ce nombre dont le carré vaut $-1$.`,
        },
        {
          titre: 'Par ce qu’ils permettent',
          texte: r`Les nombres construits avec $i$ ne sont pas une curiosité. Dans ce chapitre, ils serviront à décrire des rotations et d’autres transformations du plan. Tu les retrouveras pour résoudre certaines équations différentielles, et en physique pour étudier les courants alternatifs.

Le point de départ est toujours le même : un nombre $i$ tel que $i^2 = -1$.`,
        },
      ],
      exemple: {
        enonce: r`L’équation $x^2 = -9$ a-t-elle des solutions ?`,
        etapes: [r`Dans les réels : non, car un carré n’est jamais négatif.`, r`Avec $i$ : $(3i)^2 = 3^2 \times i^2 = 9 \times (-1) = -9$.`, r`Donc $3i$ est une solution, et $-3i$ aussi, car $(-3i)^2 = 9 \times i^2 = -9$.`],
      },
    },
    {
      id: 'e-i',
      titre: 'La seule règle nouvelle : i² = −1',
      approches: [
        {
          titre: 'La définition',
          texte: r`Le nombre $i$ vérifie $i^2 = -1$. Pour le reste, on calcule avec $i$ comme avec une lettre en algèbre : on développe, on regroupe, on factorise.

Chaque fois que $i^2$ apparaît, on le remplace par $-1$.`,
        },
        {
          titre: 'Comme une lettre',
          texte: r`En algèbre, tu sais que $x \times x = x^2$ et que $(3x)^2 = 9x^2$. Avec $i$, c’est pareil : $i \times i = i^2$ et $(3i)^2 = 9i^2$.

La différence arrive à la fin : $x^2$ reste $x^2$, alors que $i^2$ se remplace par $-1$. Donc $(3i)^2 = 9i^2 = -9$.`,
        },
        {
          titre: 'Pas à pas',
          texte: r`Pour calculer $(2i)^2$ : on écrit d’abord $(2i)^2 = 2^2 \times i^2$. Puis $2^2 = 4$ et $i^2 = -1$. Donc $(2i)^2 = 4 \times (-1) = -4$.

Retiens l’ordre : séparer le nombre et $i$, élever chacun au carré, puis remplacer $i^2$ par $-1$.`,
        },
      ],
      exemple: {
        enonce: r`Calcule $(5i)^2$.`,
        etapes: [r`$(5i)^2 = 5^2 \times i^2$`, r`$= 25 \times (-1)$`, r`$= -25$`],
      },
    },
    {
      id: 'e-puissances',
      titre: 'Les premières puissances de i',
      approches: [
        {
          titre: 'Par le calcul',
          texte: r`On part de $i^2 = -1$ et on multiplie par $i$ à chaque étape :

$i^3 = i^2 \times i = -i$.

$i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$.

$i^5 = i^4 \times i = 1 \times i = i$.`,
        },
        {
          titre: 'Par le cycle',
          texte: r`Les puissances de $i$ reviennent tous les 4 : $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, puis $i^5 = i$ à nouveau, et ainsi de suite.

Attention : $i^4$ ne veut pas dire $4 \times i$. Une puissance est une multiplication répétée : $i^4 = i \times i \times i \times i$.`,
        },
        {
          titre: 'Par une image',
          texte: r`Imagine que multiplier par $i$, c’est faire un quart de tour. Un quart de tour : $i$. Deux quarts de tour, un demi-tour : $-1$. Trois quarts de tour : $-i$. Quatre quarts de tour, un tour complet : on revient au départ, $1$.

Tu verras dans la suite du chapitre que cette image est exacte.`,
        },
      ],
      exemple: {
        enonce: r`Calcule $i^6$.`,
        etapes: [r`$i^6 = i^4 \times i^2$`, r`$= 1 \times (-1)$`, r`$= -1$`],
      },
    },
    {
      id: 'e-forme',
      titre: 'La forme algébrique z = a + bi',
      approches: [
        {
          titre: 'La définition',
          texte: r`Un nombre complexe s’écrit $z = a + bi$, où $a$ et $b$ sont des réels. C’est sa forme algébrique.

$a$ est la partie réelle : $\operatorname{Re}(z) = a$. $b$ est la partie imaginaire : $\operatorname{Im}(z) = b$. Attention : la partie imaginaire est le réel $b$, sans le $i$. Le repère, c’est le $i$ : le nombre collé à $i$ est la partie imaginaire, le nombre seul est la partie réelle, quel que soit l’ordre d’écriture.`,
        },
        {
          titre: 'Deux informations',
          texte: r`Un nombre complexe porte deux informations, comme une adresse a une rue et un numéro : la partie réelle (le nombre seul) et la partie imaginaire (le nombre qui accompagne $i$).

L’ordre d’écriture ne change rien : $2i - 7$ et $-7 + 2i$ sont le même nombre. Sa partie réelle est $-7$ et sa partie imaginaire est $2$.`,
        },
        {
          titre: 'Par des exemples',
          texte: r`Pour $z = 3 - 4i$ : $\operatorname{Re}(z) = 3$ et $\operatorname{Im}(z) = -4$ (le signe fait partie du nombre).

Pour $z = 5$ : $z = 5 + 0i$, donc $\operatorname{Re}(z) = 5$ et $\operatorname{Im}(z) = 0$. Un réel est un nombre complexe dont la partie imaginaire est nulle.

Pour $z = 2i$ : $\operatorname{Re}(z) = 0$ et $\operatorname{Im}(z) = 2$. On dit que $z$ est imaginaire pur.`,
        },
      ],
      exemple: {
        enonce: r`Donne la partie réelle et la partie imaginaire de $z = -1 + 7i$.`,
        etapes: [r`On repère le nombre seul : $-1$. C’est la partie réelle.`, r`On repère le nombre devant $i$ : $7$. C’est la partie imaginaire.`, r`$\operatorname{Re}(z) = -1$ et $\operatorname{Im}(z) = 7$.`],
      },
    },
    // Explications ciblées (une par hypothèse), avec plusieurs approches.
    {
      id: 'x-carre-negatif',
      titre: 'Le carré d’un réel n’est jamais négatif',
      approches: [
        {
          titre: 'Règle des signes',
          texte: r`Le carré d’un nombre, c’est ce nombre multiplié par lui-même. Pour un négatif : $(-3)^2 = (-3) \times (-3) = 9$. Moins par moins donne plus.

Donc un carré de réel est toujours positif ou nul, et $x^2 = -1$ n’a aucune solution réelle.`,
        },
        {
          titre: 'Attention aux parenthèses',
          texte: r`Ne confonds pas $(-3)^2$ et $-3^2$. Dans $(-3)^2$, c’est $-3$ qui est au carré : on obtient $9$. Dans $-3^2$, seul $3$ est au carré, puis on prend l’opposé : on obtient $-9$.

Quand on cherche $x$ tel que $x^2 = -9$, on élève tout le nombre $x$ au carré, comme dans $(-3)^2$.`,
        },
      ],
      exemple: { enonce: r`L’équation $x^2 = -4$ a-t-elle une solution réelle ?`, etapes: [r`Si $x$ est réel, $x^2 \geq 0$.`, r`Or $-4 < 0$.`, r`Donc aucune solution réelle : il faut le nombre $i$ pour en trouver.`] },
    },
    {
      id: 'x-i-carre',
      titre: 'i n’est pas un réel : i² vaut −1',
      approches: [
        {
          titre: 'Ce qui change avec i',
          texte: r`Pour un réel, un carré est positif. Mais $i$ n’est pas un réel : il a été inventé justement pour que son carré soit négatif. Par définition, $i^2 = -1$.

Donc $(3i)^2 = 9 \times i^2 = 9 \times (-1) = -9$, et non $9$.`,
        },
        {
          titre: 'Vérifier sur un calcul',
          texte: r`Écris chaque calcul en séparant le nombre et $i$ : $(2i)^2 = 2^2 \times i^2$.

Le nombre se calcule comme d’habitude : $2^2 = 4$. Le $i^2$ se remplace par $-1$. Résultat : $4 \times (-1) = -4$.`,
        },
      ],
      exemple: { enonce: r`Calcule $(4i)^2$.`, etapes: [r`$(4i)^2 = 4^2 \times i^2$`, r`$= 16 \times (-1)$`, r`$= -16$`] },
    },
    {
      id: 'x-puissance',
      titre: 'Une puissance n’est pas un produit par l’exposant',
      approches: [
        {
          titre: 'Retour aux réels',
          texte: r`$2^3$ ne vaut pas $2 \times 3 = 6$ : il vaut $2 \times 2 \times 2 = 8$. L’exposant dit combien de fois on multiplie le nombre par lui-même.

C’est la même chose avec $i$ : $i^4 = i \times i \times i \times i$, et non $4 \times i$.`,
        },
        {
          titre: 'En regroupant par deux',
          texte: r`Pour calculer $i^4$, regroupe les facteurs par deux : $i^4 = (i \times i) \times (i \times i) = i^2 \times i^2$.

Puis remplace chaque $i^2$ par $-1$ : $(-1) \times (-1) = 1$. Donc $i^4 = 1$.`,
        },
      ],
      exemple: { enonce: r`Calcule $i^3$.`, etapes: [r`$i^3 = i \times i \times i = i^2 \times i$`, r`$= (-1) \times i$`, r`$= -i$`] },
    },
    {
      id: 'x-signe',
      titre: 'Moins par moins donne plus',
      approches: [
        {
          titre: 'La règle des signes',
          texte: r`Le produit de deux nombres de même signe est positif ; de signes contraires, il est négatif. Donc $(-1) \times (-1) = 1$ et $(-2) \times (-5) = 10$.

Avec $i$ : $i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$.`,
        },
        {
          titre: 'Par une suite logique',
          texte: r`Regarde : $3 \times (-1) = -3$, $2 \times (-1) = -2$, $1 \times (-1) = -1$, $0 \times (-1) = 0$. À chaque ligne, le résultat augmente de $1$.

En continuant : $(-1) \times (-1) = 1$. Le résultat ne peut pas « redescendre » à $-1$.`,
        },
      ],
      exemple: { enonce: r`Calcule $(2i) \times (-3i)$.`, etapes: [r`$(2i) \times (-3i) = 2 \times (-3) \times i^2$`, r`$= -6 \times (-1)$`, r`$= 6$`] },
    },
    {
      id: 'x-cycle',
      titre: 'Les puissances paires de i ne valent pas toutes −1',
      approches: [
        {
          titre: 'Le cycle de 4',
          texte: r`Les puissances de $i$ suivent un cycle de 4 : $i$, $-1$, $-i$, $1$. Les puissances paires alternent : $i^2 = -1$, $i^4 = 1$, $i^6 = -1$, $i^8 = 1$.

Pour une puissance paire, regarde si l’exposant est un multiple de 4 : alors elle vaut $1$.`,
        },
        {
          titre: 'Par regroupement',
          texte: r`Écris la puissance avec des $i^2$ : $i^4 = i^2 \times i^2$, $i^6 = i^2 \times i^2 \times i^2$.

Chaque $i^2$ vaut $-1$. Avec deux facteurs $-1$, le produit est positif : $i^4 = 1$. Avec trois facteurs, il est négatif : $i^6 = -1$.`,
        },
      ],
      exemple: { enonce: r`Calcule $i^8$.`, etapes: [r`$i^8 = i^4 \times i^4$`, r`$= 1 \times 1$`, r`$= 1$`] },
    },
    {
      id: 'x-im',
      titre: 'La partie imaginaire est un réel',
      approches: [
        {
          titre: 'La définition',
          texte: r`Si $z = a + bi$ avec $a$ et $b$ réels, la partie imaginaire est $b$, pas $bi$. Par exemple, pour $z = 3 - 4i$, $\operatorname{Im}(z) = -4$.

La partie réelle et la partie imaginaire sont deux réels : ce sont les deux nombres qui décrivent $z$.`,
        },
        {
          titre: 'Retrouver z',
          texte: r`Vérifie ta réponse en reconstruisant $z$ : $z = \operatorname{Re}(z) + \operatorname{Im}(z) \times i$.

Si tu dis $\operatorname{Im}(z) = -4i$ pour $z = 3 - 4i$, tu obtiens $3 + (-4i) \times i = 3 + 4$, ce qui n’est pas $z$. Avec $\operatorname{Im}(z) = -4$, tu retrouves bien $3 - 4i$.`,
        },
      ],
      exemple: { enonce: r`Donne la partie imaginaire de $z = -2 + 9i$.`, etapes: [r`Le nombre devant $i$ est $9$.`, r`$\operatorname{Im}(z) = 9$ (un réel, sans $i$).`] },
    },
    {
      id: 'x-ordre',
      titre: 'Repérer la partie réelle, quel que soit l’ordre',
      approches: [
        {
          titre: 'Le nombre seul et le nombre devant i',
          texte: r`La partie réelle est le terme sans $i$ ; la partie imaginaire est le nombre qui multiplie $i$. La position dans l’écriture ne compte pas.

Pour $z = 2i - 7$ : le terme sans $i$ est $-7$, donc $\operatorname{Re}(z) = -7$ ; le nombre devant $i$ est $2$, donc $\operatorname{Im}(z) = 2$.`,
        },
        {
          titre: 'Réécrire d’abord',
          texte: r`Si l’ordre te gêne, commence par réécrire $z$ dans l’ordre habituel, réel d’abord : $2i - 7 = -7 + 2i$.

Ensuite, lis : la partie réelle est devant, la partie imaginaire est le nombre qui accompagne $i$.`,
        },
      ],
      exemple: { enonce: r`Donne la partie réelle de $z = 3i + 8$.`, etapes: [r`On réécrit : $z = 8 + 3i$.`, r`Le terme sans $i$ est $8$.`, r`$\operatorname{Re}(z) = 8$.`] },
    },
    {
      id: 'x-reel',
      titre: 'Un réel est un nombre complexe',
      approches: [
        {
          titre: 'Avec une partie imaginaire nulle',
          texte: r`Tout réel $a$ peut s’écrire $a + 0i$. C’est donc un nombre complexe, dont la partie imaginaire vaut $0$.

Par exemple $5 = 5 + 0i$ : $\operatorname{Re}(5) = 5$ et $\operatorname{Im}(5) = 0$.`,
        },
        {
          titre: 'Des ensembles emboîtés',
          texte: r`Tu connais déjà des ensembles emboîtés : les entiers sont des réels. De la même façon, les réels sont des complexes : $\mathbb{R}$ est contenu dans $\mathbb{C}$.

On n’a rien enlevé en passant aux complexes : on a seulement ajouté des nombres.`,
        },
      ],
      exemple: { enonce: r`Donne la partie imaginaire de $z = -8$.`, etapes: [r`$-8 = -8 + 0i$.`, r`$\operatorname{Im}(z) = 0$.`] },
    },
  ],

  // ─── Questions ───────────────────────────────────────────────────────────────
  questions: [
    // Principales
    {
      id: 'q-pourquoi',
      accompagnement: { raisonnement: 'r-pourquoi', prerequis: { question: 'p-carre-reel', explication: 'x-carre-negatif' }, nouveauxCas: ['t-carre-negatif-3', 't-carre-negatif'] },
      enonce: r`Pourquoi l’équation $x^2 = -1$ n’a-t-elle aucune solution réelle ?`,
      format: { kind: 'choix', choix: ['Parce que le carré d’un réel est toujours positif ou nul', 'Parce que −1 est un nombre trop petit', r`Parce que $(-1)^2 = -1$`, r`Elle a une solution réelle : $x = -1$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'equation-sans-solution-reelle' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['carre-negatif'] }, { si: { choix: 3 }, hypotheses: ['carre-negatif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu que −1 est trop petit : la taille ne compte pas. Le problème, c’est le signe : un carré n’est jamais négatif.' },
        { si: { choix: 2 }, texte: 'Tu as écrit (−1)² = −1 : en fait (−1)² = (−1) × (−1) = 1. Moins par moins donne plus.' },
        { si: { choix: 3 }, texte: 'Tu as proposé x = −1 : (−1)² = 1, pas −1.' },
      ],
      retourJuste: 'Oui : un carré de réel n’est jamais négatif. C’est pour cela qu’on a besoin d’un nouveau nombre.',
      retourFaux: r`La bonne réponse : le carré d’un réel est toujours positif ou nul. Par exemple $(-1)^2 = (-1) \times (-1) = 1$.`,
    },
    {
      id: 'q-i2',
      accompagnement: { raisonnement: 'r-i2', nouveauxCas: ['t-i-carre-3', 't-i-carre'] },
      enonce: r`Calcule $i^2$.`,
      format: { kind: 'complexe', attendu: '-1', forme: true },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'restituer', contexte: 'definition-de-i' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['i-carre'] }, { si: { valeur: '2i' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $i^2 = -1$, c’est la définition de $i$.`,
      retourFaux: r`Par définition, $i^2 = -1$.`,
    },
    {
      id: 'q-3i-carre',
      accompagnement: { raisonnement: 'r-3i-carre', prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-signe', 't-i-carre-3'] },
      enonce: r`Calcule $(3i)^2$.`,
      format: { kind: 'complexe', attendu: '-9', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-carre', contexte: 'multiple-de-i' } },
      aide: r`Sépare le nombre et $i$ : $(3i)^2 = 3^2 \times i^2$.`,
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['i-carre'] }, { si: { valeur: '6i' }, hypotheses: ['puissance-produit'] }, { si: { valeur: '-6' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Bien : $(3i)^2 = 9 \times i^2 = -9$.`,
      retourFaux: r`$(3i)^2 = 3^2 \times i^2 = 9 \times (-1) = -9$.`,
    },
    {
      id: 'q-i4',
      accompagnement: { raisonnement: 'r-i4', guidage: ['g-i4-produit'], prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-puissance-4', 't-puissance-3'] },
      enonce: r`Calcule $i^4$.`,
      format: { kind: 'complexe', attendu: '1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-puissance', contexte: 'puissance-de-i' } },
      aide: r`Écris $i^4 = i^2 \times i^2$, puis remplace chaque $i^2$ par $-1$.`,
      diagnostics: [{ si: { valeur: '4i' }, hypotheses: ['puissance-produit'] }, { si: { valeur: '-1' }, hypotheses: ['signe-produit', 'cycle-puissances'] }],
      retourJuste: r`Oui : $i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$.`,
      retourFaux: r`$i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$.`,
    },
    {
      id: 'q-i5',
      accompagnement: { raisonnement: 'r-i5', guidage: ['g-i5-i4'], prerequis: { question: 'p-i4', explication: 'e-puissances' }, nouveauxCas: ['t-puissance-3', 't-puissance-4'] },
      enonce: r`Calcule $i^5$.`,
      format: { kind: 'complexe', attendu: 'i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-puissance', contexte: 'puissance-de-i' } },
      diagnostics: [{ si: { valeur: '5i' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $i^5 = i^4 \times i = i$. Le cycle recommence.`,
      retourFaux: r`$i^5 = i^4 \times i = 1 \times i = i$.`,
    },
    {
      id: 'q-im-3-4i',
      accompagnement: { raisonnement: 'r-im-3-4i', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-im', 't-im-2'] },
      enonce: r`Quelle est la partie imaginaire de $z = 3 - 4i$ ?`,
      format: { kind: 'complexe', attendu: '-4', forme: true },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-re-im', contexte: 'ecriture-ordonnee' } },
      diagnostics: [{ si: { valeur: '-4i' }, hypotheses: ['im-avec-i'] }, { si: { valeur: '3' }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $\operatorname{Im}(z) = -4$, un réel, signe compris.`,
      retourFaux: r`La partie imaginaire est le réel qui multiplie $i$, avec son signe : $\operatorname{Im}(z) = -4$.`,
    },
    {
      id: 'q-re-2i-7',
      accompagnement: { raisonnement: 'r-re-2i-7', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-ordre', 't-ordre-2'] },
      enonce: r`Quelle est la partie réelle de $z = 2i - 7$ ?`,
      format: { kind: 'complexe', attendu: '-7', forme: true },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'ecriture-non-ordonnee' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['re-im-ordre'] }, { si: { valeur: '2i' }, hypotheses: ['re-im-ordre'] }],
      pourquoiFaux: [
        { si: { valeur: '2' }, texte: 'Tu as répondu 2 parce qu’il est écrit en premier. Mais 2 est collé au i : c’est la partie imaginaire. Le repère, c’est le i, pas la place dans l’écriture.' },
        { si: { valeur: '2i' }, texte: 'Tu as répondu 2i : le terme avec i est la partie imaginaire. La partie réelle est le nombre SANS i.' },
      ],
      retourJuste: r`Bien vu : $z = -7 + 2i$, donc $\operatorname{Re}(z) = -7$. L’ordre d’écriture ne compte pas.`,
      retourFaux: r`Le terme sans $i$ est $-7$ : $z = -7 + 2i$, donc $\operatorname{Re}(z) = -7$.`,
    },
    {
      id: 'q-im-5',
      accompagnement: { raisonnement: 'r-im-5', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-reel', 't-reel-3'] },
      enonce: r`Quelle est la partie imaginaire de $z = 5$ ?`,
      format: { kind: 'choix', choix: [r`$0$`, r`$5$`, r`Elle n’existe pas : $5$ n’est pas un nombre complexe`, r`$i$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'nombre-reel' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['re-im-ordre'] }, { si: { choix: 2 }, hypotheses: ['reel-pas-complexe'] }, { si: { choix: 3 }, hypotheses: ['im-avec-i'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu 5 : 5 est la partie RÉELLE. 5 = 5 + 0i, donc la partie imaginaire est 0.' },
        { si: { choix: 2 }, texte: 'Tu as répondu que 5 n’est pas complexe : tout réel est un complexe, avec une partie imaginaire nulle.' },
        { si: { choix: 3 }, texte: 'Tu as répondu i : la partie imaginaire est le réel devant i, sans le i. Ici c’est 0.' },
      ],
      retourJuste: r`Oui : $5 = 5 + 0i$, donc $\operatorname{Im}(5) = 0$.`,
      retourFaux: r`$5 = 5 + 0i$ : c’est un nombre complexe, de partie imaginaire $0$.`,
    },
    {
      id: 'q-classer',
      accompagnement: { raisonnement: 'r-classer', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-classer-2', 't-reel-3'] },
      enonce: 'Range chaque nombre : réel, imaginaire pur, ou ni l’un ni l’autre.',
      format: {
        kind: 'classement',
        elements: [r`$-3$`, r`$2i$`, r`$1 + i$`, r`$-4i$`, r`$7$`],
        categories: [{ id: 'reel', label: 'Réel' }, { id: 'imaginaire-pur', label: 'Imaginaire pur' }, { id: 'autre', label: 'Ni l’un ni l’autre' }],
        attendu: ['reel', 'imaginaire-pur', 'autre', 'imaginaire-pur', 'reel'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer', contexte: 'reel-imaginaire-pur' } },
      retourJuste: 'Parfait : partie imaginaire nulle → réel ; partie réelle nulle → imaginaire pur ; sinon, ni l’un ni l’autre.',
      retourFaux: r`Regarde les deux parties : $-3$ et $7$ sont réels ($\operatorname{Im} = 0$) ; $2i$ et $-4i$ sont imaginaires purs ($\operatorname{Re} = 0$) ; $1 + i$ n’est ni l’un ni l’autre.`,
    },
    {
      id: 'q-equation',
      accompagnement: { raisonnement: 'r-equation', guidage: ['g-eq-forme'], prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-equation-2', 't-carre-negatif'] },
      enonce: r`L’équation $x^2 = -4$ a deux solutions complexes. Donne celle dont la partie imaginaire est positive.`,
      format: { kind: 'complexe', attendu: '2i', forme: true },
      indice: r`$-4 = 4 \times (-1)$. Et $-1$, c’est quel nombre au carré ? Écris $-4$ comme un carré, puis lis la solution.`,
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre', contexte: 'equation-x2-negatif' } },
      aide: r`Cherche un nombre de la forme $bi$ : $(bi)^2 = b^2 \times i^2 = -b^2$.`,
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['carre-negatif'] }, { si: { valeur: '-2' }, hypotheses: ['carre-negatif'] }],
      retourJuste: r`Exact : $(2i)^2 = 4i^2 = -4$. L’autre solution est $-2i$.`,
      retourFaux: r`$(2i)^2 = 4 \times i^2 = -4$ : la solution cherchée est $2i$ (l’autre est $-2i$).`,
    },

    // Sondes (aucune preuve sur la notion)
    { id: 's-carre-neg-1', enonce: r`Calcule $(-3)^2$.`, format: { kind: 'complexe', attendu: '9', forme: false }, sonde: { hypothese: 'carre-negatif', pour: [{ valeur: '-9' }] }, retourJuste: r`Oui : $(-3)^2 = 9$.`, retourFaux: r`$(-3)^2 = (-3) \times (-3) = 9$.` },
    { id: 's-carre-neg-2', retiree: true, enonce: 'Vrai ou faux : le carré d’un nombre réel peut être négatif.', format: { kind: 'vrai-faux', bonne: false }, sonde: { hypothese: 'carre-negatif', pour: [{ vf: true }] }, retourJuste: 'Exact : un carré de réel est toujours positif ou nul.', retourFaux: 'Faux : un carré de réel est toujours positif ou nul.' },
    { id: 's-i-carre-1', retiree: true, enonce: r`Vrai ou faux : $i$ est un nombre réel.`, format: { kind: 'vrai-faux', bonne: false }, sonde: { hypothese: 'i-carre', pour: [{ vf: true }] }, retourJuste: r`Exact : $i$ n’est pas un réel, son carré est négatif.`, retourFaux: r`Faux : $i$ n’est pas un réel, puisque $i^2 = -1$.` },
    { id: 's-i-carre-2', enonce: r`Calcule $(2i)^2$.`, format: { kind: 'complexe', attendu: '-4', forme: false }, sonde: { hypothese: 'i-carre', pour: [{ valeur: '4' }] }, retourJuste: r`Oui : $(2i)^2 = 4i^2 = -4$.`, retourFaux: r`$(2i)^2 = 4 \times i^2 = -4$.` },
    { id: 's-puissance-1', enonce: r`Que vaut $2^3$ ?`, format: { kind: 'choix', choix: [r`$6$`, r`$8$`, r`$9$`, r`$5$`], bonne: 1 }, sonde: { hypothese: 'puissance-produit', pour: [{ choix: 0 }] }, retourJuste: r`Oui : $2^3 = 2 \times 2 \times 2 = 8$.`, retourFaux: r`$2^3 = 2 \times 2 \times 2 = 8$.` },
    { id: 's-puissance-2', enonce: r`Que signifie $a^4$ ?`, format: { kind: 'choix', choix: [r`$a \times a \times a \times a$`, r`$4 \times a$`, r`$a + a + a + a$`, r`$a + 4$`], bonne: 0 }, sonde: { hypothese: 'puissance-produit', pour: [{ choix: 1 }, { choix: 2 }] }, retourJuste: 'Exact : une puissance est une multiplication répétée.', retourFaux: r`$a^4 = a \times a \times a \times a$ : une multiplication répétée.` },
    { id: 's-signe-1', enonce: r`Calcule $(-1) \times (-1)$.`, format: { kind: 'complexe', attendu: '1', forme: false }, sonde: { hypothese: 'signe-produit', pour: [{ valeur: '-1' }] }, retourJuste: 'Oui : moins par moins donne plus.', retourFaux: r`$(-1) \times (-1) = 1$ : moins par moins donne plus.` },
    { id: 's-signe-2', enonce: r`Calcule $(-2) \times (-5)$.`, format: { kind: 'complexe', attendu: '10', forme: false }, sonde: { hypothese: 'signe-produit', pour: [{ valeur: '-10' }] }, retourJuste: r`Oui : $(-2) \times (-5) = 10$.`, retourFaux: r`$(-2) \times (-5) = 10$ : deux facteurs négatifs donnent un produit positif.` },
    { id: 's-cycle-1', retiree: true, enonce: r`Vrai ou faux : toutes les puissances paires de $i$ valent $-1$.`, format: { kind: 'vrai-faux', bonne: false }, sonde: { hypothese: 'cycle-puissances', pour: [{ vf: true }] }, retourJuste: r`Exact : par exemple $i^4 = 1$.`, retourFaux: r`Faux : $i^2 = -1$ mais $i^4 = 1$.` },
    { id: 's-cycle-2', enonce: r`Calcule $i^8$.`, format: { kind: 'complexe', attendu: '1', forme: false }, sonde: { hypothese: 'cycle-puissances', pour: [{ valeur: '-1' }] }, retourJuste: r`Oui : $i^8 = i^4 \times i^4 = 1$.`, retourFaux: r`$i^8 = i^4 \times i^4 = 1 \times 1 = 1$.` },
    { id: 's-im-1', retiree: true, enonce: r`Vrai ou faux : la partie imaginaire de $z = a + bi$ est le réel $b$, sans le $i$.`, format: { kind: 'vrai-faux', bonne: true }, sonde: { hypothese: 'im-avec-i', pour: [{ vf: false }] }, retourJuste: r`Exact : $\operatorname{Im}(z) = b$.`, retourFaux: r`C’est vrai : $\operatorname{Im}(z) = b$, un réel.` },
    { id: 's-im-2', enonce: r`Quelle est la partie imaginaire de $z = -2 + 9i$ ?`, format: { kind: 'choix', choix: [r`$9$`, r`$9i$`, r`$-2$`, r`$-2 + 9i$`], bonne: 0 }, sonde: { hypothese: 'im-avec-i', pour: [{ choix: 1 }] }, retourJuste: r`Oui : $\operatorname{Im}(z) = 9$.`, retourFaux: r`$\operatorname{Im}(z) = 9$, sans le $i$.` },
    { id: 's-ordre-1', enonce: r`Quelle est la partie réelle de $z = -5 + 2i$ ?`, format: { kind: 'choix', choix: [r`$-5$`, r`$2$`, r`$2i$`, r`$-5 + 2i$`], bonne: 0 }, sonde: { hypothese: 're-im-ordre', pour: [{ choix: 1 }, { choix: 2 }] }, retourJuste: r`Oui : $\operatorname{Re}(z) = -5$.`, retourFaux: r`Le terme sans $i$ est $-5$ : $\operatorname{Re}(z) = -5$.` },
    { id: 's-ordre-2', enonce: r`Dans $z = 3i + 8$, que représente le nombre $8$ ?`, format: { kind: 'choix', choix: ['La partie réelle de z', 'La partie imaginaire de z'], bonne: 0 }, sonde: { hypothese: 're-im-ordre', pour: [{ choix: 1 }] }, retourJuste: 'Exact : 8 est le terme sans i, c’est la partie réelle.', retourFaux: r`$8$ est le terme sans $i$ : c’est la partie réelle, même écrit en second.` },
    { id: 's-reel-1', retiree: true, enonce: r`Vrai ou faux : le nombre $5$ peut s’écrire $5 + 0i$.`, format: { kind: 'vrai-faux', bonne: true }, sonde: { hypothese: 'reel-pas-complexe', pour: [{ vf: false }] }, retourJuste: 'Exact.', retourFaux: r`C’est vrai : $5 = 5 + 0i$.` },
    { id: 's-reel-2', retiree: true, enonce: 'Vrai ou faux : tout nombre réel est aussi un nombre complexe.', format: { kind: 'vrai-faux', bonne: true }, sonde: { hypothese: 'reel-pas-complexe', pour: [{ vf: false }] }, retourJuste: 'Exact : un réel est un complexe de partie imaginaire nulle.', retourFaux: 'C’est vrai : un réel est un complexe de partie imaginaire nulle.' },

    // Transferts (évalués, dans une autre situation que la question d'origine)
    {
      id: 't-carre-negatif',
      enonce: 'Laquelle de ces équations n’a aucune solution réelle ?',
      format: { kind: 'choix', choix: [r`$x^2 = 4$`, r`$x^2 = 0$`, r`$x^2 = -9$`, r`$x^2 = 9$`], bonne: 2 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'reconnaitre-equation' } },
      retourJuste: r`Oui : $x^2 = -9$ demanderait un carré négatif.`,
      retourFaux: r`C’est $x^2 = -9$ : aucun réel n’a un carré négatif.`,
    },
    {
      id: 't-carre-negatif-2',
      retiree: true,
      enonce: r`Vrai ou faux : $(-4)^2 = -16$.`,
      format: { kind: 'vrai-faux', bonne: false },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-carre', contexte: 'verifier-une-egalite' } },
      diagnostics: [{ si: { vf: true }, hypotheses: ['carre-negatif'] }],
      retourJuste: r`Exact : $(-4)^2 = 16$.`,
      retourFaux: r`Faux : $(-4)^2 = (-4) \times (-4) = 16$.`,
    },
    {
      id: 't-i-carre',
      enonce: r`Calcule $i \times (-i)$.`,
      format: { kind: 'complexe', attendu: '1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-produit', contexte: 'oppose-de-i' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['i-carre'] }],
      retourJuste: r`Oui : $i \times (-i) = -i^2 = 1$.`,
      retourFaux: r`$i \times (-i) = -i^2 = -(-1) = 1$.`,
    },
    {
      id: 't-i-carre-2',
      retiree: true,
      enonce: r`Vrai ou faux : $(5i)^2 = 25$.`,
      format: { kind: 'vrai-faux', bonne: false },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-carre', contexte: 'verifier-une-egalite' } },
      diagnostics: [{ si: { vf: true }, hypotheses: ['i-carre'] }],
      retourJuste: r`Exact : $(5i)^2 = 25i^2 = -25$.`,
      retourFaux: r`Faux : $(5i)^2 = 25 \times i^2 = -25$.`,
    },
    {
      id: 't-puissance',
      retiree: true,
      enonce: r`Lequel de ces nombres est égal à $i^3$ ?`,
      format: { kind: 'choix', choix: [r`$3i$`, r`$-i$`, r`$-1$`, r`$i$`], bonne: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-puissance', contexte: 'choisir-parmi-propositions' } },
      diagnostics: [{ si: { choix: 0 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Oui : $i^3 = i^2 \times i = -i$.`,
      retourFaux: r`$i^3 = i^2 \times i = (-1) \times i = -i$.`,
    },
    {
      id: 't-puissance-2',
      retiree: true,
      enonce: r`Vrai ou faux : $i^6 = 6i$.`,
      format: { kind: 'vrai-faux', bonne: false },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-puissance', contexte: 'verifier-une-egalite' } },
      diagnostics: [{ si: { vf: true }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $i^6 = i^4 \times i^2 = -1$.`,
      retourFaux: r`Faux : $i^6 = i^4 \times i^2 = 1 \times (-1) = -1$.`,
    },
    {
      id: 't-signe',
      enonce: r`Calcule $(2i) \times (-3i)$.`,
      format: { kind: 'complexe', attendu: '6', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-produit', contexte: 'deux-imaginaires-purs' } },
      diagnostics: [{ si: { valeur: '-6' }, hypotheses: ['signe-produit'] }],
      retourJuste: r`Oui : $2 \times (-3) \times i^2 = -6 \times (-1) = 6$.`,
      retourFaux: r`$(2i) \times (-3i) = -6 \times i^2 = -6 \times (-1) = 6$.`,
    },
    {
      id: 't-signe-2',
      enonce: r`Calcule $(-i) \times (-i)$.`,
      format: { kind: 'complexe', attendu: '-1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-produit', contexte: 'oppose-de-i' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['signe-produit'] }],
      retourJuste: r`Oui : $(-i) \times (-i) = i^2 = -1$.`,
      retourFaux: r`$(-i) \times (-i) = (+1) \times i^2 = -1$ : les deux signes moins donnent plus, puis $i^2 = -1$.`,
    },
    {
      id: 't-cycle',
      retiree: true,
      enonce: r`Vrai ou faux : $i^{12} = -1$.`,
      format: { kind: 'vrai-faux', bonne: false },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'calculer-puissance', contexte: 'verifier-une-egalite' } },
      diagnostics: [{ si: { vf: true }, hypotheses: ['cycle-puissances'] }],
      retourJuste: r`Exact : $12$ est un multiple de $4$, donc $i^{12} = 1$.`,
      retourFaux: r`Faux : $i^{12} = (i^4)^3 = 1^3 = 1$.`,
    },
    {
      id: 't-cycle-2',
      enonce: r`Calcule $i^2 \times i^2$.`,
      format: { kind: 'complexe', attendu: '1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-produit', contexte: 'produit-de-puissances' } },
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['cycle-puissances'] }],
      retourJuste: r`Oui : $(-1) \times (-1) = 1$.`,
      retourFaux: r`$i^2 \times i^2 = (-1) \times (-1) = 1$.`,
    },
    {
      id: 't-im',
      enonce: r`Écris le nombre complexe dont la partie réelle est $4$ et la partie imaginaire est $-1$.`,
      format: { kind: 'complexe', attendu: '4-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-forme-algebrique', contexte: 'a-partir-de-re-im' } },
      diagnostics: [{ si: { valeur: '-1+4i' }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $z = 4 - i$.`,
      retourFaux: r`$z = \operatorname{Re}(z) + \operatorname{Im}(z) \times i = 4 + (-1)i = 4 - i$.`,
    },
    {
      id: 't-im-2',
      enonce: r`Pour $z = 7 - 3i$, quelle égalité est vraie ?`,
      format: { kind: 'choix', choix: [r`$\operatorname{Im}(z) = -3$`, r`$\operatorname{Im}(z) = -3i$`, r`$\operatorname{Im}(z) = 3$`, r`$\operatorname{Im}(z) = 7$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'notation-re-im' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['im-avec-i'] }, { si: { choix: 3 }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $\operatorname{Im}(z) = -3$.`,
      retourFaux: r`$\operatorname{Im}(z) = -3$ : un réel, signe compris, sans le $i$.`,
    },
    {
      id: 't-ordre',
      enonce: r`Écris le nombre complexe dont la partie imaginaire est $3$ et la partie réelle est $-2$.`,
      format: { kind: 'complexe', attendu: '-2+3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-forme-algebrique', contexte: 'a-partir-de-re-im' } },
      diagnostics: [{ si: { valeur: '3-2i' }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $z = -2 + 3i$.`,
      retourFaux: r`La partie réelle est le terme sans $i$ : $z = -2 + 3i$.`,
    },
    {
      id: 't-ordre-2',
      enonce: r`Pour $z = -6i + 1$, quelle affirmation est vraie ?`,
      format: { kind: 'choix', choix: [r`$\operatorname{Re}(z) = 1$ et $\operatorname{Im}(z) = -6$`, r`$\operatorname{Re}(z) = -6$ et $\operatorname{Im}(z) = 1$`, r`$\operatorname{Re}(z) = -6i$ et $\operatorname{Im}(z) = 1$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'notation-re-im' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['re-im-ordre'] }, { si: { choix: 2 }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $z = 1 - 6i$.`,
      retourFaux: r`On réécrit $z = 1 - 6i$ : $\operatorname{Re}(z) = 1$ et $\operatorname{Im}(z) = -6$.`,
    },
    {
      id: 't-reel',
      enonce: r`Écris le nombre complexe dont la partie réelle est $-8$ et la partie imaginaire est $0$.`,
      format: { kind: 'complexe', attendu: '-8', forme: false },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecrire-forme-algebrique', contexte: 'partie-imaginaire-nulle' } },
      retourJuste: r`Oui : $-8 + 0i = -8$. C’est un réel, et aussi un nombre complexe.`,
      retourFaux: r`$z = -8 + 0 \times i = -8$ : un réel est un complexe de partie imaginaire nulle.`,
    },
    {
      id: 't-reel-2',
      retiree: true,
      enonce: r`Vrai ou faux : tout réel $a$ peut s’écrire $a + 0i$, donc $\mathbb{R}$ est contenu dans $\mathbb{C}$.`,
      format: { kind: 'vrai-faux', bonne: true },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'justifier', contexte: 'ensembles-de-nombres' } },
      diagnostics: [{ si: { vf: false }, hypotheses: ['reel-pas-complexe'] }],
      retourJuste: 'Exact.',
      retourFaux: r`C’est vrai : $a = a + 0i$, donc tout réel est un complexe.`,
    },

    // ─── Phase corrective (20 décembre 2026) ───────────────────────────────────
    // Sondes sans vrai/faux : une bonne réponse au hasard est moins probable et les choix distinguent des raisonnements.
    { id: 's-carre-neg-3', enonce: r`Quel nombre réel a pour carré $-16$ ?`, format: { kind: 'choix', choix: [r`$4$`, r`$-4$`, 'Aucun nombre réel', r`$16$`], bonne: 2 }, sonde: { hypothese: 'carre-negatif', pour: [{ choix: 1 }] }, retourJuste: 'Exact : le carré d’un réel est toujours positif ou nul, donc aucun réel n’a pour carré −16.', retourFaux: r`Aucun réel : $4^2 = 16$ et $(-4)^2 = 16$, jamais $-16$.` },
    { id: 's-i-carre-3', enonce: r`Le nombre $i$ est-il un nombre réel ?`, format: { kind: 'choix', choix: ['Oui, un réel positif', 'Oui, un réel négatif', r`Non : son carré vaut $-1$, ce qui est impossible pour un réel`, r`Oui, c’est le nombre $1$`], bonne: 2 }, sonde: { hypothese: 'i-carre', pour: [{ choix: 0 }, { choix: 1 }, { choix: 3 }] }, retourJuste: r`Exact : aucun réel n’a un carré négatif, donc $i$ n’est pas un réel.`, retourFaux: r`$i$ n’est pas un réel : son carré vaut $-1$, et le carré d’un réel n’est jamais négatif.` },
    { id: 's-cycle-3', enonce: r`Que vaut $(i^2)^2$ ?`, format: { kind: 'choix', choix: [r`$1$`, r`$-1$`, r`$4i$`, r`$-2$`], bonne: 0 }, sonde: { hypothese: 'cycle-puissances', pour: [{ choix: 1 }] }, retourJuste: r`Oui : $(i^2)^2 = (-1)^2 = 1$.`, retourFaux: r`$(i^2)^2 = (-1)^2 = (-1) \times (-1) = 1$.` },
    { id: 's-im-3', enonce: r`Pour $z = a + bi$, avec $a$ et $b$ réels, que vaut $\operatorname{Im}(z)$ ?`, format: { kind: 'choix', choix: [r`$b$`, r`$bi$`, r`$a$`, r`$a + bi$`], bonne: 0 }, sonde: { hypothese: 'im-avec-i', pour: [{ choix: 1 }] }, retourJuste: r`Exact : $\operatorname{Im}(z) = b$, un réel, sans le $i$.`, retourFaux: r`$\operatorname{Im}(z) = b$ : le réel qui multiplie $i$, sans le $i$.` },
    { id: 's-reel-3', enonce: r`Le nombre $5$ est-il un nombre complexe ?`, format: { kind: 'choix', choix: [r`Oui : $5 = 5 + 0i$`, r`Non : il n’y a pas de $i$`, 'Non : c’est un réel, pas un complexe', r`Seulement si on lui ajoute $i$`], bonne: 0 }, sonde: { hypothese: 'reel-pas-complexe', pour: [{ choix: 1 }, { choix: 2 }] }, retourJuste: 'Exact : un réel est un complexe de partie imaginaire nulle.', retourFaux: r`Oui : $5 = 5 + 0i$, un complexe de partie imaginaire nulle.` },
    { id: 's-reel-4', enonce: r`Quelle est l’écriture $a + bi$ du réel $-3$ ?`, format: { kind: 'choix', choix: [r`$-3 + 0i$`, 'Il n’en a pas : c’est un réel', r`$0 - 3i$`, r`$-3i$`], bonne: 0 }, sonde: { hypothese: 'reel-pas-complexe', pour: [{ choix: 1 }] }, retourJuste: r`Oui : $-3 = -3 + 0i$.`, retourFaux: r`$-3 = -3 + 0i$ : partie réelle $-3$, partie imaginaire $0$.` },

    // Nouveaux cas (évalués) : chacun fait mobiliser un AUTRE raisonnement que la question qu'il suit.
    {
      id: 't-carre-negatif-3',
      enonce: r`Résous dans $\mathbb{R}$ l’équation $x^2 = -25$.`,
      format: { kind: 'choix', choix: [r`$x = 5$ ou $x = -5$`, r`$x = -5$`, 'Aucune solution réelle', r`$x = 25$`], bonne: 2 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'resoudre', contexte: 'equation-dans-les-reels' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre-negatif'] }],
      retourJuste: r`Exact : un carré de réel n’est jamais négatif, donc $x^2 = -25$ n’a pas de solution réelle.`,
      retourFaux: r`$5^2 = 25$ et $(-5)^2 = 25$ : aucun réel n’a pour carré $-25$. Pas de solution dans $\mathbb{R}$.`,
    },
    {
      id: 't-i-carre-3',
      enonce: r`Calcule $i^2 + 1$.`,
      format: { kind: 'complexe', attendu: '0', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-expression', contexte: 'expression-avec-i2' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['i-carre'] }],
      retourJuste: r`Oui : $i^2 + 1 = -1 + 1 = 0$.`,
      retourFaux: r`On remplace $i^2$ par $-1$ : $i^2 + 1 = -1 + 1 = 0$.`,
    },
    {
      id: 't-puissance-3',
      enonce: r`Pour calculer $i^7$, quelle démarche est juste ?`,
      format: { kind: 'choix', choix: [r`$i^7 = 7 \times i = 7i$`, r`$i^7 = i^4 \times i^3 = 1 \times (-i) = -i$`, r`$i^7 = i^4 \times i^3 = 1 \times i = i$`], bonne: 1 },
      evaluation: { niveau: 'application', situation: { capacite: 'decomposer-puissance', contexte: 'exposant-superieur-a-4' } },
      diagnostics: [{ si: { choix: 0 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : on sépare $i^4 = 1$, puis $i^3 = -i$.`,
      retourFaux: r`$i^7 = i^4 \times i^3 = 1 \times (-i) = -i$ : on met de côté $i^4$, qui vaut $1$.`,
    },
    {
      id: 't-puissance-4',
      enonce: r`Quelle écriture est égale à $i^6$ ?`,
      format: { kind: 'choix', choix: [r`$i \times i \times i \times i \times i \times i$`, r`$6 \times i$`, r`$i + i + i + i + i + i$`, r`$i^2 \times 3$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'traduire-puissance', contexte: 'ecriture-en-produit' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }, { si: { choix: 2 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : six facteurs égaux à $i$.`,
      retourFaux: r`$i^6$ est le produit de six facteurs égaux à $i$ : $i \times i \times i \times i \times i \times i$.`,
    },
    {
      id: 't-cycle-3',
      enonce: r`Range chaque puissance de $i$ selon sa valeur.`,
      format: {
        kind: 'classement',
        elements: [r`$i^2$`, r`$i^4$`, r`$i^6$`, r`$i^8$`],
        categories: [{ id: 'un', label: 'Vaut 1' }, { id: 'moins-un', label: 'Vaut −1' }],
        attendu: ['moins-un', 'un', 'moins-un', 'un'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer', contexte: 'puissances-paires-de-i' } },
      diagnostics: [{ si: { element: 1, categorie: 'moins-un' }, hypotheses: ['cycle-puissances'] }, { si: { element: 3, categorie: 'moins-un' }, hypotheses: ['cycle-puissances'] }],
      retourJuste: r`Exact : $i^4 = i^8 = 1$ et $i^2 = i^6 = -1$. Les puissances reviennent tous les 4.`,
      retourFaux: r`$i^2 = -1$, $i^4 = 1$, $i^6 = i^4 \times i^2 = -1$, $i^8 = i^4 \times i^4 = 1$ : seules les puissances dont l’exposant est un multiple de 4 valent $1$.`,
    },
    {
      id: 't-reel-3',
      enonce: r`Quel ensemble contient à la fois $3$, $-2i$ et $1 + i$ ?`,
      format: { kind: 'choix', choix: [r`$\mathbb{C}$`, r`$\mathbb{R}$`, 'Aucun ensemble', r`$\mathbb{C}$ contient $-2i$ et $1 + i$, mais pas $3$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'ensembles-de-nombres' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['reel-pas-complexe'] }, { si: { choix: 2 }, hypotheses: ['reel-pas-complexe'] }],
      retourJuste: r`Exact : $3 = 3 + 0i$ est aussi un nombre complexe, donc les trois sont dans $\mathbb{C}$.`,
      retourFaux: r`Les trois sont dans $\mathbb{C}$ : $3 = 3 + 0i$ est un complexe de partie imaginaire nulle.`,
    },
    {
      id: 't-classer-2',
      enonce: 'Lequel de ces nombres est imaginaire pur ?',
      format: { kind: 'choix', choix: [r`$-5i$`, r`$-5$`, r`$1 - 5i$`, r`$5 + i$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre', contexte: 'imaginaire-pur' } },
      retourJuste: r`Exact : $-5i = 0 - 5i$ a une partie réelle nulle.`,
      retourFaux: r`$-5i = 0 - 5i$ : partie réelle nulle, c’est un imaginaire pur. $-5$ est réel ; $1 - 5i$ et $5 + i$ ne sont ni l’un ni l’autre.`,
    },
    {
      id: 't-equation-2',
      enonce: r`Le nombre $3i$ est-il solution de l’équation $x^2 = -9$ ?`,
      format: { kind: 'choix', choix: [r`Oui, car $(3i)^2 = 9i^2 = -9$`, r`Non, car $(3i)^2 = 9$`, r`Non, car $(3i)^2 = 6i$`, r`Oui, car $3i \times 3i = 9i$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'verifier-solution', contexte: 'equation-x2-negatif' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['i-carre'] }, { si: { choix: 2 }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : on remplace $x$ par $3i$ et on calcule $(3i)^2 = 9i^2 = -9$.`,
      retourFaux: r`$(3i)^2 = 3^2 \times i^2 = 9 \times (-1) = -9$ : $3i$ est bien solution.`,
    },

    // ─── Variantes (mission mathématiques, phase B) : posées À LA PLACE des questions du parcours quand l'élève refait la
    // séance. Même niveau, autre situation (autre démarche ou autre représentation), jamais un simple changement de
    // nombres. Sans elles, refaire la séance n'apporterait aucune nouvelle preuve (règle R2).
    {
      id: 'v-pourquoi',
      accompagnement: { raisonnement: 'r-pourquoi', prerequis: { question: 'p-carre-reel', explication: 'x-carre-negatif' }, nouveauxCas: ['t-carre-negatif-3', 't-carre-negatif'] },
      enonce: r`Un élève affirme : « $-3$ est solution de $x^2 = -9$, car $-3 \times 3 = -9$. » Où est l’erreur ?`,
      format: {
        kind: 'choix',
        choix: [
          r`$x^2$ veut dire $x \times x$ : $(-3)^2 = 9$, et aucun réel n’a un carré négatif`,
          r`Il fallait prendre $x = 3$`,
          r`Il fallait prendre $x = -9$`,
          'Il n’y a pas d’erreur',
        ],
        bonne: 0,
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'critiquer', contexte: 'fausse-solution-reelle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre-negatif'] }, { si: { choix: 3 }, hypotheses: ['carre-negatif'] }],
      retourJuste: r`Exact : $(-3)^2 = (-3) \times (-3) = 9$. Le carré d’un réel n’est jamais négatif : $x^2 = -9$ n’a aucune solution réelle.`,
      retourFaux: r`$x^2 = x \times x$ : $(-3)^2 = (-3) \times (-3) = 9$ et $3^2 = 9$. Le carré d’un réel est toujours positif ou nul, donc $x^2 = -9$ n’a aucune solution réelle.`,
    },
    {
      id: 'v-i2',
      accompagnement: { raisonnement: 'r-i2', nouveauxCas: ['t-i-carre-3', 't-i-carre'] },
      enonce: r`Quelle phrase définit le nombre $i$ ?`,
      format: {
        kind: 'choix',
        choix: [r`$i$ est un nombre complexe, qui n’est pas réel, tel que $i^2 = -1$`, r`$i$ est le nombre réel $\sqrt{-1}$`, r`$i$ est un nombre tel que $i^2 = 1$`, r`$i$ est un réel négatif`],
        bonne: 0,
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre', contexte: 'definition-par-propriete' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['i-carre'] }],
      retourJuste: r`Exact : $i$ n’est pas un réel ; on le définit par la propriété $i^2 = -1$.`,
      retourFaux: r`Par définition, $i$ est un nombre complexe non réel tel que $i^2 = -1$. On n’écrit pas $\sqrt{-1}$ : la racine carrée n’est définie que pour les réels positifs ou nuls.`,
    },
    {
      id: 'v-3i-carre',
      accompagnement: { raisonnement: 'r-3i-carre', prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-signe', 't-i-carre-3'] },
      enonce: r`Développe et simplifie $(1 + i)^2$.`,
      format: { kind: 'complexe', attendu: '2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'developper-carre', contexte: 'binome-complexe' } },
      aide: r`Utilise $(a + b)^2 = a^2 + 2ab + b^2$, puis remplace $i^2$ par $-1$.`,
      diagnostics: [{ si: { valeur: '2+2i' }, hypotheses: ['i-carre'] }],
      retourJuste: r`Exact : $(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$.`,
      retourFaux: r`$(1 + i)^2 = 1^2 + 2 \times 1 \times i + i^2 = 1 + 2i - 1 = 2i$.`,
    },
    {
      id: 'v-i4',
      accompagnement: { raisonnement: 'r-i4', prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-puissance-4', 't-puissance-3'] },
      enonce: r`Calcule $i^{10}$.`,
      format: { kind: 'complexe', attendu: '-1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-puissance', contexte: 'exposant-a-reduire' } },
      aide: r`$10 = 4 \times 2 + 2$ et $i^4 = 1$.`,
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['cycle-puissances'] }, { si: { valeur: '10i' }, hypotheses: ['puissance-produit'] }],
      retourJuste: r`Exact : $i^{10} = (i^4)^2 \times i^2 = 1 \times (-1) = -1$.`,
      retourFaux: r`$i^{10} = i^4 \times i^4 \times i^2 = 1 \times 1 \times (-1) = -1$.`,
    },
    {
      id: 'v-i5',
      accompagnement: { raisonnement: 'r-i5', prerequis: { question: 'p-i4', explication: 'e-puissances' }, nouveauxCas: ['t-puissance-3', 't-puissance-4'] },
      enonce: r`Calcule $i^3 \times i^5$.`,
      format: { kind: 'complexe', attendu: '1', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-produit', contexte: 'produit-de-puissances-de-i' } },
      aide: r`$i^3 \times i^5 = i^{3 + 5}$.`,
      diagnostics: [{ si: { valeur: '-1' }, hypotheses: ['cycle-puissances'] }],
      retourJuste: r`Exact : $i^3 \times i^5 = i^8 = (i^4)^2 = 1$.`,
      retourFaux: r`$i^3 \times i^5 = i^{8}$, et $i^8 = i^4 \times i^4 = 1 \times 1 = 1$.`,
    },
    {
      id: 'v-im-3-4i',
      accompagnement: { raisonnement: 'r-im-3-4i', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-im', 't-im-2'] },
      enonce: r`Un nombre complexe s’écrit $z = a + bi$, avec $a$ et $b$ réels. Comment s’appelle $b$ ?`,
      format: { kind: 'choix', choix: [r`La partie imaginaire de $z$`, r`La partie réelle de $z$`, r`Le module de $z$`, r`Ce n’est pas $b$ mais $bi$ qui est la partie imaginaire`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'restituer-vocabulaire', contexte: 'forme-algebrique-generale' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['im-avec-i'] }, { si: { choix: 1 }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Exact : $b = \operatorname{Im}(z)$, un réel (sans le $i$), et $a = \operatorname{Re}(z)$.`,
      retourFaux: r`Dans $z = a + bi$ : $a$ est la partie réelle, $b$ la partie imaginaire. $b$ est un réel : on n’y met pas le $i$.`,
    },
    {
      id: 'v-re-2i-7',
      accompagnement: { raisonnement: 'r-re-2i-7', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-ordre', 't-ordre-2'] },
      enonce: r`Quelle est la partie réelle de $z = 3i - (2 - i)$ ?`,
      format: { kind: 'complexe', attendu: '-2', forme: true },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'expression-a-simplifier' } },
      aide: r`Simplifie d’abord : enlève la parenthèse, puis regroupe les termes sans $i$ et les termes en $i$.`,
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Exact : $z = 3i - 2 + i = -2 + 4i$, donc $\operatorname{Re}(z) = -2$.`,
      retourFaux: r`$z = 3i - 2 + i = -2 + 4i$ (le signe moins change le signe de chaque terme de la parenthèse) : $\operatorname{Re}(z) = -2$.`,
    },
    {
      id: 'v-im-5',
      accompagnement: { raisonnement: 'r-im-5', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-reel', 't-reel-3'] },
      enonce: r`Quelle est la partie réelle de $z = -7i$ ?`,
      format: { kind: 'choix', choix: [r`$0$`, r`$-7$`, r`$-7i$`, 'Elle n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-re-im', contexte: 'imaginaire-pur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['re-im-ordre'] }],
      retourJuste: r`Oui : $-7i = 0 - 7i$, donc $\operatorname{Re}(z) = 0$ : c’est un imaginaire pur.`,
      retourFaux: r`$-7i = 0 + (-7)i$ : la partie réelle est $0$, la partie imaginaire est $-7$.`,
    },
    {
      id: 'v-classer',
      accompagnement: { raisonnement: 'r-classer', prerequis: { question: 'p-forme', explication: 'e-forme' }, nouveauxCas: ['t-classer-2', 't-reel-3'] },
      enonce: 'Calcule chaque nombre, puis range-le : réel, imaginaire pur, ou ni l’un ni l’autre.',
      format: {
        kind: 'classement',
        elements: [r`$i^2$`, r`$2i \times 3$`, r`$(1 + i) - 1$`, r`$i + i^2$`],
        categories: [{ id: 'reel', label: 'Réel' }, { id: 'imaginaire-pur', label: 'Imaginaire pur' }, { id: 'autre', label: 'Ni l’un ni l’autre' }],
        attendu: ['reel', 'imaginaire-pur', 'imaginaire-pur', 'autre'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer', contexte: 'apres-calcul' } },
      retourJuste: r`Parfait : $i^2 = -1$ est réel ; $6i$ et $i$ sont imaginaires purs ; $i + i^2 = -1 + i$ n’est ni l’un ni l’autre.`,
      retourFaux: r`Calcule d’abord : $i^2 = -1$ (réel) ; $2i \times 3 = 6i$ et $(1 + i) - 1 = i$ (imaginaires purs) ; $i + i^2 = -1 + i$ (ni l’un ni l’autre).`,
    },
    {
      id: 'v-equation',
      accompagnement: { raisonnement: 'r-equation', prerequis: { question: 'p-i2', explication: 'e-i' }, nouveauxCas: ['t-equation-2', 't-carre-negatif'] },
      enonce: r`Résous dans $\mathbb{C}$ l’équation $x^2 + 9 = 0$. Donne la solution dont la partie imaginaire est positive.`,
      format: { kind: 'complexe', attendu: '3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'resoudre', contexte: 'equation-a-transposer' } },
      aide: r`Isole $x^2$ : $x^2 = -9$. Cherche ensuite un nombre de la forme $bi$.`,
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['carre-negatif'] }, { si: { valeur: '-3' }, hypotheses: ['carre-negatif'] }],
      retourJuste: r`Exact : $x^2 = -9$ et $(3i)^2 = 9i^2 = -9$. L’autre solution est $-3i$.`,
      retourFaux: r`$x^2 + 9 = 0$ donne $x^2 = -9$. Or $(3i)^2 = 9 \times i^2 = -9$ : la solution cherchée est $3i$ (l’autre est $-3i$).`,
    },

    // Questions d'appui : raisonnement (après une erreur non reconnue) — rien n'est compté comme preuve.
    { id: 'r-pourquoi', appui: 'raisonnement', enonce: r`Pour qu’un réel $x$ vérifie $x^2 = -1$, que faudrait-il ?`, format: { kind: 'choix', choix: ['Un réel dont le carré est négatif : il n’en existe pas', r`Prendre $x = -1$`, 'Prendre un réel très proche de 0'], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['carre-negatif'] }], retourJuste: 'Exact : c’est précisément ce qui est impossible.', retourFaux: r`$(-1)^2 = 1$, et un réel proche de 0 a un carré proche de 0 mais positif : il faudrait un carré négatif, impossible pour un réel.` },
    { id: 'r-i2', appui: 'raisonnement', enonce: r`Que signifie $i^2$ ?`, format: { kind: 'choix', choix: [r`$i \times i$`, r`$2 \times i$`, r`$i + i$`, r`$i \div 2$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }, { si: { choix: 2 }, hypotheses: ['puissance-produit'] }], retourJuste: r`Exact : $i^2 = i \times i$, et par définition $i^2 = -1$.`, retourFaux: r`$i^2 = i \times i$ : c’est un produit, qui vaut $-1$ par définition.` },
    { id: 'r-3i-carre', appui: 'raisonnement', enonce: r`Comment commencer le calcul de $(3i)^2$ ?`, format: { kind: 'choix', choix: [r`$(3i)^2 = 3^2 \times i^2$`, r`$(3i)^2 = 3i \times 2$`, r`$(3i)^2 = 3^2 \times i$`, r`$(3i)^2 = 3 + i^2$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }], retourJuste: 'Exact : on élève chaque facteur au carré.', retourFaux: r`$(3i)^2 = 3i \times 3i = 3^2 \times i^2$ : chaque facteur est élevé au carré.` },
    { id: 'r-i4', appui: 'raisonnement', enonce: r`Comment commencer le calcul de $i^4$ ?`, format: { kind: 'choix', choix: [r`$i^4 = i^2 \times i^2$`, r`$i^4 = 4 \times i$`, r`$i^4 = i^2 + i^2$`, r`$i^4 = 4 \times i^2$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }, { si: { choix: 3 }, hypotheses: ['puissance-produit'] }], pourquoiFaux: [{ si: { choix: 1 }, texte: 'Une puissance n’est pas une multiplication par l’exposant : $i^4$ veut dire $i \times i \times i \times i$.' }, { si: { choix: 2 }, texte: 'On ne fait pas une somme : $i^2 + i^2 = 2i^2$, pas $i^4$.' }, { si: { choix: 3 }, texte: '$4 \times i^2$, c’est quatre fois $i^2$, pas $i$ multiplié quatre fois par lui-même.' }], retourJuste: r`Exact. Pourquoi : $a^n \times a^m = a^{n+m}$, donc $i^2 \times i^2 = i^{2+2} = i^4$. Et $i^2$, on le connaît déjà : c’est $-1$.`, retourFaux: r`On part de ce qu’on connaît, $i^2 = -1$. Comme $a^n \times a^m = a^{n+m}$, on écrit $i^4 = i^{2+2} = i^2 \times i^2$.` },
    { id: 'r-i5', appui: 'raisonnement', enonce: r`Comment commencer le calcul de $i^5$ ?`, format: { kind: 'choix', choix: [r`$i^5 = i^4 \times i$`, r`$i^5 = 5 \times i$`, r`$i^5 = i^4 + i$`, r`$i^5 = i^2 \times i^2 \times i^2$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['puissance-produit'] }], pourquoiFaux: [{ si: { choix: 1 }, texte: 'Une puissance n’est pas une multiplication par l’exposant : $i^5$ veut dire $i$ multiplié cinq fois par lui-même.' }, { si: { choix: 2 }, texte: 'On ne fait pas une somme : il faut un produit, $a^n \times a^m = a^{n+m}$.' }, { si: { choix: 3 }, texte: 'Compte les exposants : $2 + 2 + 2 = 6$, cela donne $i^6$, pas $i^5$.' }], retourJuste: r`Exact. Pourquoi : $a^n \times a^m = a^{n+m}$, donc $i^4 \times i = i^{4+1} = i^5$. On réutilise $i^4$, qu’on vient de calculer.`, retourFaux: r`On réutilise le résultat précédent : $i^4$ est connu. Comme $a^n \times a^m = a^{n+m}$, $i^5 = i^{4+1} = i^4 \times i$.` },
    { id: 'r-im-3-4i', appui: 'raisonnement', enonce: r`Dans $z = 3 - 4i$, quel nombre multiplie $i$ ?`, format: { kind: 'choix', choix: [r`$-4$`, r`$4$`, r`$3$`, r`$-4i$`], bonne: 0 }, diagnostics: [{ si: { choix: 2 }, hypotheses: ['re-im-ordre'] }, { si: { choix: 3 }, hypotheses: ['im-avec-i'] }], retourJuste: r`Exact : $3 - 4i = 3 + (-4)i$.`, retourFaux: r`$3 - 4i = 3 + (-4)i$ : c’est $-4$, signe compris, qui multiplie $i$.` },
    { id: 'r-re-2i-7', appui: 'raisonnement', enonce: r`Dans $z = 2i - 7$, quel est le terme sans $i$ ?`, format: { kind: 'choix', choix: [r`$-7$`, r`$7$`, r`$2$`, r`$2i$`], bonne: 0 }, diagnostics: [{ si: { choix: 2 }, hypotheses: ['re-im-ordre'] }, { si: { choix: 3 }, hypotheses: ['re-im-ordre'] }], retourJuste: 'Exact : c’est la partie réelle, même écrite en second.', retourFaux: r`Le terme sans $i$ est $-7$, signe compris.` },
    { id: 'r-im-5', appui: 'raisonnement', enonce: r`Comment écrire $5$ sous la forme $a + bi$ ?`, format: { kind: 'choix', choix: [r`$5 + 0i$`, r`Impossible : $5$ n’a pas de $i$`, r`$0 + 5i$`, r`$5i$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['reel-pas-complexe'] }, { si: { choix: 2 }, hypotheses: ['re-im-ordre'] }], retourJuste: 'Exact : partie réelle 5, partie imaginaire 0.', retourFaux: r`$5 = 5 + 0i$ : partie réelle $5$, partie imaginaire $0$.` },
    { id: 'r-classer', appui: 'raisonnement', enonce: 'Un nombre complexe est imaginaire pur quand…', format: { kind: 'choix', choix: ['sa partie réelle est nulle', 'sa partie imaginaire est nulle', r`il contient la lettre $i$`, 'il est négatif'], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['re-im-ordre'] }], retourJuste: r`Exact : par exemple $2i = 0 + 2i$.`, retourFaux: r`Imaginaire pur : partie réelle nulle, comme $2i = 0 + 2i$. Réel : partie imaginaire nulle.` },
    { id: 'r-equation', appui: 'raisonnement', enonce: r`Si $x = bi$ avec $b$ réel, que vaut $x^2$ ?`, format: { kind: 'choix', choix: [r`$-b^2$`, r`$b^2$`, r`$2bi$`, r`$b^2 i$`], bonne: 0 }, diagnostics: [{ si: { choix: 1 }, hypotheses: ['i-carre'] }, { si: { choix: 2 }, hypotheses: ['puissance-produit'] }], retourJuste: r`Exact : $(bi)^2 = b^2 i^2 = -b^2$. Avec $x^2 = -4$, il faut $b^2 = 4$.`, retourFaux: r`$(bi)^2 = b^2 \times i^2 = -b^2$.` },

    // Questions d'appui : guidage (étapes de la méthode, après la question de raisonnement d'une erreur non reconnue).
    { id: 'g-i4-produit', appui: 'guidage', enonce: r`On a $i^4 = i^2 \times i^2$, et $i^2 = -1$. Combien vaut $(-1) \times (-1)$ ?`, format: { kind: 'choix', choix: [r`$1$`, r`$-1$`, r`$-2$`, r`$2$`], bonne: 0 }, pourquoiFaux: [{ si: { choix: 1 }, texte: 'Règle des signes : moins par moins donne plus.' }, { si: { choix: 2 }, texte: 'C’est une multiplication, pas une addition : $(-1) + (-1) = -2$, mais $(-1) \times (-1) = 1$.' }, { si: { choix: 3 }, texte: 'Le produit de deux nombres de valeur 1 vaut 1, pas 2 ; et moins par moins donne plus.' }], retourJuste: r`Exact : moins par moins donne plus. Donc $i^4 = (-1) \times (-1) = 1$.`, retourFaux: r`Moins par moins donne plus : $(-1) \times (-1) = 1$. Donc $i^4 = 1$.` },
    { id: 'g-i5-i4', appui: 'guidage', enonce: r`On a $i^5 = i^4 \times i$. Juste avant, tu as calculé $i^4$. Combien vaut-il ?`, format: { kind: 'choix', choix: [r`$1$`, r`$-1$`, r`$4i$`, r`$i$`], bonne: 0 }, pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est $i^2$ qui vaut $-1$. $i^4 = i^2 \times i^2 = (-1) \times (-1)$.' }, { si: { choix: 2 }, texte: 'Une puissance n’est pas une multiplication par l’exposant.' }, { si: { choix: 3 }, texte: '$i$, c’est $i^1$ (ou $i^5$). $i^4 = (-1) \times (-1)$.' }], retourJuste: r`Exact : $i^4 = 1$. Donc $i^5 = 1 \times i = i$ : le cycle recommence.`, retourFaux: r`$i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$. Donc $i^5 = 1 \times i$.` },
    { id: 'g-eq-forme', appui: 'guidage', enonce: r`$-4 = 4 \times (-1)$, et $-1 = i^2$. Comment écrire $-4$ comme un carré ?`, format: { kind: 'choix', choix: [r`$-4 = (2i)^2$`, r`$-4 = (4i)^2$`, r`$-4 = 2^2$`, r`$-4 = (-2)^2$`], bonne: 0 }, pourquoiFaux: [{ si: { choix: 1 }, texte: '$(4i)^2 = 16i^2 = -16$ : trop grand. Il faut un nombre dont le carré vaut 4.' }, { si: { choix: 2 }, texte: '$2^2 = 4$, positif : un carré de réel n’est jamais négatif.' }, { si: { choix: 3 }, texte: '$(-2)^2 = 4$, positif : il faut faire apparaître $i^2$.' }], retourJuste: r`Exact : $-4 = 4 \times i^2 = 2^2 \times i^2 = (2i)^2$. Donc $2i$ est une solution, et $-2i$ aussi.`, retourFaux: r`$-4 = 4 \times i^2 = 2^2 \times i^2 = (2i)^2$. Les solutions sont $2i$ et $-2i$.` },

    // Questions d'appui : prérequis (après « Je ne sais pas »).
    { id: 'p-carre-reel', appui: 'prerequis', enonce: 'Le carré d’un nombre réel peut-il être négatif ?', format: { kind: 'choix', choix: ['Non, jamais', 'Oui, si le nombre est négatif', 'Oui, parfois'], bonne: 0 }, retourJuste: 'Exact : un carré de réel est toujours positif ou nul.', retourFaux: r`Non : par exemple $(-3)^2 = 9$. Un carré de réel est toujours positif ou nul.` },
    { id: 'p-i2', appui: 'prerequis', enonce: r`Rappel : que vaut $i^2$ ?`, format: { kind: 'choix', choix: [r`$-1$`, r`$1$`, r`$2i$`, r`$i$`], bonne: 0 }, retourJuste: r`Exact : $i^2 = -1$.`, retourFaux: r`Par définition, $i^2 = -1$.` },
    { id: 'p-i4', appui: 'prerequis', enonce: r`Rappel : que vaut $i^4$ ?`, format: { kind: 'choix', choix: [r`$1$`, r`$-1$`, r`$4i$`, r`$i$`], bonne: 0 }, retourJuste: r`Exact : $i^4 = 1$.`, retourFaux: r`$i^4 = i^2 \times i^2 = (-1) \times (-1) = 1$.` },
    { id: 'p-forme', appui: 'prerequis', enonce: r`Dans $z = a + bi$, quel nombre multiplie $i$ ?`, format: { kind: 'choix', choix: [r`$b$`, r`$a$`, r`$a + b$`, r`$i$`], bonne: 0 }, retourJuste: r`Exact : $b$ est la partie imaginaire, $a$ la partie réelle.`, retourFaux: r`Dans $z = a + bi$, c’est $b$ qui multiplie $i$ : c’est la partie imaginaire ; $a$ est la partie réelle.` },
  ],

  // ─── Hypothèses (erreurs du catalogue) ───────────────────────────────────────
  hypotheses: [
    { id: 'carre-negatif', erreurId: 'maths.complexes.carre-negatif-reel', libelle: 'tu as peut-être pensé que le carré d’un nombre négatif est négatif', sondes: ['s-carre-neg-1', 's-carre-neg-3'], explication: 'x-carre-negatif', transferts: ['t-carre-negatif', 't-carre-negatif-3'] },
    { id: 'i-carre', erreurId: 'maths.complexes.i-carre-positif', libelle: 'tu as peut-être calculé i² comme le carré d’un réel, donc positif', sondes: ['s-i-carre-3', 's-i-carre-2'], explication: 'x-i-carre', transferts: ['t-i-carre', 't-i-carre-3'] },
    { id: 'puissance-produit', erreurId: 'maths.complexes.puissance-produit', libelle: 'tu as peut-être multiplié par l’exposant au lieu de multiplier i par lui-même', sondes: ['s-puissance-1', 's-puissance-2'], explication: 'x-puissance', transferts: ['t-puissance-4', 't-puissance-3'] },
    { id: 'signe-produit', erreurId: 'maths.complexes.signe-produit', libelle: 'tu as peut-être compté (−1) × (−1) comme −1', sondes: ['s-signe-1', 's-signe-2'], explication: 'x-signe', transferts: ['t-signe', 't-signe-2'] },
    { id: 'cycle-puissances', erreurId: 'maths.complexes.puissances-paires', libelle: 'tu as peut-être pensé que toutes les puissances paires de i valent −1', sondes: ['s-cycle-3', 's-cycle-2'], explication: 'x-cycle', transferts: ['t-cycle-3', 't-cycle-2'] },
    { id: 'im-avec-i', erreurId: 'maths.complexes.im-avec-i', libelle: 'tu as peut-être gardé le i dans la partie imaginaire', sondes: ['s-im-3', 's-im-2'], explication: 'x-im', transferts: ['t-im', 't-im-2'] },
    { id: 're-im-ordre', erreurId: 'maths.complexes.re-im-ordre', libelle: 'tu as peut-être repéré la partie réelle par sa place dans l’écriture plutôt que par l’absence de i', sondes: ['s-ordre-1', 's-ordre-2'], explication: 'x-ordre', transferts: ['t-ordre', 't-ordre-2'] },
    { id: 'reel-pas-complexe', erreurId: 'maths.complexes.reel-pas-complexe', libelle: 'tu as peut-être pensé qu’un réel n’est pas un nombre complexe', sondes: ['s-reel-3', 's-reel-4'], explication: 'x-reel', transferts: ['t-reel', 't-reel-3'] },
  ],
};
