import { createContext, useContext, useEffect } from 'react';
import { useAnimatedReaction, useSharedValue, withDelay, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { motion } from '@/theme';
import { useReduceMotion } from './useMotion';

/**
 * « Porte » d'animation : 1 quand la zone qui contient l'élément est visible.
 * Un ScrollReveal ouvre la porte quand il entre à l'écran ; hors de toute zone, elle est ouverte.
 * Ainsi un graphique placé plus bas se remplit quand l'élève le regarde, pas avant.
 */
export const GateContext = createContext<SharedValue<number> | null>(null);

export function useGate() {
  return useContext(GateContext);
}

type Drive = { kind: 'timing'; duration?: number } | { kind: 'spring'; config?: { damping: number; stiffness: number; mass: number } };

/** Valeur animée de `from` vers `to`, démarrée à l'ouverture de la porte (et à chaque changement de `to`). */
export function useGatedValue(to: number, { delay = 0, from = 0, drive = { kind: 'timing' } as Drive } = {}) {
  const gate = useGate();
  const reduced = useReduceMotion();
  const v = useSharedValue(reduced ? to : from);
  const target = useSharedValue(to);

  useEffect(() => {
    target.value = to;
  }, [target, to]);

  useAnimatedReaction(
    () => ({ open: gate ? gate.value : 1, t: target.value }),
    (cur, prev) => {
      if (cur.open < 1) return;
      if (prev && prev.open >= 1 && prev.t === cur.t) return;
      if (reduced) {
        v.value = cur.t;
        return;
      }
      const firstRun = !prev || prev.open < 1;
      const anim = drive.kind === 'spring' ? withSpring(cur.t, drive.config ?? motion.spring.gentle) : withTiming(cur.t, { duration: drive.duration ?? motion.duration.data, easing: motion.easing });
      v.value = firstRun ? withDelay(delay, anim) : anim;
    },
    [reduced, delay],
  );
  return v;
}
