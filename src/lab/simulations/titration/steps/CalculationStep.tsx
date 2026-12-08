import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { AppText, Button, Card } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';
import { ChoiceTile } from '../../../components';
import { INTERPRETATIONS, RELATIONS } from '../content';
import { expectedCa, fmt } from '../rules';
import type { StepProps } from './types';

export function CalculationStep({ state, dispatch, demo }: StepProps) {
  const [text, setText] = useState('');
  const vRead = state.reading ?? state.vPoured;
  const { cb, va } = state.system;
  const caDone = state.ca !== null;

  useEffect(() => {
    if (!demo) return;
    const now = () => Date.now();
    const correct = expectedCa(cb, va, vRead);
    const timers = [
      setTimeout(() => dispatch({ type: 'submitRelation', id: 'ok', now: now() }), 1500),
      setTimeout(() => setText(fmt(correct, 4)), 3000),
      setTimeout(() => dispatch({ type: 'submitConcentration', value: correct, now: now() }), 4200),
      setTimeout(() => dispatch({ type: 'submitInterpretation', id: 'stoechio', now: now() }), 6200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [demo, cb, va, vRead, dispatch]);

  return (
    <View style={{ gap: spacing.lg }}>
      <Card variant="muted" style={styles.data}>
        <Datum label="Cb" value={`${fmt(cb, 3)} mol/L`} />
        <Datum label="Va" value={`${fmt(va, 1)} mL`} />
        <Datum label="VE (ta lecture)" value={`${fmt(vRead, 2)} mL`} />
      </Card>

      <View style={{ gap: spacing.sm }}>
        <AppText variant="overline" color="textSecondary">1. Relation à l’équivalence</AppText>
        {RELATIONS.map((r) => (
          <ChoiceTile key={r.id} compact label={r.text} state={state.relationOk && r.correct ? 'success' : 'neutral'} disabled={state.relationOk && !r.correct} onPress={state.relationOk ? undefined : () => dispatch({ type: 'submitRelation', id: r.id, now: Date.now() })} />
        ))}
      </View>

      {state.relationOk && (
        <View style={{ gap: spacing.sm }}>
          <AppText variant="overline" color="textSecondary">2. Concentration de l’acide</AppText>
          <View style={styles.inputRow}>
            <AppText variant="subtitle">Ca =</AppText>
            <TextInput
              value={caDone ? fmt(state.ca!, 4) : text}
              onChangeText={setText}
              editable={!caDone && !demo}
              keyboardType="decimal-pad"
              placeholder="0,000"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, caDone && { borderColor: colors.success, backgroundColor: colors.successSoft }]}
              accessibilityLabel="Concentration de l’acide en mol par litre"
            />
            <AppText variant="bodyStrong">mol/L</AppText>
          </View>
          {!caDone && <Button label="Vérifier le calcul" size="sm" onPress={demo ? undefined : () => dispatch({ type: 'submitConcentration', value: parseFloat(text.replace(',', '.')), now: Date.now() })} />}
        </View>
      )}

      {caDone && (
        <View style={{ gap: spacing.sm }}>
          <AppText variant="overline" color="textSecondary">3. Interprétation</AppText>
          {INTERPRETATIONS.map((r) => (
            <ChoiceTile key={r.id} compact label={r.text} onPress={() => dispatch({ type: 'submitInterpretation', id: r.id, now: Date.now() })} />
          ))}
        </View>
      )}
    </View>
  );
}

function Datum({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1 }}>
      <AppText variant="caption" color="textSecondary">{label}</AppText>
      <AppText variant="bodyStrong">{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  data: { flexDirection: 'row', gap: spacing.md },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  input: { flex: 1, ...typography.subtitle, color: colors.text, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.surface },
});
