import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '@/components/ui';
import { colors, radius, shadows, spacing } from '@/theme';
import type { Student } from '@/types/education';
import { getGreeting } from '@/utils/format';

export function HomeHeader({ student }: { student: Student }) {
  const seriesLabel = student.series === 'TI' ? 'TI/E' : student.series;
  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <AppText variant="subtitle" color="primaryDark">{student.firstName.charAt(0)}</AppText>
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="caption" color="textSecondary">
          {student.classLevel} {seriesLabel}
        </AppText>
        <AppText variant="title">
          {getGreeting()}, {student.firstName} 👋
        </AppText>
      </View>
      <PressableScale style={styles.iconBtn} accessibilityLabel="Notifications">
        <Ionicons name="notifications-outline" size={22} color={colors.text} />
        <View style={styles.dot} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xl },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
    ...shadows.soft,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.soft,
  },
  dot: { position: 'absolute', top: 11, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent, borderWidth: 1.5, borderColor: colors.surface },
});
