import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useGatedValue } from '@/motion/gate';
import { colors, radius } from '@/theme';

interface ProgressBarProps {
  value: number; // 0 → 1
  color?: string;
  trackColor?: string;
  height?: number;
  delay?: number;
}

/** Barre de progression : se remplit jusqu'à la valeur réelle, puis suit ses évolutions. */
export function ProgressBar({ value, color = colors.primary, trackColor = colors.primarySoft, height = 8, delay = 150 }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const p = useGatedValue(clamped, { delay });
  const fill = useAnimatedStyle(() => ({ width: `${p.value * 100}%` }));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height, backgroundColor: trackColor }]}
    >
      <Animated.View style={[styles.fill, { backgroundColor: color }, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
