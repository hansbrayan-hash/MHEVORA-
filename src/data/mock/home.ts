import type { DailyChallenge, Lesson, Student, SubjectProgress } from '@/types/education';

/** Données de démonstration — à remplacer par l'API. */
export const mockStudent: Student = {
  id: 'stu_demo',
  firstName: 'Aïcha',
  lastName: 'Mbarga',
  educationSystem: 'Cameroun · sous-système francophone',
  schoolYear: '2026-2027',
  classLevel: 'Terminale',
  series: 'C',
  school: 'Établissement de démonstration', // profil fictif : jamais le nom d'un établissement réel
  streakDays: 6,
  weeklyGoalMinutes: 300,
  weeklyMinutesDone: 195,
  xp: 1840,
};

export const mockContinueLesson: Lesson = {
  id: 'les_suites_02',
  subjectId: 'maths',
  chapter: 'Chapitre 3 · Suites numériques',
  title: 'Suites arithmétiques et géométriques',
  progress: 0.62,
  minutesLeft: 12,
};

export const mockDailyChallenge: DailyChallenge = {
  id: 'ch_2026_12_07',
  subjectId: 'physique',
  title: 'Défi du jour',
  description: 'Mouvement rectiligne uniformément varié : trouve la méthode avant le résultat.',
  xpReward: 50,
};

export const mockSubjectProgress: SubjectProgress[] = [
  { subjectId: 'maths', mastery: 0.68, chaptersDone: 6, chaptersTotal: 11 },
  { subjectId: 'physique', mastery: 0.47, chaptersDone: 4, chaptersTotal: 10 },
  { subjectId: 'svt', mastery: 0.55, chaptersDone: 5, chaptersTotal: 9 },
  { subjectId: 'langue-francaise', mastery: 0.72, chaptersDone: 5, chaptersTotal: 8 },
  { subjectId: 'anglais', mastery: 0.81, chaptersDone: 7, chaptersTotal: 9 },
  { subjectId: 'philosophie', mastery: 0.34, chaptersDone: 2, chaptersTotal: 7 },
];

export const mockTip = {
  title: 'Conseil méthode',
  body: 'Avant de résoudre un exercice, reformule ce qu’on te demande en une phrase. Tu repéreras plus vite la bonne méthode.',
};
