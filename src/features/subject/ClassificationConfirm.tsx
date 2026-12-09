import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppText, Button, PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { chaptersOf } from '@/content/programme';
import { useReduceMotion } from '@/motion';
import { colors, motion, palette, radius, spacing } from '@/theme';
import { confirmClassification } from '@/tracking/store';
import type { Activity } from '@/tracking/types';
import type { SubjectId } from '@/types/education';
import { useStudentSubjects } from './useStudentSubjects';

/**
 * Identification incertaine : MHÉVORA propose, l'élève décide.
 * Les propositions sont classées par vraisemblance ; l'élève peut aussi choisir une autre matière
 * et laisser le chapitre indéterminé plutôt que d'en inventer un.
 */
export function ClassificationConfirm({ activity, onDone, title = 'Dans quelle matière ranger ce travail ?' }: { activity: Activity; onDone?: () => void; title?: string }) {
  const subjects = useStudentSubjects();
  const reduced = useReduceMotion();
  const candidates = activity.classification.candidates ?? [];
  const [subjectId, setSubjectId] = useState<SubjectId | null>(activity.subjectId ?? candidates[0]?.subjectId ?? null);
  const [chapterId, setChapterId] = useState<string | null>(activity.chapterId ?? candidates.find((c) => c.subjectId === subjectId)?.chapterId ?? null);
  const ordered = [...new Set([...candidates.map((c) => c.subjectId), ...subjects])].filter((s) => subjects.includes(s));

  const pick = (s: SubjectId) => {
    setSubjectId(s);
    setChapterId(candidates.find((c) => c.subjectId === s)?.chapterId ?? null);
  };

  return (
    <Animated.View entering={reduced ? undefined : FadeInDown.duration(motion.duration.base)} style={styles.box}>
      <AppText variant="bodyStrong">{title}</AppText>
      {candidates.length ? <AppText variant="caption" color="textSecondary">Propositions de MHÉVORA en premier. Rien n’est enregistré dans tes statistiques de matière avant ta confirmation.</AppText> : <AppText variant="caption" color="textSecondary">MHÉVORA n’a pas reconnu la matière avec certitude : choisis-la.</AppText>}
      <View style={styles.wrap}>
        {ordered.map((s, i) => {
          const sub = SUBJECTS[s];
          const on = s === subjectId;
          return (
            <PressableScale key={s} onPress={() => pick(s)} accessibilityState={{ selected: on }} accessibilityLabel={sub.name}>
              <View style={[styles.pill, { backgroundColor: on ? sub.tint : sub.tintSoft }]}>
                <AppText variant="caption" tint={on ? colors.textOnPrimary : sub.tint} style={{ fontWeight: '700' }}>
                  {sub.shortName}{i < candidates.length ? ' ★' : ''}
                </AppText>
              </View>
            </PressableScale>
          );
        })}
      </View>
      {subjectId && chaptersOf(subjectId).length ? (
        <>
          <AppText variant="caption" style={{ fontWeight: '700', marginTop: spacing.sm }}>Chapitre (facultatif)</AppText>
          <View style={styles.wrap}>
            {[{ id: null as string | null, title: 'Je ne sais pas' }, ...chaptersOf(subjectId)].map((c) => {
              const on = c.id === chapterId;
              return (
                <PressableScale key={c.id ?? 'none'} onPress={() => setChapterId(c.id)} accessibilityState={{ selected: on }}>
                  <View style={[styles.pill, { backgroundColor: on ? colors.primaryDark : palette.beige100 }]}>
                    <AppText variant="caption" tint={on ? colors.textOnPrimary : colors.text}>{c.title}</AppText>
                  </View>
                </PressableScale>
              );
            })}
          </View>
        </>
      ) : null}
      <Button
        label={subjectId ? `Confirmer : ${SUBJECTS[subjectId].shortName}` : 'Choisis une matière'}
        icon="checkmark"
        onPress={() => {
          if (!subjectId) return;
          const same = candidates[0]?.subjectId === subjectId && candidates[0]?.chapterId === chapterId;
          confirmClassification(activity.id, subjectId, chapterId, same ? activity.notions : []);
          onDone?.();
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: palette.orange50, borderWidth: 1, borderColor: palette.orange100 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill ?? 999 },
});
