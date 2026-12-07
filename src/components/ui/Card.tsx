import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

interface CardProps {
  style?: StyleProp<ViewStyle>;
  variant?: 'elevated' | 'muted' | 'outline';
}

export function Card({ style, variant = 'elevated', children }: PropsWithChildren<CardProps>) {
  return <View style={[styles.base, styles[variant], style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.lg, padding: spacing.lg },
  elevated: { backgroundColor: colors.surface, ...shadows.soft },
  muted: { backgroundColor: colors.surfaceMuted },
  outline: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
});
