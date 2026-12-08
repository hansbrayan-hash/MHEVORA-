import { inflateSync } from 'node:zlib';

/**
 * Analyse PDF légère, sans dépendance : validité, pages, métadonnées, texte.
 * Limites assumées : pas d'OCR (un PDF scanné est signalé « sans couche texte »),
 * polices à encodage personnalisé → texte illisible signalé par un score de lisibilité.
 */
export interface PdfAnalysis {
  valid: boolean;
  version: string | null;
  truncated: boolean;
  encrypted: boolean;
  pages: number;
  info: { title?: string; author?: string; creator?: string; producer?: string; creationDate?: string; subject?: string };
  /** Texte par page (approximatif : ordre des flux de contenu). */
  text: string;
  /** Texte de chaque flux de contenu (≈ une page dans la plupart des PDF) : sert aux références de page. */
  pageTexts: string[];
  readability: number; // 0 → 1
  issues: string[];
}

const latin1 = (b: Buffer) => b.toString('latin1');

function decodePdfString(raw: string): string {
  // Chaîne littérale (…) avec échappements
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c !== '\\') {
      out += c;
      continue;
    }
    const n = raw[++i];
    if (n === undefined) break;
    if (n === 'n') out += '\n';
    else if (n === 'r') out += '\r';
    else if (n === 't') out += '\t';
    else if (n === 'b' || n === 'f') out += '';
    else if (/[0-7]/.test(n)) {
      let oct = n;
      while (oct.length < 3 && /[0-7]/.test(raw[i + 1] ?? '')) oct += raw[++i];
      out += String.fromCharCode(parseInt(oct, 8));
    } else if (n === '\r' || n === '\n') {
      if (n === '\r' && raw[i + 1] === '\n') i++;
    } else out += n;
  }
  // Chaînes UTF-16BE avec BOM
  if (out.charCodeAt(0) === 0xfe && out.charCodeAt(1) === 0xff) {
    let s = '';
    for (let i = 2; i + 1 < out.length; i += 2) s += String.fromCharCode((out.charCodeAt(i) << 8) | out.charCodeAt(i + 1));
    return s;
  }
  return out;
}

function decodeHex(hex: string): string {
  const h = hex.replace(/\s+/g, '');
  const bytes = Buffer.from(h.length % 2 ? h + '0' : h, 'hex');
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return bytes.subarray(2).swap16().toString('utf16le');
  // Codes sur 2 octets (polices CID) : non décodables sans table ToUnicode → on ignore
  if (bytes.length >= 2 && bytes.every((b, i) => i % 2 === 1 || b === 0)) return Buffer.from(bytes.filter((_, i) => i % 2 === 1)).toString('latin1');
  return bytes.toString('latin1');
}

/** Lit une chaîne littérale équilibrée à partir de s[start] === '('. */
function readLiteral(s: string, start: number): [string, number] {
  let depth = 0;
  let i = start;
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') {
      i++;
      continue;
    }
    if (c === '(') depth++;
    else if (c === ')') {
      depth--;
      if (depth === 0) break;
    }
  }
  return [s.slice(start + 1, i), i + 1];
}

/** Extrait le texte des opérateurs Tj, TJ, ' et " d'un flux de contenu. */
export function textFromContentStream(content: string): string {
  let out = '';
  let i = 0;
  const pending: string[] = [];
  while (i < content.length) {
    const c = content[i];
    if (c === '(') {
      const [lit, next] = readLiteral(content, i);
      pending.push(decodePdfString(lit));
      i = next;
      continue;
    }
    if (c === '<' && content[i + 1] !== '<') {
      const end = content.indexOf('>', i);
      if (end < 0) break;
      pending.push(decodeHex(content.slice(i + 1, end)));
      i = end + 1;
      continue;
    }
    if (c === '[') {
      i++;
      continue;
    }
    // Lecture d'un opérateur
    const m = /^[A-Za-z'"*]+/.exec(content.slice(i, i + 4));
    if (m) {
      const op = m[0];
      if (op === 'Tj' || op === 'TJ' || op === "'" || op === '"') {
        if (op !== 'Tj' && op !== 'TJ') out += '\n';
        out += pending.join('');
      } else if (op === 'Td' || op === 'TD' || op === 'T*' || op === 'Tm') {
        if (!out.endsWith('\n') && !out.endsWith(' ')) out += op === 'Tm' || op === 'T*' ? '\n' : ' ';
      } else if (op === 'ET') {
        out += '\n';
      }
      pending.length = 0;
      i += op.length;
      continue;
    }
    // Nombres négatifs importants dans TJ = espace entre mots
    if (c === '-' && pending.length) {
      const n = /^-(\d{3,})/.exec(content.slice(i, i + 8));
      if (n && Number(n[1]) > 180) pending.push(' ');
    }
    i++;
  }
  return out;
}

function pdfDate(d?: string): string | undefined {
  const m = d && /D:(\d{4})(\d{2})?(\d{2})?/.exec(d);
  return m ? `${m[1]}-${m[2] ?? '01'}-${m[3] ?? '01'}` : undefined;
}

export function analyzePdf(buf: Buffer): PdfAnalysis {
  const issues: string[] = [];
  const head = latin1(buf.subarray(0, 1024));
  const vm = /%PDF-(\d\.\d)/.exec(head);
  const res: PdfAnalysis = { valid: !!vm, version: vm?.[1] ?? null, truncated: false, encrypted: false, pages: 0, info: {}, text: '', pageTexts: [], readability: 0, issues };
  if (!vm) {
    issues.push('not_a_pdf');
    return res;
  }
  const s = latin1(buf);
  res.truncated = !/%%EOF\s*$/.test(latin1(buf.subarray(Math.max(0, buf.length - 2048))));
  if (res.truncated) issues.push('truncated');
  res.encrypted = /\/Encrypt\s/.test(s);
  if (res.encrypted) issues.push('encrypted');
  res.pages = (s.match(/\/Type\s*\/Page(?!s)\b/g) ?? []).length;
  if (res.pages === 0) {
    const cnt = /\/Type\s*\/Pages[^>]*?\/Count\s+(\d+)/.exec(s) ?? /\/Count\s+(\d+)[^>]*\/Type\s*\/Pages/.exec(s);
    res.pages = cnt ? Number(cnt[1]) : 0;
  }

  for (const key of ['Title', 'Author', 'Creator', 'Producer', 'CreationDate', 'Subject'] as const) {
    const m = new RegExp(`/${key}\\s*(\\((?:\\\\.|[^\\\\)])*\\)|<[0-9A-Fa-f\\s]*>)`).exec(s);
    if (!m) continue;
    const v = m[1].startsWith('(') ? decodePdfString(m[1].slice(1, -1)) : decodeHex(m[1].slice(1, -1));
    const k = (key[0].toLowerCase() + key.slice(1)) as keyof PdfAnalysis['info'];
    res.info[k] = key === 'CreationDate' ? pdfDate(v) : v.replace(/\0/g, '').trim();
  }

  // Flux : on décompresse les FlateDecode et on lit les opérateurs de texte.
  const texts: string[] = [];
  const streamRe = /<<((?:(?!>>\s*stream)[\s\S]){0,2000})>>\s*stream\r?\n/g;
  let m: RegExpExecArray | null;
  let budget = 400; // flux maximum analysés
  while ((m = streamRe.exec(s)) && budget-- > 0) {
    const dict = m[1];
    if (/\/Subtype\s*\/Image|\/Type\s*\/XRef|\/Type\s*\/ObjStm|\/Length1|\/Subtype\s*\/Type1C|\/FontFile/.test(dict)) continue;
    const start = m.index + m[0].length;
    const lenM = /\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict);
    let end = lenM ? start + Number(lenM[1]) : s.indexOf('endstream', start);
    if (end <= start || end > s.length) end = s.indexOf('endstream', start);
    if (end < 0) break;
    let data = buf.subarray(start, end);
    if (/\/Filter\s*\/FlateDecode|\/Filter\s*\[\s*\/FlateDecode\s*\]/.test(dict)) {
      try {
        data = inflateSync(data, { finishFlush: 2 });
      } catch {
        continue;
      }
    } else if (/\/Filter/.test(dict)) continue;
    const content = latin1(data);
    if (!/\b(Tj|TJ)\b/.test(content)) continue;
    texts.push(textFromContentStream(content));
  }
  res.pageTexts = texts;
  res.text = texts.join('\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();

  const sample = res.text.slice(0, 20000);
  const letters = (sample.match(/[A-Za-zÀ-ÿ]/g) ?? []).length;
  const words = (sample.match(/\b[a-zà-ÿ]{2,}\b/gi) ?? []).length;
  res.readability = sample.length ? Math.min(1, (letters / sample.length) * 1.2 * Math.min(1, words / 50)) : 0;
  if (res.text.length < 200) issues.push('no_text_layer');
  else if (res.readability < 0.45) issues.push('unreadable_text');
  if (res.pages === 0) issues.push('no_pages');
  return res;
}
