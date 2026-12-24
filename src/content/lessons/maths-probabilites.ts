import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsProbabilites: Lesson = {
  id: 'maths-probabilites',
  subjectId: 'maths',
  chapterId: 'probabilites',
  notionIds: ['denombrement', 'variable-aleatoire'],
  chapter: 'Probabilités',
  notion: 'Dénombrement, probabilités, probabilités conditionnelles, indépendance, variables aléatoires, loi binomiale',
  title: 'Probabilités',
  minutes: 55,
  review: 'pending',
  objectives: [
    'dénombrer avec les listes, les arrangements et les combinaisons',
    'calculer une probabilité dans une situation d’équiprobabilité',
    'utiliser les probabilités conditionnelles et la formule des probabilités totales',
    'déterminer la loi, l’espérance et la variance d’une variable aléatoire',
    'reconnaître et utiliser une loi binomiale',
  ],
  blocks: [
    { type: 'section', title: 'Dénombrement' },
    {
      type: 'list', items: [
        'p-listes (tirages successifs avec remise, ordre compté) : nᵖ.',
        'Arrangements (tirages successifs sans remise, ordre compté) : Aₙᵖ = n!/(n − p)!.',
        'Permutations de n éléments : n!.',
        'Combinaisons (tirages simultanés, ordre non compté) : Cₙᵖ = n!/(p!(n − p)!).',
      ],
    },
    { type: 'formula', formula: 'Cₙᵖ = Cₙⁿ⁻ᵖ      Cₙᵖ + Cₙᵖ⁺¹ = Cₙ₊₁ᵖ⁺¹\n(a + b)ⁿ = Σ Cₙᵏ aᵏ bⁿ⁻ᵏ  (k de 0 à n)', caption: 'Propriétés des combinaisons et formule du binôme de Newton' },
    {
      type: 'example', title: 'Choisir le bon outil', statement: 'Une urne contient 5 boules rouges et 3 noires. Combien y a-t-il de façons de tirer 3 boules : a) simultanément ; b) successivement sans remise ; c) successivement avec remise ?',
      steps: ['a) Sans ordre : C₈³ = 56.', 'b) Avec ordre, sans remise : A₈³ = 8 × 7 × 6 = 336.', 'c) Avec ordre, avec remise : 8³ = 512.'],
      result: '56, 336 et 512 tirages possibles.',
    },

    { type: 'section', title: 'Probabilités' },
    { type: 'text', text: 'Une probabilité dit « combien de fois sur combien » une chose se produit. Par exemple, dans une classe de 40 élèves dont 10 portent des lunettes, si on choisit un élève au hasard, la probabilité qu’il porte des lunettes est 10/40 = 1/4 : 1 élève sur 4. Une probabilité est toujours entre 0 (impossible) et 1 (certain).' },
    { type: 'definition', term: 'Équiprobabilité', text: 'Quand toutes les issues d’une expérience ont la même chance de se produire, la probabilité d’un événement A est le nombre d’issues favorables (celles où A se produit) divisé par le nombre d’issues possibles.' },
    { type: 'formula', formula: 'P(Ā) = 1 − P(A)      P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' },
    {
      type: 'example', title: 'Tirage simultané', statement: 'Dans l’urne précédente, on tire 3 boules simultanément. Quelle est la probabilité d’obtenir exactement 2 boules rouges ?',
      steps: ['Issues favorables : 2 rouges parmi 5 et 1 noire parmi 3 : C₅² × C₃¹ = 10 × 3 = 30.', 'Issues possibles : C₈³ = 56.'],
      result: 'P = 30/56 = 15/28.',
    },

    { type: 'section', title: 'Probabilités conditionnelles' },
    { type: 'text', text: 'Un lycée compte 200 élèves : 120 filles et 80 garçons. 90 filles et 40 garçons font du sport. On range ces nombres dans un tableau à double entrée.' },
    {
      type: 'table', table: {
        entetes: ['', 'Sport', 'Pas de sport', 'Total'],
        lignes: [
          ['Filles', '**90**', '30', '**120**'],
          ['Garçons', '40', '40', '80'],
          ['Total', '130', '70', '200'],
        ],
        legende: 'Pour « parmi les filles », on ne lit que la ligne Filles : 90 sur 120.',
      },
    },
    { type: 'text', text: 'On choisit un élève au hasard et on APPREND que c’est une fille. On ne regarde donc plus les 200 élèves, seulement les 120 filles. Parmi elles, 90 font du sport : 90/120 = 3/4. Cela veut dire : sur 4 filles, 3 font du sport. C’est une probabilité « sachant que l’élève est une fille ».' },
    { type: 'definition', term: 'Probabilité de A sachant B', text: 'On sait déjà que B est réalisé. On ne regarde plus tout l’univers, seulement les cas où B se produit : B devient le nouvel univers. La part des cas où A se produit, parmi eux, est la probabilité de A sachant B. On la note P_B(A) et on lit « P de A sachant B ». Dans l’exemple : P_F(S) = 90/120 = 3/4.' },
    { type: 'note', kind: 'attention', text: 'Ne pas confondre avec P(F ∩ S), la probabilité que l’élève soit une fille ET fasse du sport : là on compte parmi TOUS les élèves, 90/200. « Sachant » change le groupe dans lequel on compte, donc le nombre sous la barre de fraction.' },
    { type: 'formula', formula: 'P_B(A) = P(A ∩ B) / P(B)      donc P(A ∩ B) = P(B) × P_B(A)', caption: 'Formule (si P(B) ≠ 0) : c’est le même calcul écrit avec des probabilités. Exemple : (90/200) / (120/200) = 90/120.' },
    { type: 'property', kind: 'theoreme', title: 'Formule des probabilités totales', text: 'Si B₁, …, Bₙ forment une partition de l’univers (événements deux à deux incompatibles dont la réunion est l’univers) :', formula: 'P(A) = P(B₁)P_B₁(A) + … + P(Bₙ)P_Bₙ(A)' },
    { type: 'definition', term: 'Événements indépendants', text: 'A et B sont indépendants si P(A ∩ B) = P(A) × P(B).' },
    {
      type: 'example', title: 'Arbre pondéré', statement: 'Un lycée a 60 % d’élèves de série C et 40 % de série D. 70 % des élèves de C et 50 % des élèves de D réussissent l’examen. On choisit un élève au hasard : il a réussi. Quelle est la probabilité qu’il soit de série C ?',
      steps: ['Probabilités totales : P(R) = 0,6 × 0,7 + 0,4 × 0,5 = 0,42 + 0,20 = 0,62.', 'P_R(C) = P(C ∩ R)/P(R) = 0,42/0,62.'],
      result: 'P_R(C) = 21/31 ≈ 0,677.',
    },

    { type: 'section', title: 'Variables aléatoires' },
    { type: 'definition', term: 'Loi de probabilité', text: 'Une variable aléatoire X associe un nombre à chaque issue. Sa loi donne, pour chaque valeur xᵢ, la probabilité pᵢ = P(X = xᵢ) ; la somme des pᵢ vaut 1.' },
    { type: 'formula', formula: 'E(X) = Σ pᵢxᵢ      V(X) = Σ pᵢxᵢ² − E(X)²      σ(X) = √V(X)', caption: 'Espérance, variance, écart type' },
    { type: 'definition', term: 'Fonction de répartition', text: 'F(x) = P(X ≤ x). C’est une fonction en escalier, croissante, qui va de 0 à 1.' },
    {
      type: 'method', title: 'Loi et espérance, en tableau', steps: [
        'Lister les valeurs possibles de X (ce qu’on peut gagner ou perdre) : une colonne par valeur.',
        'Sous chaque valeur, écrire sa probabilité : combien d’issues la donnent, sur combien d’issues en tout.',
        'Vérifier que la ligne des probabilités fait 1 au total : sinon, une valeur ou une issue a été oubliée.',
        'Ajouter une ligne : chaque valeur multipliée par sa probabilité.',
        'Additionner cette ligne : c’est l’espérance E(X), le gain moyen par partie si on jouait un très grand nombre de fois.',
      ],
    },
    {
      type: 'table', table: {
        entetes: ['Gain xᵢ', '−2', '2', '6', 'Total'],
        lignes: [['pᵢ', '1/2', '1/3', '1/6', '**1**'], ['pᵢ × xᵢ', '−1', '2/3', '1', '**E(X) = 2/3**']],
        legende: 'Jeu de dé : on gagne 6 avec la face 6, 2 avec les faces 4 ou 5, on perd 2 sinon. En moyenne, on gagne 2/3 par partie : le jeu est favorable au joueur.',
      },
    },
    { type: 'note', kind: 'remarque', text: 'Dans un jeu, si X est le gain algébrique du joueur, le jeu est équitable lorsque E(X) = 0.' },

    { type: 'section', title: 'Loi binomiale' },
    { type: 'definition', term: 'Schéma de Bernoulli', text: 'On répète n fois, de façon indépendante, une épreuve à deux issues : succès (probabilité p) ou échec (probabilité 1 − p). Le nombre X de succès suit la loi binomiale B(n ; p).' },
    { type: 'formula', formula: 'P(X = k) = Cₙᵏ pᵏ (1 − p)ⁿ⁻ᵏ      E(X) = np      V(X) = np(1 − p)' },
    {
      type: 'example', title: 'Questionnaire au hasard', statement: 'Un QCM a 5 questions, chacune avec 4 réponses dont une seule juste. Un élève répond au hasard. Quelle est la probabilité qu’il ait au moins une bonne réponse ? Quelle est l’espérance du nombre de bonnes réponses ?',
      steps: ['X suit B(5 ; 1/4).', 'P(X ≥ 1) = 1 − P(X = 0) = 1 − (3/4)⁵ = 1 − 243/1024.', 'E(X) = 5 × 1/4.'],
      result: 'P(X ≥ 1) = 781/1024 ≈ 0,763 et E(X) = 1,25.',
    },
    { type: 'note', kind: 'astuce', text: '« Au moins un » se calcule presque toujours par l’événement contraire : « aucun ».' },

    {
      type: 'summary', items: [
        'Ordre et remise : nᵖ ; ordre sans remise : Aₙᵖ ; sans ordre : Cₙᵖ.',
        'P_B(A) = P(A ∩ B)/P(B) ; probabilités totales sur une partition.',
        'Indépendance : P(A ∩ B) = P(A)P(B).',
        'E(X) = Σpᵢxᵢ ; V(X) = Σpᵢxᵢ² − E(X)².',
        'B(n ; p) : P(X = k) = Cₙᵏpᵏ(1 − p)ⁿ⁻ᵏ, E = np, V = np(1 − p).',
      ],
    },
  ],
};
