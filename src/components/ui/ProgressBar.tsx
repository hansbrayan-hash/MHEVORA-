import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, motion, radius } from '@/theme';

interface ProgressBarProps {
  value: number; // 0 → 1
  color?: string;
  trackColor?: string;
  height?: number;
}

export function ProgressBar({ value, color = colors.primary, trackColor = colors.primarySoft, height = 8 }: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current;
  const clamped = Math.max(0, Math.min(1, value));

  useEffect(() => {
    Animated.timing(anim, { toValue: clamped, duration: 900, delay: 200, easing: motion.easing, useNativeDriver: false }).start();
  }, [anim, clamped]);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height, backgroundColor: trackColor }]}
    >
      <Animated.View
        style={[styles.fill, { backgroundColor: color, width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
