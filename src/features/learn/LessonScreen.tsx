import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { MotionScrollView, Reveal, ScrollReveal } from '@/motion';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Card, Chip, EmptyState, PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { getLesson, type LessonBlock } from '@/content';
import { colors, palette, radius, spacing } from '@/theme';
import { LabBlockCard } from './components/LabBlockCard';
import { LibrarySection } from '@/features/library/LibrarySection';
import { useTrackedActivity } from '@/tracking/useTrackedActivity';
import { completeActivity, useActivity } from '@/tracking/store';
import { Button } from '@/components/ui';

export function LessonScreen({ id }: { id: string }) {
  const insets = useSafeAreaInsets();
  const lesson = getLesson(id);
  const [contentH, setContentH] = useState(1);
  const { height: viewportH } = useWindowDimensions();
  // Consultation de cours : enregistrée dans le journal (temps réel), sans valoir preuve de compétence.
  const tracked = useTrackedActivity(
    lesson ? { kind: 'lesson', refId: lesson.id, subjectId: lesson.subjectId, chapterId: lesson.chapterId ?? null, notions: lesson.notionIds ?? [], title: lesson.title, classification: { source: 'catalog', confidence: 1, status: 'confirmed' } } : null,
  );
  const activity = useActivity(tracked.id);
  if (!lesson) return <EmptyState icon="alert-circle-outline" title="Cours introuvable" description="Ce cours n’existe pas ou n’est pas encore disponible." />;
  const subject = SUBJECTS[lesson.subjectId];
  const barTop = insets.top + spacing.sm;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }} onTouchStart={tracked.onInteraction}>
      <MotionScrollView
        contentContainerStyle={{ paddingTop: barTop + 56, paddingBottom: insets.bottom + spacing.xxxl, paddingHorizontal: spacing.xl, gap: spacing.lg }}
        overlay={(y) => <ReadingBar y={y} top={barTop} title={lesson.title} tint={subject.tint} track={subject.tintSoft} scrollable={Math.max(1, contentH - viewportH)} />}
      >
        <View onLayout={(e) => setContentH(e.nativeEvent.layout.height + barTop + 56)} style={{ gap: spacing.lg }}>
          <Reveal index={0} style={{ gap: spacing.sm }}>
            <Chip label={`${subject.name} · ${lesson.chapter}`} color={subject.tint} background={subject.tintSoft} />
            <AppText variant="display">{lesson.title}</AppText>
            <AppText variant="caption" color="textSecondary">≈ {lesson.minutes} min · {lesson.notion}</AppText>
          </Reveal>
          {lesson.blocks.map((b, i) =>
            i < 3 ? (
              <Reveal key={i} index={i + 1}>
                <Block block={b} />
              </Reveal>
            ) : (
              <ScrollReveal key={i}>
                <Block block={b} />
              </ScrollReveal>
            ),
          )}
          <ScrollReveal>
            {activity?.status === 'completed' ? (
              <Chip label="Cours lu · enregistré dans ta progression" color={colors.success} background={colors.successSoft} />
            ) : (
              <Button label="J’ai terminé ce cours" icon="checkmark-circle-outline" variant="secondary" onPress={() => tracked.id && completeActivity(tracked.id)} />
            )}
          </ScrollReveal>
          <ScrollReveal>
            <LibrarySection title="Pour s’entraîner" filter={{ subject: lesson.subjectId }} limit={4} />
          </ScrollReveal>
        </View>
      </MotionScrollView>
    </View>
  );
}

/**
 * Barre de lecture fixe : la jauge suit exactement la position dans le cours (repère, pas décoration) ;
 * le titre apparaît quand le grand titre a disparu.
 */
function ReadingBar({ y, top, title, tint, track, scrollable }: { y: SharedValue<number>; top: number; title: string; tint: string; track: string; scrollable: number }) {
  const fill = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, (y.value / scrollable) * 100))}%` }));
  const titleStyle = useAnimatedStyle(() => ({ opacity: interpolate(y.value, [60, 110], [0, 1], Extrapolation.CLAMP) }));
  const bg = useAnimatedStyle(() => ({ backgroundColor: `rgba(251,248,243,${interpolate(y.value, [0, 40], [0, 0.97], Extrapolation.CLAMP)})` }));
  return (
    <Animated.View style={[styles.bar, { paddingTop: top }, bg]}>
      <View style={styles.barRow}>
        <PressableScale onPress={() => router.back()} style={styles.back} accessibilityLabel="Retour">
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </PressableScale>
        <Animated.View style={[{ flex: 1 }, titleStyle]}>
          <AppText variant="bodyStrong" numberOfLines={1}>{title}</AppText>
        </Animated.View>
      </View>
      <View style={[styles.track, { backgroundColor: track }]}>
        <Animated.View style={[styles.fill, { backgroundColor: tint }, fill]} />
      </View>
    </Animated.View>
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
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.sm },
  track: { height: 3, marginHorizontal: spacing.xl, borderRadius: 2, overflow: 'hidden', marginBottom: spacing.xs },
  fill: { height: '100%', borderRadius: 2 },
  back: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  formula: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: palette.beige100, gap: spacing.xs },
});
