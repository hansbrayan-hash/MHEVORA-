import { useSyncExternalStore } from 'react';
import type { AttemptReport } from './types';

/**
 * Historique des essais (en mémoire, fonctionne hors ligne).
 * Point d'extension : brancher ici une persistance locale puis une synchronisation serveur.
 */
let reports: AttemptReport[] = [];
const listeners = new Set<() => void>();

export function saveReport(report: AttemptReport) {
  reports = [...reports, report];
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useLabHistory(simulationId: string) {
  const all = useSyncExternalStore(subscribe, () => reports);
  return all.filter((r) => r.simulationId === simulationId && r.mode !== 'demo');
}
