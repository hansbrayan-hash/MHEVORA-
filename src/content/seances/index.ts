import { chapterGuide, type ChapterObjective } from '@/content/objectives';
import type { Seance } from '@/tutor/types';
import { SEANCE_MATHS_COMPLEXES_I } from './maths-complexes-i';
import { SEANCE_MATHS_CONIQUES_ELEMENTS } from './maths-coniques-elements';
import { SEANCE_MATHS_DERIVATION_NOMBRE_DERIVE } from './maths-derivation-nombre-derive';
import { SEANCE_MATHS_GRAPHES_DIJKSTRA } from './maths-graphes-dijkstra';
import { SEANCE_MATHS_INTEGRALES_PARTIES } from './maths-integrales-parties';
import { SEANCE_MATHS_STATISTIQUES_AJUSTEMENT } from './maths-statistiques-ajustement';
import { SEANCE_MATHS_SUITES_RECURRENCE } from './maths-suites-recurrence';
import { SEANCES_E } from './phaseE';
import { SEANCES_CHIMIE } from './chimie';
import { SEANCES_INFORMATIQUE } from './informatique';
import { SEANCES_SVT } from './svt';
import { SEANCES_PHYSIQUE } from './physique';

/**
 * Séances du professeur adaptatif. Phase 1 : une seule séance pilote (Terminale C, Nombres complexes).
 * Les autres chapitres et matières ne sont pas concernés.
 * Programme de mathématiques, phase M1 (20 décembre 2026) : pilote 1, le raisonnement par récurrence (chapitre Suites).
 * Mission mathématiques (21 décembre 2026) : pilote 2, le nombre dérivé (chapitre Dérivabilité) ; pilote 3,
 * l'intégration par parties (chapitre Primitives et calcul intégral) ; pilote 4, les éléments caractéristiques
 * d'une conique (chapitre Coniques) ; pilote 5, l'algorithme de Dijkstra (chapitre Théorie des graphes) ;
 * pilote 6, nuage de points et ajustement affine (chapitre Statistique à deux variables).
 * Phase E : séances des autres sous-chapitres (./phaseE.ts).
 * Physique (23 décembre 2026) : séances de physique (./physique.ts), même moteur. Chimie : ./chimie.ts. Informatique : ./informatique.ts.
 */
export const SEANCES: Seance[] = [SEANCE_MATHS_COMPLEXES_I, SEANCE_MATHS_SUITES_RECURRENCE, SEANCE_MATHS_DERIVATION_NOMBRE_DERIVE, SEANCE_MATHS_INTEGRALES_PARTIES, SEANCE_MATHS_CONIQUES_ELEMENTS, SEANCE_MATHS_GRAPHES_DIJKSTRA, SEANCE_MATHS_STATISTIQUES_AJUSTEMENT, ...SEANCES_E, ...SEANCES_PHYSIQUE, ...SEANCES_CHIMIE, ...SEANCES_INFORMATIQUE, ...SEANCES_SVT];

export const getSeance = (id: string): Seance | undefined => SEANCES.find((s) => s.id === id);

export const seancesDuChapitre = (subjectId: string, chapterId: string): Seance[] => SEANCES.filter((s) => s.subjectId === subjectId && s.chapterId === chapterId);

/**
 * Objectif du chapitre que la séance fait progresser (affiché dans son bilan) : celui qui contient ses questions évaluées,
 * seules preuves qu'elle produit ; sinon celui de sa compétence.
 */
export function objectifDeLaSeance(seance: Seance): ChapterObjective | undefined {
  const objectifs = chapterGuide(seance.subjectId, seance.chapterId)?.objectives ?? [];
  const items = new Set(seance.questions.filter((q) => q.evaluation).map((q) => `${seance.id}.${q.id}`));
  return objectifs.find((o) => o.items?.some((i) => items.has(i))) ?? objectifs.find((o) => o.competencies?.includes(seance.competencyId));
}
