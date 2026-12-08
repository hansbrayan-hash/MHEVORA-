import { useEffect, useRef } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { flowRate } from '../science/apparatus';

/**
 * Intègre le débit au cours du temps : V += débit(ouverture) × Δt.
 * Tourne à ~12 Hz sur le thread JS (suffisant pour la précision, économe en batterie).
 */
export function useFlowIntegrator(opening: SharedValue<number>, enabled: boolean, onPour: (volume: number, flow: number) => void) {
  const cb = useRef(onPour);
  cb.current = onPour;

  useEffect(() => {
    if (!enabled) return;
    let last = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const flow = flowRate(opening.get());
      if (flow > 0) cb.current(flow * dt, flow);
    }, 80);
    return () => clearInterval(id);
  }, [enabled, opening]);
}
