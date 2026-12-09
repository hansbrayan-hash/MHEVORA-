import type { DB } from '../db.ts';
import type { DocumentMetadata } from '../classify/classifier.ts';
import type { DocType, SubjectId } from '../classify/taxonomy.ts';

/**
 * Organisation de la bibliothèque : Classe → Matière → Séquence → Sujets → Document.
 * Première version : Terminale C, sous-système francophone.
 */

/** Matières de la collection (Histoire-Géographie regroupe deux matières du classifieur). */
export const SUBJECT_GROUPS = {
  mathematiques: { label: 'Mathématiques', subjects: ['mathematiques'] },
  physique: { label: 'Physique', subjects: ['physique'] },
  chimie: { label: 'Chimie', subjects: ['chimie'] },
  informatique: { label: 'Informatique', subjects: ['informatique'] },
  philosophie: { label: 'Philosophie', subjects: ['philosophie'] },
  histoire_geographie: { label: 'Histoire-Géographie', subjects: ['histoire', 'geographie'] },
  ecm: { label: 'ECM', subjects: ['ecm'] },
  anglais: { label: 'Anglais', subjects: ['anglais'] },
} as const satisfies Record<string, { label: string; subjects: readonly SubjectId[] }>;
export type SubjectGroup = keyof typeof SUBJECT_GROUPS;

export const SEQUENCES = [1, 2, 3, 4, 5, 6] as const;
export const DEFAULT_TARGET_PER_SEQUENCE = 10;

/** Catégories d'évaluation demandées, distinctes dans la bibliothèque. */
export const EVALUATION_CATEGORIES = {
  sequence: 'Évaluation de séquence',
  composition: 'Composition périodique',
  examen_blanc: 'Examen blanc',
  examen_officiel: 'Examen officiel',
  corrige: 'Corrigé',
  autre: 'Autre ressource',
} as const;
export type EvaluationCategory = keyof typeof EVALUATION_CATEGORIES;

const CATEGORY_OF: Partial<Record<DocType, EvaluationCategory>> = {
  epreuve_sequence: 'sequence',
  composition_trimestrielle: 'composition',
  examen_blanc: 'examen_blanc',
  epreuve_zero: 'examen_blanc',
  epreuve_officielle: 'examen_officiel',
  corrige: 'corrige',
};

export function evaluationCategory(m: Pick<DocumentMetadata, 'docType'>): EvaluationCategory {
  return (m.docType && CATEGORY_OF[m.docType]) || 'autre';
}

export function subjectGroupOf(subject: SubjectId | null): SubjectGroup | null {
  if (!subject) return null;
  for (const [g, def] of Object.entries(SUBJECT_GROUPS)) if ((def.subjects as readonly string[]).includes(subject)) return g as SubjectGroup;
  return null;
}

/** Objectif initial : 8 matières × 6 séquences × 10 sujets = 480. N'écrase jamais un objectif modifié. */
export function seedCollectionTargets(db: DB, classLevel = 'Tle', series = 'C', target = DEFAULT_TARGET_PER_SEQUENCE) {
  const ins = db.prepare('INSERT OR IGNORE INTO collection_targets (class_level, series, subject_group, sequence, target) VALUES (?, ?, ?, ?, ?)');
  for (const g of Object.keys(SUBJECT_GROUPS)) for (const s of SEQUENCES) ins.run(classLevel, series, g, s, target);
}

export interface CellReport {
  subjectGroup: SubjectGroup;
  sequence: number;
  target: number;
  /** Documents enregistrés et classés dans cette case (hors doublons et rejets). */
  registered: number;
  validated: number;
  pending: number;
  /** Écart à l'objectif, compté sur les seuls documents validés : jamais de quota rempli artificiellement. */
  missing: number;
  withCorrection: number;
}

export interface CollectionReport {
  classLevel: string;
  series: string;
  cells: CellReport[];
  totals: { target: number; registered: number; validated: number; pending: number; missing: number };
  /** Documents de la classe trouvés mais dont la matière, la série ou la séquence n'est pas déterminée. */
  unclassified: number;
  /** Hors séquences : compositions, examens blancs, examens officiels, corrigés. */
  otherCategories: Record<EvaluationCategory, number>;
}

interface DocRow {
  metadata: string;
  status: string;
}

export function collectionReport(db: DB, classLevel = 'Tle', series = 'C'): CollectionReport {
  const targets = db.prepare('SELECT subject_group, sequence, target FROM collection_targets WHERE class_level = ? AND series = ? ORDER BY subject_group, sequence').all(classLevel, series) as {
    subject_group: SubjectGroup;
    sequence: number;
    target: number;
  }[];
  const cells = new Map<string, CellReport>();
  for (const t of targets) cells.set(`${t.subject_group}:${t.sequence}`, { subjectGroup: t.subject_group, sequence: t.sequence, target: t.target, registered: 0, validated: 0, pending: 0, missing: 0, withCorrection: 0 });

  const otherCategories = Object.fromEntries(Object.keys(EVALUATION_CATEGORIES).map((k) => [k, 0])) as Record<EvaluationCategory, number>;
  let unclassified = 0;
  const rows = db.prepare("SELECT metadata, status FROM documents WHERE duplicate_of IS NULL AND status != 'rejected'").all() as unknown as DocRow[];
  for (const r of rows) {
    const m = JSON.parse(r.metadata) as DocumentMetadata;
    if (m.classLevel !== classLevel) continue;
    const seriesOk = m.series.includes(series as never);
    const group = subjectGroupOf(m.subject);
    const category = evaluationCategory(m);
    if (!seriesOk || !group) {
      unclassified++;
      continue;
    }
    if (category !== 'sequence') {
      otherCategories[category]++;
      continue;
    }
    const cell = m.sequence ? cells.get(`${group}:${m.sequence}`) : undefined;
    if (!cell) {
      unclassified++;
      continue;
    }
    cell.registered++;
    if (r.status === 'accepted' || r.status === 'published') cell.validated++;
    else cell.pending++;
    if (m.hasCorrection) cell.withCorrection++;
  }

  const list = [...cells.values()];
  for (const c of list) c.missing = Math.max(0, c.target - c.validated);
  const sum = (k: 'target' | 'registered' | 'validated' | 'pending' | 'missing') => list.reduce((a, c) => a + c[k], 0);
  return {
    classLevel,
    series,
    cells: list,
    totals: { target: sum('target'), registered: sum('registered'), validated: sum('validated'), pending: sum('pending'), missing: sum('missing') },
    unclassified,
    otherCategories,
  };
}

/** Bilan lisible (console / journal) d'un lot ou de toute la collection. */
export function formatReport(r: CollectionReport): string {
  const lines = [`Collection ${r.classLevel} ${r.series} — objectif ${r.totals.target} sujets de séquence`, ''];
  lines.push('Matière               S1      S2      S3      S4      S5      S6      (validés/objectif, +en attente)');
  for (const [g, def] of Object.entries(SUBJECT_GROUPS)) {
    const cells = r.cells.filter((c) => c.subjectGroup === g).sort((a, b) => a.sequence - b.sequence);
    if (!cells.length) continue;
    const parts = cells.map((c) => `${c.validated}/${c.target}${c.pending ? `+${c.pending}` : ''}`.padEnd(8));
    lines.push(`${def.label.padEnd(22)}${parts.join('')}`);
  }
  lines.push('');
  lines.push(`Enregistrés : ${r.totals.registered} · validés : ${r.totals.validated} · en attente de validation : ${r.totals.pending} · manquants : ${r.totals.missing}`);
  lines.push(`À classer (matière, série ou séquence non déterminée) : ${r.unclassified}`);
  const others = (Object.entries(r.otherCategories) as [EvaluationCategory, number][]).filter(([k, n]) => k !== 'sequence' && n > 0);
  if (others.length) lines.push(`Autres catégories : ${others.map(([k, n]) => `${EVALUATION_CATEGORIES[k]} ${n}`).join(' · ')}`);
  return lines.join('\n');
}
