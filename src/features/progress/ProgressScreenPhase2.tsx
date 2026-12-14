import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Em, ERow, ESection, EText, FactStrip, MoreToggle, PrimaryPill } from '@/components/editorial';
import { SUBJECTS } from '@/constants/curriculum';
import { Reveal, ScrollReveal } from '@/motion';
import { useProgress } from '@/services/progressService';
import { editorial, ink, palette } from '@/theme';
import { activityCountText, attemptKey } from '@/tracking/attempts';
import { MIN_EVALUATIONS_FOR_RATE, type Stats } from '@/tracking/stats';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import { durationLabel } from '@/utils/format';
import { CompetencySection, DetailDisclosures, EditorialScroll, JournalTeaser, Pad, PAD, RegularitySection } from './blocks';
import { progressHeadline, type HeadlineAction } from './headline';
import { currentStreak, minutesThisWeek } from './model';

/**
 * ANCIENNE page Progression (Phase 2), conservée sans être affichée (remplacée par ProgressScreen simplifiée).
 * Progression (Phase 2) : un titre contextuel choisi d'après la situation réelle de l'élève,
 * quelques chiffres secondaires, puis des listes. Le détail (chapitres, notions, aide) s'ouvre à la demande.
 * Tout l'historique se trouve dans « Mon journal », un écran dédié.
 */
export function ProgressScreenPhase2() {
  const { stats, today } = useProgress();
  const insets = useSafeAreaInsets();
  const headline = progressHeadline(stats, today, (id) => SUBJECTS[id].shortName);
  const week = minutesThisWeek(stats.days, today);
  const streak = currentStreak(stats.days, today);
  const rate = stats.goodAnswers.rate;
  const date = today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <EditorialScroll>
      <LinearGradient colors={[palette.sky50, palette.sky50, ink.paper]} locations={[0, 0.55, 1]} style={{ paddingTop: insets.top + 18, paddingBottom: 8 }}>
        <Pad>
          <Reveal index={0}>
            <EText variant="overline">Progression · {date}</EText>
            <Text style={[editorial.display, { marginTop: 14 }]} accessibilityRole="header">
              {headline.title.before}<Em>{headline.title.em}</Em>{headline.title.after}
            </Text>
            <EText variant="lead" style={{ marginTop: 14 }}>{headline.body}</EText>
            {headline.action ? <PrimaryPill label={headline.action.label} onPress={() => go(headline.action!.target)} /> : null}
          </Reveal>
        </Pad>
        {stats.activities ? (
          <Reveal index={1}>
            <FactStrip
              style={{ marginTop: 34, marginHorizontal: PAD }}
              items={[
                { value: `${Math.round(week)}`, unit: 'min', label: 'cette semaine' },
                { value: `${streak}`, unit: streak > 1 ? 'jours' : 'jour', label: 'd’affilée' },
                rate === null
                  ? { value: '—', label: `bonnes réponses : ${stats.goodAnswers.total}/${MIN_EVALUATIONS_FOR_RATE} évaluations` }
                  : { value: `${Math.round(rate * 100)}`, unit: '%', label: 'de bonnes réponses' },
              ]}
            />
            <EText variant="meta" style={{ marginTop: 12, marginHorizontal: PAD }}>{activityCountText(stats.distinct, stats.activities)} · {durationLabel(stats.minutes)} au total</EText>
          </Reveal>
        ) : null}
      </LinearGradient>

      {stats.pendingClassification.length ? (
        <Pad>
          <ESection title="À ranger dans une matière" intro="MHÉVORA n’a pas pu identifier la matière avec certitude : confirme-la pour que ces activités comptent dans une matière.">
            {stats.pendingClassification.map((a, i) => (
              <ERow key={a.id} title={a.title} dot={palette.orange600} meta={`${ACTIVITY_KIND_LABEL[a.kind]} · matière à confirmer`} onPress={() => openActivity(a)} last={i === stats.pendingClassification.length - 1} />
            ))}
          </ESection>
        </Pad>
      ) : null}

      {stats.resumable.length ? <Resume stats={stats} /> : null}

      {stats.activities ? (
        <ScrollReveal>
          <Pad><CompetencySection stats={stats} showSubject /></Pad>
        </ScrollReveal>
      ) : null}

      <ScrollReveal>
        <Pad><BySubject stats={stats} /></Pad>
      </ScrollReveal>

      <ScrollReveal>
        <Pad><RegularitySection days={stats.days} today={today} /></Pad>
      </ScrollReveal>

      {stats.activities ? <JournalTeaser /> : null}

      <Pad style={{ marginTop: 36 }}>
        <DetailDisclosures stats={stats} showSubject />
      </Pad>
    </EditorialScroll>
  );
}

function go(t: HeadlineAction) {
  if (t.type === 'learn') router.push('/apprendre');
  else if (t.type === 'subject') router.push({ pathname: '/matiere/[id]', params: { id: t.subjectId, tab: t.tab } });
  else router.push({ pathname: '/activite/[id]', params: { id: t.activityId } });
}

const openActivity = (a: Activity) => router.push({ pathname: '/activite/[id]', params: { id: a.id } });

function Resume({ stats }: { stats: Stats }) {
  const [all, setAll] = useState(false);
  const list = all ? stats.resumable : stats.resumable.slice(0, 3);
  return (
    <Pad>
      <ESection title="À reprendre" action={stats.resumable.length > 3 ? (all ? 'Réduire' : `Tout voir (${stats.resumable.length})`) : undefined} onAction={() => setAll((x) => !x)}>
        {list.map((a, i) => {
          const n = stats.attemptsByKey[attemptKey(a)] ?? 1;
          const s = a.subjectId ? SUBJECTS[a.subjectId] : null;
          return (
            <ERow
              key={a.id}
              title={a.title}
              dot={s?.tint ?? palette.orange600}
              meta={[s?.shortName ?? 'Matière à confirmer', ACTIVITY_KIND_LABEL[a.kind].toLowerCase(), n > 1 ? `${n} tentatives` : 'commencé'].join(' · ')}
              onPress={() => openActivity(a)}
              last={i === list.length - 1}
            />
          );
        })}
      </ESection>
    </Pad>
  );
}

function BySubject({ stats }: { stats: Stats }) {
  const [more, setMore] = useState(false);
  const worked = stats.bySubject.filter((s) => s.activities);
  const rest = stats.bySubject.filter((s) => !s.activities);
  const VISIBLE = 5;
  const head = worked.slice(0, VISIBLE);
  const hidden = [...worked.slice(VISIBLE), ...rest];
  const names = hidden.map((s) => SUBJECTS[s.subjectId].shortName);
  const closed = names.length > 3 ? `${names.slice(0, 3).join(', ')} et ${names.length - 3 > 1 ? `${names.length - 3} autres` : 'une autre'}` : names.join(', ');
  const row = (s: Stats['bySubject'][number], last: boolean) => {
    const sub = SUBJECTS[s.subjectId];
    const meta = s.activities
      ? [activityCountText(s.distinct, s.activities, true), durationLabel(s.minutes), s.goodAnswers.rate === null ? 'pas encore assez d’évaluations' : null].filter(Boolean).join(' · ')
      : 'pas encore travaillé';
    return (
      <ERow
        key={s.subjectId}
        title={sub.shortName}
        dot={s.activities ? sub.tint : palette.beige400}
        meta={meta}
        chevron={false}
        last={last}
        onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: s.subjectId, tab: 'progression' } })}
        accessibilityLabel={`Bilan de ${sub.name}`}
        end={s.goodAnswers.rate !== null ? <Text style={[editorial.figure, { fontSize: 24, lineHeight: 28, color: sub.tint }]}>{Math.round(s.goodAnswers.rate * 100)} %</Text> : undefined}
      />
    );
  };
  return (
    <ESection title="Par matière" intro={`Bonnes réponses, affichées à partir de ${MIN_EVALUATIONS_FOR_RATE} évaluations.`}>
      {head.map((s, i) => row(s, i === head.length - 1 && (!more || !hidden.length)))}
      {more ? hidden.map((s, i) => row(s, i === hidden.length - 1)) : null}
      {hidden.length ? <MoreToggle open={more} onToggle={() => setMore((m) => !m)} closed={closed} /> : null}
      {stats.unclassified.activities ? (
        <EText variant="small" style={{ marginTop: 10 }}>
          + {activityCountText(stats.unclassified.distinct, stats.unclassified.activities)} à ranger ({durationLabel(stats.unclassified.minutes)}), comptée{stats.unclassified.activities > 1 ? 's' : ''} dans le total.
        </EText>
      ) : null}
    </ESection>
  );
}

