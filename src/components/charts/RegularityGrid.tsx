import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/ui/AppText';
import { Reveal } from '@/motion/Reveal';
import { palette, spacing } from '@/theme';

const LEVEL_COLORS = [palette.beige100, palette.sky100, palette.sky200, palette.sky400, palette.sky600];

/** Régularité sur plusieurs semaines : les colonnes apparaissent de la plus ancienne à la plus récente. */
export function RegularityGrid({ grid, cell = 14 }: { grid: (0 | 1 | 2 | 3 | 4 | null)[][]; cell?: number }) {
  return (
    <View>
      <View style={styles.row}>
        {grid.map((week, w) => (
          <Reveal key={w} index={w} delay={100} distance={6} style={{ gap: 4 }}>
            {week.map((lvl, d) => (
              <View key={d} style={{ width: cell, height: cell, borderRadius: 4, backgroundColor: lvl === null ? 'transparent' : LEVEL_COLORS[lvl] }} />
            ))}
          </Reveal>
        ))}
      </View>
      <View style={styles.legend}>
        <AppText variant="caption" color="textMuted">Moins</AppText>
        {LEVEL_COLORS.map((c) => (
          <View key={c} style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: c }} />
        ))}
        <AppText variant="caption" color="textMuted">Plus</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 4, justifyContent: 'space-between' },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.sm, alignSelf: 'flex-end' },
});
