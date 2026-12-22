import type { IncomingMessage, ServerResponse } from 'node:http';

export const SECURITY_HEADERS = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'SAMEORIGIN' };

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}


export function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS, ...headers });
  res.end(JSON.stringify(body));
}

export async function readJson(req: IncomingMessage, maxBytes = 256 * 1024): Promise<Record<string, unknown>> {
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > maxBytes) throw new HttpError(413, 'Requête trop volumineuse');
    chunks.push(c as Buffer);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'JSON invalide');
  }
}


/** Corps JSON qui doit être un OBJET : null, tableau, texte ou nombre sont refusés (400), jamais d'erreur interne. */
export async function readJsonObject(req: IncomingMessage, maxBytes = 256 * 1024): Promise<Record<string, unknown>> {
  const v: unknown = await readJson(req, maxBytes);
  if (v === null || typeof v !== 'object' || Array.isArray(v)) throw new HttpError(400, 'Corps de requête invalide : un objet JSON est attendu.');
  return v as Record<string, unknown>;
}

/** Corps brut (fichier envoyé par l'élève), borné en taille. */
export async function readBody(req: IncomingMessage, maxBytes: number): Promise<Buffer> {
  const declared = Number(req.headers['content-length'] ?? 0);
  if (declared > maxBytes) throw new HttpError(413, `Fichier trop volumineux (${Math.round(maxBytes / 1048576)} Mo au plus)`);
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > maxBytes) throw new HttpError(413, `Fichier trop volumineux (${Math.round(maxBytes / 1048576)} Mo au plus)`);
    chunks.push(c as Buffer);
  }
  return Buffer.concat(chunks);
}
