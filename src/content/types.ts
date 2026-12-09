import type { LabMode } from '@/lab/core/types';
import type { SubjectId } from '@/types/education';

/** Un cours est une suite de blocs : texte, points clés… et simulations MHÉVORA LAB intégrées. */
export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'keypoint'; title: string; text: string }
  | { type: 'formula'; formula: string; caption?: string }
  | {
      type: 'lab';
      simulationId: string;
      /** « notion » : observer et manipuler pendant le cours ; « exercice » : activité pratique évaluée. */
      purpose: 'notion' | 'exercice';
      title: string;
      description: string;
      modes: LabMode[];
    };

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  notion: string;
  /** Identifiants du programme pour le suivi (src/content/programme.ts). */
  chapterId?: string;
  notionIds?: string[];
  title: string;
  minutes: number;
  blocks: LessonBlock[];
}
