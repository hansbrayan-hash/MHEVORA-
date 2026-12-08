import { StyleSheet, View } from 'react-native';
import { AppText, IconBadge, PressableScale, ProgressBar } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { Reveal } from '@/motion';
import { colors, radius, shadows, spacing } from '@/theme';
import type { SubjectProgress } from '@/types/education';
import { percent } from '@/utils/format';

export function SubjectGrid({ items, onSelect }: { items: SubjectProgress[]; onSelect?: (id: SubjectProgress['subjectId']) => void }) {
  return (
    <View style={styles.grid}>
      {items.map((item, i) => {
        const s = SUBJECTS[item.subjectId];
        return (
          <Reveal key={item.subjectId} index={i} style={styles.cell} scale>
            <PressableScale style={styles.tile} onPress={() => onSelect?.(item.subjectId)} accessibilityLabel={s.name}>
              <View style={[styles.accent, { backgroundColor: s.tint }]} />
              <IconBadge name={s.icon} color={s.tint} background={s.tintSoft} size={40} />
              <AppText variant="bodyStrong" style={{ marginTop: spacing.md }} numberOfLines={1}>{s.shortName}</AppText>
              <AppText variant="caption" color="textSecondary">{item.chaptersDone}/{item.chaptersTotal} chapitres</AppText>
              <View style={styles.progress}>
                <View style={{ flex: 1 }}>
                  <ProgressBar value={item.mastery} color={s.tint} trackColor={s.tintSoft} height={6} delay={300 + i * 60} />
                </View>
                <AppText variant="caption" tint={s.tint} style={{ fontWeight: '700' }}>{percent(item.mastery)}</AppText>
              </View>
            </PressableScale>
          </Reveal>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  cell: { width: '48.3%' },
  tile: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, overflow: 'hidden', ...shadows.soft },
  accent: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, opacity: 0.8 },
  progress: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
});
