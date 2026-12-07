import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { AppText, ProgressBar } from '@/components/ui';
import { gradients, palette, radius, shadows, spacing } from '@/theme';
import type { Student } from '@/types/education';
import { formatMinutes } from '@/utils/format';

/** Carte « héros » : objectif hebdomadaire + série de jours. */
export function WeeklyGoalCard({ student }: { student: Student }) {
  const ratio = student.weeklyMinutesDone / student.weeklyGoalMinutes;
  const remaining = Math.max(0, student.weeklyGoalMinutes - student.weeklyMinutesDone);

  return (
    <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <View style={styles.glow} />
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          <AppText variant="overline" tint="rgba(255,255,255,0.85)">Objectif de la semaine</AppText>
          <AppText variant="display" tint={palette.white} style={{ marginTop: spacing.xs }}>
            {formatMinutes(student.weeklyMinutesDone)}
            <AppText variant="subtitle" tint="rgba(255,255,255,0.8)"> / {formatMinutes(student.weeklyGoalMinutes)}</AppText>
          </AppText>
        </View>
        <View style={styles.streak}>
          <Ionicons name="flame" size={18} color={palette.orange400} />
          <AppText variant="bodyStrong" tint={palette.ink900}>{student.streakDays} j</AppText>
        </View>
      </View>
      <ProgressBar value={ratio} color={palette.white} trackColor="rgba(255,255,255,0.28)" height={10} />
      <AppText variant="caption" tint="rgba(255,255,255,0.92)" style={{ marginTop: spacing.sm }}>
        Encore {formatMinutes(remaining)} pour atteindre ton objectif. Tu y es presque !
      </AppText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, padding: spacing.xl, overflow: 'hidden', ...shadows.medium },
  glow: { position: 'absolute', right: -50, top: -60, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.14)' },
  top: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.lg },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: palette.orange50,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
  },
});
