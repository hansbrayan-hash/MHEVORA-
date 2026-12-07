import { StyleSheet, View } from 'react-native';
import { AppText, Button, Card, IconBadge, ProgressBar } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { spacing } from '@/theme';
import type { Lesson } from '@/types/education';
import { percent } from '@/utils/format';

export function ContinueLearningCard({ lesson, onContinue }: { lesson: Lesson; onContinue?: () => void }) {
  const subject = SUBJECTS[lesson.subjectId];
  return (
    <Card>
      <View style={styles.row}>
        <IconBadge name={subject.icon} color={subject.tint} background={subject.tintSoft} size={52} />
        <View style={{ flex: 1 }}>
          <AppText variant="caption" color="textSecondary">{lesson.chapter}</AppText>
          <AppText variant="bodyStrong" numberOfLines={2}>{lesson.title}</AppText>
        </View>
      </View>
      <View style={styles.progressRow}>
        <View style={{ flex: 1 }}>
          <ProgressBar value={lesson.progress} color={subject.tint} trackColor={subject.tintSoft} />
        </View>
        <AppText variant="caption" color="textSecondary">{percent(lesson.progress)}</AppText>
      </View>
      <View style={styles.footer}>
        <AppText variant="caption" color="textSecondary">≈ {lesson.minutesLeft} min restantes</AppText>
        <Button label="Reprendre" icon="play" size="sm" onPress={onContinue} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.lg },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.lg },
});
