import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';

interface ChipProps {
  label: string;
  color?: string;
  background?: string;
}

export function Chip({ label, color = colors.primaryDark, background = colors.primarySoft }: ChipProps) {
  return (
    <View style={[styles.base, { backgroundColor: background }]}>
      <AppText variant="caption" tint={color} style={styles.text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { alignSelf: 'flex-start', maxWidth: '100%', borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  text: { fontWeight: '700' },
});
