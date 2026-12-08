import { useEffect, type PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { motion } from '@/theme';
import { useReduceMotion } from './useMotion';

/**
 * Battement lent et discret pour signaler un état vivant (série de jours active, élément à reprendre).
 * N'est utilisé que lorsqu'il a un sens ; s'arrête si les animations sont réduites.
 */
export function Pulse({ active = true, style, children }: PropsWithChildren<{ active?: boolean; style?: StyleProp<ViewStyle> }>) {
  const reduced = useReduceMotion();
  const s = useSharedValue(1);
  useEffect(() => {
    if (!active || reduced) {
      cancelAnimation(s);
      s.value = 1;
      return;
    }
    s.value = withRepeat(withSequence(withTiming(1.08, { duration: 900, easing: motion.easing }), withTiming(1, { duration: 900, easing: motion.easing })), -1);
    return () => cancelAnimation(s);
  }, [active, reduced, s]);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return <Animated.View style={[style, anim]}>{children}</Animated.View>;
}
