import type { SubjectId } from '@/types/education';
import { REFERENTIEL_CHIMIE } from './chimie';
import { REFERENTIEL_INFORMATIQUE } from './informatique';
import { REFERENTIEL_MATHS } from './maths';
import { REFERENTIEL_PHILOSOPHIE } from './philosophie';
import { REFERENTIEL_PHYSIQUE } from './physique';
import { REFERENTIEL_SVTEEHB } from './svteehb';
import type { ProgrammeChapter, ProgrammeStructure, Referentiel, SubChapter } from './types';

/**
 * Référentiel des programmes détaillés (étape 1 du moteur pédagogique).
 * Données seulement : aucun écran ne l'utilise encore.
 * Ajouter une matière = ajouter son fichier et l'inscrire ici ; rien d'autre à modifier.
 */
export const REFERENTIELS: Partial<Record<SubjectId, Referentiel>> = {
  maths: REFERENTIEL_MATHS,
  physique: REFERENTIEL_PHYSIQUE,
  chimie: REFERENTIEL_CHIMIE,
  informatique: REFERENTIEL_INFORMATIQUE,
  svt: REFERENTIEL_SVTEEHB,
  philosophie: REFERENTIEL_PHILOSOPHIE,
};

/**
 * État du programme détaillé pour les matières qui n'ont pas encore de référentiel.
 * Aucun sous-chapitre n'est inventé : ces matières seront intégrées quand leur programme sera enregistré (étape 8).
 */
export const PROGRAMME_A_INTEGRER: Partial<Record<SubjectId, { structure: ProgrammeStructure; note: string }>> = {
  'histoire-geo': { structure: 'chapitres-et-sous-chapitres', note: 'Programme reçu (6 chapitres, 17 sous-chapitres numérotés) : à enregistrer.' },
  ecm: { structure: 'chapitres-et-sous-chapitres', note: 'Programme reçu (4 chapitres, 10 sous-chapitres numérotés) : à enregistrer.' },
  'langue-francaise': { structure: 'chapitres-seulement', note: 'Programme reçu (4 chapitres, 11 éléments listés, sans objectifs) : à enregistrer.' },
  litterature: { structure: 'chapitres-seulement', note: 'Programme reçu (3 chapitres, 8 éléments) ; liste officielle des œuvres non fournie.' },
  anglais: { structure: 'modules-themes-outils', note: 'Programme reçu en 5 modules (thèmes et outils de langue), sans chapitres ni sous-chapitres.' },
};

/**
 * Contenu des parenthèses d'un texte, mot pour mot (règle R2).
 * Seules les parenthèses de premier niveau précédées d'une espace comptent : « f(uₙ) » est une formule, pas une précision.
 */
export function detailsOf(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') {
      if (depth === 0 && i > 0 && text[i - 1] === ' ') start = i + 1;
      depth++;
    } else if (text[i] === ')' && depth > 0) {
      depth--;
      if (depth === 0 && start >= 0) {
        const d = text.slice(start, i).trim();
        if (d) out.push(d);
        start = -1;
      }
    }
  }
  return out;
}

export const subChapterKey = (subjectId: SubjectId, chapterId: string, slug: string) => `${subjectId}/${chapterId}/${slug}`;

/** Reconstitue la ligne du programme à partir des segments (preuve qu'aucun mot n'est ajouté ni perdu). */
export function rebuildProgrammeLine(chapter: ProgrammeChapter): string {
  return chapter.segments.map((s, i) => s.text + (i < chapter.segments.length - 1 ? s.sep ?? ', ' : '')).join('');
}

/** Unités du programme d'un chapitre : un segment donne une unité, ou plusieurs s'il a été séparé. */
function unitsOf(subjectId: SubjectId, moduleId: string, chapter: ProgrammeChapter): SubChapter[] {
  const units = chapter.segments.flatMap((seg) =>
    seg.split
      ? seg.split.units.map((u) => ({ slug: u.slug, title: u.title, programmeText: seg.text, fromSplit: true, details: u.details ?? detailsOf(u.title), learning: seg.learning }))
      : [{ slug: seg.slug ?? '', title: seg.text, programmeText: seg.text, fromSplit: false, details: detailsOf(seg.text), learning: seg.learning }],
  );
  return units.map((u, i) => ({
    key: subChapterKey(subjectId, chapter.chapterId, u.slug),
    subjectId,
    chapterId: chapter.chapterId,
    moduleId,
    order: i + 1,
    slug: u.slug,
    title: u.title,
    programmeText: u.programmeText,
    fromSplit: u.fromSplit,
    details: u.details,
    ...(u.learning ? { learning: u.learning } : {}),
  }));
}

export function listSubChapters(subjectId?: SubjectId): SubChapter[] {
  const refs = subjectId ? [REFERENTIELS[subjectId]] : Object.values(REFERENTIELS);
  return refs.flatMap((r) => (!r ? [] : r.modules.flatMap((m) => m.chapters.flatMap((c) => unitsOf(r.subjectId, m.id, c)))));
}

export const subChaptersOf = (subjectId: SubjectId, chapterId: string): SubChapter[] =>
  listSubChapters(subjectId).filter((s) => s.chapterId === chapterId);

export function findSubChapter(key: string): SubChapter | undefined {
  const [subjectId] = key.split('/');
  return listSubChapters(subjectId as SubjectId).find((s) => s.key === key);
}

export function findProgrammeChapter(subjectId: SubjectId, chapterId: string): ProgrammeChapter | undefined {
  for (const m of REFERENTIELS[subjectId]?.modules ?? []) for (const c of m.chapters) if (c.chapterId === chapterId) return c;
  return undefined;
}

export type { LearningRequirement, OwnerDecision, ProgrammeChapter, ProgrammeModule, ProgrammeSegment, ProgrammeStructure, Referentiel, SplitUnit, SubChapter } from './types';
