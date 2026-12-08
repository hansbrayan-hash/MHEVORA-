import { useMemo } from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import { ChoiceTile } from '../../../components';
import { TASKS } from '../content';
import type { StepProps } from './types';

/** Mélange déterministe (dépend de l'essai) pour ne pas révéler l'ordre attendu. */
function shuffled<T>(list: T[], seed: number): T[] {
  const a = [...list];
  let x = seed * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function PreparationStep({ state, dispatch }: StepProps) {
  const tasks = useMemo(() => shuffled(TASKS, state.attempt + 1), [state.attempt]);
  return (
    <View style={{ gap: spacing.sm }}>
      {tasks.map((t) => {
        const order = state.tasks.indexOf(t.id);
        const done = order >= 0;
        return (
          <ChoiceTile
            key={t.id}
            compact
            label={t.label}
            state={done ? 'success' : 'neutral'}
            leading={
              <View style={{ width: 28, height: 28, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? colors.success : colors.surfaceMuted }}>
                <AppText variant="caption" tint={done ? '#fff' : colors.textSecondary} style={{ fontWeight: '800' }}>{done ? order + 1 : '·'}</AppText>
              </View>
            }
            onPress={done ? undefined : () => dispatch({ type: 'chooseTask', id: t.id, now: Date.now() })}
          />
        );
      })}
    </View>
  );
}
