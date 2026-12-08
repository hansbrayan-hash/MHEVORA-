import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { AppText, Button } from '@/components/ui';
import { colors, palette, radius, shadows, spacing } from '@/theme';

export interface FeedbackItem {
  kind: 'error' | 'success' | 'info';
  title: string;
  body: string;
}

const STYLE = {
  error: { icon: 'alert-circle', color: colors.danger, bg: '#FDECEE' },
  success: { icon: 'checkmark-circle', color: colors.success, bg: colors.successSoft },
  info: { icon: 'information-circle', color: colors.primaryDark, bg: colors.primarySoft },
} as const;

/** Panneau d'explication : chaque erreur est expliquée, l'élève corrige puis réessaie. */
export function FeedbackPanel({ items, onDismiss }: { items: FeedbackItem[]; onDismiss: () => void }) {
  const hasError = items.some((i) => i.kind === 'error');

  useEffect(() => {
    if (items.length) {
      Haptics.notificationAsync(hasError ? Haptics.NotificationFeedbackType.Error : Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  }, [items, hasError]);

  if (!items.length) return null;
  return (
    <Animated.View entering={FadeInDown.duration(260)} exiting={FadeOutDown.duration(200)} style={styles.panel} accessibilityLiveRegion="polite">
      {items.slice(0, 4).map((item, i) => {
        const s = STYLE[item.kind];
        return (
          <View key={i} style={[styles.item, { backgroundColor: s.bg }]}>
            <Ionicons name={s.icon} size={20} color={s.color} style={{ marginTop: 1 }} />
            <View style={{ flex: 1, gap: 2 }}>
              <AppText variant="bodyStrong" tint={s.color}>{item.title}</AppText>
              <AppText variant="caption" color="text">{item.body}</AppText>
            </View>
          </View>
        );
      })}
      {items.length > 4 ? <AppText variant="caption" color="textSecondary">+ {items.length - 4} autre(s) point(s) à corriger</AppText> : null}
      <Button label={hasError ? 'J’ai compris, je corrige' : 'Continuer'} size="sm" variant={hasError ? 'primary' : 'secondary'} onPress={onDismiss} style={{ alignSelf: 'flex-end' }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.medium,
  },
  item: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md },
});
