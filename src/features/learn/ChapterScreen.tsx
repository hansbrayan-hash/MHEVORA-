import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS, subjectDisplayName } from '@/constants/curriculum';
import { chaptersOf, findChapter } from '@/content/programme';
import { seancesDuChapitre } from '@/content/seances';
import { BackLink, EditorialScroll, PAD } from '@/features/progress/blocks';
import { Reveal } from '@/motion';
import { fonts, ink, palette } from '@/theme';
import { useActivities } from '@/tracking/store';
import type { SubjectId } from '@/types/education';
import { chapterContent } from './LearnScreen';
import { frenchTypo as fr, lessonOutline, lessonStatus, LESSON_STATUS_LABEL } from './lessonModel';

const SUCCESS_FG = '#2C7A52';

/**
 * Un chapitre = un chemin en trois temps : le cours, puis les flashcards (vérifier ce qu'on a retenu),
 * puis les exercices (appliquer). Chaque étape n'affiche que du contenu réellement disponible.
 */
export function ChapterScreen({ subjectId, chapterId }: { subjectId: SubjectId; chapterId: string }) {
  const insets = useSafeAreaInsets();
  const subject = SUBJECTS[subjectId];
  const chapter = findChapter(subjectId, chapterId)!;
  const number = chaptersOf(subjectId).indexOf(chapter) + 1;
  const activities = useActivities();
  const { lessons, sims, quizzes, decks } = chapterContent(subjectId, chapter);
  const practiceSims = sims.filter((s) => s.modes.includes('practice'));
  const dark = darker(subject.tint);
  const exercises = quizzes.length + practiceSims.length;

  return (
    <EditorialScroll noTabBar>
      <LinearGradient colors={[soft(subject.tint, 0.82), ink.paper]} style={{ paddingTop: insets.top + 6, paddingBottom: 8 }}>
        <View style={{ paddingHorizontal: PAD }}>
          <BackLink label={subjectDisplayName(subjectId)} fallback="/apprendre" />
          <Reveal index={0} style={{ marginTop: 18 }}>
            <EText variant="overline" tint={dark}>{`${subjectDisplayName(subjectId)} · Chapitre ${number}`}</EText>
            <Text style={styles.title} accessibilityRole="header">{fr(chapter.title)}</Text>
            <EText variant="lead" style={{ marginTop: 12 }}>
              Lis d’abord le cours, vérifie ensuite ce que tu as retenu, puis applique avec les exercices.
            </EText>
          </Reveal>
          {chapter.notions?.length ? (
            <View style={styles.notions}>
              {chapter.notions.map((n) => (
                <View key={n.id} style={styles.notion}>
                  <EText variant="small" tint={ink.body}>{fr(n.label)}</EText>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: PAD, marginTop: 18 }}>
        {seancesDuChapitre(subjectId, chapterId).map((se) => {
          const ref = `seance:${se.id}`;
          const miennes = activities.filter((a) => !a.deleted && a.refId === ref);
          const enCours = miennes.some((a) => a.status !== 'completed' && a.status !== 'abandoned' && Array.isArray(a.resume?.actions) && (a.resume!.actions as unknown[]).length > 0);
          const faites = miennes.filter((a) => a.status === 'completed').length;
          const etat = enCours ? 'Reprendre là où tu t’étais arrêté' : faites ? `Séance faite ${faites} fois · tu peux la refaire` : 'Nouvelle séance';
          return (
            <PressableScale key={se.id} onPress={() => router.push({ pathname: '/seance/[id]', params: { id: se.id } })} accessibilityLabel={`Séance guidée : ${se.titre}. ${etat}`} pressedScale={0.99} style={{ marginBottom: 22 }}>
              <View style={[styles.card, styles.seance, { borderColor: soft(subject.tint, 0.4) }]}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <EText variant="overline" tint={dark}>Séance guidée avec le professeur</EText>
                  <EText variant="rowTitle" style={{ marginTop: 4 }}>{fr(se.titre)}</EText>
                  <EText variant="meta" style={{ marginTop: 3 }}>Explications, questions et aide adaptée à tes réponses.</EText>
                  <EText variant="small" style={{ marginTop: 6 }} tint={enCours ? palette.orange600 : undefined}>{etat}</EText>
                  <EText variant="small" style={{ marginTop: 2 }}>Rédigé par MHÉVORA, à relire par un enseignant.</EText>
                </View>
                <View style={[styles.play, { backgroundColor: subject.tint }]}>
                  <Ionicons name="school-outline" size={18} color={palette.white} />
                </View>
              </View>
            </PressableScale>
          );
        })}
        <Step n={1} title="Le cours" tint={subject.tint} active={lessons.length > 0}>
          {lessons.length ? (
            lessons.map((l) => {
              const status = lessonStatus(activities, l!.id);
              return (
                <PressableScale key={l!.id} onPress={() => router.push({ pathname: '/lecon/[id]', params: { id: l!.id } })} accessibilityLabel={`Lire le cours ${l!.title}, ${LESSON_STATUS_LABEL[status]}`} pressedScale={0.99}>
                  <View style={styles.card}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <EText variant="rowTitle">{fr(l!.title)}</EText>
                      <EText variant="meta" style={{ marginTop: 3 }}>{`Environ ${l!.minutes} min · ${lessonOutline(l!.blocks).length} parties`}</EText>
                      <View style={styles.statusRow}>
                        {status === 'read' ? <Ionicons name="checkmark-circle" size={14} color={SUCCESS_FG} /> : <View style={[styles.statusDot, { backgroundColor: status === 'started' ? palette.orange600 : ink.faint }]} />}
                        <EText variant="small" tint={status === 'read' ? SUCCESS_FG : undefined}>{LESSON_STATUS_LABEL[status]}</EText>
                      </View>
                    </View>
                    <View style={[styles.play, { backgroundColor: subject.tint }]}>
                      <Ionicons name={status === 'new' ? 'book-outline' : 'reader-outline'} size={18} color={palette.white} />
                    </View>
                  </View>
                </PressableScale>
              );
            })
          ) : (
            <EText variant="body">Le cours de ce chapitre est en cours de rédaction.</EText>
          )}
        </Step>

        <Step n={2} title="Vérifie ce que tu as retenu" tint={subject.tint} active={decks.length > 0}>
          {decks.length ? (
            decks.map((d) => <Row key={d.id} icon="albums-outline" title={d.title} meta={`Flashcards · ${d.cards.length} cartes`} onPress={() => router.push({ pathname: '/entrainement/[id]', params: { id: d.id } })} tint={dark} />)
          ) : (
            <EText variant="body">Les flashcards de ce chapitre arrivent à la prochaine étape de MHÉVORA.</EText>
          )}
        </Step>

        <Step n={3} title="Les exercices" tint={subject.tint} active={exercises > 0} last>
          {exercises ? (
            <>
              {quizzes.map((q) => <Row key={q.id} icon="help-circle-outline" title={q.title} meta={`Questionnaire · ${q.questions.length} questions`} onPress={() => router.push({ pathname: '/entrainement/[id]', params: { id: q.id } })} tint={dark} />)}
              {practiceSims.map((s) => <Row key={s.id} icon="flask-outline" title={s.title} meta={`Exercice pratique · MHÉVORA LAB · ${s.estimatedMinutes} min`} onPress={() => router.push({ pathname: '/lab/[id]', params: { id: s.id, mode: 'practice' } })} tint={dark} />)}
            </>
          ) : (
            <EText variant="body">Pas encore d’exercice pour ce chapitre.</EText>
          )}
        </Step>

        <EText variant="small" style={{ marginTop: 28 }}>Plan de chapitres indicatif&nbsp;: le programme officiel n’est pas encore validé.</EText>
      </View>
    </EditorialScroll>
  );
}

function Step({ n, title, tint, active, last, children }: { n: number; title: string; tint: string; active: boolean; last?: boolean; children: ReactNode }) {
  return (
    <View style={styles.step}>
      <View style={styles.railCol}>
        <View style={[styles.num, active ? { backgroundColor: tint, borderColor: tint } : null]}>
          <Text style={[styles.numText, active ? { color: palette.white } : null]}>{n}</Text>
        </View>
        {!last ? <View style={styles.rail} /> : null}
      </View>
      <View style={{ flex: 1, minWidth: 0, paddingBottom: last ? 0 : 30 }}>
        <Text style={styles.stepTitle} accessibilityRole="header">{title}</Text>
        <View style={{ marginTop: 10, gap: 10 }}>{children}</View>
      </View>
    </View>
  );
}

function Row({ icon, title, meta, onPress, tint }: { icon: keyof typeof Ionicons.glyphMap; title: string; meta: string; onPress: () => void; tint: string }) {
  return (
    <PressableScale onPress={onPress} accessibilityLabel={`${meta} : ${title}`} pressedScale={0.99}>
      <View style={styles.card}>
        <Ionicons name={icon} size={20} color={tint} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle">{fr(title)}</EText>
          <EText variant="meta" style={{ marginTop: 2 }}>{meta}</EText>
        </View>
        <Ionicons name="chevron-forward" size={18} color={ink.faint} />
      </View>
    </PressableScale>
  );
}

function darker(hex: string, k = 0.72): string {
  if (!hex.startsWith('#')) return hex;
  const v = parseInt(hex.slice(1), 16);
  const c = (x: number) => Math.round(x * k);
  return `rgb(${c((v >> 16) & 255)}, ${c((v >> 8) & 255)}, ${c(v & 255)})`;
}
function soft(hex: string, amount: number): string {
  if (!hex.startsWith('#')) return hex;
  const v = parseInt(hex.slice(1), 16);
  const c = (x: number) => Math.round(x + (255 - x) * amount);
  return `rgb(${c((v >> 16) & 255)}, ${c((v >> 8) & 255)}, ${c(v & 255)})`;
}

const styles = StyleSheet.create({
  seance: { borderWidth: 1.5 },
  title: { fontFamily: fonts.serif, fontSize: 33, lineHeight: 39, letterSpacing: -0.3, color: ink.text, marginTop: 8 },
  notions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 18 },
  notion: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.75)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(19,36,58,0.14)', maxWidth: '100%' },
  step: { flexDirection: 'row', gap: 14 },
  railCol: { alignItems: 'center', width: 30 },
  num: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, borderColor: 'rgba(19,36,58,0.2)', alignItems: 'center', justifyContent: 'center', backgroundColor: ink.paper },
  numText: { fontFamily: fonts.sansSemi, fontSize: 14, lineHeight: 18, color: ink.meta },
  rail: { flex: 1, width: 1.5, backgroundColor: 'rgba(19,36,58,0.12)', marginTop: 4 },
  stepTitle: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28, color: ink.text, marginTop: 1 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, backgroundColor: palette.white, borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(19,36,58,0.12)' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  play: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
