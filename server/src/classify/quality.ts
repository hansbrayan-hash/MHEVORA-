import { createHash } from 'node:crypto';
import type { Authority } from '../sources.ts';
import type { DetectedMetadata, DocumentMetadata } from './classifier.ts';
import type { PdfAnalysis } from '../extract/pdf.ts';

export type FlagCode =
  | 'not_a_pdf' | 'truncated' | 'encrypted' | 'no_pages' | 'no_text_layer' | 'unreadable_text' | 'too_short'
  | 'duplicate_exact' | 'duplicate_near'
  | 'classification_conflict' | 'low_confidence'
  | 'unverified_official_claim' | 'unknown_source' | 'third_party_source' | 'official_domain_unverified'
  | 'rights_unknown' | 'source_site_anomaly';

export interface Flag {
  code: FlagCode;
  severity: 'info' | 'warning' | 'blocking';
  message: string;
}

const PDF_FLAGS: Record<string, Flag> = {
  not_a_pdf: { code: 'not_a_pdf', severity: 'blocking', message: 'Le fichier n’est pas un PDF valide.' },
  truncated: { code: 'truncated', severity: 'blocking', message: 'Fichier incomplet (fin du PDF absente) : téléchargement interrompu ou fichier abîmé.' },
  encrypted: { code: 'encrypted', severity: 'warning', message: 'PDF chiffré : texte non analysable, vérifier les droits d’usage.' },
  no_pages: { code: 'no_pages', severity: 'blocking', message: 'Aucune page détectée.' },
  no_text_layer: { code: 'no_text_layer', severity: 'warning', message: 'Pas de texte extractible (document scanné ?) : classement à vérifier manuellement, OCR nécessaire.' },
  unreadable_text: { code: 'unreadable_text', severity: 'warning', message: 'Texte extrait peu lisible (encodage de police) : classement peu fiable.' },
};

export function pdfFlags(a: PdfAnalysis): Flag[] {
  const flags = a.issues.map((i) => PDF_FLAGS[i]).filter(Boolean);
  if (a.valid && a.pages === 1 && a.text.length < 400 && !a.issues.includes('no_text_layer')) flags.push({ code: 'too_short', severity: 'warning', message: 'Document très court : peut-être incomplet (une seule page, peu de texte).' });
  return flags;
}

export interface Criteria {
  classLevel?: string;
  series?: string;
  subject?: string;
  schoolYear?: string;
  docTypes?: string[];
  sequence?: number;
  trimester?: number;
}

/** Compare le classement détecté aux critères de la recherche : signale les incohérences sans rien corriger. */
export function conflictFlags(meta: DocumentMetadata, criteria: Criteria): Flag[] {
  const issues: string[] = [];
  if (criteria.classLevel && meta.classLevel && meta.classLevel !== criteria.classLevel) issues.push(`classe ${meta.classLevel} au lieu de ${criteria.classLevel}`);
  if (criteria.series && meta.series.length && !meta.series.includes(criteria.series as never)) issues.push(`série ${meta.series.join('/')} au lieu de ${criteria.series}`);
  if (criteria.subject && meta.subject && meta.subject !== criteria.subject) issues.push(`matière ${meta.subject} au lieu de ${criteria.subject}`);
  if (criteria.schoolYear && meta.schoolYear && meta.schoolYear !== criteria.schoolYear) issues.push(`année ${meta.schoolYear} au lieu de ${criteria.schoolYear}`);
  if (criteria.sequence && meta.sequence && meta.sequence !== criteria.sequence) issues.push(`séquence ${meta.sequence} au lieu de ${criteria.sequence}`);
  return issues.length ? [{ code: 'classification_conflict', severity: 'warning', message: `Ne correspond pas à la recherche : ${issues.join(', ')}.` }] : [];
}

export function confidenceFlags(d: DetectedMetadata): Flag[] {
  const weak = (['classLevel', 'subject', 'docType'] as const).filter((k) => d[k].confidence < 0.5);
  return weak.length ? [{ code: 'low_confidence', severity: 'info', message: `Classement incertain pour : ${weak.join(', ')}.` }] : [];
}

/** Provenance et authenticité : un document n'est officiel que s'il vient d'un domaine officiel vérifié. */
export function provenanceFlags(authority: Authority | 'unknown', verifiedOfficial: boolean, d: DetectedMetadata): Flag[] {
  const flags: Flag[] = [];
  if (authority === 'unknown') flags.push({ code: 'unknown_source', severity: 'warning', message: 'Source inconnue : provenance et authenticité non établies.' });
  if (authority === 'third_party') flags.push({ code: 'third_party_source', severity: 'info', message: 'Document publié par un site tiers, non par une autorité officielle.' });
  if (authority === 'official' && !verifiedOfficial) flags.push({ code: 'official_domain_unverified', severity: 'warning', message: 'Domaine présumé officiel mais non vérifié : ne pas présenter comme officiel.' });
  if (!verifiedOfficial && (d.mentionsOfficialHeader || d.docType.value === 'programme_officiel' || d.docType.value === 'epreuve_officielle')) {
    flags.push({ code: 'unverified_official_claim', severity: 'warning', message: 'Le document se présente comme officiel (en-tête, intitulé) mais ne provient pas d’une source officielle vérifiée.' });
  }
  if (!verifiedOfficial) flags.push({ code: 'rights_unknown', severity: 'info', message: 'Droits de diffusion à vérifier avant publication.' });
  return flags;
}

/* ---------- Doublons ---------- */

export const sha256 = (b: Buffer) => createHash('sha256').update(b).digest('hex');

/** Empreinte MinHash (64 valeurs) sur des 5-grammes de mots : détecte les quasi-doublons (même texte, fichier différent). */
export function fingerprint(text: string): number[] | null {
  const words = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]{2,}/g) ?? [];
  if (words.length < 40) return null;
  const shingles = new Set<string>();
  for (let i = 0; i + 5 <= words.length; i++) shingles.add(words.slice(i, i + 5).join(' '));
  const mins = new Array(64).fill(0xffffffff);
  for (const s of shingles) {
    const h = createHash('md5').update(s).digest();
    for (let k = 0; k < 64; k++) {
      const v = (h.readUInt32LE((k % 4) * 4) ^ Math.imul(k + 1, 0x9e3779b1)) >>> 0;
      if (v < mins[k]) mins[k] = v;
    }
  }
  return mins;
}

export function similarity(a: number[], b: number[]): number {
  let eq = 0;
  for (let i = 0; i < a.length; i++) if (a[i] === b[i]) eq++;
  return eq / a.length;
}

export const NEAR_DUPLICATE_THRESHOLD = 0.8;
