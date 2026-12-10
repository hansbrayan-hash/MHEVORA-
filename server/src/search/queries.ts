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

const SHORT_SUBJECT: Partial<Record<SubjectId, string>> = { mathematiques: 'maths', physique: 'physique', chimie: 'chimie', svt: 'SVT', informatique: 'informatique', ecm: 'ECM', 'langue-francaise': 'langue française', litterature: 'littérature' };
/** Nom utilisé en tête des titres des sites camerounais (« ECM-COLLEGE …-SEQUENCE 1 »). */
const TITLE_SUBJECT: Partial<Record<SubjectId, string>> = { ecm: 'ecm', 'langue-francaise': 'langue francaise' };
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
    const full = c.subject ? (TITLE_SUBJECT[c.subject as SubjectId] ?? norm(SUBJECTS[c.subject as SubjectId].label).toLowerCase().split(' ')[0]) : '';
    const shortCls = c.classLevel === 'Tle' ? 'tle' : cls;
    if (full && shortCls) q.add(`${full} ${shortCls} ${c.series ?? ''}`.replace(/\s+/g, ' ').trim());
    if (full && shortCls && c.sequence) q.add(`${full} sequence ${c.sequence} ${shortCls}${c.series ?? ''}`.trim());
    if (exam) q.add(`${exam} ${c.series ?? ''} ${subj}`.replace(/\s+/g, ' ').trim());
    if (c.sequence) q.add(`séquence ${c.sequence} ${subj} ${cls}`.trim());
    // Beaucoup d'établissements titrent « Évaluation N°2 » au lieu de « Séquence 2 ».
    if (full && shortCls && c.sequence) q.add(`${full} evaluation ${c.sequence} ${cls}`.trim());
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
  // « 1ère séquence », « deuxième séquence »… : ramenés à « sequence N » (sinon « premiere » serait lu comme la classe de Première).
  const ORD: Record<string, string> = { premiere: '1', '1ere': '1', '1re': '1', deuxieme: '2', '2eme': '2', '2e': '2', troisieme: '3', '3eme': '3', '3e': '3', quatrieme: '4', '4eme': '4', '4e': '4', cinquieme: '5', '5eme': '5', '5e': '5', sixieme: '6', '6eme': '6', '6e': '6' };
  const t = norm(text)
    .toLowerCase()
    .replace(/\btles?((?:[acde]\d?|ti)(?:\/(?:[acde]\d?|ti))*)\b/g, 'tle $1')
    .replace(/\b(premiere|1ere|1re|deuxieme|2eme|2e|troisieme|3eme|3e|quatrieme|4eme|4e|cinquieme|5eme|5e|sixieme|6eme|6e)\s+(?:seq(?:uence)?|evaluation)\b/g, (_, o: string) => `sequence ${ORD[o]}`)
    // « SÉQUENCE N°2 », « SEQUENCE N° 02 », « Évaluation N°2 », « Évaluation sommative 2 » : l'évaluation numérotée
    // remplace la séquence dans beaucoup d'établissements (l'« évaluation trimestrielle » n'est pas concernée).
    .replace(/\b(?:seq(?:uence)?|evaluation(?:\s+(?:sommative|sequentielle))?)\s*(?:n\s*[°º]?\s*|no\s*|numero\s*)?0?([1-6])\b/g, 'sequence $1');
  let score = 1;
  // Séries collées à « Tle » (« TLeCD », « TLeF », « TLeIH », « TLeMVT ») : séries générales découpées,
  // séries techniques (F, IH, MVT, CG…) hors sujet quand une série générale est demandée.
  if (c.series) {
    const want = c.series.toLowerCase();
    for (const m of norm(text).toLowerCase().matchAll(/\btle([a-z]{1,4}\d?)\b/g)) {
      const tok = m[1];
      if (tok === 's') continue;
      const general = tok.match(/^(?:(?:a\d?|c|d|e|ti))+$/) ? tok.match(/ti|a\d?|[cde]/g)!.map((x) => (x.startsWith('a') ? 'a' : x)) : null;
      if (!general || !general.includes(want)) return 0;
    }
    // « Tle F », « Tle IH », « Tle MVT » (séparés) : séries de l'enseignement technique.
    if (/\b(?:tles?|terminales?)\s+(?:f\d?|ih|mvt|cg|acc|aca|ese|ma|sh|ses|stt|ind)\b/.test(norm(text).toLowerCase())) return 0;
  }
  if (c.sequence) {
    // Séquence nommée dans l'intitulé : une autre séquence est hors sujet ; la bonne est un indice fort.
    const named = [...t.matchAll(/\b(?:sequence|seq)\s*(?:n\s*o?\s*)?([1-6])\b|\bs([1-6])\b/g)].map((m) => Number(m[1] ?? m[2]));
    // Recherche d'une séquence précise : l'intitulé doit la nommer (sinon : bac blanc, cours, séquence inconnue).
    if (!named.includes(c.sequence)) return 0;
    score += 2;
  }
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
      .flatMap((m) => m[1].match(/ti|abi|a\d?|[cde]/g) ?? [])
      .map((x) => (x.startsWith('a') ? 'a' : x));
    const want = c.series.toLowerCase();
    if (named.length && !named.includes(want)) return 0;
    if (named.includes(want)) score += 1;
  }
  return score;
}
