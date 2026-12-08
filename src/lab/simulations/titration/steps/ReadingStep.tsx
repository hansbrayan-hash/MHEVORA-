import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui';
import { spacing } from '@/theme';
import { roundToReading } from '../science/apparatus';
import { ReadingScale } from '../interactions/ReadingScale';
import type { StepProps } from './types';

export function ReadingStep({ state, dispatch, demo }: StepProps) {
  // Le trait de visée démarre au-dessus du liquide : l'élève doit l'amener lui-même.
  const [value, setValue] = useState(() => roundToReading(Math.floor(state.vPoured) - 0.8));

  useEffect(() => {
    if (!demo) return;
    const t1 = setTimeout(() => setValue(roundToReading(state.vPoured)), 900);
    const t2 = setTimeout(() => dispatch({ type: 'submitReading', value: roundToReading(state.vPoured), now: Date.now() }), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [demo, state.vPoured, dispatch]);

  return (
    <View style={{ gap: spacing.lg }}>
      <ReadingScale vPoured={state.vPoured} value={value} onChange={setValue} disabled={demo} />
      <Button label="Valider ma lecture" icon="checkmark" onPress={demo ? undefined : () => dispatch({ type: 'submitReading', value, now: Date.now() })} />
    </View>
  );
}
