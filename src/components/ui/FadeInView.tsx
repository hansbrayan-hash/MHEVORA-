import { useEffect, useRef, type PropsWithChildren } from 'react';
import { Animated, type StyleProp, type ViewStyle } from 'react-native';
import { motion } from '@/theme';

interface FadeInViewProps {
  delay?: number;
  offset?: number;
  style?: StyleProp<ViewStyle>;
}

/** Apparition douce (fondu + léger glissement vers le haut). */
export function FadeInView({ delay = 0, offset = 14, style, children }: PropsWithChildren<FadeInViewProps>) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: motion.duration.slow,
      delay,
      easing: motion.easing,
      useNativeDriver: true,
    }).start();
  }, [delay, progress]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [offset, 0] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
