import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  size?: 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
}

const VARIANTS: Record<Variant, { bg: string; fg: string }> = {
  primary: { bg: colors.primary, fg: colors.textOnPrimary },
  accent: { bg: colors.accent, fg: colors.textOnPrimary },
  secondary: { bg: colors.primarySoft, fg: colors.primaryDark },
  ghost: { bg: 'transparent', fg: colors.primaryDark },
};

export function Button({ label, onPress, variant = 'primary', icon, size = 'md', style }: ButtonProps) {
  const v = VARIANTS[variant];
  return (
    <PressableScale onPress={onPress} accessibilityLabel={label} style={[styles.base, size === 'sm' && styles.sm, { backgroundColor: v.bg }, style]}>
      <View style={styles.row}>
        <AppText variant="bodyStrong" tint={v.fg}>
          {label}
        </AppText>
        {icon ? <Ionicons name={icon} size={18} color={v.fg} /> : null}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.pill, paddingVertical: spacing.md, paddingHorizontal: spacing.xl, alignItems: 'center' },
  sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
