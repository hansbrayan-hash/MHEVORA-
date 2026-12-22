import { availableParallelism } from 'node:os';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

/** Charge server/.env s'il existe (les variables d'environnement réelles restent prioritaires). */
function loadDotEnv(path: string) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
loadDotEnv(resolve(import.meta.dirname, '..', '.env'));

const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) ? Number(v) : d);

export type SearchProviderName = 'brave' | 'google' | 'none';

export interface Config {
  port: number;
  adminToken: string;
  dataDir: string;
  searchProvider: SearchProviderName;
  braveApiKey?: string;
  googleCseKey?: string;
  googleCseCx?: string;
  maxDownloadBytes: number;
  maxDocumentsPerJob: number;
  perHostDelayMs: number;
  userAgent: string;
  /** Vrai si les requêtes sortent par un proxy (la résolution DNS est alors faite par le proxy). */
  behindProxy: boolean;
  /** Lecture des PDF : OCR (si Tesseract est installé), limite de pages passées à l'OCR, résolution. */
  analyze: { ocr: boolean; maxOcrPages: number; ocrDpi: number };
  /** Imports massifs : nombre de documents analysés en parallèle. */
  importConcurrency: number;
  /**
   * Proxys de confiance (adresses ou plages CIDR) dont on lit l'en-tête X-Forwarded-For pour connaître l'adresse réelle
   * de l'élève. Vide par défaut : aucun en-tête n'est cru (voir src/security/clientIp.ts).
   */
  trustedProxies: string[];
}

export function loadConfig(overrides: Partial<Config> = {}): Config {
  const provider = (process.env.SEARCH_PROVIDER ?? 'none') as SearchProviderName;
  return {
    port: num(process.env.PORT, 8787),
    adminToken: process.env.ADMIN_TOKEN ?? '',
    dataDir: resolve(import.meta.dirname, '..', process.env.DATA_DIR ?? './data'),
    searchProvider: ['brave', 'google', 'none'].includes(provider) ? provider : 'none',
    braveApiKey: process.env.BRAVE_API_KEY || undefined,
    googleCseKey: process.env.GOOGLE_CSE_KEY || undefined,
    googleCseCx: process.env.GOOGLE_CSE_CX || undefined,
    maxDownloadBytes: num(process.env.MAX_DOWNLOAD_MB, 25) * 1024 * 1024,
    maxDocumentsPerJob: num(process.env.MAX_DOCUMENTS_PER_JOB, 40),
    perHostDelayMs: num(process.env.PER_HOST_DELAY_MS, 2000),
    userAgent: 'MHEVORA-Collector/0.1 (collecte pedagogique; respecte robots.txt)',
    behindProxy: Boolean(process.env.HTTPS_PROXY || process.env.https_proxy),
    analyze: { ocr: process.env.OCR_ENABLED !== '0', maxOcrPages: num(process.env.OCR_MAX_PAGES, 30), ocrDpi: num(process.env.OCR_DPI, 300) },
    importConcurrency: Math.max(1, num(process.env.IMPORT_CONCURRENCY, Math.max(1, Math.min(4, availableParallelism() - 1)))),
    trustedProxies: (process.env.TRUSTED_PROXIES ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    ...overrides,
  };
}
