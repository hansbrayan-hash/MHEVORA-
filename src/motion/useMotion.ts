import { useReducedMotion } from 'react-native-reanimated';
import { getPreferences, resolveReducedMotion, usePreferences } from './preferences';

/** Faut-il réduire les animations ? (préférence de l'élève + réglage d'accessibilité du téléphone) */
export function useReduceMotion(): boolean {
  const prefs = usePreferences();
  const system = useReducedMotion();
  return resolveReducedMotion(prefs.motion, system);
}

/** Version hors composant (callbacks) : le réglage système n'est connu que dans les composants. */
export function reduceMotionNow(systemReduced = false) {
  return resolveReducedMotion(getPreferences().motion, systemReduced);
}
