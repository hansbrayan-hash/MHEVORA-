import { CHAPTERS, SUBJECTS, trimesterOfSequence, type ClassLevel, type DocType, type Exam, type Series, type SubjectId } from './taxonomy.ts';

export interface Field<T> {
  value: T | null;
  confidence: number; // 0 → 1
  evidence: string | null;
}

export interface DetectedMetadata {
  classLevel: Field<ClassLevel>;
  series: Field<Series[]>;
  subject: Field<SubjectId>;
  schoolYear: Field<string>;
  sequence: Field<number>;
  trimester: Field<number>;
  docType: Field<DocType>;
  exam: Field<Exam>;
  hasCorrection: Field<boolean>;
  chapters: { id: string; label: string; hits: number }[];
  issuer: Field<string>;
  publishedYear: Field<number>;
  mentionsOfficialHeader: boolean;
}

export interface ClassifyInput {
  url: string;
  title?: string | null;
  linkText?: string | null;
  text: string;
  pdfCreationDate?: string;
}

const none = <T>(): Field<T> => ({ value: null, confidence: 0, evidence: null });

/** Normalise : sans accents, séparateurs → espaces (pour les URL et noms de fichiers), « TERMINALEC » → « TERMINALE C ». */
export function norm(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/%20|[_+\-./'’ʼ`]/g, ' ')
    .replace(/\b(terminales?|tles?|premieres?|1eres?)(a\d?|cg|c|d|e|ti|f\d?)\b/gi, '$1 $2').replace(/\s+/g, ' ').trim();
}

function snippet(text: string, idx: number, len: number) {
  return text.slice(Math.max(0, idx - 30), idx + len + 30).replace(/\s+/g, ' ').trim();
}

/** Cherche un motif d'abord dans les indices forts (titre, URL), puis dans le texte. */
function find(re: RegExp, strong: string, text: string): { m: RegExpExecArray; strong: boolean; ev: string } | null {
  const a = re.exec(strong);
  if (a) return { m: a, strong: true, ev: snippet(strong, a.index, a[0].length) };
  const b = re.exec(text);
  if (b) return { m: b, strong: false, ev: snippet(text, b.index, b[0].length) };
  return null;
}

const ORD: Record<string, number> = { premiere: 1, '1ere': 1, '1re': 1, deuxieme: 2, '2eme': 2, '2e': 2, troisieme: 3, '3eme': 3, '3e': 3, quatrieme: 4, '4eme': 4, '4e': 4, cinquieme: 5, '5eme': 5, '5e': 5, sixieme: 6, '6eme': 6, '6e': 6 };

export function classify(input: ClassifyInput): DetectedMetadata {
  let pathname = input.url;
  try {
    pathname = decodeURIComponent(new URL(input.url).pathname);
  } catch {
    /* URL déjà validée en amont */
  }
  const strong = norm([input.title ?? '', input.linkText ?? '', pathname].join(' | '));
  const head = norm(input.text.slice(0, 6000)); // l'en-tête d'une épreuve concentre les informations
  const body = norm(input.text.slice(0, 60000));

  /* Examen officiel → classe */
  const d: DetectedMetadata = {
    classLevel: none(), series: none(), subject: none(), schoolYear: none(), sequence: none(), trimester: none(),
    docType: none(), exam: none(), hasCorrection: none(), chapters: [], issuer: none(), publishedYear: none(),
    mentionsOfficialHeader: /ministere des enseignements secondaires|office du baccalaureat|republique du cameroun|republic of cameroon/i.test(head),
  };

  const exam = find(/\b(baccalaureat|bacc?|probatoire|bepc)\b/i, strong, head);
  if (exam) {
    const k = exam.m[1].toLowerCase();
    d.exam = { value: k.startsWith('bac') ? 'bac' : (k as Exam), confidence: exam.strong ? 0.9 : 0.7, evidence: exam.ev };
  }

  /* Classe */
  // « TLeCD » (séries collées) = Terminale ; « première séquence », « la première borne » ne désignent pas la classe de Première.
  const cls = find(/\b(?:(terminales?|tles?|premieres?(?!\s+(?:seq|trim|eval|partie|question|exercice))|1ere(?!\s+seq)|1re(?!\s+seq)|secondes?|2nde|troisieme|3eme|quatrieme|4eme|cinquieme|5eme|sixieme|6eme)\b(?=\s*(?:[ACDEF]\d?\b|(?:[ACDE]\d?){2,4}\b|TI\b|serie|scientifique|litteraire|\d|$|[^a-z\s]))|(tles?)(?=(?:a\d?|c|d|e|f\d?|ti|ih|mvt|cg|ses)+\b))/i, strong, head);
  const clsMap: [RegExp, ClassLevel][] = [[/^t/i, 'Tle'], [/^(prem|1)/i, '1ere'], [/^(sec|2)/i, '2nde'], [/^(troi|3)/i, '3e'], [/^(quat|4)/i, '4e'], [/^(cinq|5)/i, '5e'], [/^(six|6)/i, '6e']];
  if (cls) {
    const v = clsMap.find(([re]) => re.test(cls.m[1] ?? cls.m[2]))![1];
    d.classLevel = { value: v, confidence: cls.strong ? 0.9 : 0.7, evidence: cls.ev };
  } else if (d.exam.value) {
    d.classLevel = { value: d.exam.value === 'bac' ? 'Tle' : d.exam.value === 'probatoire' ? '1ere' : '3e', confidence: 0.6, evidence: d.exam.evidence };
  }

  /* Séries : « série C », « Tle C », « C et D », « C/E », « D & TI » */
  // « TLeC », « TLeA4 » (collés) sont aussi reconnus.
  const seriesRe = /\b(?:(?:series?|terminales?|premieres?|1ere|1re|secondes?|2nde|bac(?:c|calaureat)?|probatoire)\s+|tles?\s*)((?:(?:A\d?|C|D|E|TI)(?:\s*(?:et|&|,|\/|\s)\s*)?)+)\b/i;
  const ser = find(seriesRe, strong, head);
  if (ser) {
    // Séries collées (« CD », « ACD ») découpées lettre par lettre.
    const found = [...new Set((ser.m[1].toUpperCase().match(/TI|A\d?|[CDE]/g) ?? []).map((x) => (x.startsWith('A') ? 'A' : x)))] as Series[];
    if (found.length) d.series = { value: found, confidence: ser.strong ? 0.85 : 0.65, evidence: ser.ev };
  }

  /* Matière : priorité aux indices forts, sinon matière la plus citée dans l'en-tête */
  let bestSubject: { id: SubjectId; score: number; ev: string; strong: boolean } | null = null;
  for (const [id, s] of Object.entries(SUBJECTS) as [SubjectId, (typeof SUBJECTS)[SubjectId]][]) {
    for (const re of s.patterns) {
      const inStrong = re.exec(strong);
      const inHead = head.match(new RegExp(re.source, 'gi'))?.length ?? 0;
      const score = (inStrong ? 10 : 0) + inHead;
      if (score > 0 && (!bestSubject || score > bestSubject.score)) {
        bestSubject = { id, score, ev: inStrong ? snippet(strong, inStrong.index, inStrong[0].length) : (re.exec(head) && snippet(head, re.exec(head)!.index, 10)) ?? '', strong: !!inStrong };
      }
    }
  }
  if (bestSubject) d.subject = { value: bestSubject.id, confidence: bestSubject.strong ? 0.9 : Math.min(0.75, 0.4 + bestSubject.score * 0.05), evidence: bestSubject.ev };

  /* Année scolaire ou session */
  const sy = find(/\b(20\d{2})(?:\s*[-\/–]\s*|\s+a\s+|\s+)(20\d{2})\b/, strong, head);
  if (sy && Number(sy.m[2]) === Number(sy.m[1]) + 1) d.schoolYear = { value: `${sy.m[1]}-${sy.m[2]}`, confidence: sy.strong ? 0.9 : 0.75, evidence: sy.ev };
  else {
    const session = find(/\bsession\s+(?:de\s+)?(?:juin\s+|juillet\s+)?(20\d{2})\b/i, strong, head);
    if (session) {
      const y = Number(session.m[1]);
      d.schoolYear = { value: `${y - 1}-${y}`, confidence: 0.7, evidence: session.ev };
    }
  }

  /* Séquence / trimestre */
  const seq = find(/\b(premiere|1ere|1re|deuxieme|2eme|2e|troisieme|3eme|3e|quatrieme|4eme|4e|cinquieme|5eme|5e|sixieme|6eme|6e)\s+(?:sequence|evaluation sequentielle)\b|\b(?:sequence|seq|evaluation sequentielle)\s*(?:n\s*[°º]?\s*|no\s*|numero\s*)?([1-6])\b/i, strong, head);
  const setSeq = (n: number, conf: number, ev: string) => {
    d.sequence = { value: n, confidence: conf, evidence: ev };
    d.trimester = { value: trimesterOfSequence(n), confidence: 0.7, evidence: 'déduit de la séquence' };
  };
  if (seq) {
    const n = seq.m[2] ? Number(seq.m[2]) : ORD[seq.m[1].toLowerCase()];
    if (n) setSeq(n, seq.strong ? 0.9 : 0.75, seq.ev);
  }
  if (!d.sequence.value) {
    // « Évaluation n°1 du 2e trimestre » : deux évaluations par trimestre → séquence (t − 1) × 2 + n.
    const evTri = find(/\bevaluation\s*(?:n\s*[°º]?\s*|no\s*|numero\s*)?([12])\s+(?:du\s+)?(?:(premier|1er|deuxieme|2eme|2e|second|troisieme|3eme|3e)\s+trimestre|trimestre\s*([1-3]))\b/i, strong, head);
    if (evTri) {
      const t = evTri.m[3] ? Number(evTri.m[3]) : ({ premier: 1, '1er': 1, second: 2 } as Record<string, number>)[evTri.m[2].toLowerCase()] ?? ORD[evTri.m[2].toLowerCase()];
      if (t) setSeq((t - 1) * 2 + Number(evTri.m[1]), evTri.strong ? 0.85 : 0.7, evTri.ev);
    }
  }
  if (!d.sequence.value) {
    // « Évaluation N°3 », « 3e évaluation » (numérotation annuelle des six évaluations).
    const ev = find(/\b(premiere|1ere|1re|deuxieme|2eme|2e|troisieme|3eme|3e|quatrieme|4eme|4e|cinquieme|5eme|5e|sixieme|6eme|6e)\s+evaluation\b|\bevaluation\s*(?:n\s*[°º]?\s*|no\s*|numero\s*)?0?([1-6])\b(?!\s*(?:h\b|heures?|pts?\b|points?|min))/i, strong, head);
    if (ev) {
      const n = ev.m[2] ? Number(ev.m[2]) : ORD[ev.m[1].toLowerCase()];
      if (n) setSeq(n, ev.strong ? 0.75 : 0.6, ev.ev);
    }
  }
  const tri = find(/\b(premier|1er|deuxieme|2eme|2e|troisieme|3eme|3e)\s+trimestre\b|\btrimestre\s*([1-3])\b/i, strong, head);
  if (tri) {
    const n = tri.m[2] ? Number(tri.m[2]) : ({ premier: 1, '1er': 1 } as Record<string, number>)[tri.m[1].toLowerCase()] ?? ORD[tri.m[1].toLowerCase()];
    if (n) d.trimester = { value: n, confidence: tri.strong ? 0.9 : 0.75, evidence: tri.ev };
  }

  /* Type de document (ordre = priorité) */
  const types: [RegExp, DocType][] = [
    [/\bprogrammes? (officiels?|d etudes?|de (math|physique|chimie|svt|francais|langue francaise|litterature|anglais|philosophie|informatique|histoire))|\bcurriculum\b|\bprogramme apc\b/i, 'programme_officiel'],
    [/\bprogressions?\b/i, 'progression'],
    [/\bepreuves? zero\b/i, 'epreuve_zero'],
    [/\b(examen|bacc?|baccalaureat|probatoire|bepc) blancs?\b/i, 'examen_blanc'],
    [/\bcomposition\b|\bevaluation trimestrielle\b/i, 'composition_trimestrielle'],
    [/\bsequence\b|\bseq\s*[1-6]\b|\bevaluation sequentielle\b|\bevaluation sommative\b|\bdevoir surveille\b|\bevaluation\s*(?:n\s*[°º]?\s*|no\s*|numero\s*)[1-6]\b|\b(?:premiere|deuxieme|troisieme|quatrieme|cinquieme|sixieme|[1-6]e(?:me)?|1re|1ere)\s+evaluation\b/i, 'epreuve_sequence'],
    [/\b(anciennes epreuves|collection d epreuves|recueil d epreuves|annales)\b/i, 'autre'],
    [/\b(travaux diriges|fiche de td|\btd\b)/i, 'fiche_td'],
    [/\b(fascicules?|cours|lecons?|resumes? de cours)\b/i, 'cours'],
  ];
  for (const [re, t] of types) {
    const f = find(re, strong, head);
    if (f) {
      d.docType = { value: t, confidence: f.strong ? 0.85 : 0.6, evidence: f.ev };
      break;
    }
  }
  if (!d.docType.value && d.exam.value) d.docType = { value: 'epreuve_officielle', confidence: 0.6, evidence: d.exam.evidence };
  if (d.docType.value === 'programme_officiel' && !d.mentionsOfficialHeader) d.docType.confidence = Math.min(d.docType.confidence, 0.5);

  const corr = find(/\b(corriges?|corrections?|elements de reponse|solutions? (de l|du))\b/i, strong, body);
  d.hasCorrection = corr ? { value: true, confidence: corr.strong ? 0.85 : 0.6, evidence: corr.ev } : { value: false, confidence: 0.4, evidence: null };

  /* Établissement émetteur */
  const iss = find(/\b((?:lycee|college|institut|complexe scolaire|groupe scolaire)\s+(?:[a-z]+\s+){0,5}(?:de|d|du)?\s*[a-z]+)/i, strong, head);
  if (iss) d.issuer = { value: iss.m[1].replace(/\s+/g, ' ').slice(0, 80), confidence: 0.6, evidence: iss.ev };
  else if (/office du baccalaureat/i.test(head)) d.issuer = { value: 'Office du Baccalauréat du Cameroun (mention dans le document)', confidence: 0.5, evidence: 'en-tête' };

  /* Notions / chapitres */
  if (d.subject.value) {
    const fullText = norm(input.text);
    for (const ch of CHAPTERS[d.subject.value] ?? []) {
      const hits = ch.patterns.reduce((n, re) => n + (fullText.match(new RegExp(norm(re.source), 'gi'))?.length ?? 0), 0);
      if (hits) d.chapters.push({ id: ch.id, label: ch.label, hits });
    }
    d.chapters.sort((a, b) => b.hits - a.hits);
  }

  const py = input.pdfCreationDate ? Number(input.pdfCreationDate.slice(0, 4)) : null;
  if (py && py > 1990) d.publishedYear = { value: py, confidence: 0.4, evidence: 'date de création du fichier PDF' };
  return d;
}

/** Valeurs retenues (éditables par l'administrateur), séparées des détections brutes. */
export interface DocumentMetadata {
  title: string;
  classLevel: ClassLevel | null;
  series: Series[];
  subject: SubjectId | null;
  schoolYear: string | null;
  sequence: number | null;
  trimester: number | null;
  docType: DocType | null;
  exam: Exam | null;
  hasCorrection: boolean;
  chapters: string[];
  issuer: string | null;
  publishedYear: number | null;
}

export function toMetadata(d: DetectedMetadata, title: string): DocumentMetadata {
  const keep = <T>(f: Field<T>, min = 0.5) => (f.confidence >= min ? f.value : null);
  return {
    title,
    classLevel: keep(d.classLevel),
    series: keep(d.series) ?? [],
    subject: keep(d.subject),
    schoolYear: keep(d.schoolYear),
    sequence: keep(d.sequence),
    trimester: keep(d.trimester),
    docType: keep(d.docType),
    exam: keep(d.exam),
    hasCorrection: d.hasCorrection.value === true && d.hasCorrection.confidence >= 0.6,
    chapters: d.chapters.filter((c) => c.hits >= 2).slice(0, 8).map((c) => c.id),
    issuer: keep(d.issuer),
    publishedYear: d.publishedYear.value,
  };
}
