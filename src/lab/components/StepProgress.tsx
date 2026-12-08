import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { AppText } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

/** Barre d'étapes compacte : « Étape 3/8 · Solutions ». */
export function StepProgress({ steps, current }: { steps: { id: string; title: string }[]; current: string }) {
  const index = Math.max(0, steps.findIndex((s) => s.id === current));
  const ratio = (index + 1) / steps.length;
  const progress = useSharedValue(ratio);
  useEffect(() => {
    progress.value = withTiming(ratio, { duration: 400 });
  }, [progress, ratio]);
  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  return (
    <View style={{ gap: spacing.xs }}>
      <View style={styles.row}>
        <AppText variant="overline" color="textSecondary">Étape {index + 1}/{steps.length}</AppText>
        <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }}>{steps[index]?.title}</AppText>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fill]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  track: { height: 6, borderRadius: radius.pill, backgroundColor: colors.primarySoft, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.primary },
});
