import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { AppText } from '@/components/ui/AppText';
import { barScale, type DayActivity } from '@/features/progress/model';
import { useGatedValue } from '@/motion/gate';
import { colors, motion, palette, radius, spacing } from '@/theme';

const DAY_LETTER = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/** Minutes des 7 derniers jours : chaque barre pousse jusqu'à sa vraie valeur, aujourd'hui en orange. */
export function WeekBars({ days, dailyGoal, height = 120 }: { days: DayActivity[]; dailyGoal: number; height?: number }) {
  const scale = barScale(days.map((d) => d.minutes), dailyGoal * 1.25);
  const goalRatio = dailyGoal / Math.max(dailyGoal * 1.25, ...days.map((d) => d.minutes));
  return (
    <View>
      <View style={[styles.chart, { height }]}>
        <View pointerEvents="none" style={[styles.goal, { bottom: goalRatio * height }]}>
          <AppText variant="caption" tint={palette.orange600} style={styles.goalLabel}>objectif</AppText>
        </View>
        {days.map((d, i) => (
          <Bar key={d.date} ratio={scale[i]} index={i} height={height} today={i === days.length - 1} reached={d.minutes >= dailyGoal} />
        ))}
      </View>
      <View style={styles.labels}>
        {days.map((d, i) => {
          const dow = (new Date(`${d.date}T12:00:00`).getDay() + 6) % 7;
          return (
            <AppText key={d.date} variant="caption" tint={i === days.length - 1 ? colors.accentDark : colors.textMuted} style={styles.dayLabel}>
              {DAY_LETTER[dow]}
            </AppText>
          );
        })}
      </View>
    </View>
  );
}

function Bar({ ratio, index, height, today, reached }: { ratio: number; index: number; height: number; today: boolean; reached: boolean }) {
  const h = useGatedValue(ratio * height, { delay: 200 + index * motion.stagger, drive: { kind: 'spring' } });
  const style = useAnimatedStyle(() => ({ height: Math.max(4, h.value) }));
  return (
    <View style={styles.col}>
      <Animated.View style={[styles.bar, { backgroundColor: today ? colors.accent : reached ? colors.primary : palette.sky200 }, style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  col: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%' },
  bar: { width: '70%', borderRadius: radius.sm },
  goal: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderStyle: 'dashed', borderColor: palette.orange300 },
  goalLabel: { position: "absolute", left: 0, top: -17, fontSize: 10, backgroundColor: palette.white, paddingHorizontal: 4, borderRadius: 4 },
  labels: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  dayLabel: { flex: 1, textAlign: 'center', fontWeight: '700' },
});
