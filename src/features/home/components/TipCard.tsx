import { StyleSheet, View } from 'react-native';
import { AppText, Card, IconBadge } from '@/components/ui';
import { colors, spacing } from '@/theme';

export function TipCard({ title, body }: { title: string; body: string }) {
  return (
    <Card variant="outline" style={styles.row}>
      <IconBadge name="bulb" color={colors.accentDark} background={colors.accentSoft} />
      <View style={{ flex: 1, gap: spacing.xs }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color="textSecondary">{body}</AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
});
