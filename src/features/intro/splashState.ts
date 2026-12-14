import { useSyncExternalStore } from 'react';

/**
 * L'animation d'ouverture est-elle terminée ? Les écrans placés dessous (l'accueil) attendent ce signal
 * pour lancer leur propre animation d'apparition, au lieu de la jouer cachée sous l'ouverture.
 */
let done = false;
const listeners = new Set<() => void>();

export function markSplashDone() {
  if (done) return;
  done = true;
  for (const l of listeners) l();
}

export function useSplashDone(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => done,
    () => done,
  );
}
