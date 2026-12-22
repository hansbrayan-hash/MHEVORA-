import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Em, EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { subjectDisplayName } from '@/constants/curriculum';
import { MathTexteCourt } from '@/math/MathView';
import { propositionsAAfficher, type PropositionVue } from '@/tracking/propositions';
import { EditorialScroll, Pad } from '@/features/progress/blocks';
import { Reveal } from '@/motion';
import { useProgress } from '@/services/progressService';
import { useStudentProfile } from '@/services/studentProfile';
import { editorial, ink, palette } from '@/theme';
import { attemptKey } from '@/tracking/attempts';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import { getGreeting } from '@/utils/format';
import { welcomeLine } from './homeModel';
import { chooseScene } from './sculpture/scenes';
import { SculptureStage } from './sculpture/SculptureStage';
import { stepForActivity } from './univers/timeline';
import { UniversStage } from './univers/UniversStage';

/**
 * Accueil (Phase 3) : en-tête, message d'accueil, grande animation, et un rappel discret
 * seulement s'il existe réellement une activité à reprendre. Sinon, le même rappel discret porte la proposition du
 * moteur d'orientation (mission mathématiques, phase G : un seul professeur choisit la prochaine activité).
 * Une seule action à la fois.
 * Les matières, les raccourcis et les chiffres sont dans Apprendre et Progression ;
 * l'accueil précédent est conservé dans HomeScreenPhase2.tsx (et ses composants dans ./components).
 *
 * Scène : « MHÉVORA, un univers en mouvement » (./univers : objets 3D Blender + vraies données de l'app).
 * La sculpture abstraite précédente reste disponible : passer SCENE à 'sculpture' pour la retrouver.
 */
const SCENE: 'univers' | 'sculpture' = 'univers';
const WARM = '#B5612A';
/** Typographie française : espace insécable avant « : ; ! ? » (jamais de ponctuation seule en début de ligne). */
const fr = (s: string) => s.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ');

export function HomeScreen() {
  const profile = useStudentProfile();
  const { stats, activities, today, days } = useProgress();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const resume = stats.resumable[0];
  const choice = useMemo(() => chooseScene(activities, resume, profile.subjects), [activities, resume, profile.subjects]);
  const univers = useMemo(() => ({ subjects: profile.subjects, worked: stats.chapters }), [profile.subjects, stats.chapters]);
  const prochaine = useMemo(() => (resume ? null : (propositionsAAfficher(activities, { matieres: profile.subjects }, today.getTime())[0] ?? null)), [resume, activities, profile.subjects, today]);
  const { student } = profile;
  const date = today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <EditorialScroll>
      <View style={{ paddingTop: insets.top + 12 }}>
        <Pad style={styles.header}>
          <Text style={styles.brand} accessibilityRole="header">MHÉVORA</Text>
          <View style={styles.headerRight}>
            {profile.isDemo ? (
              <PressableScale onPress={() => router.navigate('/profil')} accessibilityLabel="Compte de démonstration : voir le profil" style={styles.demo}>
                <Ionicons name="flask-outline" size={13} color={palette.orange600} />
                <EText variant="small" tint={palette.orange600} style={{ fontFamily: 'Inter_600SemiBold' }}>Démo</EText>
              </PressableScale>
            ) : null}
            <PressableScale onPress={() => router.navigate('/profil')} accessibilityLabel="Ouvrir mon profil" style={styles.avatar}>
              <EText variant="rowTitle" tint={palette.sky800} style={{ fontSize: 14 }}>{student.firstName.charAt(0)}{student.lastName.charAt(0)}</EText>
            </PressableScale>
          </View>
        </Pad>

        <Pad style={{ marginTop: 22 }}>
          <Reveal index={0}>
            <EText variant="overline" tint={WARM}>{profile.classLabel} · {date}</EText>
            <Text style={[editorial.display, { fontSize: 34, lineHeight: 38, marginTop: 10 }]}>
              {getGreeting(today)}, <Em tint={palette.orange600}>{student.firstName}.</Em>
            </Text>
            <EText variant="lead" style={{ marginTop: 10 }}>{fr(welcomeLine(days, today, stats.activities > 0, resume ? 'resume' : 'none'))}</EText>
          </Reveal>
        </Pad>
      </View>

      <View style={{ marginTop: 22 }}>
        {SCENE === 'univers' ? (
          <UniversStage width={Math.min(width - 24, 480)} restStep={stepForActivity(resume?.kind)} data={univers} />
        ) : (
          <SculptureStage choice={choice} width={width - 24} subjectLabel={choice.subjectId ? subjectDisplayName(choice.subjectId) : null} />
        )}
      </View>

      {resume ? <ResumeReminder activity={resume} attempts={stats.attemptsByKey[attemptKey(resume)] ?? 1} /> : prochaine ? <PropositionReminder p={prochaine} /> : null}
    </EditorialScroll>
  );
}

/** Proposition du professeur, dans le même rappel discret : la décision, le sous-chapitre et la raison. */
function PropositionReminder({ p }: { p: PropositionVue }) {
  return (
    <Reveal index={2}>
      <PressableScale onPress={() => router.push(p.activite.lien)} accessibilityLabel={`${p.libelleDecision} : ${p.sousChapitre}. ${p.raison} ${p.activite.titre}, ${p.activite.type}.`} style={styles.reminder} pressedScale={0.98}>
        <View style={[styles.reminderDot, { backgroundColor: palette.sky600 }]} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="small" tint={ink.meta}>{fr(`Pour aujourd’hui · ${subjectDisplayName(p.subjectId)} · ${p.libelleDecision}`)}</EText>
          <EText variant="rowTitle" style={{ marginTop: 3 }} numberOfLines={2}>{fr(p.sousChapitre)}</EText>
          <MathTexteCourt t={fr(p.raison)} style={[editorial.small, { marginTop: 3 }]} />
        </View>
        <View style={styles.reminderGo}>
          <EText variant="link" style={{ fontSize: 13.5 }}>Ouvrir</EText>
          <Ionicons name="arrow-forward" size={15} color={palette.sky600} />
        </View>
      </PressableScale>
    </Reveal>
  );
}

/** Rappel discret : une phrase et une action, uniquement pour une activité réellement inachevée. */
function ResumeReminder({ activity, attempts }: { activity: Activity; attempts: number }) {
  const subject = activity.subjectId ? subjectDisplayName(activity.subjectId) : 'Matière à confirmer';
  const meta = [subject, ACTIVITY_KIND_LABEL[activity.kind].toLowerCase(), attempts > 1 ? `${attempts} tentatives` : null].filter(Boolean).join(' · ');
  return (
    <Reveal index={2}>
      <PressableScale
        onPress={() => router.push({ pathname: '/activite/[id]', params: { id: activity.id } })}
        accessibilityLabel={`Reprendre : ${activity.title}, ${meta}`}
        style={styles.reminder}
        pressedScale={0.98}
      >
        <View style={styles.reminderDot} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="small" tint={ink.meta}>{fr(`À reprendre · ${meta}`)}</EText>
          <EText variant="rowTitle" style={{ marginTop: 3 }} numberOfLines={2}>{activity.title}</EText>
        </View>
        <View style={styles.reminderGo}>
          <EText variant="link" style={{ fontSize: 13.5 }}>Reprendre</EText>
          <Ionicons name="arrow-forward" size={15} color={palette.sky600} />
        </View>
      </PressableScale>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontFamily: 'Fraunces_500Medium', fontSize: 17, letterSpacing: 3.5, color: palette.sky800 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: palette.sky100, alignItems: 'center', justifyContent: 'center' },
  demo: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 11, paddingVertical: 5, borderRadius: 999, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.orange100 },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14, marginHorizontal: 20, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.beige200 },
  reminderDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: palette.orange600 },
  reminderGo: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
