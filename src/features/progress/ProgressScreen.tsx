import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MasteryLine } from '@/components/charts/MasteryLine';
import { RegularityGrid } from '@/components/charts/RegularityGrid';
import { WeekBars } from '@/components/charts/WeekBars';
import { AppText, Card, Chip, ProgressBar, Screen, SectionHeader, Segmented } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { AnimatedNumber, ProgressRing, Reveal, ScrollReveal, usePreferences } from '@/motion';
import { useProgress } from '@/services/progressService';
import { colors, palette, radius, spacing } from '@/theme';
import type { SubjectId } from '@/types/education';
import { currentStreak, delta, lastDays, latest, minutesThisWeek, overallMastery, regularityGrid, regularityRate, type SubjectMastery } from './model';

const pts = (v: number) => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v * 100))} pts`;

/** Moyenne des maîtrises à la séquence précédente (pour l'évolution globale). */
function previousOverall(m: SubjectMastery[]) {
  const prev = m.map((s) => (s.history.length > 1 ? s.history[s.history.length - 2].value : latest(s)));
  return prev.reduce((a, v) => a + v, 0) / Math.max(1, prev.length);
}

/**
 * Progression : chaque animation représente une donnée — l'anneau se remplit jusqu'à la maîtrise réelle,
 * la courbe se trace séquence après séquence, les barres montent jusqu'aux minutes réellement travaillées.
 */
export function ProgressScreen() {
  const data = useProgress();
  const prefs = usePreferences();
  const [subjectId, setSubjectId] = useState<SubjectId>(data.mastery[0]?.subjectId ?? 'maths');
  const overall = overallMastery(data.mastery);
  const overallDelta = overall - previousOverall(data.mastery);
  const week = lastDays(data.days, data.today, 7);
  const weekMinutes = minutesThisWeek(data.days, data.today);
  const streak = currentStreak(data.days, data.today);
  const acquired = data.competencies.filter((c) => c.acquired);
  const inProgress = data.competencies.filter((c) => !c.acquired).sort((a, b) => b.level - a.level);
  const selected = data.mastery.find((m) => m.subjectId === subjectId) ?? data.mastery[0];
  const sorted = [...data.mastery].sort((a, b) => delta(b) - delta(a));
  const best = sorted[0];
  const weakest = [...data.mastery].sort((a, b) => latest(a) - latest(b))[0];
  const rate30 = regularityRate(data.days, data.today, 30);
  const subj = SUBJECTS[selected.subjectId];

  return (
    <Screen title="Progression" subtitle="Ta maîtrise, ton rythme et tes compétences.">
      <Reveal index={0} scale>
        <Card style={styles.overview}>
          <ProgressRing value={overall} size={128} stroke={12} colors={[palette.sky400, palette.sky800]} delay={200}>
            <AnimatedNumber value={overall} format="percent" variant="title" delay={200} style={{ width: 96, textAlign: 'center' }} />
            <AppText variant="caption" color="textSecondary">maîtrise</AppText>
          </ProgressRing>
          <View style={{ flex: 1, gap: spacing.sm }}>
            <Chip label={`${pts(overallDelta)} depuis la séquence précédente`} color={overallDelta >= 0 ? colors.success : colors.danger} background={overallDelta >= 0 ? colors.successSoft : palette.orange50} />
            <Stat icon="time-outline" tint={colors.primaryDark}>
              <AnimatedNumber value={weekMinutes} format="minutes" variant="bodyStrong" delay={300} />
              <AppText variant="caption" color="textSecondary"> cette semaine</AppText>
            </Stat>
            <Stat icon="flame" tint={palette.orange600}>
              <AnimatedNumber value={streak} variant="bodyStrong" delay={350} suffix={streak > 1 ? ' jours' : ' jour'} />
              <AppText variant="caption" color="textSecondary"> d’affilée</AppText>
            </Stat>
            <Stat icon="ribbon-outline" tint={colors.success}>
              <AnimatedNumber value={acquired.length} variant="bodyStrong" delay={400} />
              <AppText variant="caption" color="textSecondary"> compétences acquises</AppText>
            </Stat>
          </View>
        </Card>
      </Reveal>

      <Reveal index={1} style={styles.section}>
        <SectionHeader title="7 derniers jours" />
        <Card>
          <WeekBars days={week} dailyGoal={Math.round(prefs.weeklyGoalMinutes / 7)} />
        </Card>
      </Reveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Évolution par séquence" />
        <Segmented scrollable items={data.mastery.map((m) => ({ id: m.subjectId, label: SUBJECTS[m.subjectId].shortName, tint: SUBJECTS[m.subjectId].tint }))} value={selected.subjectId} onChange={setSubjectId} />
        <Card style={{ marginTop: spacing.md }}>
          <View style={styles.lineHead}>
            <AppText variant="bodyStrong">{subj.name}</AppText>
            <Chip label={pts(delta(selected))} color={delta(selected) >= 0 ? colors.success : colors.danger} background={delta(selected) >= 0 ? colors.successSoft : palette.orange50} />
          </View>
          {/* La clé relance le tracé : la courbe de la nouvelle matière se dessine de la 1re à la dernière séquence. */}
          <MasteryLine key={selected.subjectId} history={selected.history} tint={subj.tint} />
        </Card>
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Maîtrise par matière" />
        <Card style={{ gap: spacing.lg }}>
          {data.mastery.map((m, i) => {
            const s = SUBJECTS[m.subjectId];
            const d = delta(m);
            return (
              <View key={m.subjectId} style={{ gap: spacing.xs }}>
                <View style={styles.between}>
                  <AppText variant="bodyStrong">{s.shortName}</AppText>
                  <View style={styles.inline}>
                    <Ionicons name={d >= 0 ? 'arrow-up' : 'arrow-down'} size={12} color={d >= 0 ? colors.success : colors.danger} />
                    <AppText variant="caption" tint={d >= 0 ? colors.success : colors.danger} style={{ fontWeight: '700' }}>{Math.abs(Math.round(d * 100))}</AppText>
                    <AppText variant="caption" tint={s.tint} style={{ fontWeight: '800', marginLeft: spacing.sm }}>{Math.round(latest(m) * 100)} %</AppText>
                  </View>
                </View>
                <ProgressBar value={latest(m)} color={s.tint} trackColor={s.tintSoft} delay={i * 80} />
              </View>
            );
          })}
        </Card>
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Compétences" />
        <Card style={{ gap: spacing.md }}>
          <AppText variant="overline" tint={colors.success}>Acquises · {acquired.length}</AppText>
          {acquired.map((c, i) => (
            <Reveal key={c.id} index={i} from="right" distance={12} style={styles.compRow}>
              <View style={[styles.check, { backgroundColor: colors.successSoft }]}>
                <Ionicons name="checkmark" size={14} color={colors.success} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="bodyStrong">{c.label}</AppText>
                <AppText variant="caption" color="textSecondary">{SUBJECTS[c.subjectId].shortName}{c.source === 'lab' ? ' · démontrée dans MHÉVORA LAB' : ''}</AppText>
              </View>
            </Reveal>
          ))}
          <View style={styles.divider} />
          <AppText variant="overline" color="primaryDark">En cours · {inProgress.length}</AppText>
          {inProgress.map((c, i) => (
            <View key={c.id} style={{ gap: spacing.xs }}>
              <View style={styles.between}>
                <AppText variant="caption" style={{ flex: 1, fontWeight: '600' }}>{c.label}</AppText>
                <AppText variant="caption" color="textSecondary">{Math.round(c.level * 100)} %</AppText>
              </View>
              <ProgressBar value={c.level} color={SUBJECTS[c.subjectId].tint} trackColor={SUBJECTS[c.subjectId].tintSoft} height={6} delay={i * 70} />
            </View>
          ))}
          <AppText variant="caption" color="textMuted">Une compétence est acquise à partir de 75 % de réussite.</AppText>
        </Card>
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
          <RegularityGrid grid={regularityGrid(data.days, data.today, 12)} />
        </Card>
      </ScrollReveal>

      <ScrollReveal style={styles.section}>
        <SectionHeader title="Bilan" />
        <View style={{ gap: spacing.md }}>
          <Insight icon="trending-up" tint={colors.success} bg={colors.successSoft} title={`Plus forte progression : ${SUBJECTS[best.subjectId].name}`} text={`${pts(delta(best))} depuis la séquence précédente. Continue sur cette lancée.`} />
          <Insight icon="flag-outline" tint={palette.orange600} bg={palette.orange50} title={`À renforcer : ${SUBJECTS[weakest.subjectId].name}`} text={`Maîtrise actuelle ${Math.round(latest(weakest) * 100)} %. Deux courtes séances par semaine suffisent pour progresser.`} />
          <Insight icon="calendar-outline" tint={colors.primaryDark} bg={colors.primarySoft} title={rate30 >= 0.7 ? 'Rythme régulier' : 'Rythme à consolider'} text={`Tu as travaillé ${Math.round(rate30 * 30)} jours sur les 30 derniers.`} />
        </View>
      </ScrollReveal>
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

function Insight({ icon, tint, bg, title, text }: { icon: keyof typeof Ionicons.glyphMap; tint: string; bg: string; title: string; text: string }) {
  return (
    <View style={[styles.insight, { backgroundColor: bg }]}>
      <Ionicons name={icon} size={20} color={tint} />
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color="textSecondary">{text}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xxl },
  overview: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  lineHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
  inline: { flexDirection: 'row', alignItems: 'center' },
  compRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  check: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  insight: { flexDirection: 'row', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, alignItems: 'flex-start' },
});
