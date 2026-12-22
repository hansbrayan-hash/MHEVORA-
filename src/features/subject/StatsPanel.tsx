import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { MasteryLine } from '@/components/charts/MasteryLine';
import { WeekBars } from '@/components/charts/WeekBars';
import { AppText, Card, ProgressBar, SectionHeader } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { lastDays } from '@/features/progress/model';
import { AnimatedNumber, Reveal, ScrollReveal, usePreferences } from '@/motion';
import { masteryHistory } from '@/services/progressService';
import { MathTexteCourt } from '@/math/MathView';
import { colors, palette, radius, spacing, typography } from '@/theme';
import { libelleAffiche } from '@/tracking/objectives';
import type { CompetencyState } from '@/tracking/competencies';
import { NOTION_STATUS_LABEL, type NotionState, type NotionStatus } from '@/tracking/notions';
import { MIN_EVALUATIONS_FOR_RATE, type Stats } from '@/tracking/stats';
import { ACTIVITY_KIND_LABEL, type ActivityKind } from '@/tracking/types';
import type { SubjectId } from '@/types/education';
import { activityCountText } from '@/tracking/attempts';
import { durationLabel } from '@/utils/format';

/** Ordre d'affichage du dossier : d'abord ce qui est confirmé, puis ce qui demande de l'attention. */
const NOTION_ORDER: NotionStatus[] = ['mastered', 'difficulty', 'practiced', 'studied', 'discovered'];
const NOTION_HELP: Record<NotionStatus, string> = {
  mastered: 'Réussie seule, plusieurs fois, dans des situations différentes.',
  difficulty: 'Plusieurs essais encore fragiles : à reprendre calmement.',
  practiced: 'Déjà mise en œuvre dans un exercice, un questionnaire ou une simulation.',
  studied: 'Vue dans un cours ou une démonstration, pas encore évaluée.',
  discovered: 'Rencontrée dans une question ou un document.',
};
const NOTION_TONE: Record<NotionStatus, { bg: string; fg: string; icon: keyof typeof Ionicons.glyphMap }> = {
  mastered: { bg: colors.successSoft, fg: colors.success, icon: 'checkmark-circle' },
  difficulty: { bg: palette.orange100, fg: palette.orange600, icon: 'alert-circle' },
  practiced: { bg: colors.primarySoft, fg: colors.primaryDark, icon: 'create-outline' },
  studied: { bg: colors.surfaceMuted, fg: colors.textSecondary, icon: 'book-outline' },
  discovered: { bg: colors.surfaceMuted, fg: colors.textMuted, icon: 'eye-outline' },
};

/**
 * Statistiques pédagogiques (une matière ou toutes) : temps, activités, chapitres, notions,
 * erreurs récurrentes, compétences en cours / confirmées, évolution. Même calcul partout (tracking/stats).
 */
export function StatsPanel({ stats, subjectId, today }: { stats: Stats; subjectId?: SubjectId; today: Date }) {
  const prefs = usePreferences();
  const tint = subjectId ? SUBJECTS[subjectId].tint : colors.primary;
  const tintSoft = subjectId ? SUBJECTS[subjectId].tintSoft : colors.primarySoft;
  const history = masteryHistory(stats);
  const kinds = Object.entries(stats.distinctByKind) as [ActivityKind, number][];

  if (!stats.activities) {
    return (
      <Card variant="outline" style={styles.empty}>
        <Ionicons name="sparkles-outline" size={22} color={tint} />
        <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>
          Aucune activité pour l’instant. Chaque question, document, cours, exercice ou simulation apparaîtra ici. Une compétence non travaillée n’est jamais comptée comme un échec.
        </AppText>
      </Card>
    );
  }

  return (
    <View style={{ gap: spacing.xxl }}>
      <Reveal index={0}>
        <Card style={styles.kpis}>
          <Kpi label="temps de travail" tint={tint}>
            <AnimatedNumber value={stats.minutes} format="minutes" variant="subtitle" />
          </Kpi>
          {/* Le nombre de tentatives est affiché dans l'en-tête et sous « Activités réalisées » (colonne trop étroite ici). */}
          <Kpi label={stats.activities > stats.distinct ? 'activités différentes' : stats.distinct > 1 ? 'activités' : 'activité'} tint={tint}>
            <AnimatedNumber value={stats.distinct} variant="subtitle" />
          </Kpi>
          <Kpi label="notions maîtrisées" tint={tint}>
            <AnimatedNumber value={stats.notionStates.filter((n) => n.status === 'mastered').length} variant="subtitle" />
          </Kpi>
          <Kpi label="compétences maîtrisées" tint={tint}>
            <AnimatedNumber value={stats.confirmed.length} variant="subtitle" />
          </Kpi>
        </Card>
      </Reveal>

      <Reveal index={1}>
        <SectionHeader title="7 derniers jours" />
        <Card>
          <WeekBars days={lastDays(stats.days, today, 7)} dailyGoal={Math.round(prefs.weeklyGoalMinutes / 7)} />
        </Card>
      </Reveal>

      <ScrollReveal>
        <SectionHeader title="Activités réalisées" />
        <Card style={styles.wrap}>
          {kinds.map(([k, n]) => (
            <View key={k} style={[styles.kind, { backgroundColor: tintSoft }]}>
              <AppText variant="bodyStrong" tint={tint}>{n}</AppText>
              <AppText variant="caption" color="textSecondary">{ACTIVITY_KIND_LABEL[k]}</AppText>
              {(stats.byKind[k] ?? 0) > n ? <AppText variant="caption" color="textMuted">{stats.byKind[k]} tentatives</AppText> : null}
            </View>
          ))}
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <SectionHeader title="Évolution sur 6 mois" />
        <Card>
          <MonthBars months={stats.months} tint={tint} tintSoft={tintSoft} />
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <SectionHeader title="Évolution des bonnes réponses" />
        <Card>
          {history.length >= 1 ? (
            <MasteryLine history={history} tint={tint} />
          ) : (
            <AppText variant="caption" color="textSecondary">La courbe apparaîtra dès qu’une semaine comptera au moins {MIN_EVALUATIONS_FOR_RATE} évaluations (quiz, exercice ou simulation). Elle montre un taux de bonnes réponses, pas une preuve de maîtrise.</AppText>
          )}
          {stats.corrections.length ? (
            <View style={{ gap: spacing.xs, marginTop: spacing.md }}>
              <AppText variant="caption" style={{ fontWeight: '700' }}>Après correction</AppText>
              {stats.corrections.map((c) => (
                <AppText key={c.activityId} variant="caption" color="textSecondary">
                  {c.title} : {c.before ?? '?'} % → {c.after ?? '?'} %
                </AppText>
              ))}
            </View>
          ) : null}
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <SectionHeader title="Compétences" />
        <Card style={{ gap: spacing.md }}>
          <AppText variant="overline" tint={colors.success}>Maîtrisées · {stats.confirmed.length}</AppText>
          {stats.confirmed.map((c) => (
            <CompetencyRow key={c.id} c={c} />
          ))}
          <View style={styles.divider} />
          <AppText variant="overline" color="primaryDark">En cours de validation · {stats.inProgress.length}</AppText>
          {stats.inProgress.map((c, i) => (
            <CompetencyRow key={c.id} c={c} index={i} />
          ))}
          <AppText variant="caption" color="textMuted">
            Une compétence est maîtrisée après 3 réussites autonomes, dans au moins 2 situations différentes et sur 2 jours, la dernière évaluation étant réussie. Poser une question ou lire un cours ne suffit pas.
          </AppText>
        </Card>
      </ScrollReveal>

      {stats.recurringErrors.length ? (
        <ScrollReveal>
          <SectionHeader title="Erreurs récurrentes" />
          <Card style={{ gap: spacing.md }}>
            {stats.recurringErrors.slice(0, 6).map((e) => (
              <View key={e.code} style={styles.row}>
                <Ionicons name={e.resolved ? 'checkmark-circle' : 'alert-circle'} size={18} color={e.resolved ? colors.success : palette.orange600} />
                <MathTexteCourt t={libelleAffiche(e.code, e.label)} style={[typography.caption, { flex: 1, color: colors.text }]} />
                <AppText variant="caption" color="textSecondary">{e.count}×{e.resolved ? ' · corrigée depuis' : ''}</AppText>
              </View>
            ))}
          </Card>
        </ScrollReveal>
      ) : null}

      {stats.chapters.length ? (
        <ScrollReveal>
          <SectionHeader title="Chapitres étudiés" />
          <Card style={{ gap: spacing.md }}>
            {stats.chapters.slice(0, 8).map((c, i) => (
              <View key={`${c.subjectId}/${c.chapterId}`} style={{ gap: spacing.xs }}>
                <AppText variant="caption" style={{ fontWeight: '600' }}>{subjectId ? c.title : `${SUBJECTS[c.subjectId].shortName} › ${c.title}`}</AppText>
                <AppText variant="caption" color="textSecondary">{activityCountText(c.distinct, c.activities, true)} · {durationLabel(c.minutes)}</AppText>
                <ProgressBar value={c.minutes / Math.max(1, stats.chapters[0].minutes)} color={SUBJECTS[c.subjectId].tint} trackColor={SUBJECTS[c.subjectId].tintSoft} height={6} delay={i * 60} />
              </View>
            ))}
          </Card>
        </ScrollReveal>
      ) : null}

      <ScrollReveal>
        <SectionHeader title="Dossier : mes notions" />
        <Card style={{ gap: spacing.md }}>
          {stats.notionStates.length ? (
            NOTION_ORDER.map((status) => {
              const list = stats.notionStates.filter((n) => n.status === status);
              if (!list.length) return null;
              return <NotionGroup key={status} status={status} list={list} showSubject={!subjectId} />;
            })
          ) : (
            <AppText variant="caption" color="textSecondary">
              Les notions apparaîtront dès qu’une activité sera reliée à un chapitre. Rien n’est compté tant que tu ne l’as pas travaillé.
            </AppText>
          )}
          <AppText variant="caption" color="textMuted">
            Une question ou la lecture d’un cours fait découvrir ou étudier une notion, sans la valider. Elle est maîtrisée après plusieurs réussites autonomes dans des situations différentes.
          </AppText>
        </Card>
      </ScrollReveal>
    </View>
  );
}

function NotionGroup({ status, list, showSubject }: { status: NotionStatus; list: NotionState[]; showSubject: boolean }) {
  const tone = NOTION_TONE[status];
  return (
    <View style={{ gap: spacing.xs }}>
      <View style={styles.row}>
        <Ionicons name={tone.icon} size={16} color={tone.fg} />
        <AppText variant="overline" tint={tone.fg}>{NOTION_STATUS_LABEL[status]} · {list.length}</AppText>
      </View>
      <AppText variant="caption" color="textMuted">{NOTION_HELP[status]}</AppText>
      <View style={styles.wrap}>
        {list.slice(0, 12).map((n) => (
          <View key={n.key} style={[styles.notion, { backgroundColor: tone.bg }]}>
            <AppText variant="caption" tint={tone.fg} style={{ fontWeight: '700' }}>
              {showSubject ? `${SUBJECTS[n.subjectId].shortName} · ` : ''}{n.label}
              {n.attempts ? ` · ${n.successes}/${n.attempts}` : ''}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function MonthBars({ months, tint, tintSoft }: { months: Stats['months']; tint: string; tintSoft: string }) {
  const max = Math.max(1, ...months.map((m) => m.minutes));
  return (
    <View style={styles.months}>
      {months.map((m) => (
        <View key={m.month} style={styles.month}>
          <AppText variant="caption" color="textSecondary">{Math.round(m.minutes) ? `${Math.round(m.minutes)}′` : m.activities ? `${m.activities} act.` : ''}</AppText>
          <View style={[styles.monthTrack, { backgroundColor: tintSoft }]}>
            <View style={[styles.monthFill, { backgroundColor: tint, height: `${Math.max(m.activities ? 6 : 0, (m.minutes / max) * 100)}%` }]} />
          </View>
          <AppText variant="caption" style={{ fontWeight: '600' }}>{m.label.replace('.', '')}</AppText>
          <AppText variant="caption" color="textMuted">{m.successRate == null ? '—' : `${Math.round(m.successRate * 100)} %`}</AppText>
        </View>
      ))}
    </View>
  );
}

function CompetencyRow({ c, index = 0 }: { c: CompetencyState; index?: number }) {
  const s = SUBJECTS[c.subjectId];
  const confirmed = c.status === 'confirmed';
  return (
    <View style={{ gap: spacing.xs }}>
      <View style={styles.row}>
        {confirmed ? <Ionicons name="checkmark-circle" size={18} color={colors.success} /> : null}
        <AppText variant="caption" style={{ flex: 1, fontWeight: '700' }}>{c.label}</AppText>
        <AppText variant="caption" color="textSecondary">{c.successes}/{c.attempts} réussies</AppText>
      </View>
      {!confirmed ? (
        <>
          <ProgressBar value={c.level ?? 0} color={s?.tint ?? colors.primary} trackColor={s?.tintSoft ?? colors.primarySoft} height={6} delay={index * 60} />
          <AppText variant="caption" color="textMuted">Encore : {c.missing.join(' ; ')}</AppText>
        </>
      ) : null}
    </View>
  );
}

function Kpi({ label, tint, children }: { label: string; tint: string; children: React.ReactNode }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', gap: 2 }}>
      <View style={[styles.dot, { backgroundColor: tint }]} />
      {children}
      <AppText variant="caption" color="textSecondary" align="center">{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  kpis: { flexDirection: 'row', gap: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, marginBottom: spacing.xs },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  kind: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.md, minWidth: 92 },
  notion: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, maxWidth: '100%' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  months: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.xs },
  month: { flex: 1, alignItems: 'center', gap: 4 },
  monthTrack: { width: 18, height: 72, borderRadius: radius.sm, justifyContent: 'flex-end', overflow: 'hidden' },
  monthFill: { width: '100%', borderRadius: radius.sm },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
});
