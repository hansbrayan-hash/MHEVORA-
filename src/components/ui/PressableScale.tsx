import type { PropsWithChildren } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { haptic } from '@/motion/haptics';
import { useReduceMotion } from '@/motion/useMotion';
import { motion } from '@/theme';

interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  haptic?: boolean;
  /** Intensité de l'enfoncement (0.97 par défaut). */
  pressedScale?: number;
}

/** Élément touchable : s'enfonce légèrement (ressort ferme), retour haptique discret. */
export function PressableScale({ style, haptic: withHaptic = true, pressedScale = motion.press.scale, onPressIn, onPressOut, onPress, disabled, children, ...rest }: PropsWithChildren<PressableScaleProps>) {
  const reduced = useReduceMotion();
  const s = useSharedValue(1);
  const o = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }], opacity: o.value }));

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPressIn={(e) => {
        if (reduced) o.value = withTiming(0.85, { duration: motion.duration.instant });
        else s.value = withSpring(pressedScale, motion.spring.press);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        o.value = withTiming(1, { duration: motion.duration.fast });
        s.value = withSpring(1, motion.spring.press);
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (withHaptic) haptic.select();
        onPress?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[style, anim, disabled ? { opacity: 0.5 } : null]}>{children}</Animated.View>
    </Pressable>
  );
}
