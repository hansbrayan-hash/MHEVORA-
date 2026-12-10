import { mkdirSync, writeFileSync, existsSync, createReadStream, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

/** Stockage des fichiers collectés : chemin dérivé uniquement de l'empreinte SHA-256 (jamais d'un nom fourni par un site). */
export class FileStore {
  readonly root: string;
  constructor(dataDir: string) {
    this.root = resolve(dataDir, 'files');
    mkdirSync(this.root, { recursive: true, mode: 0o700 });
  }

  pathFor(sha: string, ext: 'pdf'): string {
    if (!/^[a-f0-9]{64}$/.test(sha)) throw new Error('Empreinte invalide');
    return join(sha.slice(0, 2), `${sha}.${ext}`);
  }

  save(sha: string, body: Buffer): string {
    const rel = this.pathFor(sha, 'pdf');
    const abs = this.absolute(rel);
    mkdirSync(resolve(abs, '..'), { recursive: true });
    if (!existsSync(abs)) writeFileSync(abs, body, { flag: 'wx', mode: 0o600 });
    return rel;
  }

  absolute(rel: string): string {
    const abs = resolve(this.root, rel);
    if (!abs.startsWith(this.root + sep)) throw new Error('Chemin hors du stockage');
    return abs;
  }

  open(rel: string) {
    const abs = this.absolute(rel);
    return { stream: createReadStream(abs), size: statSync(abs).size };
  }
}
