import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { findChapter } from '@/content/programme';
import { colors, palette, radius, spacing } from '@/theme';
import { attemptsText } from '@/tracking/attempts';
import { durationLabel } from '@/utils/format';
import { minutesOf } from '@/tracking/stats';
import { ACTIVITY_KIND_LABEL, type Activity, type ActivityKind } from '@/tracking/types';

export const KIND_ICON: Record<ActivityKind, keyof typeof Ionicons.glyphMap> = {
  question: 'chatbubble-ellipses-outline', document: 'document-attach-outline', lesson: 'book-outline', exercise: 'create-outline',
  correction: 'checkmark-done-outline', flashcards: 'albums-outline', quiz: 'help-circle-outline', lab: 'flask-outline',
};

const STATUS: Record<Activity['status'], string> = { in_progress: 'en cours', paused: 'à reprendre', completed: 'terminé', abandoned: 'abandonné' };

/**
 * Une ligne d'historique : type, matière › chapitre, temps réel, état. Ouvre le détail de l'activité.
 * `attempts` > 1 : la ligne représente plusieurs tentatives de la même activité (on ouvre la plus récente) ;
 * `totalMinutes` : temps exact cumulé de ces tentatives, affiché « au total ».
 */
export function ActivityRow({ activity: a, showSubject = true, attempts = 1, totalMinutes }: { activity: Activity; showSubject?: boolean; attempts?: number; totalMinutes?: number }) {
  const s = a.subjectId ? SUBJECTS[a.subjectId] : null;
  const tint = s?.tint ?? colors.accentDark;
  const chapter = a.subjectId ? findChapter(a.subjectId, a.chapterId)?.title : null;
  const pending = a.classification.status === 'pending' && a.status === 'completed';
  const grouped = attempts > 1 && totalMinutes !== undefined;
  const duration = grouped ? `${durationLabel(totalMinutes)} au total` : durationLabel(minutesOf(a));
  const where = pending ? 'Matière à confirmer' : [showSubject && s?.shortName, chapter].filter(Boolean).join(' › ');
  return (
    <PressableScale onPress={() => router.push({ pathname: '/activite/[id]', params: { id: a.id } })} accessibilityLabel={`${ACTIVITY_KIND_LABEL[a.kind]} : ${a.title}`}>
      <View style={styles.row}>
        <View style={[styles.icon, { backgroundColor: s?.tintSoft ?? palette.orange50 }]}>
          <Ionicons name={KIND_ICON[a.kind]} size={18} color={tint} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="bodyStrong" numberOfLines={1}>{a.title}</AppText>
          <AppText variant="caption" color="textSecondary" numberOfLines={1}>
            {[ACTIVITY_KIND_LABEL[a.kind], where].filter(Boolean).join(' · ')}
          </AppText>
          {/* Ligne à part : durée, état et nombre de tentatives ne doivent jamais être coupés par « … ». */}
          <AppText variant="caption" color="textSecondary" numberOfLines={1}>
            {[duration, a.status !== 'completed' ? STATUS[a.status] : a.result?.score !== undefined ? `${a.result.score} %` : null, attemptsText(attempts)].filter(Boolean).join(' · ')}
          </AppText>
        </View>
        {pending ? <Ionicons name="help-circle" size={20} color={colors.accent} /> : <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  icon: { width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
});
