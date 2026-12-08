import { StyleSheet, View } from 'react-native';
import { AppText, Button } from '@/components/ui';
import { radius, spacing } from '@/theme';
import { ChoiceTile } from '../../../components';
import { SOLUTIONS } from '../content';
import { INDICATORS, type IndicatorId } from '../science/chemistry';
import { fmt } from '../rules';
import type { StepProps } from './types';

function Swatch({ colors: c }: { colors: readonly string[] }) {
  return (
    <View style={styles.swatch}>
      {c.map((col, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: col }} />
      ))}
    </View>
  );
}

export function SolutionsStep({ state, dispatch }: StepProps) {
  const s = state.solutions;
  return (
    <View style={{ gap: spacing.lg }}>
      {(['burette', 'erlenmeyer'] as const).map((part) => (
        <View key={part} style={{ gap: spacing.sm }}>
          <AppText variant="overline" color="textSecondary">{part === 'burette' ? 'Dans la burette' : 'Dans l’erlenmeyer'}</AppText>
          {SOLUTIONS.map((sol) => (
            <ChoiceTile key={sol.id} compact label={sol.name} detail={sol.detail} selected={s[part] === sol.id} onPress={() => dispatch({ type: 'setSolution', part, value: sol.id })} />
          ))}
        </View>
      ))}
      <View style={{ gap: spacing.sm }}>
        <AppText variant="overline" color="textSecondary">Indicateur coloré</AppText>
        {(Object.keys(INDICATORS) as IndicatorId[]).map((id) => {
          const ind = INDICATORS[id];
          return (
            <ChoiceTile
              key={id}
              compact
              label={ind.name}
              detail={`Zone de virage : pH ${fmt(ind.zone[0])} – ${fmt(ind.zone[1])} · ${ind.acidColorName} → ${ind.baseColorName}`}
              leading={<Swatch colors={ind.stops} />}
              selected={s.indicator === id}
              onPress={() => dispatch({ type: 'setIndicator', value: id })}
            />
          );
        })}
        <ChoiceTile compact label="Aucun indicateur" selected={s.indicator === 'aucun'} onPress={() => dispatch({ type: 'setIndicator', value: 'aucun' })} />
      </View>
      <Button label="Valider les solutions" icon="checkmark" onPress={() => dispatch({ type: 'submitSolutions', now: Date.now() })} />
    </View>
  );
}

const styles = StyleSheet.create({
  swatch: { width: 14, height: 40, borderRadius: radius.sm, overflow: 'hidden' },
});
