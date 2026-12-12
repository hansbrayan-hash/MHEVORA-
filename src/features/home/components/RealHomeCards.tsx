import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Chip, IconBadge, PressableScale, ProgressBar } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { Reveal } from '@/motion';
import { colors, palette, radius, shadows, spacing } from '@/theme';
import type { Stats } from '@/tracking/stats';
import { activityCountText } from '@/tracking/attempts';
import { durationLabel, formatMinutes } from '@/utils/format';
import type { Suggestion } from '@/tracking/suggest';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';

/** « Continuer » : la dernière activité réellement interrompue, sinon une invitation (aucune leçon fictive). */
export function ResumeCard({ activity }: { activity: Activity | undefined }) {
  if (!activity) {
    return (
      <Card variant="outline" style={styles.emptyRow}>
        <Ionicons name="play-circle-outline" size={26} color={colors.primary} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="bodyStrong">Rien à reprendre</AppText>
          <AppText variant="caption" color="textSecondary">Quand tu interromps un cours, un questionnaire ou une question, tu le retrouveras ici, là où tu t’es arrêté.</AppText>
        </View>
        <Button label="Apprendre" size="sm" variant="secondary" onPress={() => router.navigate('/apprendre')} />
      </Card>
    );
  }
  const s = activity.subjectId ? SUBJECTS[activity.subjectId] : null;
  const minutes = activity.activeMs / 60_000; // exact ; arrondi à l'affichage
  return (
    <Card>
      <View style={styles.row}>
        <IconBadge name={s?.icon ?? 'help-circle-outline'} color={s?.tint ?? colors.primary} background={s?.tintSoft ?? colors.primarySoft} size={52} />
        <View style={{ flex: 1 }}>
          <AppText variant="caption" color="textSecondary">{ACTIVITY_KIND_LABEL[activity.kind]}{s ? ` · ${s.shortName}` : ''}</AppText>
          <AppText variant="bodyStrong" numberOfLines={2}>{activity.title}</AppText>
        </View>
      </View>
      <View style={styles.footer}>
        <AppText variant="caption" color="textSecondary">{minutes < 0.5 ? 'Tout juste commencé' : `Déjà ${formatMinutes(minutes)} de travail`}</AppText>
        <Button label="Reprendre" icon="play" size="sm" onPress={() => router.push({ pathname: '/activite/[id]', params: { id: activity.id } })} />
      </View>
    </Card>
  );
}

const REASON_LABEL: Record<Suggestion['reason'], string> = { retry: 'À reprendre', new: 'Nouveau', review: 'Révision' };

/** Suggestion du jour calculée sur le journal de l'élève (pas de points ni de récompense inventés). */
export function SuggestionCard({ suggestion }: { suggestion: Suggestion | null }) {
  if (!suggestion) return null;
  const { quiz } = suggestion;
  const subject = SUBJECTS[quiz.subjectId];
  return (
    <LinearGradient colors={[palette.orange50, palette.beige100]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.challenge}>
      <View style={styles.row}>
        <View style={styles.challengeIcon}>
          <Ionicons name="bulb" size={20} color={palette.orange600} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="caption" color="textSecondary">Suggestion du jour · {subject.shortName}</AppText>
          <AppText variant="subtitle">{quiz.title}</AppText>
        </View>
        <Chip label={REASON_LABEL[suggestion.reason]} color={palette.orange600} background={palette.white} />
      </View>
      <AppText color="textSecondary" style={{ marginTop: spacing.md }}>
        {quiz.questions.length} questions. {suggestion.why}
      </AppText>
      <Button label="Commencer" variant="accent" icon="arrow-forward" style={{ marginTop: spacing.lg, alignSelf: 'flex-start' }} onPress={() => router.push({ pathname: '/entrainement/[id]', params: { id: quiz.id } })} />
    </LinearGradient>
  );
}

/** Les matières de l'élève avec SES chiffres (temps, activités, bonnes réponses) ; « — » avant 3 évaluations. */
export function StudentSubjectGrid({ items }: { items: Stats['bySubject'] }) {
  return (
    <View style={styles.grid}>
      {items.map((item, i) => {
        const s = SUBJECTS[item.subjectId];
        return (
          <Reveal key={item.subjectId} index={i} style={styles.cell} scale>
            <PressableScale style={styles.tile} onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: item.subjectId } })} accessibilityLabel={s.name}>
              <View style={[styles.accent, { backgroundColor: s.tint }]} />
              <IconBadge name={s.icon} color={s.tint} background={s.tintSoft} size={40} />
              <AppText variant="bodyStrong" style={{ marginTop: spacing.md }}>{s.shortName}</AppText>
              <AppText variant="caption" color="textSecondary">
                {item.activities ? `${activityCountText(item.distinct, item.activities, true)} · ${durationLabel(item.minutes)}` : 'À découvrir'}
              </AppText>
              <View style={styles.progress}>
                <View style={{ flex: 1 }}>
                  <ProgressBar value={item.goodAnswers.rate ?? 0} color={s.tint} trackColor={s.tintSoft} height={6} delay={300 + i * 60} />
                </View>
                <AppText variant="caption" tint={s.tint} style={{ fontWeight: '700' }}>{item.goodAnswers.rate == null ? '—' : `${Math.round(item.goodAnswers.rate * 100)} %`}</AppText>
              </View>
            </PressableScale>
          </Reveal>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  emptyRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.lg },
  challenge: { borderRadius: radius.lg, padding: spacing.lg, borderWidth: 1, borderColor: palette.orange100 },
  challengeIcon: { width: 42, height: 42, borderRadius: radius.md, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  cell: { width: '48.3%' },
  tile: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, overflow: 'hidden', ...shadows.soft },
  accent: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, opacity: 0.8 },
  progress: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
});
