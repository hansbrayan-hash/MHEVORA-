import { lessonMathsArithmetique } from './lessons/maths-arithmetique';
import { lessonMathsComplexes } from './lessons/maths-complexes';
import { lessonMathsEspacesVectoriels } from './lessons/maths-espaces-vectoriels';
import { lessonMathsLimites } from './lessons/maths-limites';
import { lessonMathsDerivation } from './lessons/maths-derivation';
import { lessonMathsLogExp } from './lessons/maths-log-exp';
import { lessonMathsIntegrales } from './lessons/maths-integrales';
import { lessonMathsEquaDiff } from './lessons/maths-equa-diff';
import { lessonMathsStatistiques } from './lessons/maths-statistiques';
import { lessonMathsProbabilites } from './lessons/maths-probabilites';
import { lessonMathsGraphes } from './lessons/maths-graphes';
import { lessonMathsBarycentres } from './lessons/maths-barycentres';
import { lessonMathsSimilitudes } from './lessons/maths-similitudes';
import { lessonMathsConiques } from './lessons/maths-coniques';
import { lessonMathsGeometrieEspace } from './lessons/maths-geometrie-espace';
import { lessonMathsIsometriesEspace } from './lessons/maths-isometries-espace';
import { lessonMathsSuites } from './lessons/maths-suites';
import { lessonDosageAcideBase } from './lessons/pct-dosage-acide-base';
import { lessonPhysiqueMruv } from './lessons/physique-mruv';
import type { Lesson } from './types';

const LESSONS: Lesson[] = [lessonDosageAcideBase, lessonMathsSuites, lessonMathsArithmetique, lessonMathsComplexes, lessonMathsEspacesVectoriels, lessonMathsLimites, lessonMathsDerivation, lessonMathsLogExp, lessonMathsIntegrales, lessonMathsEquaDiff, lessonMathsStatistiques, lessonMathsProbabilites, lessonMathsGraphes, lessonMathsBarycentres, lessonMathsSimilitudes, lessonMathsConiques, lessonMathsGeometrieEspace, lessonMathsIsometriesEspace, lessonPhysiqueMruv];

export function listLessons(): Lesson[] {
  return LESSONS;
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export type { FigureId, Lesson, LessonBlock } from './types';
