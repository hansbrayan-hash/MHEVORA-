import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { AppText, Button, Card, EmptyState, IconBadge, PressableScale, Screen, SectionHeader, Segmented } from '@/components/ui';
import { SUBJECTS, subjectCovers } from '@/constants/curriculum';
import { practiceFor } from '@/content/practice';
import { chaptersOf } from '@/content/programme';
import { mockStudent } from '@/data/mock/home';
import { ChapterRow } from '@/features/learn/LearnScreen';
import { LibrarySection } from '@/features/library/LibrarySection';
import { listSimulations } from '@/lab';
import { ProgressRing, Reveal, useReduceMotion } from '@/motion';
import { colors, motion, palette, radius, spacing } from '@/theme';
import { computeStats } from '@/tracking/stats';
import { useActivities } from '@/tracking/store';
import type { SubjectId } from '@/types/education';
import { ActivityRow } from './ActivityRow';
import { AskPanel } from './AskPanel';
import { StatsPanel } from './StatsPanel';

export type WorkspaceTab = 'apprendre' | 'question' | 'epreuves' | 'entrainement' | 'progression';
const TABS: { id: WorkspaceTab; label: string }[] = [
  { id: 'apprendre', label: 'Apprendre' },
  { id: 'question', label: 'Poser une question' },
  { id: 'epreuves', label: 'Mes épreuves' },
  { id: 'entrainement', label: 'S’entraîner' },
  { id: 'progression', label: 'Ma progression' },
];
export const isWorkspaceTab = (t: unknown): t is WorkspaceTab => TABS.some((x) => x.id === t);

/** Espace de travail d'une matière : tout ce que l'élève y fait est rattaché à cette matière et suivi. */
export function SubjectWorkspace({ subjectId, initialTab = 'apprendre' }: { subjectId: SubjectId; initialTab?: WorkspaceTab }) {
  const subject = SUBJECTS[subjectId];
  const [tab, setTab] = useState<WorkspaceTab>(initialTab);
  const reduced = useReduceMotion();
  const activities = useActivities();
  const today = useMemo(() => new Date(), [activities]);
  const stats = useMemo(() => computeStats(activities, { subjectId, today, weeks: 12 }), [activities, subjectId, today]);
  const mine = useMemo(() => activities.filter((a) => !a.deleted && a.subjectId === subjectId).sort((a, b) => b.updatedAt - a.updatedAt), [activities, subjectId]);

  return (
    <Screen noTabBar>
      <Reveal index={0}>
        <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace('/apprendre'))} accessibilityLabel="Retour" style={styles.back}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
          <AppText variant="bodyStrong">Mes matières</AppText>
        </PressableScale>
      </Reveal>
      <Reveal index={1}>
        <View style={[styles.hero, { backgroundColor: subject.tintSoft }]}>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <AppText variant="overline" tint={subject.tint}>{mockStudent.classLevel} {mockStudent.series}</AppText>
            <AppText variant="title">{subject.name}</AppText>
            <AppText variant="caption" color="textSecondary">
              {stats.activities ? `${stats.activities} activité${stats.activities > 1 ? 's' : ''} · ${stats.minutes} min · ${stats.confirmed.length} compétence${stats.confirmed.length > 1 ? 's' : ''} confirmée${stats.confirmed.length > 1 ? 's' : ''}` : 'Aucune activité pour l’instant'}
            </AppText>
          </View>
          <ProgressRing value={stats.mastery ?? 0} size={76} stroke={7} colors={[subject.tint, subject.tint]} track={palette.white} delay={200}>
            {stats.mastery === null ? <IconBadge name={subject.icon} color={subject.tint} background="transparent" size={40} /> : <AppText variant="bodyStrong" tint={subject.tint}>{Math.round(stats.mastery * 100)} %</AppText>}
          </ProgressRing>
        </View>
      </Reveal>
      <Reveal index={2} style={{ marginTop: spacing.lg }}>
        <Segmented scrollable items={TABS.map((t) => ({ ...t, tint: subject.tint }))} value={tab} onChange={setTab} />
      </Reveal>

      <Animated.View key={tab} entering={reduced ? undefined : FadeIn.duration(motion.duration.base)} exiting={reduced ? undefined : FadeOut.duration(motion.duration.fast)} style={styles.section}>
        {tab === 'apprendre' ? <LearnTab subjectId={subjectId} /> : null}
        {tab === 'question' ? (
          <View style={{ gap: spacing.lg }}>
            <AskPanel hint={subjectId} />
            <History title="Mes questions" items={mine.filter((a) => a.kind === 'question' && a.status === 'completed')} />
          </View>
        ) : null}
        {tab === 'epreuves' ? <ExamsTab subjectId={subjectId} onImport={() => setTab('question')} items={mine.filter((a) => a.kind === 'document' || a.kind === 'correction')} /> : null}
        {tab === 'entrainement' ? <PracticeTab subjectId={subjectId} resumable={stats.resumable} /> : null}
        {tab === 'progression' ? (
          <View style={{ gap: spacing.xxl }}>
            <StatsPanel stats={stats} subjectId={subjectId} today={today} />
            <History title="Historique" items={mine.filter((a) => a.status === 'completed' || a.activeMs > 0).slice(0, 30)} />
          </View>
        ) : null}
      </Animated.View>
    </Screen>
  );
}

function LearnTab({ subjectId }: { subjectId: SubjectId }) {
  const subject = SUBJECTS[subjectId];
  const reduced = useReduceMotion();
  const chapters = chaptersOf(subjectId);
  const sims = listSimulations().filter((s) => subjectCovers(subjectId, s.curriculum.subjectId));
  return (
    <View style={{ gap: spacing.xxl }}>
      {chapters.length ? (
        <View>
          <SectionHeader title="Chapitres" />
          <View style={styles.timeline}>
            <View style={[styles.rail, { backgroundColor: subject.tintSoft }]} />
            {chapters.map((c, i) => (
              <Animated.View key={c.id} entering={reduced ? undefined : FadeInDown.duration(motion.duration.slow).delay(i * motion.stagger)}>
                <ChapterRow chapter={c} index={i} tint={subject.tint} tintSoft={subject.tintSoft} />
              </Animated.View>
            ))}
          </View>
          <AppText variant="caption" color="textMuted" style={{ marginTop: spacing.sm }}>Plan indicatif, en attente des programmes officiels validés.</AppText>
        </View>
      ) : (
        <EmptyState icon="construct-outline" title="Contenus en préparation" description={`Les leçons de ${subject.name.toLowerCase()} sont en cours de rédaction.`} />
      )}
      {sims.length ? (
        <View style={{ gap: spacing.md }}>
          <SectionHeader title="MHÉVORA LAB" />
          {sims.map((sim) => (
            <PressableScale key={sim.id} onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id } })} accessibilityLabel={sim.title}>
              <View style={styles.labCard}>
                <IconBadge name={sim.icon} color={colors.accentDark} background={palette.white} size={44} />
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyStrong">{sim.title}</AppText>
                  <AppText variant="caption" color="textSecondary">{sim.curriculum.notion}</AppText>
                </View>
                <Ionicons name="arrow-forward-circle" size={26} color={colors.accent} />
              </View>
            </PressableScale>
          ))}
        </View>
      ) : null}
      <LibrarySection title={`Bibliothèque · ${subject.shortName}`} filter={{ classLevel: mockStudent.classLevel, series: mockStudent.series, subject: subjectId }} />
    </View>
  );
}

function ExamsTab({ subjectId, items, onImport }: { subjectId: SubjectId; items: ReturnType<typeof useActivities>; onImport: () => void }) {
  return (
    <View style={{ gap: spacing.lg }}>
      <Card variant="muted" style={{ gap: spacing.sm }}>
        <AppText variant="bodyStrong">Importer une épreuve</AppText>
        <AppText variant="caption" color="textSecondary">PDF ou photos d’une épreuve, d’un devoir ou d’un corrigé : MHÉVORA la lit, reconnaît la séquence et le type d’évaluation, et la range ici. Tu pourras ensuite noter ton résultat et ta progression après correction.</AppText>
        <Button label="Importer dans « Poser une question »" icon="cloud-upload-outline" variant="secondary" onPress={onImport} />
      </Card>
      <History title="Mes épreuves et documents" items={items} empty={`Aucune épreuve de ${SUBJECTS[subjectId].name.toLowerCase()} importée.`} />
      <LibrarySection title="Épreuves de la bibliothèque" filter={{ classLevel: mockStudent.classLevel, series: mockStudent.series, subject: subjectId }} />
    </View>
  );
}

function PracticeTab({ subjectId, resumable }: { subjectId: SubjectId; resumable: ReturnType<typeof useActivities> }) {
  const { quizzes, decks } = practiceFor(subjectId);
  const sims = listSimulations().filter((s) => subjectCovers(subjectId, s.curriculum.subjectId) && s.modes.includes('practice'));
  const open = (id: string, resume?: string) => router.push({ pathname: '/entrainement/[id]', params: resume ? { id, resume } : { id } });
  return (
    <View style={{ gap: spacing.lg }}>
      {resumable.length ? <History title="À reprendre" items={resumable} /> : null}
      <SectionHeader title="Questionnaires" />
      {quizzes.length ? quizzes.map((q) => <PracticeCard key={q.id} icon="help-circle-outline" title={q.title} detail={`${q.questions.length} questions · évalué`} onPress={() => open(q.id)} />) : <AppText variant="caption" color="textSecondary">Questionnaires en préparation pour cette matière.</AppText>}
      {decks.length ? (
        <>
          <SectionHeader title="Flashcards" />
          {decks.map((d) => <PracticeCard key={d.id} icon="albums-outline" title={d.title} detail={`${d.cards.length} cartes · auto-évaluation`} onPress={() => open(d.id)} />)}
        </>
      ) : null}
      {sims.length ? (
        <>
          <SectionHeader title="Simulations évaluées" />
          {sims.map((s) => <PracticeCard key={s.id} icon="flask-outline" title={s.title} detail="MHÉVORA LAB · mode pratique" onPress={() => router.push({ pathname: '/lab/[id]', params: { id: s.id, mode: 'practice' } })} />)}
        </>
      ) : null}
    </View>
  );
}

function PracticeCard({ icon, title, detail, onPress }: { icon: keyof typeof Ionicons.glyphMap; title: string; detail: string; onPress: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityLabel={title}>
      <Card style={styles.practice}>
        <IconBadge name={icon} color={colors.primaryDark} background={colors.primarySoft} size={40} />
        <View style={{ flex: 1 }}>
          <AppText variant="bodyStrong">{title}</AppText>
          <AppText variant="caption" color="textSecondary">{detail}</AppText>
        </View>
        <Ionicons name="play-circle" size={26} color={colors.primary} />
      </Card>
    </PressableScale>
  );
}

export function History({ title, items, empty }: { title: string; items: ReturnType<typeof useActivities>; empty?: string }) {
  if (!items.length && !empty) return null;
  return (
    <View style={{ gap: spacing.sm }}>
      <SectionHeader title={title} />
      <Card style={{ gap: spacing.xs }}>
        {items.length ? items.map((a) => <ActivityRow key={a.id} activity={a} showSubject={false} />) : <AppText variant="caption" color="textSecondary">{empty}</AppText>}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  hero: { marginTop: spacing.md, borderRadius: radius.xl, padding: spacing.xl, flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  section: { marginTop: spacing.xl },
  timeline: { gap: spacing.md },
  rail: { position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, borderRadius: 1 },
  labCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: palette.orange50, borderWidth: 1, borderColor: palette.orange100 },
  practice: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
