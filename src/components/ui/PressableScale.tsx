import { useRef, type PropsWithChildren } from 'react';
import { Animated, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { motion } from '@/theme';

interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  haptic?: boolean;
}

/** Bouton pressable avec léger effet d'échelle et retour haptique. */
export function PressableScale({ style, haptic = true, onPressIn, onPressOut, onPress, children, ...rest }: PropsWithChildren<PressableScaleProps>) {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (to: number) =>
    Animated.timing(scale, { toValue: to, duration: motion.duration.fast, easing: motion.easing, useNativeDriver: true }).start();

  return (
    <Pressable
      accessibilityRole="button"
      onPressIn={(e) => {
        animate(0.97);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        animate(1);
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (haptic) Haptics.selectionAsync().catch(() => {});
        onPress?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
