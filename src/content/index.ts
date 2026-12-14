import { lessonMathsSuites } from './lessons/maths-suites';
import { lessonDosageAcideBase } from './lessons/pct-dosage-acide-base';
import { lessonPhysiqueMruv } from './lessons/physique-mruv';
import type { Lesson } from './types';

const LESSONS: Lesson[] = [lessonDosageAcideBase, lessonMathsSuites, lessonPhysiqueMruv];

export function listLessons(): Lesson[] {
  return LESSONS;
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export type { FigureId, Lesson, LessonBlock } from './types';
