import { closeSync, openSync, readFileSync, rmSync, writeSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Un seul processus exécute les recherches pour un même dossier de données
 * (sinon deux exécutants pourraient traiter la même tâche en parallèle).
 * Retourne une fonction de libération, ou null si un autre processus vivant détient le verrou.
 */
export function acquireRunnerLock(dataDir: string): (() => void) | null {
  const file = resolve(dataDir, 'runner.lock');
  for (let i = 0; i < 2; i++) {
    try {
      const fd = openSync(file, 'wx');
      writeSync(fd, String(process.pid));
      closeSync(fd);
      const release = () => rmSync(file, { force: true });
      process.once('exit', release);
      for (const sig of ['SIGINT', 'SIGTERM'] as const) process.once(sig, () => { release(); process.exit(130); });
      return release;
    } catch {
      const pid = Number(readFileSync(file, 'utf8'));
      let alive = false;
      try {
        if (pid) process.kill(pid, 0);
        alive = !!pid;
      } catch {
        alive = false;
      }
      if (alive && pid !== process.pid) return null;
      rmSync(file, { force: true }); // verrou abandonné par un processus arrêté
    }
  }
  return null;
}
