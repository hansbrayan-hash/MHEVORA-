import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';
import { AppText, Card, IconBadge, PressableScale, Screen, SectionHeader, Segmented } from '@/components/ui';
import { SUBJECTS, subjectCovers } from '@/constants/curriculum';
import { getLesson } from '@/content';
import { practiceForChapter } from '@/content/practice';
import { PROGRAMME_TLE, type ChapterPlan } from '@/content/programme';
import { LibrarySection } from '@/features/library/LibrarySection';
import { listSimulations } from '@/lab';
import { ProgressRing, Reveal, ScrollReveal, useReduceMotion } from '@/motion';
import { useStudentProfile } from '@/services/studentProfile';
import { computeStats, goodAnswersText } from '@/tracking/stats';
import { useActivities } from '@/tracking/store';
import { colors, motion, palette, radius, shadows, spacing } from '@/theme';
import type { SubjectId } from '@/types/education';

/**
 * Apprendre : matière → chapitres → leçons et activités.
 * Mouvement : le curseur de matière glisse, le contenu de la matière choisie entre en cascade,
 * un chapitre s'ouvre en place (les suivants se décalent en douceur) — on ne perd jamais le fil.
 */
export function LearnScreen() {
  const profile = useStudentProfile();
  const subjects = profile.subjects.map((id) => SUBJECTS[id]);
  const [subjectId, setSubjectId] = useState<SubjectId>(subjects[0]?.id ?? 'maths');
  const subject = SUBJECTS[subjectId];
  const reduced = useReduceMotion();
  const activities = useActivities();
  // Même valeur que l'espace matière et la Progression : taux de bonnes réponses (null avant 3 évaluations).
  const goodAnswers = useMemo(() => computeStats(activities, { subjectId }).goodAnswers, [activities, subjectId]);
  const chapters = PROGRAMME_TLE[subjectId] ?? [];
  const available = chapters.filter((c) => chapterContent(subjectId, c).ready).length;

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
                  <AppText variant="bodyStrong" style={{ flexShrink: 1 }}>{s.shortName}</AppText>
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
            <AppText variant="overline" tint={subject.tint}>{profile.classLabel}</AppText>
            <AppText variant="title">{subject.name}</AppText>
            <AppText variant="caption" color="textSecondary">
              {chapters.length ? `${chapters.length} chapitres · ${available} avec contenu disponible` : 'Contenus en préparation'}
            </AppText>
            <AppText variant="caption" color="textSecondary">Bonnes réponses : {goodAnswersText(goodAnswers)}</AppText>
          </View>
          <ProgressRing value={goodAnswers.rate ?? 0} size={76} stroke={7} colors={[subject.tint, subject.tint]} track={palette.white} delay={200}>
            <IconBadge name={subject.icon} color={subject.tint} background="transparent" size={40} />
          </ProgressRing>
        </Animated.View>

        {chapters.length ? (
          <View style={styles.section}>
            <SectionHeader title="Chapitres" />
            <PlanNotice />
            <View style={styles.timeline}>
              <View style={[styles.rail, { backgroundColor: subject.tintSoft }]} />
              {chapters.map((c, i) => (
                <Animated.View key={c.id} entering={enter(i + 1)} layout={layout}>
                  <ChapterRow subjectId={subjectId} chapter={c} index={i} tint={subject.tint} tintSoft={subject.tintSoft} />
                </Animated.View>
              ))}
            </View>
          </View>
        ) : (
          <Animated.View entering={enter(1)}>
            <Card variant="outline" style={[styles.section, styles.row]}>
              <IconBadge name="construct-outline" color={colors.primaryDark} background={colors.primarySoft} />
              <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>Les leçons de {subject.name.toLowerCase()} sont en cours de rédaction.</AppText>
            </Card>
          </Animated.View>
        )}

      </Animated.View>

      <ScrollReveal style={styles.section}>
        <LibrarySection title={`Bibliothèque · ${subject.shortName}`} filter={{ classLevel: profile.student.classLevel, series: profile.student.series, subject: subjectId }} />
      </ScrollReveal>
    </Screen>
  );
}

/** Plan de chapitres : signalé comme indicatif tant que le programme officiel n'est pas validé. */
export function PlanNotice() {
  return (
    <View style={styles.notice}>
      <Ionicons name="information-circle-outline" size={16} color={colors.textSecondary} />
      <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>
        Plan indicatif MHÉVORA : le programme officiel n’est pas encore validé. Seuls les chapitres marqués « disponible » contiennent des cours, des simulations, des questionnaires ou des flashcards.
      </AppText>
    </View>
  );
}

/**
 * Contenu réel d'un chapitre : leçons rédigées, simulations MHÉVORA LAB, questionnaires et flashcards.
 * Chaque élément n'apparaît que dans le chapitre indiqué par SES données (chapterId réel du contenu) :
 * rien n'est rattaché « pour la forme », rien n'est inventé.
 */
export function chapterContent(subjectId: SubjectId, chapter: ChapterPlan) {
  const lessons = chapter.lessonIds.map(getLesson).filter((l) => !!l);
  const sims = listSimulations().filter((s) => s.curriculum.chapterId === chapter.id && subjectCovers(subjectId, s.curriculum.subjectId));
  const { quizzes, decks } = practiceForChapter(subjectId, chapter.id, subjectCovers);
  return { lessons, sims, quizzes, decks, ready: lessons.length > 0 || sims.length > 0 || quizzes.length > 0 || decks.length > 0 };
}

export function ChapterRow({ subjectId, chapter, index, tint, tintSoft }: { subjectId: SubjectId; chapter: ChapterPlan; index: number; tint: string; tintSoft: string }) {
  const [open, setOpen] = useState(false);
  const reduced = useReduceMotion();
  const { lessons, sims, quizzes, decks, ready } = chapterContent(subjectId, chapter);
  const parts = [
    lessons.length ? `${lessons.length} cours` : null,
    sims.length ? `${sims.length} simulation${sims.length > 1 ? 's' : ''} LAB` : null,
    quizzes.length ? `${quizzes.length} questionnaire${quizzes.length > 1 ? 's' : ''}` : null,
    decks.length ? `${decks.length} série${decks.length > 1 ? 's' : ''} de flashcards` : null,
  ].filter(Boolean);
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
              <AppText variant="caption" tint={ready ? tint : colors.textMuted}>{ready ? `Disponible · ${parts.join(' · ')}` : 'Bientôt'}</AppText>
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
          {open
            ? sims.map((sim, i) => (
                <Animated.View key={sim.id} entering={reduced ? undefined : FadeInDown.duration(motion.duration.base).delay((lessons.length + i) * motion.stagger)}>
                  <PressableScale onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id } })} accessibilityLabel={`Simulation ${sim.title}`}>
                    <View style={styles.labCard}>
                      <Ionicons name={sim.icon as keyof typeof Ionicons.glyphMap} size={18} color={colors.accentDark} />
                      <View style={{ flex: 1 }}>
                        <AppText variant="overline" tint={colors.accentDark}>MHÉVORA LAB · {sim.estimatedMinutes} min</AppText>
                        <AppText variant="bodyStrong">{sim.title}</AppText>
                        <AppText variant="caption" color="textSecondary">{sim.curriculum.notion}</AppText>
                      </View>
                      <Ionicons name="arrow-forward-circle" size={26} color={colors.accent} />
                    </View>
                  </PressableScale>
                </Animated.View>
              ))
            : null}
          {open
            ? [
                ...quizzes.map((q) => ({ id: q.id, title: q.title, detail: `Questionnaire · ${q.questions.length} questions`, icon: 'help-circle-outline' as const })),
                ...decks.map((d) => ({ id: d.id, title: d.title, detail: `Flashcards · ${d.cards.length} cartes`, icon: 'albums-outline' as const })),
              ].map((p, i) => (
                <Animated.View key={p.id} entering={reduced ? undefined : FadeInDown.duration(motion.duration.base).delay((lessons.length + sims.length + i) * motion.stagger)}>
                  <PressableScale onPress={() => router.push({ pathname: '/entrainement/[id]', params: { id: p.id } })} accessibilityLabel={`S’entraîner : ${p.title}`}>
                    <View style={[styles.lesson, { backgroundColor: tintSoft }]}>
                      <Ionicons name={p.icon} size={18} color={tint} />
                      <View style={{ flex: 1 }}>
                        <AppText variant="bodyStrong">{p.title}</AppText>
                        <AppText variant="caption" color="textSecondary">{p.detail}</AppText>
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
  labCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, backgroundColor: palette.orange50, borderWidth: 1, borderColor: palette.orange100 },
  notice: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start', backgroundColor: palette.beige100, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md },
});
