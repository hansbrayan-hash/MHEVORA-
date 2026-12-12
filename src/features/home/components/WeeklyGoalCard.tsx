import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/ui';
import { isActiveDay, type DayActivity } from '@/features/progress/model';
import { AnimatedNumber, ProgressRing, Pulse, Reveal } from '@/motion';
import { gradients, palette, radius, shadows, spacing } from '@/theme';
import { formatMinutes } from '@/utils/format';

interface Props {
  minutesThisWeek: number;
  goalMinutes: number;
  streak: number;
  studiedToday: boolean;
  last7: DayActivity[];
}

/**
 * Carte « héros » de l'accueil. Contextuelle : son message, son anneau et la flamme reflètent
 * l'activité réelle de la semaine (objectif atteint, série en cours, série à reprendre).
 */
export function WeeklyGoalCard({ minutesThisWeek, goalMinutes, streak, studiedToday, last7 }: Props) {
  const ratio = goalMinutes ? minutesThisWeek / goalMinutes : 0;
  const reached = ratio >= 1;
  const remaining = Math.max(0, goalMinutes - minutesThisWeek);
  const message = reached
    ? 'Objectif atteint ! Tout ce que tu fais maintenant est du bonus.'
    : studiedToday
      ? `Encore ${formatMinutes(remaining)} pour atteindre ton objectif.`
      : streak > 0
        ? `Une petite séance aujourd’hui garde ta série de ${streak} jours.`
        : 'Une séance de 15 minutes suffit pour relancer ta série.';

  return (
    <LinearGradient colors={reached ? [palette.sky500, palette.sky800] : gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <View style={styles.glow} />
      <View style={styles.row}>
        <ProgressRing value={Math.min(1, ratio)} size={108} stroke={10} colors={[palette.white, palette.orange100]} track="rgba(255,255,255,0.22)" delay={250}>
          {reached ? (
            <Reveal delay={1200} scale from="none">
              <Ionicons name="checkmark" size={34} color={palette.white} />
            </Reveal>
          ) : (
            <AnimatedNumber value={Math.min(1, ratio)} format="percent" variant="subtitle" tint={palette.white} delay={250} style={{ width: 84, textAlign: "center" }} />
          )}
        </ProgressRing>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <AppText variant="overline" tint="rgba(255,255,255,0.85)">Cette semaine</AppText>
          <View style={styles.minutes}>
            <AnimatedNumber value={minutesThisWeek} format="minutes" variant="title" tint={palette.white} delay={250} />
            <AppText variant="caption" tint="rgba(255,255,255,0.8)"> / {formatMinutes(goalMinutes)}</AppText>
          </View>
          <View style={styles.streak}>
            <Pulse active={studiedToday && streak > 0}>
              <Ionicons name="flame" size={16} color={streak > 0 ? palette.orange400 : palette.ink300} />
            </Pulse>
            <AppText variant="caption" tint={palette.ink900} style={{ fontWeight: '800' }}>
              {streak} jour{streak > 1 ? 's' : ''} d’affilée
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.days}>
        {last7.map((d, i) => (
          <Reveal key={d.date} index={i} delay={500} from="none" scale style={{ flex: 1, alignItems: 'center' }}>
            <View style={[styles.day, isActiveDay(d) ? styles.dayOn : null, i === last7.length - 1 && styles.dayToday]} />
          </Reveal>
        ))}
      </View>
      <AppText variant="caption" tint="rgba(255,255,255,0.95)" style={{ marginTop: spacing.sm }}>{message}</AppText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, padding: spacing.xl, overflow: 'hidden', ...shadows.medium },
  glow: { position: 'absolute', right: -60, top: -70, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.12)' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  minutes: { flexDirection: 'row', alignItems: 'baseline' },
  streak: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', backgroundColor: palette.orange50, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, marginTop: spacing.xs },
  days: { flexDirection: 'row', marginTop: spacing.lg },
  day: { width: 22, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)' },
  dayOn: { backgroundColor: palette.white },
  dayToday: { backgroundColor: palette.orange300, width: 28 },
});
