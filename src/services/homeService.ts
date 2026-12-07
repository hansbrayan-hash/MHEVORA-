import {
  mockContinueLesson,
  mockDailyChallenge,
  mockStudent,
  mockSubjectProgress,
  mockTip,
} from '@/data/mock/home';

export interface HomeData {
  student: typeof mockStudent;
  continueLesson: typeof mockContinueLesson;
  dailyChallenge: typeof mockDailyChallenge;
  subjectProgress: typeof mockSubjectProgress;
  tip: typeof mockTip;
}

/**
 * Point d'entrée unique des données de l'Accueil.
 * Aujourd'hui : données de démonstration. Demain : appel à l'API MHÉVORA,
 * sans changer les écrans.
 */
export async function fetchHomeData(): Promise<HomeData> {
  return {
    student: mockStudent,
    continueLesson: mockContinueLesson,
    dailyChallenge: mockDailyChallenge,
    subjectProgress: mockSubjectProgress,
    tip: mockTip,
  };
}
