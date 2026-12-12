import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { RegularityGrid } from '@/components/charts/RegularityGrid';
import { AppText, Card, PressableScale, ProgressBar, Screen, SectionHeader } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { ActivityRow } from '@/features/subject/ActivityRow';
import { StatsPanel } from '@/features/subject/StatsPanel';
import { AnimatedNumber, ProgressRing, Reveal, ScrollReveal } from '@/motion';
import { useProgress } from '@/services/progressService';
import { activityCountText, attemptKey, groupAttempts } from '@/tracking/attempts';
import { MIN_EVALUATIONS_FOR_RATE } from '@/tracking/stats';
import { durationLabel } from '@/utils/format';
import { colors, palette, radius, spacing } from '@/theme';
import { currentStreak, minutesThisWeek, regularityGrid, regularityRate } from './model';

/**
 * Progression générale : toutes les activités de l'élève (fonctionnalités MHÉVORA, questions et documents personnels)
 * alimentent le même calcul. Chaque matière s'ouvre sur son détail.
 */
export function ProgressScreen() {
  const data = useProgress();
  const { stats, today, activities } = data;
  const weekMinutes = minutesThisWeek(stats.days, today);
  const streak = currentStreak(stats.days, today);
  const rate30 = regularityRate(stats.days, today, 30);

  return (
    <Screen title="Progression" subtitle="Ton travail, tes bonnes réponses et tes compétences confirmées, matière par matière.">
      <Reveal index={0} scale>
        <Card style={styles.overview}>
          <ProgressRing value={stats.goodAnswers.rate ?? 0} size={124} stroke={12} colors={[palette.sky400, palette.sky800]} delay={200}>
            {stats.goodAnswers.rate === null ? (
              <AppText variant="title" color="textMuted">—</AppText>
            ) : (
              <AnimatedNumber value={stats.goodAnswers.rate} format="percent" variant="title" delay={200} style={{ width: 96, textAlign: 'center' }} />
            )}
            <AppText variant="caption" color="textSecondary" align="center">
              {stats.goodAnswers.rate !== null ? 'bonnes\nréponses' : stats.goodAnswers.total ? `${stats.goodAnswers.total}/${MIN_EVALUATIONS_FOR_RATE} évaluations` : 'pas encore évalué'}
            </AppText>
          </ProgressRing>
          <View style={{ flex: 1, gap: spacing.sm }}>
            <Stat icon="time-outline" tint={colors.primaryDark}>
              <AnimatedNumber value={weekMinutes} format="minutes" variant="bodyStrong" delay={300} />
              <AppText variant="caption" color="textSecondary"> cette semaine</AppText>
            </Stat>
            <Stat icon="layers-outline" tint={colors.primaryDark}>
              <AnimatedNumber value={stats.distinct} variant="bodyStrong" delay={320} />
              <AppText variant="caption" color="textSecondary"> {stats.distinct > 1 ? 'activités différentes' : 'activité'}</AppText>
            </Stat>
            {stats.activities > stats.distinct ? (
              <Stat icon="repeat-outline" tint={colors.primaryDark}>
                <AnimatedNumber value={stats.activities} variant="bodyStrong" delay={330} />
                <AppText variant="caption" color="textSecondary"> tentatives</AppText>
              </Stat>
            ) : null}
            <Stat icon="flame" tint={palette.orange600}>
              <AnimatedNumber value={streak} variant="bodyStrong" delay={350} suffix={streak > 1 ? ' jours' : ' jour'} />
              <AppText variant="caption" color="textSecondary"> d’affilée</AppText>
            </Stat>
            <Stat icon="ribbon-outline" tint={colors.success}>
              <AnimatedNumber value={stats.confirmed.length} variant="bodyStrong" delay={400} />
              <AppText variant="caption" color="textSecondary"> compétences confirmées</AppText>
            </Stat>
          </View>
        </Card>
      </Reveal>

      {stats.pendingClassification.length ? (
        <Reveal index={1} style={styles.section}>
          <SectionHeader title="À ranger dans une matière" />
          <Card style={{ gap: spacing.xs, borderWidth: 1, borderColor: palette.orange100 }}>
            <AppText variant="caption" color="textSecondary">MHÉVORA n’a pas pu identifier la matière avec certitude : confirme-la pour que ces activités comptent dans tes statistiques.</AppText>
            {stats.pendingClassification.map((a) => <ActivityRow key={a.id} activity={a} />)}
          </Card>
        </Reveal>
      ) : null}

      {stats.resumable.length ? (
        <Reveal index={2} style={styles.section}>
          <SectionHeader title="À reprendre" />
          <Card style={{ gap: spacing.xs }}>
            {stats.resumable.slice(0, 5).map((a) => <ActivityRow key={a.id} activity={a} attempts={stats.attemptsByKey[attemptKey(a)]} totalMinutes={stats.attemptMinutesByKey[attemptKey(a)]} />)}
          </Card>
        </Reveal>
      ) : null}

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Mes matières" />
        <Card style={{ gap: spacing.lg }}>
          {stats.bySubject.map((s, i) => {
            const id = s.subjectId;
            const sub = SUBJECTS[id];
            return (
              <PressableScale key={id} onPress={() => router.push({ pathname: '/matiere/[id]', params: { id, tab: 'progression' } })} accessibilityLabel={`Progression en ${sub.name}`}>
                <View style={{ gap: spacing.xs }}>
                  <View style={styles.between}>
                    <View style={{ flex: 1, gap: 2 }}>
                      <AppText variant="bodyStrong">{sub.shortName}</AppText>
                      <AppText variant="caption" color="textSecondary">{s.activities ? `${activityCountText(s.distinct, s.activities, true)} · ${durationLabel(s.minutes)}` : 'pas encore travaillé'}</AppText>
                    </View>
                    <View style={styles.inline}>
                      <AppText variant="caption" tint={sub.tint} style={{ fontWeight: '800', marginLeft: spacing.sm, minWidth: 40, textAlign: 'right' }}>{s.goodAnswers.rate === null ? '—' : `${Math.round(s.goodAnswers.rate * 100)} %`}</AppText>
                      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                    </View>
                  </View>
                  <ProgressBar value={s.goodAnswers.rate ?? 0} color={sub.tint} trackColor={sub.tintSoft} delay={i * 70} />
                </View>
              </PressableScale>
            );
          })}
          {stats.unclassified.activities ? (
            <AppText variant="caption" color="textSecondary">
              + {activityCountText(stats.unclassified.distinct, stats.unclassified.activities)} à ranger ({durationLabel(stats.unclassified.minutes)}) : compté{stats.unclassified.activities > 1 ? 's' : ''} dans le total, pas encore dans une matière.
            </AppText>
          ) : null}
          <AppText variant="caption" color="textMuted">Les 10 matières de Terminale C. Pourcentage = bonnes réponses, affiché à partir de {MIN_EVALUATIONS_FOR_RATE} évaluations (« — » avant : ce n’est pas un échec). Ce n’est pas une preuve de maîtrise : seules les compétences confirmées le sont. Le total général couvre toutes les matières et les activités à ranger : il est calculé sur les durées exactes, pas en additionnant les matières arrondies (un écart d’une minute avec cette somme est donc normal).</AppText>
        </Card>
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <StatsPanel stats={stats} today={today} />
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Régularité" />
        <Card style={{ gap: spacing.md }}>
          <View style={styles.between}>
            <AppText variant="caption" color="textSecondary">12 dernières semaines</AppText>
            <View style={styles.inline}>
              <AnimatedNumber value={rate30} format="percent" variant="bodyStrong" tint={colors.primaryDark} style={{ width: 56, textAlign: 'right' }} />
              <AppText variant="caption" color="textSecondary"> des jours actifs (30 j)</AppText>
            </View>
          </View>
          <RegularityGrid grid={regularityGrid(stats.days, today, 12)} />
        </Card>
      </ScrollReveal>

      {activities.length ? (
        <ScrollReveal style={styles.section}>
          <SectionHeader title="Historique récent" />
          <Card style={{ gap: spacing.xs }}>
            {groupAttempts(activities.filter((a) => !a.deleted && (a.status === 'completed' || a.activeMs > 0)))
              .slice(0, 12)
              .map((g) => <ActivityRow key={g.latest.id} activity={g.latest} attempts={g.attempts} totalMinutes={g.minutes} />)}
          </Card>
        </ScrollReveal>
      ) : null}
    </Screen>
  );
}

function Stat({ icon, tint, children }: { icon: keyof typeof Ionicons.glyphMap; tint: string; children: React.ReactNode }) {
  return (
    <View style={styles.inline}>
      <Ionicons name={icon} size={16} color={tint} style={{ marginRight: spacing.xs }} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  overview: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
  inline: { flexDirection: 'row', alignItems: 'center' },
  card: { borderRadius: radius.lg },
});
