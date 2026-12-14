import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText } from '@/components/editorial';
import { EditorialScroll, PAD } from '@/features/progress/blocks';
import { GLYPH } from '@/features/subject/glyphs';
import Animated, { FadeIn, FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';
import { AppText, Card, IconBadge, PressableScale, Screen, SectionHeader, Segmented } from '@/components/ui';
import { SUBJECTS, subjectCovers, subjectDisplayName } from '@/constants/curriculum';
import { getLesson } from '@/content';
import { practiceForChapter } from '@/content/practice';
import { PROGRAMME_TLE, type ChapterPlan } from '@/content/programme';
import { LibrarySection } from '@/features/library/LibrarySection';
import { listSimulations } from '@/lab';
import { ProgressRing, Reveal, ScrollReveal, useReduceMotion } from '@/motion';
import { useStudentProfile } from '@/services/studentProfile';
import { computeStats, goodAnswersText } from '@/tracking/stats';
import { useActivities } from '@/tracking/store';
import { colors, fonts, ink, motion, palette, radius, shadows, spacing } from '@/theme';
import type { SubjectId } from '@/types/education';

/**
 * Apprendre : le point de départ du parcours matière → chapitre → cours → flashcards → exercices.
 * Une liste sobre des matières, avec ce qui est réellement disponible dans chacune (rien d'inventé).
 */
export function LearnScreen() {
  const profile = useStudentProfile();
  const insets = useSafeAreaInsets();
  return (
    <EditorialScroll>
      <View style={{ paddingTop: insets.top + 18, paddingHorizontal: PAD }}>
        <Reveal index={0}>
          <EText variant="overline">Apprendre</EText>
          <Text style={styles.edTitle} accessibilityRole="header">Choisis une <Text style={styles.edTitleEm}>matière</Text>.</Text>
          <EText variant="lead" style={{ marginTop: 12 }}>Dans chaque chapitre, le même chemin&nbsp;: le cours, puis les flashcards pour vérifier ce que tu as retenu, puis les exercices.</EText>
        </Reveal>
        <View style={{ marginTop: 22 }}>
          {profile.subjects.map((id, i) => <SubjectEntry key={id} subjectId={id} last={i === profile.subjects.length - 1} />)}
        </View>
        <PressableScale onPress={() => router.push('/question')} accessibilityLabel="Poser une question" pressedScale={0.99}>
          <View style={styles.askRow}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color={palette.sky800} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <EText variant="rowTitle">Une question précise&nbsp;?</EText>
              <EText variant="meta" style={{ marginTop: 2 }}>Texte, photo d’exercice ou de brouillon, PDF, épreuve</EText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={ink.faint} />
          </View>
        </PressableScale>
      </View>
    </EditorialScroll>
  );
}

const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? 's' : ''}`;

function SubjectEntry({ subjectId, last }: { subjectId: SubjectId; last: boolean }) {
  const s = SUBJECTS[subjectId];
  const chapters = PROGRAMME_TLE[subjectId] ?? [];
  const withCourse = chapters.filter((c) => chapterContent(subjectId, c).lessons.length > 0).length;
  const meta = !chapters.length
    ? 'Chapitres en préparation'
    : withCourse
      ? `${plural(chapters.length, 'chapitre')} · ${withCourse} avec un cours`
      : `${plural(chapters.length, 'chapitre')} · cours en préparation`;
  return (
    <PressableScale onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: subjectId } })} accessibilityLabel={`${subjectDisplayName(subjectId)}, ${meta}`} pressedScale={0.99}>
      <View style={[styles.subjectRow, last && { borderBottomWidth: 0 }]}>
        <View style={[styles.glyphBox, { backgroundColor: s.tintSoft }]}>
          <Text style={[styles.glyph, { color: s.tint }]} numberOfLines={1}>{GLYPH[subjectId]}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle" style={{ fontSize: 16.5, lineHeight: 22 }}>{subjectDisplayName(subjectId)}</EText>
          <EText variant="meta" style={{ marginTop: 2 }}>{meta}</EText>
        </View>
        <Ionicons name="chevron-forward" size={18} color={ink.faint} />
      </View>
    </PressableScale>
  );
}

/**
 * Liste des chapitres d'une matière (onglet Cours de l'espace matière) : un chapitre disponible ouvre sa page
 * (cours → flashcards → exercices) ; un chapitre sans contenu est affiché « en préparation », sans lien.
 */
export function ChapterIndex({ subjectId }: { subjectId: SubjectId }) {
  const chapters = PROGRAMME_TLE[subjectId] ?? [];
  const tint = SUBJECTS[subjectId].tint;
  return (
    <View>
      {chapters.map((c, i) => {
        const { lessons, sims, quizzes, decks, ready } = chapterContent(subjectId, c);
        const exercises = quizzes.length + sims.filter((x) => x.modes.includes('practice')).length;
        const parts = [lessons.length ? 'Cours' : null, decks.length ? 'Flashcards' : null, exercises ? (exercises > 1 ? `${exercises} exercices` : '1 exercice') : null].filter(Boolean);
        const body = (
          <View style={[styles.chapterLine, i === chapters.length - 1 && { borderBottomWidth: 0 }]}>
            <Text style={[styles.chapterNum, { color: ready ? tint : ink.faint }]}>{String(i + 1).padStart(2, '0')}</Text>
            <View style={{ flex: 1, minWidth: 0 }}>
              <EText variant={ready ? 'rowTitle' : 'rowTitleLight'} tint={ready ? undefined : ink.meta}>{c.title}</EText>
              <EText variant="meta" style={{ marginTop: 2 }}>{ready ? parts.join(' · ') : 'En préparation'}</EText>
            </View>
            {ready ? <Ionicons name="chevron-forward" size={18} color={ink.faint} /> : null}
          </View>
        );
        return ready ? (
          <PressableScale key={c.id} onPress={() => router.push({ pathname: '/chapitre/[id]', params: { id: c.id, matiere: subjectId } })} accessibilityLabel={`Chapitre ${i + 1} : ${c.title}`} pressedScale={0.99}>{body}</PressableScale>
        ) : (
          <View key={c.id} accessibilityLabel={`Chapitre ${i + 1} : ${c.title}, en préparation`}>{body}</View>
        );
      })}
      <EText variant="small" style={{ marginTop: 14 }}>Plan de chapitres indicatif&nbsp;: le programme officiel n’est pas encore validé.</EText>
    </View>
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
  edTitle: { fontFamily: fonts.serif, fontSize: 31, lineHeight: 37, letterSpacing: -0.3, color: ink.text, marginTop: 10 },
  edTitleEm: { fontFamily: fonts.serifItalic, color: palette.sky600 },
  subjectRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.12)' },
  glyphBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  glyph: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 24 },
  askRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 26, padding: 16, borderRadius: 14, backgroundColor: palette.sky50 },
  chapterLine: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 15, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.12)' },
  chapterNum: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 24, width: 28 },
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
