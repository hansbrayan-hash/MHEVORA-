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
import { lessonPhysiqueMesures } from './lessons/physique-mesures';
import { lessonPhysiqueChamps } from './lessons/physique-champs';
import { lessonPhysiqueLoisNewton } from './lessons/physique-lois-newton';
import { lessonPhysiqueApplicationsNewton } from './lessons/physique-applications-newton';
import { lessonPhysiqueOscillateurs } from './lessons/physique-oscillateurs';
import { lessonPhysiqueRcRl } from './lessons/physique-rc-rl';
import { lessonPhysiqueOscillationsElectriques } from './lessons/physique-oscillations-electriques';
import { lessonPhysiqueElectronique } from './lessons/physique-electronique';
import { lessonPhysiqueOndes } from './lessons/physique-ondes';
import { lessonPhysiqueLumiere } from './lessons/physique-lumiere';
import { lessonPhysiqueNucleaire } from './lessons/physique-nucleaire';
import { lessonChimieStereochimie } from './lessons/chimie-stereochimie';
import { lessonChimieAlcools } from './lessons/chimie-alcools';
import { lessonChimieAcidesCarboxyliques } from './lessons/chimie-acides-carboxyliques';
import { lessonChimieAmines } from './lessons/chimie-amines';
import { lessonChimieAcidesAmines } from './lessons/chimie-acides-amines';
import { lessonChimiePhEau } from './lessons/chimie-ph-eau';
import { lessonChimieCouplesAcideBase } from './lessons/chimie-couples-acide-base';
import { lessonChimieCinetique } from './lessons/chimie-cinetique';
import { lessonInfoArchitecture } from './lessons/info-architecture';
import { lessonInfoTableur } from './lessons/info-tableur';
import { lessonInfoReseaux } from './lessons/info-reseaux';
import { lessonInfoMerise } from './lessons/info-merise';
import { lessonInfoSql } from './lessons/info-sql';
import { lessonInfoAlgorithmique } from './lessons/info-algorithmique';
import { lessonInfoLangageC } from './lessons/info-langage-c';
import { lessonSvtEchangesCellulaires } from './lessons/svt-echanges-cellulaires';
import { lessonSvtGenetique } from './lessons/svt-genetique';
import { lessonSvtCommunicationNerveuse } from './lessons/svt-communication-nerveuse';
import { lessonSvtImmunologie } from './lessons/svt-immunologie';
import { lessonSvtGlycemieReproduction } from './lessons/svt-glycemie-reproduction';
import { lessonSvtCatastrophes } from './lessons/svt-catastrophes';
import { lessonSvtBiotechnologies } from './lessons/svt-biotechnologies';
import { lessonPhiloAfricaine } from './lessons/philo-africaine';
import { lessonPhiloMethodologie } from './lessons/philo-methodologie';
import { lessonPhiloConscience } from './lessons/philo-conscience';
import { lessonPhiloAutruiMorale } from './lessons/philo-autrui-morale';
import { lessonPhiloPolitiqueLiberte } from './lessons/philo-politique-liberte';
import type { Lesson } from './types';

const LESSONS: Lesson[] = [lessonDosageAcideBase, lessonMathsSuites, lessonMathsArithmetique, lessonMathsComplexes, lessonMathsEspacesVectoriels, lessonMathsLimites, lessonMathsDerivation, lessonMathsLogExp, lessonMathsIntegrales, lessonMathsEquaDiff, lessonMathsStatistiques, lessonMathsProbabilites, lessonMathsGraphes, lessonMathsBarycentres, lessonMathsSimilitudes, lessonMathsConiques, lessonMathsGeometrieEspace, lessonMathsIsometriesEspace, lessonPhysiqueMruv, lessonPhysiqueMesures, lessonPhysiqueChamps, lessonPhysiqueLoisNewton, lessonPhysiqueApplicationsNewton, lessonPhysiqueOscillateurs, lessonPhysiqueRcRl, lessonPhysiqueOscillationsElectriques, lessonPhysiqueElectronique, lessonPhysiqueOndes, lessonPhysiqueLumiere, lessonPhysiqueNucleaire, lessonChimieStereochimie, lessonChimieAlcools, lessonChimieAcidesCarboxyliques, lessonChimieAmines, lessonChimieAcidesAmines, lessonChimiePhEau, lessonChimieCouplesAcideBase, lessonChimieCinetique, lessonInfoArchitecture, lessonInfoTableur, lessonInfoReseaux, lessonInfoMerise, lessonInfoSql, lessonInfoAlgorithmique, lessonInfoLangageC, lessonSvtEchangesCellulaires, lessonSvtGenetique, lessonSvtCommunicationNerveuse, lessonSvtImmunologie, lessonSvtGlycemieReproduction, lessonSvtCatastrophes, lessonSvtBiotechnologies, lessonPhiloAfricaine, lessonPhiloMethodologie, lessonPhiloConscience, lessonPhiloAutruiMorale, lessonPhiloPolitiqueLiberte];

export function listLessons(): Lesson[] {
  return LESSONS;
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export type { FigureId, Lesson, LessonBlock } from './types';
