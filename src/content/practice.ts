import type { Dimension } from './objectives';
import type { SubjectId } from '@/types/education';

/**
 * Activités d'entraînement intégrées (questionnaires et flashcards).
 * Chaque question est rattachée à une compétence du programme (src/content/programme.ts) :
 * une réponse juste du premier coup est une preuve autonome ; une erreur est enregistrée avec son explication.
 * Banque volontairement réduite : elle sera enrichie par les enseignants (contenu séparé du code).
 */
export interface QuizQuestion {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  competencyId: string;
  explanation: string;
  /** Ce que la question vérifie : connaître, comprendre, appliquer… (une carte mémoire ne vérifie que la connaissance). */
  level: Dimension;
}

export interface Quiz {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  questions: QuizQuestion[];
}

export interface FlashcardDeck {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  cards: { id: string; front: string; back: string; competencyId: string }[];
}

export const QUIZZES: Quiz[] = [
  {
    id: 'quiz-maths-suites-1', subjectId: 'maths', chapterId: 'suites', title: 'Suites : les bases',
    questions: [
      { id: 'q1', prompt: 'La suite définie par uₙ = 3n + 2 est…', choices: ['arithmétique de raison 3', 'géométrique de raison 3', 'arithmétique de raison 2', 'ni arithmétique ni géométrique'], answer: 0, competencyId: 'maths.suites.limite', explanation: 'uₙ₊₁ − uₙ = 3(n + 1) + 2 − (3n + 2) = 3 : la différence est constante, la suite est arithmétique de raison 3.', level: 'comprehension' },
      { id: 'q2', prompt: 'Une suite géométrique de premier terme u₀ = 5 et de raison q = 1/2 a pour limite…', choices: ['0', '5', '+∞', 'elle n’a pas de limite'], answer: 0, competencyId: 'maths.suites.limite', explanation: 'uₙ = 5 × (1/2)ⁿ et (1/2)ⁿ tend vers 0 car 0 < 1/2 < 1.', level: 'comprehension' },
      { id: 'q3', prompt: 'Dans un raisonnement par récurrence, l’hérédité consiste à montrer que…', choices: ['si P(n) est vraie, alors P(n + 1) est vraie', 'P(0) est vraie', 'P(n) est vraie pour tout n', 'P(n + 1) implique P(n)'], answer: 0, competencyId: 'maths.suites.recurrence', explanation: 'L’hérédité : on suppose P(n) vraie pour un entier n fixé et on démontre P(n + 1). L’initialisation vérifie le premier rang.', level: 'connaissance' },
      { id: 'q4', prompt: 'Un raisonnement par récurrence sans initialisation…', choices: ['ne démontre rien', 'reste valable si l’hérédité est juste', 'suffit si n ≥ 1', 'démontre la propriété pour n pair'], answer: 0, competencyId: 'maths.suites.recurrence', explanation: 'Sans premier rang vérifié, l’hérédité seule ne prouve rien : P(n) ⇒ P(n + 1) peut être vraie pour une propriété toujours fausse.', level: 'comprehension' },
      { id: 'q5', prompt: 'Une suite croissante et majorée…', choices: ['converge', 'tend vers +∞', 'est constante', 'peut ne pas avoir de limite'], answer: 0, competencyId: 'maths.suites.limite', explanation: 'Théorème de la limite monotone : toute suite croissante et majorée converge.', level: 'connaissance' },
    ],
  },
  {
    id: 'quiz-maths-complexes-1', subjectId: 'maths', chapterId: 'complexes', title: 'Nombres complexes : formes',
    questions: [
      { id: 'q1', prompt: 'Le module de z = 3 + 4i est…', choices: ['5', '7', '25', '√7'], answer: 0, competencyId: 'maths.complexes.forme', explanation: '|z| = √(3² + 4²) = √25 = 5.', level: 'application' },
      { id: 'q2', prompt: 'Un argument de z = 1 + i est…', choices: ['π/4', 'π/2', 'π/3', '0'], answer: 0, competencyId: 'maths.complexes.forme', explanation: 'z = √2 (cos π/4 + i sin π/4) : un argument est π/4.', level: 'application' },
      { id: 'q3', prompt: 'La forme exponentielle de z = 2i est…', choices: ['2e^(iπ/2)', '2e^(iπ)', 'e^(2iπ)', '2e^(−iπ/2)'], answer: 0, competencyId: 'maths.complexes.forme', explanation: '|2i| = 2 et 2i est sur l’axe imaginaire positif : arg = π/2.', level: 'application' },
      { id: 'q4', prompt: 'Les solutions de z² = −4 dans ℂ sont…', choices: ['2i et −2i', '2 et −2', '4i et −4i', 'il n’y en a pas'], answer: 0, competencyId: 'maths.complexes.equation', explanation: '(2i)² = −4 et (−2i)² = −4.', level: 'application' },
    ],
  },
  {
    id: 'quiz-chimie-acide-base-1', subjectId: 'chimie', chapterId: 'acide-base', title: 'Acides, bases et dosages',
    questions: [
      { id: 'q1', prompt: 'À l’équivalence du dosage d’un acide fort par une base forte (à 25 °C), le pH vaut…', choices: ['7', '0', '14', 'il dépend de la burette'], answer: 0, competencyId: 'pct.dosage.equivalence', explanation: 'À l’équivalence, la solution ne contient que des ions spectateurs et de l’eau : pH = 7 à 25 °C.', level: 'connaissance' },
      { id: 'q2', prompt: 'À l’équivalence d’un dosage acide-base, on a…', choices: ['Ca × Va = Cb × Vbe', 'Ca × Vbe = Cb × Va', 'Ca = Cb', 'Va = Vbe'], answer: 0, competencyId: 'pct.dosage.calcul', explanation: 'Les quantités de matière d’acide et de base sont égales : n(acide) = Ca·Va = Cb·Vbe = n(base).', level: 'connaissance' },
      { id: 'q3', prompt: 'Va = 20,0 mL d’acide, Cb = 0,10 mol/L, Vbe = 15,0 mL. La concentration Ca vaut…', choices: ['0,075 mol/L', '0,13 mol/L', '0,15 mol/L', '0,30 mol/L'], answer: 0, competencyId: 'pct.dosage.calcul', explanation: 'Ca = Cb × Vbe / Va = 0,10 × 15,0 / 20,0 = 0,075 mol/L.', level: 'application' },
      { id: 'q4', prompt: 'Pour lire le volume à la burette, l’œil doit être…', choices: ['au niveau du bas du ménisque', 'au-dessus du ménisque', 'au-dessous du ménisque', 'au niveau du haut de la burette'], answer: 0, competencyId: 'pct.dosage.lecture', explanation: 'Œil à hauteur du bas du ménisque, sinon erreur de parallaxe.', level: 'connaissance' },
      { id: 'q5', prompt: 'On repère l’équivalence sur la courbe pH = f(Vb) par…', choices: ['le saut de pH (méthode des tangentes)', 'le premier point de la courbe', 'le pH le plus bas', 'le volume maximal versé'], answer: 0, competencyId: 'pct.dosage.equivalence', explanation: 'Le point d’équivalence est au milieu du saut de pH, déterminé par la méthode des tangentes parallèles ou de la dérivée.', level: 'comprehension' },
    ],
  },
  {
    id: 'quiz-physique-cinematique-1', subjectId: 'physique', chapterId: 'cinematique', title: 'Mouvement rectiligne uniformément varié',
    questions: [
      { id: 'q1', prompt: 'Pour un MRUV, la vitesse s’écrit…', choices: ['v(t) = a·t + v₀', 'v(t) = a·t²', 'v(t) = v₀', 'v(t) = ½·a·t + v₀'], answer: 0, competencyId: 'physique.cinematique.equations', explanation: 'L’accélération est constante : v(t) = a·t + v₀.', level: 'connaissance' },
      { id: 'q2', prompt: 'Pour un MRUV, la position s’écrit…', choices: ['x(t) = ½·a·t² + v₀·t + x₀', 'x(t) = a·t² + x₀', 'x(t) = v₀·t', 'x(t) = ½·a·t + x₀'], answer: 0, competencyId: 'physique.cinematique.equations', explanation: 'On intègre v(t) = a·t + v₀ : x(t) = ½·a·t² + v₀·t + x₀.', level: 'connaissance' },
      { id: 'q3', prompt: 'Un mobile part du repos avec a = 2 m/s². Sa vitesse après 5 s vaut…', choices: ['10 m/s', '25 m/s', '2,5 m/s', '50 m/s'], answer: 0, competencyId: 'physique.cinematique.equations', explanation: 'v = a·t + 0 = 2 × 5 = 10 m/s.', level: 'application' },
      { id: 'q4', prompt: 'La relation indépendante du temps pour un MRUV est…', choices: ['v² − v₀² = 2a(x − x₀)', 'v − v₀ = 2a(x − x₀)', 'v² = a·x', 'v² + v₀² = 2a·x'], answer: 0, competencyId: 'physique.cinematique.equations', explanation: 'En éliminant t entre v(t) et x(t) : v² − v₀² = 2a(x − x₀).', level: 'connaissance' },
    ],
  },
  {
    id: 'quiz-philo-methode-1', subjectId: 'philosophie', chapterId: 'methodologie', title: 'Méthode de la dissertation',
    questions: [
      { id: 'q1', prompt: 'La problématique d’une dissertation, c’est…', choices: ['la question qui fait apparaître la difficulté du sujet', 'le résumé du cours', 'la liste des auteurs cités', 'la conclusion annoncée'], answer: 0, competencyId: 'philo.dissertation.problematique', explanation: 'Problématiser, c’est montrer pourquoi le sujet fait difficulté (tension entre deux réponses possibles).', level: 'connaissance' },
      { id: 'q2', prompt: 'Un plan dialectique suit généralement l’ordre…', choices: ['thèse, antithèse, dépassement', 'introduction, conclusion, développement', 'exemples, définitions, citations', 'auteur, œuvre, date'], answer: 0, competencyId: 'philo.dissertation.plan', explanation: 'Le plan dialectique confronte une thèse et son antithèse puis propose un dépassement.', level: 'connaissance' },
      { id: 'q3', prompt: 'Dans l’introduction, on doit…', choices: ['amener le sujet, poser la problématique, annoncer le plan', 'donner directement la réponse', 'citer le plus d’auteurs possible', 'raconter la vie de l’auteur'], answer: 0, competencyId: 'philo.dissertation.problematique', explanation: 'L’introduction amène le sujet, formule la problématique et annonce le plan.', level: 'connaissance' },
    ],
  },
  {
    id: 'quiz-anglais-grammar-1', subjectId: 'anglais', chapterId: 'grammar', title: 'Tenses',
    questions: [
      { id: 'q1', prompt: 'She ___ in Douala since 2020.', choices: ['has lived', 'lives', 'lived', 'is living'], answer: 0, competencyId: 'anglais.grammar.tenses', explanation: '“Since 2020”: an action that started in the past and continues now → present perfect.', level: 'application' },
      { id: 'q2', prompt: 'Yesterday, we ___ to the market.', choices: ['went', 'have gone', 'go', 'were going to'], answer: 0, competencyId: 'anglais.grammar.tenses', explanation: '“Yesterday”: a finished time in the past → past simple.', level: 'application' },
      { id: 'q3', prompt: 'If it rains tomorrow, I ___ at home.', choices: ['will stay', 'would stay', 'stayed', 'stay'], answer: 0, competencyId: 'anglais.grammar.tenses', explanation: 'First conditional: if + present simple, will + base form.', level: 'application' },
      { id: 'q4', prompt: 'Look! The children ___ football.', choices: ['are playing', 'play', 'played', 'have played'], answer: 0, competencyId: 'anglais.grammar.tenses', explanation: '“Look!”: an action happening now → present continuous.', level: 'application' },
    ],
  },
  {
    id: 'quiz-info-algo-1', subjectId: 'informatique', chapterId: 'algorithmique', title: 'Algorithmique',
    questions: [
      { id: 'q1', prompt: 'Combien de fois s’exécute « Pour i de 1 à 10 faire … » ?', choices: ['10', '9', '11', 'cela dépend du corps de la boucle'], answer: 0, competencyId: 'info.algo.ecrire', explanation: 'i prend les valeurs 1, 2, …, 10 : 10 tours.', level: 'comprehension' },
      { id: 'q2', prompt: 'Après « a ← 3 ; b ← a ; a ← 5 », b vaut…', choices: ['3', '5', '8', 'indéfini'], answer: 0, competencyId: 'info.algo.ecrire', explanation: 'b reçoit la valeur de a au moment de l’affectation (3) ; modifier a ensuite ne change pas b.', level: 'comprehension' },
      { id: 'q3', prompt: 'La recherche dichotomique s’applique à un tableau…', choices: ['trié', 'quelconque', 'de taille paire', 'sans doublons uniquement'], answer: 0, competencyId: 'info.algo.ecrire', explanation: 'La dichotomie compare à l’élément du milieu et élimine une moitié : le tableau doit être trié.', level: 'connaissance' },
    ],
  },
];

export const DECKS: FlashcardDeck[] = [
  {
    id: 'cards-maths-derivees', subjectId: 'maths', chapterId: 'derivation', title: 'Dérivées usuelles',
    cards: [
      { id: 'c1', front: 'Dérivée de xⁿ', back: 'n·xⁿ⁻¹', competencyId: 'maths.derivation.calcul' },
      { id: 'c2', front: 'Dérivée de ln(x)', back: '1/x (pour x > 0)', competencyId: 'maths.derivation.calcul' },
      { id: 'c3', front: 'Dérivée de eˣ', back: 'eˣ', competencyId: 'maths.derivation.calcul' },
      { id: 'c4', front: 'Dérivée de u·v', back: 'u′v + uv′', competencyId: 'maths.derivation.calcul' },
      { id: 'c5', front: 'Dérivée de u/v', back: '(u′v − uv′) / v²', competencyId: 'maths.derivation.calcul' },
    ],
  },
  {
    id: 'cards-hg-dates', subjectId: 'histoire-geo', chapterId: 'decolonisation', title: 'Repères : Cameroun',
    cards: [
      { id: 'c1', front: 'Indépendance du Cameroun oriental (sous tutelle française)', back: '1er janvier 1960', competencyId: 'hg.reperes.cameroun' },
      { id: 'c2', front: 'Réunification avec le Southern Cameroons', back: '1er octobre 1961', competencyId: 'hg.reperes.cameroun' },
      { id: 'c3', front: 'Création de l’État unitaire (République unie du Cameroun)', back: '20 mai 1972', competencyId: 'hg.reperes.cameroun' },
    ],
  },
  {
    id: 'cards-ecm-institutions', subjectId: 'ecm', chapterId: 'institutions', title: 'Institutions du Cameroun',
    cards: [
      { id: 'c1', front: 'Les deux chambres du Parlement camerounais', back: 'L’Assemblée nationale et le Sénat', competencyId: 'ecm.institutions.connaitre' },
      { id: 'c2', front: 'Texte fondamental qui organise les pouvoirs publics', back: 'La Constitution (loi du 18 janvier 1996, révisée)', competencyId: 'ecm.institutions.connaitre' },
      { id: 'c3', front: 'Âge de la majorité électorale au Cameroun', back: '20 ans', competencyId: 'ecm.institutions.connaitre' },
    ],
  },
];

export const getQuiz = (id: string) => QUIZZES.find((q) => q.id === id);
export const getDeck = (id: string) => DECKS.find((d) => d.id === id);
/**
 * Entraînement d'un chapitre : uniquement les questionnaires et flashcards dont les DONNÉES indiquent ce chapitre
 * (chapterId réel). `covers` permet à une ancienne matière regroupée (PCT) de couvrir ses sous-matières.
 */
export function practiceForChapter(subjectId: SubjectId, chapterId: string, covers: (container: SubjectId, s: SubjectId) => boolean = (c, s) => c === s) {
  return {
    quizzes: QUIZZES.filter((q) => q.chapterId === chapterId && covers(subjectId, q.subjectId)),
    decks: DECKS.filter((d) => d.chapterId === chapterId && covers(subjectId, d.subjectId)),
  };
}
export const practiceFor = (subjectId: SubjectId) => ({ quizzes: QUIZZES.filter((q) => q.subjectId === subjectId), decks: DECKS.filter((d) => d.subjectId === subjectId) });
