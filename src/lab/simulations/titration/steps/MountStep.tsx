import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/ui';
import { spacing } from '@/theme';
import { ChoiceTile } from '../../../components';
import { MOUNT_ITEMS, MOUNT_SLOTS, type MountItem } from '../content';
import { LabBench } from '../graphics/LabBench';
import type { StepProps } from './types';

export function MountStep({ state, dispatch }: StepProps) {
  const [item, setItem] = useState<MountItem | null>(null);
  const placed = state.placed;
  return (
    <View style={{ gap: spacing.md }}>
      <View style={styles.bench}>
        <LabBench
          show={{ burette: !!placed.burette, agitateur: !!placed.agitateur, erlenmeyer: !!placed.erlenmeyer }}
          buretteFilled={false}
          erlenFilled={false}
          vPoured={0}
          erlenVolume={0}
          solutionColor="#fff"
          flow={0}
          opening={0}
          agitation={false}
          flash={0}
          flashColor="#fff"
        />
      </View>
      <AppText variant="overline" color="textSecondary">1. Touche un élément</AppText>
      <View style={styles.row}>
        {MOUNT_ITEMS.map((m) => (
          <View key={m.id} style={{ flex: 1 }}>
            <ChoiceTile compact label={m.name} selected={item === m.id} state={placed[m.id] ? 'success' : 'neutral'} disabled={!!placed[m.id]} onPress={() => setItem(m.id)} />
          </View>
        ))}
      </View>
      <AppText variant="overline" color="textSecondary">2. Puis son emplacement</AppText>
      <View style={{ gap: spacing.sm }}>
        {MOUNT_SLOTS.map((s) => (
          <ChoiceTile
            key={s.id}
            compact
            label={s.name}
            disabled={!item}
            state={Object.values(placed).includes(s.id) ? 'success' : 'neutral'}
            onPress={() => {
              if (!item) return;
              dispatch({ type: 'place', item, slot: s.id, now: Date.now() });
              setItem(null);
            }}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bench: { alignSelf: 'center', width: '62%', maxWidth: 280 },
  row: { flexDirection: 'row', gap: spacing.sm },
});
