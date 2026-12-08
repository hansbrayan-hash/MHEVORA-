import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Chip } from '@/components/ui';
import type { LessonBlock } from '@/content';
import { getSimulation, LAB_MODES } from '@/lab';
import { useLabHistory } from '@/lab/core/progressStore';
import { palette, radius, shadows, spacing } from '@/theme';

type LabBlock = Extract<LessonBlock, { type: 'lab' }>;

/** Simulation intégrée dans le cours ou l'exercice. */
export function LabBlockCard({ block }: { block: LabBlock }) {
  const sim = getSimulation(block.simulationId);
  const history = useLabHistory(block.simulationId);
  if (!sim) return null;
  const best = history.length ? Math.max(...history.map((h) => h.score)) : null;
  const exercise = block.purpose === 'exercice';

  return (
    <LinearGradient colors={exercise ? [palette.orange50, palette.beige100] : [palette.sky50, palette.white]} style={[styles.card, { borderColor: exercise ? palette.orange100 : palette.sky200 }]}>
      <View style={styles.head}>
        <View style={[styles.icon, { backgroundColor: exercise ? palette.orange100 : palette.sky100 }]}>
          <Ionicons name={exercise ? 'ribbon-outline' : 'flask-outline'} size={22} color={exercise ? palette.orange600 : palette.sky800} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="overline" tint={exercise ? palette.orange600 : palette.sky800}>{exercise ? 'Exercice pratique · LAB' : 'MHÉVORA LAB'}</AppText>
          <AppText variant="subtitle">{block.title}</AppText>
        </View>
      </View>
      <AppText variant="caption" color="textSecondary">{block.description}</AppText>
      <View style={styles.meta}>
        <Chip label={`≈ ${sim.estimatedMinutes} min`} color={palette.ink700} background={palette.white} />
        {best !== null ? <Chip label={`Meilleur score : ${best}/100`} color={palette.sky800} background={palette.white} /> : null}
      </View>
      <View style={styles.buttons}>
        {block.modes.map((m, i) => {
          const info = LAB_MODES.find((x) => x.id === m)!;
          return (
            <Button
              key={m}
              label={info.label}
              icon={info.icon as never}
              size="sm"
              variant={i === block.modes.length - 1 ? (exercise ? 'accent' : 'primary') : 'secondary'}
              onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id, mode: m } })}
            />
          );
        })}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, borderWidth: 1, ...shadows.soft },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { width: 44, height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  meta: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  buttons: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
});

