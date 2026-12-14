import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText, FactStrip } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { findChapter } from '@/content/programme';
import { Reveal, ScrollReveal } from '@/motion';
import { editorial, ink, palette } from '@/theme';
import { activityCountText, groupAttempts } from '@/tracking/attempts';
import { MIN_EVALUATIONS_FOR_RATE, minutesOf } from '@/tracking/stats';
import { useProgress } from '@/services/progressService';
import { useActivities } from '@/tracking/store';
import { ACTIVITY_KIND_LABEL, type ActivityKind } from '@/tracking/types';
import type { SubjectId } from '@/types/education';
import { durationLabel } from '@/utils/format';
import { BackLink, DetailDisclosures, EditorialScroll, Pad, PAD } from './blocks';
import { currentStreak, minutesThisWeek } from './model';
import { journalActivities, journalDays, journalKinds, type JournalEntry } from './journal';

/** Noms des filtres (au pluriel). */
const FILTER_LABEL: Record<ActivityKind, string> = {
  quiz: 'Questionnaires', flashcards: 'Flashcards', exercise: 'Exercices', question: 'Questions', lab: 'LAB',
  lesson: 'Cours', correction: 'Corrections', document: 'Documents',
};

/**
 * Mon journal : tout le travail suivi, jour par jour, avec chaque tentative.
 * Ouvert depuis Progression (toutes les matières) ou depuis le Bilan d'une matière (`subjectId`).
 */
export function JournalScreen({ subjectId }: { subjectId?: SubjectId }) {
  const all = useActivities();
  const insets = useSafeAreaInsets();
  const [kind, setKind] = useState<ActivityKind | null>(null);
  const today = useMemo(() => new Date(), [all]);
  const list = useMemo(() => journalActivities(all, subjectId), [all, subjectId]);
  const kinds = journalKinds(list);
  const days = useMemo(() => journalDays(list, today, kind ?? undefined), [list, today, kind]);
  const subject = subjectId ? SUBJECTS[subjectId] : null;
  const distinct = useMemo(() => groupAttempts(list).length, [list]);
  const minutes = list.reduce((m, a) => m + minutesOf(a), 0);

  return (
    <EditorialScroll noTabBar>
      <Pad style={{ paddingTop: insets.top + 6 }}>
        <BackLink label={subject ? subject.shortName : 'Progression'} fallback="/progression" />
        <Reveal index={0} style={{ marginTop: 22 }}>
          <EText variant="overline" tint={subject?.tint}>{subject ? `${subject.name}` : 'Progression'}</EText>
          <EText variant="display" style={{ fontSize: 36, lineHeight: 40, marginTop: 10 }} accessibilityRole="header">{subject ? `Journal de ${subject.shortName.toLowerCase()}` : 'Mon journal'}</EText>
          <EText variant="lead" style={{ marginTop: 10 }}>
            {list.length ? `${activityCountText(distinct, list.length)}, ${durationLabel(minutes)} de travail suivi.` : 'Ton journal est vide pour l’instant : chaque questionnaire, série de flashcards, question ou simulation y apparaîtra, jour par jour.'}
          </EText>
        </Reveal>
      </Pad>

      {/* Vue générale : les chiffres détaillés qui étaient en haut de l'ancienne page Progression. */}
      {!subjectId && list.length ? <Figures /> : null}

      {kinds.length > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {[null, ...kinds].map((k) => {
            const on = k === kind;
            const label = k ? FILTER_LABEL[k] : 'Tout';
            return (
              <PressableScale key={label} onPress={() => setKind(k)} accessibilityLabel={`Filtre : ${label}`} accessibilityState={{ selected: on }} style={[styles.filter, on && styles.filterOn]}>
                <Text style={[styles.filterText, on && { color: palette.white }]}>{label}</Text>
              </PressableScale>
            );
          })}
        </ScrollView>
      ) : null}

      {days.map((d, di) => (
        <ScrollReveal key={d.date}>
          <Pad style={{ marginTop: di === 0 ? 30 : 34 }}>
            <Text style={editorial.day} accessibilityRole="header">
              {d.label.charAt(0).toUpperCase() + d.label.slice(1)}
              <Text style={styles.dayCount}>{`   ${d.entries.length} ${d.entries.length > 1 ? 'activités' : 'activité'}`}</Text>
            </Text>
            <View style={{ marginTop: 8 }}>
              {d.entries.map((e, i) => <Entry key={e.activity.id} e={e} showSubject={!subjectId} last={i === d.entries.length - 1} />)}
            </View>
          </Pad>
        </ScrollReveal>
      ))}

      {!subjectId && list.length ? <Details /> : null}
    </EditorialScroll>
  );
}

/** Minutes de la semaine, jours d'affilée, bonnes réponses (toutes matières). */
function Figures() {
  const { stats, today } = useProgress();
  const week = minutesThisWeek(stats.days, today);
  const streak = currentStreak(stats.days, today);
  const rate = stats.goodAnswers.rate;
  return (
    <FactStrip
      style={{ marginTop: 26, marginHorizontal: PAD }}
      items={[
        { value: `${Math.round(week)}`, unit: 'min', label: 'cette semaine' },
        { value: `${streak}`, unit: streak > 1 ? 'jours' : 'jour', label: 'd’affilée' },
        rate === null
          ? { value: '—', label: `bonnes réponses : ${stats.goodAnswers.total}/${MIN_EVALUATIONS_FOR_RATE} évaluations` }
          : { value: `${Math.round(rate * 100)}`, unit: '%', label: 'de bonnes réponses' },
      ]}
    />
  );
}

/** Chapitres, notions, erreurs et aide : à déplier, en fin de journal. */
function Details() {
  const { stats } = useProgress();
  return (
    <Pad style={{ marginTop: 44 }}>
      <DetailDisclosures stats={stats} showSubject />
    </Pad>
  );
}

function Entry({ e, showSubject, last }: { e: JournalEntry; showSubject: boolean; last: boolean }) {
  const a = e.activity;
  const s = a.subjectId ? SUBJECTS[a.subjectId] : null;
  const chapter = a.subjectId ? findChapter(a.subjectId, a.chapterId)?.title : null;
  const pending = a.classification.status === 'pending' && a.status === 'completed';
  const where = pending ? 'Matière à confirmer' : [showSubject && s?.shortName, chapter].filter(Boolean).join(' › ');
  const meta = [where, ACTIVITY_KIND_LABEL[a.kind].toLowerCase(), e.attempts > 1 ? `${e.attempts} tentatives` : null, e.attempts > 1 ? `${durationLabel(e.minutes)} au total` : durationLabel(e.minutes)].filter(Boolean).join(' · ');
  const time = new Date(e.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const open = a.status === 'paused' || a.status === 'in_progress';
  const score = a.status === 'completed' && a.result?.score !== undefined ? `Terminé · ${a.result.score} %` : a.status === 'completed' ? 'Terminé' : null;
  return (
    <PressableScale onPress={() => router.push({ pathname: '/activite/[id]', params: { id: a.id } })} accessibilityLabel={`${time}, ${a.title}, ${meta}`} pressedScale={0.99}>
      <View style={[styles.entry, last && { borderBottomWidth: 0 }]}>
        <EText variant="small" style={styles.time}>{time}</EText>
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle" style={{ fontSize: 15 }}>{a.title}</EText>
          <EText variant="meta" style={{ marginTop: 3 }}>{meta}</EText>
          {open ? <Tag label="À reprendre" bg={palette.orange50} fg={palette.orange600} /> : score ? <Tag label={score} bg="#E6F4EC" fg="#2C7A52" /> : null}
        </View>
      </View>
    </PressableScale>
  );
}

function Tag({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[editorial.small, { fontFamily: 'Inter_600SemiBold', fontSize: 11.5, color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  filters: { gap: 8, paddingHorizontal: 20, paddingTop: 22 },
  filter: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: palette.beige100 },
  filterOn: { backgroundColor: ink.text },
  filterText: { fontFamily: 'Inter_600SemiBold', fontSize: 13, lineHeight: 18, color: ink.body },
  dayCount: { fontFamily: 'Inter_500Medium', fontSize: 12.5, color: ink.meta },
  entry: { flexDirection: 'row', gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  time: { width: 46, paddingTop: 2, fontVariant: ['tabular-nums'] },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, marginTop: 7 },
});
