import { deflateSync } from 'node:zlib';

/** Construit un PDF minimal valide (fixture de test, jamais présenté comme un document collecté). */
export function buildPdf(lines: string[], opts: { title?: string; compress?: boolean; truncate?: boolean } = {}) {
  const content = 'BT /F1 12 Tf 50 750 Td ' + lines.map((l) => `(${l.replace(/[()\\]/g, '\\$&')}) Tj 0 -14 Td`).join(' ') + ' ET';
  const body = opts.compress ? deflateSync(Buffer.from(content, 'latin1')) : Buffer.from(content, 'latin1');
  const parts: Buffer[] = [];
  const push = (s: string | Buffer) => parts.push(typeof s === 'string' ? Buffer.from(s, 'latin1') : s);
  push('%PDF-1.4\n');
  push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n');
  push('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n');
  push('3 0 obj << /Type /Page /Parent 2 0 R /Contents 4 0 R >> endobj\n');
  push(`4 0 obj << /Length ${body.length}${opts.compress ? ' /Filter /FlateDecode' : ''} >>\nstream\n`);
  push(body);
  push('\nendstream endobj\n');
  if (opts.title) push(`5 0 obj << /Title (${opts.title}) /CreationDate (D:20230915) >> endobj\n`);
  push('trailer << /Root 1 0 R >>\n');
  if (!opts.truncate) push('%%EOF\n');
  return Buffer.concat(parts);
}
