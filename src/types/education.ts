export type ClassLevel = 'Seconde' | 'Première' | 'Terminale';
export type Series = 'C' | 'D' | 'TI';

export type SubjectId =
  | 'maths'
  | 'pct'
  | 'physique'
  | 'chimie'
  | 'ecm'
  | 'svt'
  | 'informatique'
  | 'langue-francaise'
  | 'litterature'
  | 'anglais'
  | 'philosophie'
  | 'histoire-geo';

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  icon: string; // nom d'icône Ionicons
  tint: string;
  tintSoft: string;
}

export interface SubjectProgress {
  subjectId: SubjectId;
  mastery: number; // 0 → 1
  chaptersDone: number;
  chaptersTotal: number;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  title: string;
  progress: number; // 0 → 1
  minutesLeft: number;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  /** Système éducatif (identité scolaire : modifiable seulement par l'administration). */
  educationSystem: string;
  schoolYear: string;
  classLevel: ClassLevel;
  series: Series;
  school: string;
  streakDays: number;
  weeklyGoalMinutes: number;
  weeklyMinutesDone: number;
  xp: number;
}

export interface DailyChallenge {
  id: string;
  subjectId: SubjectId;
  title: string;
  description: string;
  xpReward: number;
}
