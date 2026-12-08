import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui';
import { spacing } from '@/theme';
import { ChoiceTile } from '../../../components';
import { EQUIPMENT } from '../content';
import { EquipmentGlyph } from '../graphics/EquipmentGlyph';
import type { StepProps } from './types';

export function EquipmentStep({ state, dispatch }: StepProps) {
  return (
    <View style={{ gap: spacing.lg }}>
      <View style={styles.grid}>
        {EQUIPMENT.map((item) => (
          <View key={item.id} style={styles.cell}>
            <ChoiceTile
              compact
              label={item.name}
              selected={state.equipment.includes(item.id)}
              leading={<EquipmentGlyph id={item.id} size={38} />}
              onPress={() => dispatch({ type: 'toggleEquipment', id: item.id })}
            />
          </View>
        ))}
      </View>
      <Button label="Valider le matériel" icon="checkmark" onPress={() => dispatch({ type: 'submitEquipment', now: Date.now() })} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.sm },
  cell: { width: '49%' },
});
