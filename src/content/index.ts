import { lessonDosageAcideBase } from './lessons/pct-dosage-acide-base';
import type { Lesson } from './types';

const LESSONS: Lesson[] = [lessonDosageAcideBase];

export function listLessons(): Lesson[] {
  return LESSONS;
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export type { Lesson, LessonBlock } from './types';
