import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { MasteryLine } from '@/components/charts/MasteryLine';
import { WeekBars } from '@/components/charts/WeekBars';
import { AppText, Card, ProgressBar, SectionHeader } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { chaptersOf } from '@/content/programme';
import { lastDays } from '@/features/progress/model';
import { AnimatedNumber, Reveal, ScrollReveal, usePreferences } from '@/motion';
import { masteryHistory } from '@/services/progressService';
import { colors, palette, radius, spacing } from '@/theme';
import type { CompetencyState } from '@/tracking/competencies';
import type { Stats } from '@/tracking/stats';
import { ACTIVITY_KIND_LABEL, type ActivityKind } from '@/tracking/types';
import type { SubjectId } from '@/types/education';

const notionLabel = (subjectId: SubjectId | undefined, id: string) => {
  const subjects = subjectId ? [subjectId] : (Object.keys(SUBJECTS) as SubjectId[]);
  for (const s of subjects) for (const c of chaptersOf(s)) for (const n of c.notions ?? []) if (n.id === id) return n.label;
  return id;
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
  const kinds = Object.entries(stats.byKind) as [ActivityKind, number][];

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
          <Kpi label="activités" tint={tint}>
            <AnimatedNumber value={stats.activities} variant="subtitle" />
          </Kpi>
          <Kpi label="compétences confirmées" tint={tint}>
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
            </View>
          ))}
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <SectionHeader title="Évolution des réussites" />
        <Card>
          {history.length >= 1 ? (
            <MasteryLine history={history} tint={tint} />
          ) : (
            <AppText variant="caption" color="textSecondary">Pas encore d’exercice, de questionnaire ou de simulation évalués : la courbe apparaîtra après ta première évaluation.</AppText>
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
          <AppText variant="overline" tint={colors.success}>Confirmées · {stats.confirmed.length}</AppText>
          {stats.confirmed.map((c) => (
            <CompetencyRow key={c.id} c={c} />
          ))}
          <View style={styles.divider} />
          <AppText variant="overline" color="primaryDark">En cours d’acquisition · {stats.inProgress.length}</AppText>
          {stats.inProgress.map((c, i) => (
            <CompetencyRow key={c.id} c={c} index={i} />
          ))}
          <AppText variant="caption" color="textMuted">
            Une compétence est confirmée après 3 réussites autonomes, dans au moins 2 situations différentes et sur 2 jours, la dernière évaluation étant réussie. Poser une question ou lire un cours ne suffit pas.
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
                <AppText variant="caption" style={{ flex: 1 }}>{e.label}</AppText>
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
                <View style={styles.between}>
                  <AppText variant="caption" style={{ flex: 1, fontWeight: '600' }}>{subjectId ? c.title : `${SUBJECTS[c.subjectId].shortName} › ${c.title}`}</AppText>
                  <AppText variant="caption" color="textSecondary">{c.activities} act. · {Math.round(c.minutes)} min</AppText>
                </View>
                <ProgressBar value={c.minutes / Math.max(1, stats.chapters[0].minutes)} color={SUBJECTS[c.subjectId].tint} trackColor={SUBJECTS[c.subjectId].tintSoft} height={6} delay={i * 60} />
              </View>
            ))}
          </Card>
        </ScrollReveal>
      ) : null}

      {stats.notions.length ? (
        <ScrollReveal>
          <SectionHeader title="Notions travaillées souvent" />
          <Card style={styles.wrap}>
            {stats.notions.slice(0, 10).map((n) => (
              <View key={n.id} style={[styles.notion, { backgroundColor: tintSoft }]}>
                <AppText variant="caption" tint={tint} style={{ fontWeight: '700' }}>{notionLabel(subjectId, n.id)} · {n.count}</AppText>
              </View>
            ))}
          </Card>
        </ScrollReveal>
      ) : null}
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
  notion: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
});
