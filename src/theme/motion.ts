import { Easing } from 'react-native';

/** Durées et courbes communes : animations fluides et discrètes. */
export const motion = {
  duration: { fast: 160, base: 320, slow: 520 },
  stagger: 70,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
} as const;
