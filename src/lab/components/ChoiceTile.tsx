import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

interface ChoiceTileProps {
  label: string;
  detail?: string;
  selected?: boolean;
  disabled?: boolean;
  state?: 'neutral' | 'success' | 'error';
  leading?: ReactNode;
  onPress?: () => void;
  compact?: boolean;
}

/** Tuile sélectionnable utilisée dans toutes les étapes de choix. */
export function ChoiceTile({ label, detail, selected, disabled, state = 'neutral', leading, onPress, compact }: ChoiceTileProps) {
  const border = state === 'success' ? colors.success : state === 'error' ? colors.danger : selected ? colors.primary : colors.border;
  const bg = state === 'success' ? colors.successSoft : selected ? colors.primarySoft : colors.surface;
  return (
    <PressableScale
      onPress={disabled ? undefined : onPress}
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={label}
      style={[styles.tile, compact && styles.compact, { borderColor: border, backgroundColor: bg, opacity: disabled ? 0.5 : 1 }]}
    >
      {leading}
      <View style={{ flex: 1 }}>
        <AppText variant="bodyStrong" numberOfLines={3}>{label}</AppText>
        {detail ? <AppText variant="caption" color="textSecondary">{detail}</AppText> : null}
      </View>
      {selected || state === 'success' ? (
        <Ionicons name="checkmark-circle" size={22} color={state === 'success' ? colors.success : colors.primary} />
      ) : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  tile: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: 1.5 },
  compact: { paddingVertical: spacing.sm },
});
