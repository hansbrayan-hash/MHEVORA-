import { execFile } from 'node:child_process';

/**
 * Outils externes d'analyse documentaire (facultatifs) :
 *  - Poppler (pdftotext, pdftoppm, pdfinfo) : extraction fiable du texte, mise en page, rendu des pages en image ;
 *  - Tesseract : reconnaissance de caractères (OCR) des pages scannées, en français et en anglais.
 * Sans eux, l'analyse retombe sur le lecteur PDF intégré (aucune fonctionnalité perdue).
 * Installation (Debian/Ubuntu) : apt-get install poppler-utils tesseract-ocr tesseract-ocr-fra tesseract-ocr-eng
 */
export interface ToolStatus {
  pdftotext: boolean;
  pdftoppm: boolean;
  pdfinfo: boolean;
  tesseract: boolean;
  tesseractLangs: string[];
}

export interface RunResult {
  stdout: Buffer;
  stderr: string;
}

/** Exécute un outil sans shell (arguments passés tels quels), avec délai maximal et taille de sortie bornée. */
export function run(cmd: string, args: string[], opts: { timeoutMs?: number; maxBuffer?: number } = {}): Promise<RunResult> {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout: opts.timeoutMs ?? 60_000, maxBuffer: opts.maxBuffer ?? 64 * 1024 * 1024, encoding: 'buffer', windowsHide: true }, (err, stdout, stderr) => {
      if (err) reject(Object.assign(err, { stderr: stderr?.toString('utf8') ?? '' }));
      else resolve({ stdout, stderr: stderr.toString('utf8') });
    });
  });
}

const works = async (cmd: string, args: string[]) => {
  try {
    await run(cmd, args, { timeoutMs: 10_000 });
    return true;
  } catch (e) {
    // pdftotext -v écrit sa version sur stderr et peut sortir avec un code non nul selon les versions
    return (e as { code?: unknown }).code !== 'ENOENT' && typeof (e as { code?: unknown }).code !== 'string';
  }
};

let cached: Promise<ToolStatus> | null = null;

export function detectTools(): Promise<ToolStatus> {
  if (process.env.MHEVORA_DISABLE_TOOLS === '1') return Promise.resolve({ pdftotext: false, pdftoppm: false, pdfinfo: false, tesseract: false, tesseractLangs: [] });
  cached ??= (async () => {
    const [pdftotext, pdftoppm, pdfinfo, tesseract] = await Promise.all([works('pdftotext', ['-v']), works('pdftoppm', ['-v']), works('pdfinfo', ['-v']), works('tesseract', ['--version'])]);
    let tesseractLangs: string[] = [];
    if (tesseract) {
      try {
        const r = await run('tesseract', ['--list-langs'], { timeoutMs: 10_000 });
        tesseractLangs = (r.stdout.toString('utf8') + r.stderr).split(/\r?\n/).map((l) => l.trim()).filter((l) => /^[a-z_]{3,}$/.test(l));
      } catch {
        tesseractLangs = [];
      }
    }
    return { pdftotext, pdftoppm, pdfinfo, tesseract, tesseractLangs };
  })();
  return cached;
}

/** Pour les tests : force une nouvelle détection. */
export function resetToolCache() {
  cached = null;
}
