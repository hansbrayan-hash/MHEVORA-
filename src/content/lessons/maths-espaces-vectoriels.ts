import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsEspacesVectoriels: Lesson = {
  id: 'maths-espaces-vectoriels',
  subjectId: 'maths',
  chapterId: 'espaces-vectoriels',
  notionIds: ['espace-vectoriel', 'application-lineaire'],
  chapter: 'Espaces vectoriels et applications linéaires',
  notion: 'Espaces et sous-espaces vectoriels, familles libres et génératrices, bases, dimension, applications linéaires, noyau, image, rang, matrices',
  title: 'Espaces vectoriels et applications linéaires',
  minutes: 50,
  review: 'pending',
  objectives: [
    'reconnaître un sous-espace vectoriel',
    'démontrer qu’une famille est libre, génératrice ou une base',
    'déterminer la dimension d’un espace vectoriel',
    'étudier une application linéaire : noyau, image, théorème du rang',
    'écrire et utiliser la matrice d’une application linéaire',
  ],
  blocks: [
    { type: 'section', title: 'Espaces et sous-espaces vectoriels' },
    { type: 'definition', term: 'Espace vectoriel réel', text: 'Un espace vectoriel réel est un ensemble E muni d’une addition et d’une multiplication par les réels qui vérifient les règles de calcul habituelles des vecteurs (associativité, commutativité, vecteur nul, opposé, distributivité, 1·u = u). Ses éléments sont appelés vecteurs.' },
    { type: 'list', items: ['ℝ² et ℝ³, avec les opérations sur les coordonnées.', 'L’ensemble des vecteurs du plan ou de l’espace.', 'L’ensemble des fonctions de ℝ dans ℝ, ou celui des polynômes.'] },
    { type: 'definition', term: 'Sous-espace vectoriel', text: 'Une partie F de E est un sous-espace vectoriel si elle contient le vecteur nul et si, pour tous u, v de F et tous réels α, β, le vecteur αu + βv appartient encore à F.' },
    {
      type: 'example', title: 'Reconnaître un sous-espace', statement: 'F = {(x ; y ; z) ∈ ℝ³ : x + y − z = 0} est-il un sous-espace vectoriel de ℝ³ ?',
      steps: ['(0 ; 0 ; 0) vérifie 0 + 0 − 0 = 0 : il appartient à F.', 'Si u = (x ; y ; z) et u′ = (x′ ; y′ ; z′) sont dans F, alors αu + βu′ a pour somme x + y − z égale à α·0 + β·0 = 0.'],
      result: 'Oui, F est un sous-espace vectoriel de ℝ³ (c’est un plan passant par l’origine).',
    },

    { type: 'section', title: 'Familles libres, génératrices, bases' },
    { type: 'definition', term: 'Famille libre', text: 'La famille (u₁, …, uₚ) est libre si l’égalité λ₁u₁ + … + λₚuₚ = 0 entraîne λ₁ = … = λₚ = 0. Sinon, elle est liée : l’un des vecteurs est combinaison linéaire des autres.' },
    { type: 'definition', term: 'Famille génératrice', text: 'La famille (u₁, …, uₚ) engendre E si tout vecteur de E est une combinaison linéaire de u₁, …, uₚ.' },
    { type: 'definition', term: 'Base et dimension', text: 'Une base de E est une famille à la fois libre et génératrice : tout vecteur s’écrit alors de façon unique comme combinaison des vecteurs de la base (ses coordonnées). Toutes les bases de E ont le même nombre de vecteurs : c’est la dimension de E.' },
    { type: 'property', kind: 'propriete', title: 'En dimension n', text: 'Si dim E = n, toute famille libre de n vecteurs est une base, et toute famille génératrice de n vecteurs est une base.' },
    {
      type: 'example', title: 'Une base de ℝ³', statement: 'Montre que u = (1 ; 1 ; 0), v = (0 ; 1 ; 1) et w = (1 ; 0 ; 1) forment une base de ℝ³.',
      steps: ['Supposons au + bv + cw = 0 : a + c = 0, a + b = 0 et b + c = 0.', 'Des deux premières : c = −a et b = −a ; la troisième donne −2a = 0.', 'Donc a = b = c = 0 : la famille est libre.', 'Elle compte 3 vecteurs et dim ℝ³ = 3.'],
      result: '(u, v, w) est une base de ℝ³.',
    },

    { type: 'section', title: 'Applications linéaires' },
    { type: 'definition', term: 'Application linéaire', text: 'Une application f de E dans F est linéaire si, pour tous vecteurs u, v et tout réel λ : f(u + v) = f(u) + f(v) et f(λu) = λ·f(u). Si E = F, on parle d’endomorphisme.' },
    { type: 'definition', term: 'Noyau et image', text: 'Le noyau de f est Ker f = {u ∈ E : f(u) = 0}. L’image de f est Im f = {f(u) : u ∈ E}. Ce sont des sous-espaces vectoriels de E et de F.' },
    { type: 'property', kind: 'propriete', title: 'Injectivité', text: 'f est injective si et seulement si Ker f = {0}.' },
    { type: 'property', kind: 'theoreme', title: 'Théorème du rang', text: 'Si E est de dimension finie, le rang de f (dimension de Im f) vérifie :', formula: 'dim E = dim Ker f + dim Im f' },

    { type: 'section', title: 'Matrices associées' },
    { type: 'text', text: 'Dans des bases fixées, la matrice de f a pour colonnes les coordonnées des images des vecteurs de la base de départ. Calculer f(u) revient alors à multiplier la matrice par la colonne des coordonnées de u.' },
    {
      type: 'example', title: 'Étudier une application linéaire', statement: 'Soit f : ℝ² → ℝ², f(x ; y) = (x + 2y ; 2x + 4y). Donne sa matrice, son noyau et son image.',
      steps: ['f(1 ; 0) = (1 ; 2) et f(0 ; 1) = (2 ; 4) : la matrice est M = (1 2 / 2 4), lignes séparées par « / ».', 'Ker f : x + 2y = 0, donc Ker f est la droite engendrée par (−2 ; 1) : dimension 1.', 'f(x ; y) = (x + 2y)·(1 ; 2) : Im f est la droite engendrée par (1 ; 2) : dimension 1.', 'Vérification du théorème du rang : 1 + 1 = 2 = dim ℝ².'],
      result: 'f n’est ni injective ni surjective.',
    },
    {
      type: 'property', kind: 'propriete', title: 'Calcul matriciel', text: 'La matrice de g ∘ f est le produit M_g × M_f. Pour une matrice carrée d’ordre 2, M = (a b / c d) :',
      formula: 'det M = ad − bc\nM inversible ⇔ det M ≠ 0 ⇔ f bijective',
    },
    { type: 'note', kind: 'attention', text: 'Le produit de matrices n’est pas commutatif : en général M × N ≠ N × M.' },

    {
      type: 'summary', items: [
        'Sous-espace : contient 0 et est stable par combinaisons linéaires.',
        'Libre : seule la combinaison nulle donne 0. Base : libre et génératrice.',
        'En dimension n, n vecteurs libres forment une base.',
        'f linéaire : f(u + v) = f(u) + f(v) et f(λu) = λf(u).',
        'f injective ⇔ Ker f = {0} ; dim E = dim Ker f + dim Im f.',
        'Les colonnes de la matrice sont les images des vecteurs de base ; M inversible ⇔ det M ≠ 0.',
      ],
    },
  ],
};
