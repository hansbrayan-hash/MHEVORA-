import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS, subjectDisplayName } from '@/constants/curriculum';
import { BackLink, EditorialScroll, PAD } from '@/features/progress/blocks';
import { frenchTypo as fr } from '@/features/learn/lessonModel';
import { Reveal } from '@/motion';
import { editorial, ink } from '@/theme';
import { ACQUISITION_LABEL, subjectChapters, type ChapterProgress } from '@/tracking/objectives';
import { useActivities } from '@/tracking/store';
import type { SubjectId } from '@/types/education';
import { darker, soft, StateLegend, StateMark } from './marks';

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

/**
 * Progression d'une matière : TOUS les chapitres du programme, dans l'ordre du plan,
 * chacun avec son état (non étudié, découvert, en consolidation, maîtrisé).
 */
export function SubjectProgressScreen({ subjectId }: { subjectId: SubjectId }) {
  const insets = useSafeAreaInsets();
  const activities = useActivities();
  const subject = SUBJECTS[subjectId];
  const name = subjectDisplayName(subjectId);
  const chapters = useMemo(() => subjectChapters(subjectId, activities), [subjectId, activities]);
  const worked = chapters.filter((c) => c.state !== 'not_studied').length;
  const mastered = chapters.filter((c) => c.state === 'mastered').length;
  const dark = darker(subject.tint);
  const lead = worked
    ? `${plural(worked, 'chapitre travaillé', 'chapitres travaillés')} sur ${chapters.length}. ${mastered ? `${plural(mastered, 'chapitre maîtrisé', 'chapitres maîtrisés')}.` : 'Aucun n’est encore maîtrisé : c’est normal, la maîtrise demande des réussites répétées.'}`
    : `${chapters.length} chapitres au programme. Aucun n’a encore été travaillé.`;

  return (
    <EditorialScroll noTabBar>
      <LinearGradient colors={[soft(subject.tint, 0.86), ink.paper]} style={{ paddingTop: insets.top + 6, paddingBottom: 6 }}>
        <View style={{ paddingHorizontal: PAD }}>
          <BackLink label="Progression" fallback="/progression" />
          <Reveal index={0} style={{ marginTop: 18 }}>
            <EText variant="overline" tint={dark}>{`Progression · ${name}`}</EText>
            <Text style={[editorial.display, { fontSize: 34, lineHeight: 38, marginTop: 10 }]} accessibilityRole="header">Tes chapitres</Text>
            <EText variant="lead" style={{ marginTop: 12 }}>{fr(lead)}</EText>
            <StateLegend tint={subject.tint} />
          </Reveal>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: PAD, marginTop: 10 }}>
        {chapters.map((c, i) => <ChapterRow key={c.chapter.id} c={c} subjectId={subjectId} tint={subject.tint} last={i === chapters.length - 1} />)}
      </View>

      <PressableScale
        onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: subjectId, tab: 'progression' } })}
        accessibilityLabel={`Bilan détaillé de ${name}`}
        style={styles.bilan}
        hitSlop={6}
      >
        <EText variant="link">Bilan détaillé de la matière →</EText>
      </PressableScale>
    </EditorialScroll>
  );
}

function ChapterRow({ c, subjectId, tint, last }: { c: ChapterProgress; subjectId: SubjectId; tint: string; last: boolean }) {
  const meta = [
    ACQUISITION_LABEL[c.state],
    c.objectives.length ? `${c.mastered}/${c.objectives.length} ${c.objectives.length > 1 ? 'objectifs maîtrisés' : 'objectif maîtrisé'}` : 'objectifs à rédiger',
    c.openErrors ? plural(c.openErrors, 'point à reprendre', 'points à reprendre') : null,
  ].filter(Boolean).join(' · ');
  const open = () => router.push({ pathname: '/suivi/[matiere]/[chapitre]', params: { matiere: subjectId, chapitre: c.chapter.id } });
  return (
    <PressableScale onPress={open} accessibilityLabel={`Chapitre ${c.number}, ${c.chapter.title} : ${meta}`} pressedScale={0.99}>
      <View style={[styles.row, last && { borderBottomWidth: 0 }]}>
        <View style={{ paddingTop: 2 }}><StateMark state={c.state} tint={tint} /></View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle" style={c.state === 'not_studied' ? { color: ink.body } : undefined}>
            <Text style={styles.num}>{`${c.number}. `}</Text>
            {fr(c.chapter.title)}
          </EText>
          <EText variant="meta" style={{ marginTop: 2 }}>{meta}</EText>
        </View>
        <Ionicons name="chevron-forward" size={18} color={ink.faint} style={{ marginTop: 2 }} />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  num: { fontFamily: 'Inter_500Medium', color: ink.meta },
  bilan: { alignSelf: 'flex-start', marginHorizontal: PAD, marginTop: 26, paddingVertical: 6 },
});
