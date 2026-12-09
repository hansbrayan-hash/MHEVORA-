import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';
import { AppText, Card, IconBadge, PressableScale, Screen, SectionHeader, Segmented } from '@/components/ui';
import { getSubjectsFor, SUBJECTS, subjectCovers } from '@/constants/curriculum';
import { getLesson } from '@/content';
import { PROGRAMME_TLE, type ChapterPlan } from '@/content/programme';
import { mockStudent } from '@/data/mock/home';
import { LibrarySection } from '@/features/library/LibrarySection';
import { latest } from '@/features/progress/model';
import { listSimulations } from '@/lab';
import { ProgressRing, Reveal, ScrollReveal, useReduceMotion } from '@/motion';
import { useProgress } from '@/services/progressService';
import { colors, motion, palette, radius, shadows, spacing } from '@/theme';
import type { SubjectId } from '@/types/education';

/**
 * Apprendre : matière → chapitres → leçons et activités.
 * Mouvement : le curseur de matière glisse, le contenu de la matière choisie entre en cascade,
 * un chapitre s'ouvre en place (les suivants se décalent en douceur) — on ne perd jamais le fil.
 */
export function LearnScreen() {
  const subjects = getSubjectsFor(mockStudent.classLevel, mockStudent.series);
  const [subjectId, setSubjectId] = useState<SubjectId>(subjects[0]?.id ?? 'maths');
  const subject = SUBJECTS[subjectId];
  const reduced = useReduceMotion();
  const progress = useProgress();
  const mastery = progress.mastery.find((m) => m.subjectId === subjectId);
  const chapters = PROGRAMME_TLE[subjectId] ?? [];
  const available = chapters.filter((c) => c.lessonIds.length).length;
  const sims = listSimulations().filter((s) => subjectCovers(subjectId, s.curriculum.subjectId));

  const enter = (i: number) => (reduced ? undefined : FadeInDown.duration(motion.duration.slow).delay(i * motion.stagger));
  const layout = reduced ? undefined : LinearTransition.springify().damping(22).stiffness(200);

  return (
    <Screen title="Apprendre" subtitle="Cours, simulations et ressources, chapitre par chapitre.">
      <Reveal index={0} style={{ gap: spacing.md, marginBottom: spacing.xl }}>
        <PressableScale onPress={() => router.push('/question')} accessibilityLabel="Poser une question">
          <View style={styles.ask}>
            <IconBadge name="chatbubble-ellipses-outline" color={colors.textOnPrimary} background="rgba(255,255,255,0.18)" size={44} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodyStrong" tint={colors.textOnPrimary}>Poser une question</AppText>
              <AppText variant="caption" tint={colors.textOnPrimary}>Texte, photo d’exercice ou de brouillon, PDF, épreuve</AppText>
            </View>
            <Ionicons name="arrow-forward" size={20} color={colors.textOnPrimary} />
          </View>
        </PressableScale>
        <SectionHeader title="Mes espaces matières" />
        <View style={styles.grid}>
          {subjects.map((s, i) => (
            <Animated.View key={s.id} entering={enter(i)} style={styles.gridItem}>
              <PressableScale onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: s.id } })} accessibilityLabel={`Espace ${s.name}`}>
                <View style={[styles.space, { backgroundColor: s.tintSoft }]}>
                  <IconBadge name={s.icon} color={s.tint} background={palette.white} size={36} />
                  <AppText variant="bodyStrong" numberOfLines={1}>{s.shortName}</AppText>
                </View>
              </PressableScale>
            </Animated.View>
          ))}
        </View>
      </Reveal>
      <Reveal index={1}>
        <Segmented scrollable items={subjects.map((s) => ({ id: s.id, label: s.shortName, tint: s.tint }))} value={subjectId} onChange={setSubjectId} />
      </Reveal>

      <Animated.View key={subjectId} entering={reduced ? undefined : FadeIn.duration(motion.duration.base)} exiting={reduced ? undefined : FadeOut.duration(motion.duration.fast)}>
        <Animated.View entering={enter(0)} style={[styles.hero, { backgroundColor: subject.tintSoft }]}>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <AppText variant="overline" tint={subject.tint}>Terminale {mockStudent.series}</AppText>
            <AppText variant="title">{subject.name}</AppText>
            <AppText variant="caption" color="textSecondary">
              {chapters.length ? `${chapters.length} chapitres · ${available} avec leçon disponible` : 'Contenus en préparation'}
            </AppText>
          </View>
          <ProgressRing value={mastery ? latest(mastery) : 0} size={76} stroke={7} colors={[subject.tint, subject.tint]} track={palette.white} delay={200}>
            <IconBadge name={subject.icon} color={subject.tint} background="transparent" size={40} />
          </ProgressRing>
        </Animated.View>

        {chapters.length ? (
          <View style={styles.section}>
            <SectionHeader title="Chapitres" />
            <View style={styles.timeline}>
              <View style={[styles.rail, { backgroundColor: subject.tintSoft }]} />
              {chapters.map((c, i) => (
                <Animated.View key={c.id} entering={enter(i + 1)} layout={layout}>
                  <ChapterRow chapter={c} index={i} tint={subject.tint} tintSoft={subject.tintSoft} />
                </Animated.View>
              ))}
            </View>
            <AppText variant="caption" color="textMuted" style={{ marginTop: spacing.sm }}>Plan indicatif, en attente des programmes officiels validés.</AppText>
          </View>
        ) : (
          <Animated.View entering={enter(1)}>
            <Card variant="outline" style={[styles.section, styles.row]}>
              <IconBadge name="construct-outline" color={colors.primaryDark} background={colors.primarySoft} />
              <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>Les leçons de {subject.name.toLowerCase()} sont en cours de rédaction.</AppText>
            </Card>
          </Animated.View>
        )}

        {sims.length ? (
          <ScrollReveal style={styles.section}>
            <SectionHeader title="MHÉVORA LAB" />
            <View style={{ gap: spacing.md }}>
              {sims.map((sim) => (
                <PressableScale key={sim.id} onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id } })} accessibilityLabel={sim.title}>
                  <View style={styles.labCard}>
                    <IconBadge name={sim.icon} color={colors.accentDark} background={palette.white} size={48} />
                    <View style={{ flex: 1 }}>
                      <AppText variant="overline" tint={colors.accentDark}>Simulation · {sim.estimatedMinutes} min</AppText>
                      <AppText variant="bodyStrong">{sim.title}</AppText>
                      <AppText variant="caption" color="textSecondary">{sim.curriculum.notion}</AppText>
                    </View>
                    <Ionicons name="arrow-forward-circle" size={28} color={colors.accent} />
                  </View>
                </PressableScale>
              ))}
            </View>
          </ScrollReveal>
        ) : null}
      </Animated.View>

      <ScrollReveal style={styles.section}>
        <LibrarySection title={`Bibliothèque · ${subject.shortName}`} filter={{ classLevel: mockStudent.classLevel, series: mockStudent.series, subject: subjectId }} />
      </ScrollReveal>
    </Screen>
  );
}

export function ChapterRow({ chapter, index, tint, tintSoft }: { chapter: ChapterPlan; index: number; tint: string; tintSoft: string }) {
  const [open, setOpen] = useState(false);
  const reduced = useReduceMotion();
  const lessons = chapter.lessonIds.map(getLesson).filter((l) => !!l);
  const ready = lessons.length > 0;
  return (
    <View style={styles.chapter}>
        <View style={[styles.node, { backgroundColor: ready ? tint : colors.surface, borderColor: ready ? tint : colors.border }]}>
          <AppText variant="caption" tint={ready ? colors.textOnPrimary : colors.textMuted} style={{ fontWeight: '800' }}>{index + 1}</AppText>
        </View>
        <View style={[styles.chapterCard, ready ? shadows.soft : null, !ready && styles.chapterSoon]}>
          <PressableScale haptic={ready} onPress={() => ready && setOpen((o) => !o)} pressedScale={ready ? 0.98 : 1} accessibilityLabel={`${chapter.title}${ready ? '' : ', bientôt disponible'}`} accessibilityState={{ expanded: open }}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <AppText variant="bodyStrong" tint={ready ? colors.text : colors.textSecondary}>{chapter.title}</AppText>
              <AppText variant="caption" tint={ready ? tint : colors.textMuted}>{ready ? `${lessons.length} leçon${lessons.length > 1 ? 's' : ''} disponible${lessons.length > 1 ? 's' : ''}` : 'Bientôt'}</AppText>
            </View>
            {ready ? <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={tint} /> : <Ionicons name="time-outline" size={16} color={colors.textMuted} />}
          </View>
          </PressableScale>
          {open
            ? lessons.map((l, i) => (
                <Animated.View key={l!.id} entering={reduced ? undefined : FadeInDown.duration(motion.duration.base).delay(i * motion.stagger)}>
                  <PressableScale onPress={() => router.push({ pathname: '/lecon/[id]', params: { id: l!.id } })} accessibilityLabel={`Ouvrir ${l!.title}`}>
                    <View style={[styles.lesson, { backgroundColor: tintSoft }]}>
                      <Ionicons name="book-outline" size={18} color={tint} />
                      <View style={{ flex: 1 }}>
                        <AppText variant="bodyStrong">{l!.title}</AppText>
                        <AppText variant="caption" color="textSecondary">{l!.notion} · ≈ {l!.minutes} min · {l!.blocks.filter((b) => b.type === 'lab').length} activité(s) LAB</AppText>
                      </View>
                      <Ionicons name="play-circle" size={26} color={tint} />
                    </View>
                  </PressableScale>
                </Animated.View>
              ))
            : null}
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  hero: { marginTop: spacing.xl, borderRadius: radius.xl, padding: spacing.xl, flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  timeline: { gap: spacing.md },
  rail: { position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, borderRadius: 1 },
  chapter: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  node: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: spacing.md },
  chapterCard: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  chapterSoon: { backgroundColor: palette.beige100 },
  lesson: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.md },
  ask: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  gridItem: { width: '48%', flexGrow: 1 },
  space: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg },
  labCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: palette.orange50, borderWidth: 1, borderColor: palette.orange100 },
});
