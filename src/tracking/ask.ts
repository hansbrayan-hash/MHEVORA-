import type { SubjectId } from '@/types/education';
import { uploadSubmission } from './api';
import { classifyText, type ClassifyResult } from './classify';
import { completeActivity, getActivity, startActivity, updateActivity } from './store';
import type { Attachment, AttachmentKind } from './types';

/**
 * Question libre ou document personnel de l'élève :
 * 1. le travail est enregistré dès la première action (rien n'est perdu si l'élève est interrompu) ;
 * 2. les fichiers sont lus par le serveur (OCR des photos, lecture des PDF) ;
 * 3. la matière, le chapitre et les notions sont identifiés ; si c'est incertain, l'élève confirme.
 */
export interface PickedFile {
  kind: Exclude<AttachmentKind, 'text'>;
  uri: string;
  name: string;
  mime: string;
}

/** Matières du serveur (bibliothèque) → matières de l'application. */
const SERVER_SUBJECT: Record<string, SubjectId> = {
  mathematiques: 'maths', physique: 'physique', chimie: 'chimie', informatique: 'informatique', philosophie: 'philosophie',
  histoire: 'histoire-geo', geographie: 'histoire-geo', ecm: 'ecm', anglais: 'anglais', 'langue-francaise': 'langue-francaise', litterature: 'litterature', svt: 'svt',
};
export const fromServerSubject = (s: string | null | undefined): SubjectId | null => (s ? SERVER_SUBJECT[s] ?? null : null);

export function draftTitle(text: string, files: { name: string }[]): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t) return t.length > 80 ? `${t.slice(0, 77)}…` : t;
  return files[0]?.name ?? 'Question';
}

/** Ouvre le brouillon de question (appelé à la première action de l'élève). */
export function openQuestionDraft(hint: SubjectId | null): string {
  return startActivity({
    kind: 'question',
    subjectId: null,
    title: 'Question en cours de rédaction',
    classification: { source: 'auto', confidence: 0, status: 'pending' },
    resume: { text: '', hint },
  }).id;
}

/** Sauvegarde le brouillon (reprise possible après interruption). */
export function saveQuestionDraft(id: string, text: string) {
  updateActivity(id, (a) => ({ resume: { ...(a.resume ?? {}), text } }));
}

/**
 * Combine l'identification de l'application (programme, notions) et les indices du serveur
 * (matière lue dans l'en-tête d'une épreuve) ; l'espace matière courant reste un simple indice.
 */
export function identify(text: string, subjects: SubjectId[], hint: SubjectId | null, serverSubject: SubjectId | null): ClassifyResult {
  const r = classifyText(text, { subjects, hint: hint ?? serverSubject });
  // L'en-tête d'une épreuve qui nomme la matière lève l'incertitude quand l'analyse du texte va dans le même sens.
  if (serverSubject && r.subjectId === serverSubject && r.needsConfirmation && r.confidence >= 0.3) return { ...r, needsConfirmation: false, confidence: Math.max(r.confidence, 0.6) };
  return r;
}

export async function submitQuestion(input: { draftId: string; text: string; files: PickedFile[]; hint: SubjectId | null; subjects: SubjectId[] }): Promise<{ id: string; result: ClassifyResult; warnings: string[] }> {
  const { draftId, text, files, hint, subjects } = input;
  const isDocument = files.some((f) => f.kind === 'pdf' || f.kind === 'exam');
  const attachments: Attachment[] = text.trim() ? [{ kind: 'text', text: text.trim() }] : [];
  const warnings: string[] = [];
  updateActivity(draftId, { kind: isDocument ? 'document' : 'question', title: draftTitle(text, files), attachments: [...attachments, ...files.map((f) => ({ kind: f.kind, name: f.name, mime: f.mime }))] });

  let serverSubject: SubjectId | null = null;
  for (const f of files) {
    const r = await uploadSubmission({ activityId: draftId, kind: f.kind, uri: f.uri, mime: f.mime, name: f.name });
    if ('error' in r) {
      warnings.push(`${f.name} : ${r.error}`);
      attachments.push({ kind: f.kind, name: f.name, mime: f.mime });
      continue;
    }
    warnings.push(...r.warnings.map((w) => `${f.name} : ${w}`));
    if (r.incomplete.length) warnings.push(...r.incomplete.map((w) => `${f.name} : ${w}`));
    serverSubject ??= fromServerSubject(r.exam.subject);
    attachments.push({
      kind: f.kind, name: f.name, mime: f.mime, serverId: r.id, text: r.text.slice(0, 20_000),
      quality: { readable: r.readable, illegiblePages: r.illegiblePages, incomplete: r.incomplete, ocr: r.ocr },
      exam: { docType: r.exam.docType, sequence: r.exam.sequence, classLevel: r.exam.classLevel, series: r.exam.series },
    });
  }

  const allText = attachments.map((a) => a.text ?? '').join('\n');
  const result = identify(allText, subjects, hint, serverSubject);
  const sure = !result.needsConfirmation && result.subjectId;
  completeActivity(draftId, {
    attachments,
    subjectId: sure ? result.subjectId : null,
    chapterId: sure ? result.chapterId : null,
    // Notions détectées conservées ; elles ne comptent qu'après confirmation de la matière.
    notions: result.notions,
    classification: {
      source: 'auto',
      confidence: result.confidence,
      status: sure ? 'confirmed' : 'pending',
      candidates: result.candidates,
    },
  });
  return { id: draftId, result, warnings };
}

export const isDraftEmpty = (id: string | undefined) => {
  const a = id ? getActivity(id) : undefined;
  return !a || (!String(a.resume?.text ?? '').trim() && !a.attachments?.length);
};
