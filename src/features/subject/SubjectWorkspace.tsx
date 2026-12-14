import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText, ERow, PrimaryPill } from '@/components/editorial';
import { BackLink, EditorialScroll, PAD } from '@/features/progress/blocks';
import { subjectLead } from '@/features/progress/headline';
import { findChapter } from '@/content/programme';
import { ACTIVITY_KIND_LABEL } from '@/tracking/types';
import { SubjectBilan } from './SubjectBilan';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { AppText, Button, Card, EmptyState, IconBadge, PressableScale, SectionHeader } from '@/components/ui';
import { SUBJECTS, subjectCovers } from '@/constants/curriculum';
import { practiceFor } from '@/content/practice';
import { chaptersOf } from '@/content/programme';
import { ChapterRow, PlanNotice } from '@/features/learn/LearnScreen';
import { LibrarySection } from '@/features/library/LibrarySection';
import { listSimulations } from '@/lab';
import { Reveal, useReduceMotion } from '@/motion';
import { useStudentProfile } from '@/services/studentProfile';
import { colors, ink, motion, palette, radius, spacing } from '@/theme';
import { computeStats } from '@/tracking/stats';
import { useActivities } from '@/tracking/store';
import type { SubjectId } from '@/types/education';
import { durationLabel } from '@/utils/format';
import { attemptKey, groupAttempts } from '@/tracking/attempts';
import { ActivityRow } from './ActivityRow';
import { AskPanel } from './AskPanel';

export type WorkspaceTab = 'apprendre' | 'question' | 'epreuves' | 'entrainement' | 'progression';
// Identifiants inchangés (liens existants) ; libellés courts pour tenir sur 360 px sans être coupés.
const TABS: { id: WorkspaceTab; label: string; a11y: string }[] = [
  { id: 'apprendre', label: 'Cours', a11y: 'Cours et chapitres' },
  { id: 'question', label: 'Question', a11y: 'Poser une question' },
  { id: 'epreuves', label: 'Épreuves', a11y: 'Mes épreuves' },
  { id: 'entrainement', label: 'Exercices', a11y: 'S’entraîner : exercices' },
  { id: 'progression', label: 'Bilan', a11y: 'Bilan de la matière' },
];

/** Grand signe décoratif de chaque matière, en filigrane dans l'en-tête. */
const GLYPH: Record<SubjectId, string> = {
  maths: '∑', pct: 'λ', physique: 'λ', chimie: 'pH', ecm: '§', svt: 'ζ', informatique: '{ }',
  'langue-francaise': 'é', litterature: '¶', anglais: 'Aa', philosophie: 'φ', 'histoire-geo': '◎',
};
export const isWorkspaceTab = (t: unknown): t is WorkspaceTab => TABS.some((x) => x.id === t);

/** Espace de travail d'une matière : tout ce que l'élève y fait est rattaché à cette matière et suivi. */
export function SubjectWorkspace({ subjectId, initialTab = 'apprendre' }: { subjectId: SubjectId; initialTab?: WorkspaceTab }) {
  const subject = SUBJECTS[subjectId];
  const profile = useStudentProfile();
  const [tab, setTab] = useState<WorkspaceTab>(initialTab);
  const reduced = useReduceMotion();
  const insets = useSafeAreaInsets();
  const activities = useActivities();
  const today = useMemo(() => new Date(), [activities]);
  const stats = useMemo(() => computeStats(activities, { subjectId, today, weeks: 12 }), [activities, subjectId, today]);
  const mine = useMemo(() => activities.filter((a) => !a.deleted && a.subjectId === subjectId).sort((a, b) => b.updatedAt - a.updatedAt), [activities, subjectId]);

  return (
    <EditorialScroll noTabBar>
      <LinearGradient colors={[mix(subject.tintSoft), mix(subject.tintSoft, 0.55), ink.paper]} locations={[0, 0.6, 1]} style={[styles.head, { paddingTop: insets.top + 6 }]}>
        <Text style={[styles.glyph, { color: subject.tint }]} accessible={false} importantForAccessibility="no-hide-descendants">{GLYPH[subjectId]}</Text>
        <View style={{ paddingHorizontal: PAD }}>
          <BackLink label="Mes matières" fallback="/apprendre" />
          <Reveal index={0} style={{ marginTop: 18 }}>
            <EText variant="overline" tint={subject.tint === palette.sky600 ? palette.sky800 : subject.tint}>{profile.classLabel}</EText>
            <EText variant="displayLarge" style={{ marginTop: 8 }} accessibilityRole="header">{subject.name}</EText>
            <EText variant="lead" style={{ marginTop: 12 }}>{subjectLead(stats)}</EText>
          </Reveal>
        </View>
        <UnderlineTabs tabs={TABS} value={tab} onChange={setTab} tint={subject.tint} />
      </LinearGradient>

      <Animated.View key={tab} entering={reduced ? undefined : FadeIn.duration(motion.duration.base)} exiting={reduced ? undefined : FadeOut.duration(motion.duration.fast)} style={[styles.section, { paddingHorizontal: PAD }]}>
        {tab === 'apprendre' ? <LearnTab subjectId={subjectId} /> : null}
        {tab === 'question' ? (
          <View style={{ gap: spacing.lg }}>
            <AskPanel hint={subjectId} />
            <History title="Mes questions" items={mine.filter((a) => a.kind === 'question' && a.status === 'completed')} />
          </View>
        ) : null}
        {tab === 'epreuves' ? <ExamsTab subjectId={subjectId} onImport={() => setTab('question')} items={mine.filter((a) => a.kind === 'document' || a.kind === 'correction')} /> : null}
        {tab === 'entrainement' ? <PracticeTab subjectId={subjectId} resumable={stats.resumable} attemptsByKey={stats.attemptsByKey} attemptMinutesByKey={stats.attemptMinutesByKey} /> : null}
        {/* Bilan : remplace l'ancien panneau (StatsPanel, conservé dans le projet) ; l'historique complet est dans « Journal de … ». */}
        {tab === 'progression' ? <SubjectBilan subjectId={subjectId} stats={stats} /> : null}
      </Animated.View>
    </EditorialScroll>
  );
}

/** Mélange une couleur claire avec le blanc (en-tête plus lumineux que la teinte douce de la matière). */
function mix(hex: string, amount = 0.75): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(v + (255 - v) * (1 - amount));
  return `rgb(${ch((n >> 16) & 255)}, ${ch((n >> 8) & 255)}, ${ch(n & 255)})`;
}

/** Onglets soulignés : texte seul, trait de couleur sous l'onglet actif. Défilent si l'écran est très étroit. */
function UnderlineTabs({ tabs, value, onChange, tint }: { tabs: typeof TABS; value: WorkspaceTab; onChange: (t: WorkspaceTab) => void; tint: string }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsWrap} contentContainerStyle={styles.tabs} accessibilityRole="tablist">
      {tabs.map((t) => {
        const on = t.id === value;
        return (
          <PressableScale key={t.id} onPress={() => onChange(t.id)} accessibilityRole="tab" accessibilityLabel={t.a11y} accessibilityState={{ selected: on }} pressedScale={0.97} hitSlop={{ top: 8, bottom: 4 }}>
            <View style={[styles.tab, on && { borderBottomColor: tint }]}>
              <EText variant="tab" tint={on ? ink.text : undefined}>{t.label}</EText>
            </View>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}

function LearnTab({ subjectId }: { subjectId: SubjectId }) {
  const subject = SUBJECTS[subjectId];
  const profile = useStudentProfile();
  const reduced = useReduceMotion();
  const chapters = chaptersOf(subjectId);
  return (
    <View style={{ gap: spacing.xxl }}>
      {chapters.length ? (
        <View>
          <SectionHeader title="Chapitres" />
          <PlanNotice />
          <View style={styles.timeline}>
            <View style={[styles.rail, { backgroundColor: subject.tintSoft }]} />
            {chapters.map((c, i) => (
              <Animated.View key={c.id} entering={reduced ? undefined : FadeInDown.duration(motion.duration.slow).delay(i * motion.stagger)}>
                <ChapterRow subjectId={subjectId} chapter={c} index={i} tint={subject.tint} tintSoft={subject.tintSoft} />
              </Animated.View>
            ))}
          </View>
        </View>
      ) : (
        <EmptyState icon="construct-outline" title="Contenus en préparation" description={`Les leçons de ${subject.name.toLowerCase()} sont en cours de rédaction.`} />
      )}
      <LibrarySection title={`Bibliothèque · ${subject.shortName}`} filter={{ classLevel: profile.student.classLevel, series: profile.student.series, subject: subjectId }} />
    </View>
  );
}

function ExamsTab({ subjectId, items, onImport }: { subjectId: SubjectId; items: ReturnType<typeof useActivities>; onImport: () => void }) {
  const profile = useStudentProfile();
  return (
    <View style={{ gap: spacing.lg }}>
      <Card variant="muted" style={{ gap: spacing.sm }}>
        <AppText variant="bodyStrong">Importer une épreuve</AppText>
        <AppText variant="caption" color="textSecondary">PDF ou photos d’une épreuve, d’un devoir ou d’un corrigé : MHÉVORA la lit, reconnaît la séquence et le type d’évaluation, et la range ici. Tu pourras ensuite noter ton résultat et ta progression après correction.</AppText>
        <Button label="Importer dans « Poser une question »" icon="cloud-upload-outline" variant="secondary" onPress={onImport} />
      </Card>
      <History title="Mes épreuves et documents" items={items} empty={`Aucune épreuve de ${SUBJECTS[subjectId].name.toLowerCase()} importée.`} />
      <LibrarySection title="Épreuves de la bibliothèque" filter={{ classLevel: profile.student.classLevel, series: profile.student.series, subject: subjectId }} />
    </View>
  );
}

function PracticeTab({ subjectId, resumable, attemptsByKey, attemptMinutesByKey }: { subjectId: SubjectId; resumable: ReturnType<typeof useActivities>; attemptsByKey: Record<string, number>; attemptMinutesByKey: Record<string, number> }) {
  const { quizzes, decks } = practiceFor(subjectId);
  const sims = listSimulations().filter((s) => subjectCovers(subjectId, s.curriculum.subjectId) && s.modes.includes('practice'));
  const open = (id: string, resume?: string) => router.push({ pathname: '/entrainement/[id]', params: resume ? { id, resume } : { id } });
  const chapter = (id: string) => findChapter(subjectId, id)?.title;
  const [first, ...others] = resumable;
  return (
    <View>
      {first ? (
        <View style={styles.resume}>
          <EText variant="overline" tint={palette.orange600}>À reprendre</EText>
          <EText variant="rowTitle" style={{ fontSize: 16, lineHeight: 22, marginTop: 8 }}>{first.title}</EText>
          <EText variant="meta" style={{ marginTop: 4 }}>
            {[ACTIVITY_KIND_LABEL[first.kind], findChapter(subjectId, first.chapterId)?.title, (attemptsByKey[attemptKey(first)] ?? 1) > 1 ? `${attemptsByKey[attemptKey(first)]} tentatives, ${durationLabel(attemptMinutesByKey[attemptKey(first)] ?? 0)} au total` : durationLabel(attemptMinutesByKey[attemptKey(first)] ?? 0)].filter(Boolean).join(' · ')}
          </EText>
          <PrimaryPill label="Reprendre" tint={palette.sky600} onPress={() => router.push({ pathname: '/activite/[id]', params: { id: first.id } })} />
        </View>
      ) : null}
      {others.length ? (
        <View style={styles.also}>
          <EText variant="meta">Aussi en cours :</EText>
          {others.map((a) => (
            <PressableScale key={a.id} onPress={() => router.push({ pathname: '/activite/[id]', params: { id: a.id } })} accessibilityLabel={`Reprendre ${a.title}`} hitSlop={6}>
              <EText variant="meta" tint={palette.sky600} style={{ fontFamily: 'Inter_600SemiBold' }}>{a.title} ({ACTIVITY_KIND_LABEL[a.kind].toLowerCase()})</EText>
            </PressableScale>
          ))}
        </View>
      ) : null}

      <EText variant="overline" tint={ink.meta} style={styles.kind}>Questionnaires évalués</EText>
      {quizzes.length ? quizzes.map((q, i) => (
        <ERow key={q.id} title={q.title} meta={[chapter(q.chapterId), `${q.questions.length} questions`].filter(Boolean).join(' · ')} onPress={() => open(q.id)} chevron={false} end={<Play />} last={i === quizzes.length - 1} />
      )) : <EText variant="meta" style={{ marginTop: 8 }}>Questionnaires en préparation pour cette matière.</EText>}

      {decks.length ? (
        <>
          <EText variant="overline" tint={ink.meta} style={styles.kind}>Flashcards · auto-évaluation</EText>
          {decks.map((d, i) => (
            <ERow key={d.id} title={d.title} meta={[chapter(d.chapterId), `${d.cards.length} cartes`].filter(Boolean).join(' · ')} onPress={() => open(d.id)} chevron={false} end={<Play />} last={i === decks.length - 1} />
          ))}
        </>
      ) : null}

      {sims.length ? (
        <>
          <EText variant="overline" tint={ink.meta} style={styles.kind}>Simulations évaluées · LAB</EText>
          {sims.map((sim, i) => (
            <ERow key={sim.id} title={sim.title} meta={`${sim.curriculum.chapter} · mode pratique`} onPress={() => router.push({ pathname: '/lab/[id]', params: { id: sim.id, mode: 'practice' } })} chevron={false} end={<Play />} last={i === sims.length - 1} />
          ))}
        </>
      ) : null}
    </View>
  );
}

function Play() {
  return (
    <View style={styles.play}>
      <Ionicons name="play" size={13} color={palette.sky800} style={{ marginLeft: 2 }} />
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

/**
 * Liste d'activités. `grouped` : les tentatives d'une même activité (même contenu) forment une seule ligne,
 * avec leur nombre de tentatives ; `attemptsByKey` : liste déjà regroupée (ex. `stats.resumable`), on y lit le nombre de tentatives ;
 * `limit` s'applique aux lignes affichées.
 */
export function History({ title, items, empty, grouped = false, limit, attemptsByKey, attemptMinutesByKey }: { title: string; items: ReturnType<typeof useActivities>; empty?: string; grouped?: boolean; limit?: number; attemptsByKey?: Record<string, number>; attemptMinutesByKey?: Record<string, number> }) {
  if (!items.length && !empty) return null;
  const rows = (grouped ? groupAttempts(items) : items.map((latest) => ({ latest, attempts: attemptsByKey?.[attemptKey(latest)] ?? 1, minutes: attemptMinutesByKey?.[attemptKey(latest)] }))).slice(0, limit);
  return (
    <View style={{ gap: spacing.sm }}>
      <SectionHeader title={title} />
      <Card style={{ gap: spacing.xs }}>
        {rows.length ? rows.map((g) => <ActivityRow key={g.latest.id} activity={g.latest} showSubject={false} attempts={g.attempts} totalMinutes={g.minutes} />) : <AppText variant="caption" color="textSecondary">{empty}</AppText>}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { overflow: 'hidden', paddingBottom: 2 },
  glyph: { position: 'absolute', right: -14, top: 60, fontFamily: 'Fraunces_500Medium_Italic', fontSize: 150, lineHeight: 170, opacity: 0.09 },
  tabsWrap: { marginTop: 28, flexGrow: 0 },
  tabs: { flexGrow: 1, justifyContent: 'space-between', gap: 14, marginHorizontal: PAD, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  tab: { paddingBottom: 12, borderBottomWidth: 2.5, borderBottomColor: 'transparent', marginBottom: -StyleSheet.hairlineWidth },
  resume: { marginTop: 22, padding: 18, paddingBottom: 16, borderRadius: 20, backgroundColor: palette.white, shadowColor: palette.ink900, shadowOpacity: 0.06, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 2 },
  also: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6, rowGap: 2, marginTop: 12 },
  kind: { marginTop: 30, marginBottom: 2, color: palette.ink500, letterSpacing: 1.1 },
  play: { width: 34, height: 34, borderRadius: 17, backgroundColor: palette.sky100, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  back: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  hero: { marginTop: spacing.md, borderRadius: radius.xl, padding: spacing.xl, flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  section: { marginTop: spacing.xl },
  timeline: { gap: spacing.md },
  rail: { position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, borderRadius: 1 },
  practice: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
