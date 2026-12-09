import { CLASS_LABEL, DOC_TYPES, SUBJECTS, type ClassLevel, type DocType, type SubjectId } from '../classify/taxonomy.ts';
import { norm } from '../classify/classifier.ts';
import type { Criteria } from '../classify/quality.ts';

export interface JobCriteria extends Criteria {
  /** Système : uniquement le sous-système francophone du Cameroun pour l'instant. */
  system?: 'cameroun_francophone';
  kind: 'documents' | 'programme';
  /** Matière entière (toutes séquences) ou année scolaire complète : aucun filtre de séquence. */
  scope?: 'subject' | 'school_year' | 'sequence';
}

const SHORT_SUBJECT: Partial<Record<SubjectId, string>> = { mathematiques: 'maths', physique: 'physique', chimie: 'chimie', svt: 'SVT', informatique: 'informatique' };
const EXAM_OF: Partial<Record<ClassLevel, string>> = { Tle: 'bac', '1ere': 'probatoire', '3e': 'BEPC' };

/** Requêtes courtes pour la recherche interne d'un site WordPress (moteur peu tolérant). */
export function siteQueries(c: JobCriteria): string[] {
  const subj = c.subject ? (SHORT_SUBJECT[c.subject as SubjectId] ?? SUBJECTS[c.subject as SubjectId].label) : '';
  const cls = c.classLevel ? CLASS_LABEL[c.classLevel as ClassLevel].toLowerCase() : '';
  const exam = c.classLevel ? EXAM_OF[c.classLevel as ClassLevel] : undefined;
  const q = new Set<string>();
  if (c.kind === 'programme') {
    q.add(`programme ${subj} ${cls}`.trim());
    q.add(`progression ${subj} ${cls}`.trim());
  } else {
    if (cls) q.add(`${subj} ${cls} ${c.series ?? ''}`.replace(/\s+/g, ' ').trim());
    // Forme courte utilisée dans les titres des sites camerounais : « MATHEMATIQUES … TLeC », « SEQUENCE 2 ».
    const full = c.subject ? norm(SUBJECTS[c.subject as SubjectId].label).toLowerCase().split(' ')[0] : '';
    const shortCls = c.classLevel === 'Tle' ? 'tle' : cls;
    if (full && shortCls) q.add(`${full} ${shortCls} ${c.series ?? ''}`.replace(/\s+/g, ' ').trim());
    if (full && shortCls && c.sequence) q.add(`${full} sequence ${c.sequence} ${shortCls}${c.series ?? ''}`.trim());
    if (exam) q.add(`${exam} ${c.series ?? ''} ${subj}`.replace(/\s+/g, ' ').trim());
    if (c.sequence) q.add(`séquence ${c.sequence} ${subj} ${cls}`.trim());
    if (c.schoolYear) q.add(`${subj} ${cls} ${c.schoolYear}`.trim());
  }
  return [...q].filter(Boolean);
}

/** Requêtes web : sites officiels d'abord, puis PDF publics. */
export function webQueries(c: JobCriteria, officialDomains: string[]): string[] {
  const subj = c.subject ? SUBJECTS[c.subject as SubjectId].label : '';
  const cls = c.classLevel ? CLASS_LABEL[c.classLevel as ClassLevel] : '';
  const series = c.series ? ` ${c.series}` : '';
  const types = (c.docTypes?.length ? c.docTypes : c.kind === 'programme' ? ['programme_officiel', 'progression'] : ['epreuve_sequence', 'epreuve_officielle']) as DocType[];
  const year = c.schoolYear ? ` ${c.schoolYear}` : '';
  const out: string[] = [];
  for (const d of officialDomains) out.push(`site:${d} ${c.kind === 'programme' ? 'programme' : 'épreuve'} ${subj} ${cls}${series}`);
  for (const t of types) out.push(`${DOC_TYPES[t]} ${subj} ${cls}${series} Cameroun${year} filetype:pdf`);
  return out.map((q) => q.replace(/\s+/g, ' ').trim());
}

/**
 * Pertinence d'un intitulé (titre de page, texte de lien) avant téléchargement : évite de rapatrier
 * des documents manifestement hors sujet. Retourne 0 si une contradiction nette est détectée.
 */
export function relevance(text: string, c: JobCriteria): number {
  const t = norm(text).toLowerCase();
  let score = 1;
  if (c.subject) {
    const s = SUBJECTS[c.subject as SubjectId];
    const hit = s.patterns.some((re) => re.test(t));
    const other = (Object.entries(SUBJECTS) as [SubjectId, (typeof SUBJECTS)[SubjectId]][]).some(([id, o]) => id !== c.subject && o.patterns.some((re) => re.test(t)));
    if (hit) score += 2;
    else if (other) return 0;
  }
  if (c.classLevel) {
    const classRe: Record<string, RegExp> = { Tle: /\b(terminale|tle|bac|baccalaureat|bacc)\b/, '1ere': /\b(premiere|1ere|1re|probatoire)\b/, '2nde': /\b(seconde|2nde)\b/, '3e': /\b(troisieme|3eme|bepc)\b/ };
    const any = /\b(terminale|tle|bac|bacc|baccalaureat|premiere|1ere|1re|probatoire|seconde|2nde|troisieme|3eme|bepc|4eme|5eme|6eme)\b/;
    const re = classRe[c.classLevel];
    if (re?.test(t)) score += 2;
    else if (any.test(t)) return 0;
  }
  if (c.series) {
    // Séries citées après « série », « Tle », « bac »… : si elles n'incluent pas la série cherchée, le document est hors sujet.
    const named = [...t.matchAll(/\b(?:series?|seri|terminales?|tles?|bacc?|baccalaureat|probatoire|premieres?)\s+((?:(?:a\d?|abi|c|d|e|ti)(?:\s*(?:et|,|\/|\s)\s*)?)+)\b/g)]
      .flatMap((m) => m[1].match(/\bti\b|\babi\b|\ba\d?\b|\b[cde]\b/g) ?? [])
      .map((x) => (x.startsWith('a') ? 'a' : x));
    const want = c.series.toLowerCase();
    if (named.length && !named.includes(want)) return 0;
    if (named.includes(want)) score += 1;
  }
  return score;
}
