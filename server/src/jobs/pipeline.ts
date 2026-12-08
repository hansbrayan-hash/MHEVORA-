import { readFileSync } from 'node:fs';
import type { DB } from '../db.ts';
import { log, now } from '../db.ts';
import { analyzePdf } from '../extract/pdf.ts';
import { extractProgramme } from '../extract/programme.ts';
import { classify, toMetadata } from '../classify/classifier.ts';
import { confidenceFlags, conflictFlags, fingerprint, NEAR_DUPLICATE_THRESHOLD, pdfFlags, provenanceFlags, sha256, similarity, type Flag } from '../classify/quality.ts';
import { authorityForHost, listSources } from '../sources.ts';
import type { FileStore } from '../storage/files.ts';
import type { FetchResult } from '../collect/fetcher.ts';
import type { JobCriteria } from '../search/queries.ts';

export interface IngestContext {
  db: DB;
  store: FileStore;
  jobId: number;
  criteria: JobCriteria;
}

export type IngestOutcome = { kind: 'new'; documentId: number; flags: Flag[] } | { kind: 'duplicate'; documentId: number };

/**
 * Traitement d'un fichier réellement téléchargé : empreinte, analyse, classement, contrôles, enregistrement.
 * Statut initial : toujours « en attente de validation ». Rien n'est publié automatiquement.
 */
export function ingestPdf(ctx: IngestContext, res: FetchResult, meta: { referrer: string | null; linkText: string | null }): IngestOutcome {
  const { db } = ctx;
  const hash = sha256(res.body);
  const existing = db.prepare('SELECT id FROM documents WHERE sha256 = ?').get(hash) as { id: number } | undefined;
  if (existing) {
    db.prepare('INSERT OR IGNORE INTO document_urls (document_id, url, job_id, found_at) VALUES (?, ?, ?, ?)').run(existing.id, res.finalUrl, ctx.jobId, now());
    return { kind: 'duplicate', documentId: existing.id };
  }

  const { pdf, host, authority, verifiedOfficial, title, detected, metadata, flags, fp, duplicateOf } = evaluate(db, ctx.criteria, res.body, res.finalUrl, meta, null);
  const storagePath = ctx.store.save(hash, res.body);
  const r = db
    .prepare(
      `INSERT INTO documents (sha256, url, final_url, source_domain, authority, referrer, link_text, title, mime, size_bytes, storage_path, pages, text_chars, text_excerpt,
        pdf_info, fingerprint, http_last_modified, collected_at, job_id, detected, metadata, flags, duplicate_of, status, rights_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'application/pdf', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', ?)`,
    )
    .run(
      hash, res.url, res.finalUrl, host, authority, meta.referrer, meta.linkText, title, res.body.length, storagePath, pdf.pages, pdf.text.length, pdf.text.slice(0, 1500),
      JSON.stringify({ ...pdf.info, version: pdf.version, readability: Math.round(pdf.readability * 100) / 100, encrypted: pdf.encrypted, truncated: pdf.truncated }),
      fp ? JSON.stringify(fp) : null, res.lastModified, now(), ctx.jobId, JSON.stringify(detected), JSON.stringify(metadata), JSON.stringify(flags), duplicateOf,
      verifiedOfficial ? 'public_official' : 'unknown',
    );
  const documentId = Number(r.lastInsertRowid);
  db.prepare('INSERT INTO document_text (document_id, text) VALUES (?, ?)').run(documentId, pdf.text);
  db.prepare('INSERT OR IGNORE INTO document_urls (document_id, url, job_id, found_at) VALUES (?, ?, ?, ?)').run(documentId, res.finalUrl, ctx.jobId, now());

  if (metadata.docType === 'programme_officiel' || metadata.docType === 'progression' || ctx.criteria.kind === 'programme') {
    const units = extractProgramme(pdf.pageTexts.length ? pdf.pageTexts : [pdf.text]);
    const ids: number[] = [];
    const ins = db.prepare('INSERT INTO programme_units (document_id, kind, ordinal, label, parent_id, page, excerpt) VALUES (?, ?, ?, ?, ?, ?, ?)');
    for (const u of units) ids.push(Number(ins.run(documentId, u.kind, u.ordinal, u.label, u.parentIndex === null ? null : ids[u.parentIndex], u.page, u.excerpt).lastInsertRowid));
    if (units.length) log(db, ctx.jobId, 'info', `Structure de programme extraite : ${units.length} éléments`, { documentId });
  }
  return { kind: 'new', documentId, flags };
}

/** Analyse, classement et contrôles d'un fichier (utilisé à la collecte et lors d'un reclassement). */
export function evaluate(db: DB, criteria: JobCriteria, body: Buffer, finalUrl: string, meta: { linkText: string | null }, selfId: number | null) {
  const pdf = analyzePdf(body);
  const host = new URL(finalUrl).hostname;
  const { authority, verifiedOfficial } = authorityForHost(listSources(db), host);
  const fileName = decodeURIComponent(new URL(finalUrl).pathname.split('/').pop() ?? '');
  const title = (meta.linkText && meta.linkText.length > 6 ? meta.linkText : null) ?? pdf.info.title ?? fileName.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ');
  const detected = classify({ url: finalUrl, title: pdf.info.title, linkText: meta.linkText ?? undefined, text: pdf.text, pdfCreationDate: pdf.info.creationDate });
  const metadata = toMetadata(detected, title);

  const flags: Flag[] = [...pdfFlags(pdf), ...conflictFlags(metadata, criteria), ...confidenceFlags(detected), ...provenanceFlags(authority, verifiedOfficial, detected)];

  // Quasi-doublon : même texte dans un autre fichier (réenregistré, recompressé, filigrane…)
  const fp = fingerprint(pdf.text);
  let duplicateOf: number | null = null;
  if (fp) {
    const rows = db.prepare('SELECT id, fingerprint FROM documents WHERE fingerprint IS NOT NULL AND (? IS NULL OR id < ?)').all(selfId, selfId) as { id: number; fingerprint: string }[];
    let best = 0;
    for (const r of rows) {
      const s = similarity(fp, JSON.parse(r.fingerprint));
      if (s >= NEAR_DUPLICATE_THRESHOLD && s > best) {
        best = s;
        duplicateOf = r.id;
      }
    }
    if (duplicateOf) flags.push({ code: 'duplicate_near', severity: 'warning', message: `Contenu quasi identique au document #${duplicateOf} (similarité ${Math.round(best * 100)} %).` });
  }

  return { pdf, host, authority, verifiedOfficial, title, detected, metadata, flags, fp, duplicateOf };
}

/**
 * Reclasse un document encore en attente de validation (après amélioration du classifieur).
 * Les documents déjà examinés par un administrateur ne sont jamais modifiés.
 */
export function reclassifyPending(db: DB, store: FileStore): number {
  const rows = db.prepare("SELECT d.id, d.storage_path, d.final_url, d.link_text, j.criteria FROM documents d LEFT JOIN jobs j ON j.id = d.job_id WHERE d.status = 'pending_review' AND d.reviewed_at IS NULL").all() as { id: number; storage_path: string; final_url: string; link_text: string | null; criteria: string | null }[];
  const upd = db.prepare('UPDATE documents SET title = ?, detected = ?, metadata = ?, flags = ?, fingerprint = ?, duplicate_of = ? WHERE id = ?');
  for (const r of rows) {
    const body = readFileSync(store.absolute(r.storage_path));
    const criteria = r.criteria ? (JSON.parse(r.criteria) as JobCriteria) : ({ kind: 'documents' } as JobCriteria);
    const e = evaluate(db, criteria, body, r.final_url, { linkText: r.link_text }, r.id);
    upd.run(e.title, JSON.stringify(e.detected), JSON.stringify(e.metadata), JSON.stringify(e.flags), e.fp ? JSON.stringify(e.fp) : null, e.duplicateOf, r.id);
  }
  return rows.length;
}
