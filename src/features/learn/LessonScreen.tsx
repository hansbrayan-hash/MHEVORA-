import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Card, Chip, EmptyState, FadeInView, PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { getLesson, type LessonBlock } from '@/content';
import { colors, palette, radius, spacing } from '@/theme';
import { LabBlockCard } from './components/LabBlockCard';
import { LibrarySection } from '@/features/library/LibrarySection';

export function LessonScreen({ id }: { id: string }) {
  const insets = useSafeAreaInsets();
  const lesson = getLesson(id);
  if (!lesson) return <EmptyState icon="alert-circle-outline" title="Cours introuvable" description="Ce cours n’existe pas ou n’est pas encore disponible." />;
  const subject = SUBJECTS[lesson.subjectId];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xxxl, paddingHorizontal: spacing.xl, gap: spacing.lg }}>
        <PressableScale onPress={() => router.back()} style={styles.back} accessibilityLabel="Retour">
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </PressableScale>
        <View style={{ gap: spacing.sm }}>
          <Chip label={`${subject.name} · ${lesson.chapter}`} color={subject.tint} background={subject.tintSoft} />
          <AppText variant="display">{lesson.title}</AppText>
          <AppText variant="caption" color="textSecondary">≈ {lesson.minutes} min</AppText>
        </View>
        {lesson.blocks.map((b, i) => (
          <FadeInView key={i} delay={Math.min(i, 6) * 50}>
            <Block block={b} />
          </FadeInView>
        ))}
        <LibrarySection title="Pour s’entraîner" filter={{ subject: lesson.subjectId }} limit={4} />
      </ScrollView>
    </View>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case 'heading':
      return <AppText variant="title" style={{ marginTop: spacing.sm }}>{block.text}</AppText>;
    case 'text':
      return <AppText color="text">{block.text}</AppText>;
    case 'keypoint':
      return (
        <Card variant="outline" style={{ gap: spacing.xs, borderLeftWidth: 4, borderLeftColor: colors.primary }}>
          <AppText variant="bodyStrong" color="primaryDark">{block.title}</AppText>
          <AppText variant="caption">{block.text}</AppText>
        </Card>
      );
    case 'formula':
      return (
        <View style={styles.formula}>
          <AppText variant="title" align="center">{block.formula}</AppText>
          {block.caption ? <AppText variant="caption" color="textSecondary" align="center">{block.caption}</AppText> : null}
        </View>
      );
    case 'lab':
      return <LabBlockCard block={block} />;
  }
}

const styles = StyleSheet.create({
  back: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  formula: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: palette.beige100, gap: spacing.xs },
});
