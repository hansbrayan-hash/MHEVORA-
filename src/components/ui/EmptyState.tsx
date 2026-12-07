import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';
import { AppText } from './AppText';
import { IconBadge } from './IconBadge';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
}

/** Placeholder élégant pour les sections à venir. */
export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <View style={styles.root}>
      <IconBadge name={icon} color={colors.primaryDark} background={colors.primarySoft} size={64} />
      <AppText variant="title" align="center">{title}</AppText>
      <AppText color="textSecondary" align="center">{description}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl * 2, paddingHorizontal: spacing.lg },
});
