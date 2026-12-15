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
    { type: 'definition', term: 'Équiprobabilité', text: 'Quand toutes les issues d’une expérience ont la même probabilité, la probabilité d’un événement A est le nombre d’issues favorables divisé par le nombre d’issues possibles.' },
    { type: 'formula', formula: 'P(Ā) = 1 − P(A)      P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' },
    {
      type: 'example', title: 'Tirage simultané', statement: 'Dans l’urne précédente, on tire 3 boules simultanément. Quelle est la probabilité d’obtenir exactement 2 boules rouges ?',
      steps: ['Issues favorables : 2 rouges parmi 5 et 1 noire parmi 3 : C₅² × C₃¹ = 10 × 3 = 30.', 'Issues possibles : C₈³ = 56.'],
      result: 'P = 30/56 = 15/28.',
    },

    { type: 'section', title: 'Probabilités conditionnelles' },
    { type: 'definition', term: 'Probabilité de A sachant B', text: 'Si P(B) ≠ 0 :' },
    { type: 'formula', formula: 'P_B(A) = P(A ∩ B) / P(B)      donc P(A ∩ B) = P(B) × P_B(A)' },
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
