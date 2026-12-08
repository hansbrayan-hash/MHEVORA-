import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { AppText, Button, Card } from '@/components/ui';
import { colors, spacing } from '@/theme';
import { BURETTE, flowRate } from '../science/apparatus';
import { INDICATORS, colorChangeVolume, phAt, solutionColor } from '../science/chemistry';
import { buretteEmpty } from '../rules';
import { LabBench } from '../graphics/LabBench';
import { StopcockControl } from '../interactions/StopcockControl';
import { useFlowIntegrator } from '../interactions/useFlowIntegrator';
import type { StepProps } from './types';

export function TitrationStep({ state, dispatch, demo }: StepProps) {
  const indicator = state.solutions.indicator && state.solutions.indicator !== 'aucun' ? INDICATORS[state.solutions.indicator] : null;
  const opening = useSharedValue(0);
  const [flow, setFlow] = useState(0);
  const finished = state.vStop !== null || buretteEmpty(state.vPoured);

  const ph = phAt(state.system, state.vPoured);
  const color = solutionColor(indicator, ph);
  const vTurn = useMemo(() => (indicator ? colorChangeVolume(state.system, indicator) : Infinity), [indicator, state.system]);

  const pour = useCallback((volume: number, f: number) => dispatch({ type: 'pour', volume, flow: f, now: Date.now() }), [dispatch]);
  useFlowIntegrator(opening, !finished, pour);

  // Fermeture automatique si la burette est vide.
  useEffect(() => {
    if (finished) opening.value = withTiming(0, { duration: 150 });
  }, [finished, opening]);

  /* Démonstration : ouverture pilotée selon la proximité du virage. */
  useEffect(() => {
    if (!demo || state.vStop !== null) return;
    const remaining = vTurn - state.vPoured;
    let target = 0.95;
    if (remaining < 1.5) target = 0.45;
    if (remaining < 0.3) target = 0.25;
    if (remaining <= 0) target = 0;
    if (Math.abs(opening.value - target) > 0.01) {
      opening.value = withTiming(target, { duration: 300 });
      setFlow(flowRate(target));
    }
    if (remaining <= 0) {
      const t = setTimeout(() => dispatch({ type: 'declareEndpoint', now: Date.now() }), 1400);
      return () => clearTimeout(t);
    }
  }, [demo, state.vPoured, state.vStop, vTurn, opening, dispatch]);

  // Coloration locale à l'arrivée de la soude : plus intense et durable près de l'équivalence.
  const proximity = Math.max(0, Math.min(1, 1 - (vTurn - state.vPoured) / 1.5));
  const flash = state.vPoured < vTurn ? 0.18 + 0.82 * proximity : 0;

  return (
    <View style={{ gap: spacing.md }}>
      <View style={styles.benchWrap}>
        <LabBench
          show={{ burette: true, agitateur: true, erlenmeyer: true }}
          buretteFilled
          erlenFilled
          vPoured={state.vPoured}
          erlenVolume={state.system.va + state.vPoured}
          solutionColor={color}
          flow={finished ? 0 : flow}
          opening={finished ? 0 : flow > 0 ? Math.sqrt(flow / BURETTE.maxFlow) : 0}
          agitation={state.agitation}
          flash={flash}
          flashColor={indicator?.stops[2] ?? '#fff'}
        />
      </View>

      <Card style={{ gap: spacing.md }}>
        <StopcockControl opening={opening} disabled={finished || demo} onLevelChange={(o) => setFlow(flowRate(o))} />
        <View style={styles.row}>
          <Button
            label="+ 1 goutte"
            size="sm"
            variant="secondary"
            onPress={finished || demo ? undefined : () => dispatch({ type: 'pour', volume: BURETTE.dropVolume, flow: 0.05, now: Date.now() })}
          />
          <View style={styles.agit}>
            <Ionicons name="sync-outline" size={18} color={colors.primaryDark} />
            <AppText variant="caption">Agitation</AppText>
            <Switch
              value={state.agitation}
              disabled={demo}
              onValueChange={(on) => dispatch({ type: 'setAgitation', on })}
              trackColor={{ true: colors.primary, false: colors.border }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </Card>

      <Button label="J’observe le virage : j’arrête" icon="flag-outline" variant="accent" onPress={demo ? undefined : () => {
        opening.value = 0;
        setFlow(0);
        dispatch({ type: 'declareEndpoint', now: Date.now() });
      }} />
      <Button label="Recommencer le titrage" icon="refresh" variant="ghost" onPress={demo ? undefined : () => {
        opening.value = 0;
        setFlow(0);
        dispatch({ type: 'refill' });
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  benchWrap: { alignSelf: 'center', width: '70%', maxWidth: 300 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  agit: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
