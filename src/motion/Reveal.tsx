import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { motion } from '@/theme';
import { useGatedValue } from './gate';

export interface RevealProps {
  /** Rang dans une séquence : le délai vaut index × stagger. */
  index?: number;
  delay?: number;
  /** Direction d'arrivée. */
  from?: 'bottom' | 'right' | 'none';
  distance?: number;
  scale?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Apparition progressive (fondu + glissement court). Instantanée si l'élève réduit les animations. */
export function Reveal({ index = 0, delay = 0, from = 'bottom', distance = motion.rise, scale = false, style, children }: PropsWithChildren<RevealProps>) {
  const p = useGatedValue(1, { delay: delay + index * motion.stagger, drive: { kind: 'timing', duration: motion.duration.slow } });

  const anim = useAnimatedStyle(() => {
    const d = (1 - p.value) * distance;
    return {
      opacity: p.value,
      transform: [
        { translateY: from === 'bottom' ? d : 0 },
        { translateX: from === 'right' ? d : 0 },
        { scale: scale ? 0.96 + 0.04 * p.value : 1 },
      ],
    };
  });
  return <Animated.View style={[style, anim]}>{children}</Animated.View>;
}
