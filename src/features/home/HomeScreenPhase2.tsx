import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Em, ESection, EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS, subjectDisplayName } from '@/constants/curriculum';
import { QUIZZES } from '@/content/practice';
import { mockTip } from '@/data/mock/home';
import { propositionsAAfficher, type PropositionVue } from '@/tracking/propositions';
import { EditorialScroll, Pad, PAD } from '@/features/progress/blocks';
import { Reveal, ScrollReveal, usePreferences } from '@/motion';
import { useProgress } from '@/services/progressService';
import { useStudentProfile } from '@/services/studentProfile';
import { editorial, ink, palette } from '@/theme';
import { attemptKey } from '@/tracking/attempts';
import type { Stats } from '@/tracking/stats';
import { suggestQuiz, type Suggestion } from '@/tracking/suggest';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import { durationLabel, getGreeting } from '@/utils/format';
import { previousWeek, weekSummaryText, weekView, welcomeLine, workDaysText, type NextStep, type WeekView } from './homeModel';

/**
 * Accueil (Phase 2) : ce que l'élève fait MAINTENANT. Une seule action principale (« Pour aujourd'hui ») :
 * l'activité à reprendre, sinon la proposition du moteur d'orientation (le seul professeur qui choisit la prochaine
 * activité, mission mathématiques phase G), sinon — pour une matière sans référentiel — la suggestion de questionnaire,
 * sinon le choix d'un chapitre. Le bilan reste dans Progression.
 * Toutes les données viennent du journal d'activités ; seul le conseil de méthode est un contenu éditorial fixe.
 * Les anciens composants de l'accueil (dossier ./components) sont conservés dans le projet.
 */
const WARM = '#B5612A';
const nb = (s: string) => s.replace(/ (h|min)\b/g, ' $1');
/** Typographie française : espace insécable avant « : ; ! ? » (jamais de ponctuation seule en début de ligne). */
const fr = (s: string) => s.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

export function HomeScreenPhase2() {
  const profile = useStudentProfile();
  const { stats, activities, today, days } = useProgress();
  const prefs = usePreferences();
  const insets = useSafeAreaInsets();
  const dayKey = today.toDateString();
  const prochaine = useMemo(() => propositionsAAfficher(activities, { matieres: profile.subjects }, today.getTime())[0] ?? null, [activities, profile.subjects, dayKey]);
  // Questionnaire suggéré : seulement si le moteur d'orientation n'a rien (matières sans référentiel, comme l'anglais).
  const suggestion = useMemo(() => (prochaine ? null : suggestQuiz(activities, QUIZZES, profile.subjects, today)), [prochaine, activities, profile.subjects, dayKey]);
  const resume = stats.resumable[0];
  const next: NextStep = resume ? 'resume' : prochaine || suggestion ? 'suggestion' : 'learn';
  const week = weekView(days, today);
  const { student } = profile;
  const date = today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <EditorialScroll>
      <LinearGradient colors={['#FFF3E6', '#FFF8F0', ink.paper]} locations={[0, 0.55, 1]} style={{ paddingTop: insets.top + 12, paddingBottom: 6 }}>
        <Pad style={styles.who}>
          <PressableScale onPress={() => router.navigate('/profil')} accessibilityLabel="Ouvrir mon profil" style={styles.avatar}>
            <EText variant="rowTitle" tint={palette.sky800} style={{ fontSize: 14 }}>{student.firstName.charAt(0)}{student.lastName.charAt(0)}</EText>
          </PressableScale>
          {profile.isDemo ? (
            <PressableScale onPress={() => router.navigate('/profil')} accessibilityLabel="Compte de démonstration : voir le profil" style={styles.demo}>
              <Ionicons name="flask-outline" size={13} color={palette.orange600} />
              <EText variant="small" tint={palette.orange600} style={{ fontFamily: 'Inter_600SemiBold' }}>Démo</EText>
            </PressableScale>
          ) : null}
        </Pad>

        <Pad style={{ marginTop: 26 }}>
          <Reveal index={0}>
            <EText variant="overline" tint={WARM}>{profile.classLabel} · {date}</EText>
            <Text style={[editorial.display, { fontSize: 36, lineHeight: 40, marginTop: 12 }]} accessibilityRole="header">
              {getGreeting(today)}, <Em tint={palette.orange600}>{student.firstName}.</Em>
            </Text>
            <EText variant="lead" style={{ marginTop: 12 }}>{fr(welcomeLine(days, today, stats.activities > 0, next))}</EText>
          </Reveal>
        </Pad>

        <Reveal index={1}>
          <TodayBlock resume={resume} stats={stats} prochaine={prochaine} suggestion={suggestion} />
        </Reveal>
      </LinearGradient>

      {/* La proposition (ou la suggestion) n'apparaît ici que si le bloc principal est déjà occupé par une reprise. */}
      {resume && prochaine ? (
        <ScrollReveal>
          <Pad style={{ marginTop: 40 }}>
            <EText variant="overline" tint={palette.orange600}>Ensuite · {subjectDisplayName(prochaine.subjectId)} · {prochaine.libelleDecision}</EText>
            <EText variant="section" style={{ marginTop: 10 }}>{prochaine.sousChapitre}</EText>
            <EText variant="body" style={{ marginTop: 8 }}>{fr(prochaine.raison)}</EText>
            <PressableScale onPress={() => ouvrir(prochaine)} accessibilityLabel={`${prochaine.libelleDecision} : ${prochaine.activite.titre}, ${prochaine.activite.type}`} style={{ alignSelf: 'flex-start', marginTop: 12 }} hitSlop={8}>
              <EText variant="link">{`${prochaine.activite.titre} (${prochaine.activite.type}) →`}</EText>
            </PressableScale>
          </Pad>
        </ScrollReveal>
      ) : null}
      {resume && suggestion ? (
        <ScrollReveal>
          <Pad style={{ marginTop: 40 }}>
            <EText variant="overline" tint={palette.orange600}>Suggestion du jour · {subjectDisplayName(suggestion.quiz.subjectId)} · {REASON[suggestion.reason]}</EText>
            <EText variant="section" style={{ marginTop: 10 }}>{suggestion.quiz.title}</EText>
            <EText variant="body" style={{ marginTop: 8 }}>{fr(`${suggestion.quiz.questions.length} questions. ${suggestion.why}`)}</EText>
            <PressableScale onPress={() => startQuiz(suggestion)} accessibilityLabel={`Commencer le questionnaire ${suggestion.quiz.title}`} style={{ alignSelf: 'flex-start', marginTop: 12 }} hitSlop={8}>
              <EText variant="link">Commencer le questionnaire →</EText>
            </PressableScale>
          </Pad>
        </ScrollReveal>
      ) : null}

      <ScrollReveal>
        <Pad><Week week={week} today={today} goal={prefs.weeklyGoalMinutes} days={days} /></Pad>
      </ScrollReveal>

      <ScrollReveal>
        <Pad><Subjects items={stats.bySubject} /></Pad>
      </ScrollReveal>

      <ScrollReveal>
        <Tip />
      </ScrollReveal>
    </EditorialScroll>
  );
}

const REASON: Record<Suggestion['reason'], string> = { retry: 'à\u00a0reprendre', new: 'nouveau', review: 'révision' };
const startQuiz = (s: Suggestion) => router.push({ pathname: '/entrainement/[id]', params: { id: s.quiz.id } });
const ouvrir = (p: PropositionVue) => router.push(p.activite.lien);

/** Bloc principal : une seule action. Reprise → proposition du moteur → suggestion de questionnaire → choix d'un chapitre. */
function TodayBlock({ resume, stats, prochaine, suggestion }: { resume: Activity | undefined; stats: Stats; prochaine: PropositionVue | null; suggestion: Suggestion | null }) {
  let over: string, title: string, body: string, label: string, onPress: () => void;
  if (resume) {
    const n = stats.attemptsByKey[attemptKey(resume)] ?? 1;
    const s = resume.subjectId ? SUBJECTS[resume.subjectId] : null;
    over = 'Pour aujourd’hui · à reprendre';
    title = resume.title;
    body = `${[(resume.subjectId ? subjectDisplayName(resume.subjectId) : 'Matière à confirmer'), ACTIVITY_KIND_LABEL[resume.kind].toLowerCase(), n > 1 ? `${n} tentatives` : 'commencé'].join(' · ')}. Tu reprends là où tu en étais.`;
    label = 'Reprendre';
    onPress = () => router.push({ pathname: '/activite/[id]', params: { id: resume.id } });
  } else if (prochaine) {
    over = `Pour aujourd’hui · ${subjectDisplayName(prochaine.subjectId)} · ${prochaine.libelleDecision}`;
    title = prochaine.sousChapitre;
    body = `${prochaine.raison} ${prochaine.activite.titre} : ${prochaine.activite.type}.`;
    label = 'Commencer';
    onPress = () => ouvrir(prochaine);
  } else if (suggestion) {
    over = `Suggestion du jour · ${subjectDisplayName(suggestion.quiz.subjectId)}`;
    title = suggestion.quiz.title;
    body = `${suggestion.quiz.questions.length} questions. ${suggestion.why}`;
    label = 'Commencer';
    onPress = () => startQuiz(suggestion);
  } else {
    over = 'Pour aujourd’hui';
    title = 'Choisis un chapitre';
    body = 'Cours, questionnaires, flashcards et simulations sont rangés par matière et par chapitre.';
    label = 'Choisir un chapitre';
    onPress = () => router.navigate('/apprendre');
  }
  return (
    <View style={styles.today}>
      <EText variant="overline" tint={palette.sky200}>{over}</EText>
      <Text style={styles.todayTitle}>{title}</Text>
      <EText variant="body" tint="rgba(255,255,255,0.72)" style={{ marginTop: 6, fontSize: 13.5, lineHeight: 20 }}>{fr(body)}</EText>
      <PressableScale onPress={onPress} accessibilityLabel={`${label} : ${title}`} style={styles.todayGo}>
        <EText variant="button" tint={ink.text} style={{ flexShrink: 1 }}>{label}</EText>
        <Ionicons name="arrow-forward" size={17} color={palette.sky600} />
      </PressableScale>
    </View>
  );
}

/** Ta semaine : une case par jour (lundi → dimanche), minutes réelles ; la somme des cases = le total affiché. */
function Week({ week, today, goal, days }: { week: WeekView; today: Date; goal: number; days: Parameters<typeof previousWeek>[0] }) {
  const worked = week.minutes > 0 || week.activeDays > 0;
  const summary = weekSummaryText(week, goal, today, (m) => nb(durationLabel(m)));
  const prev = previousWeek(days, today);
  return (
    <ESection title="Ta semaine" action="Ma progression" onAction={() => router.navigate('/progression')} intro={fr(summary)}>
      <View style={styles.week} accessibilityLabel={week.boxes.map((b) => `${b.weekday} ${b.dayOfMonth} : ${b.future ? 'à venir' : b.label === '—' ? 'pas de travail' : b.label}`).join(', ')}>
        {week.boxes.map((b) => {
          const on = !b.future && (b.minutes > 0 || b.active);
          return (
            <View key={b.date} style={styles.dayCol}>
              <Text style={[styles.dayName, b.isToday && { color: palette.orange600 }, b.future && { color: ink.faint }]}>{b.isToday ? 'auj.' : b.weekday}</Text>
              <Text style={[styles.dayNum, b.isToday && { color: palette.orange600 }, b.future && { color: ink.faint }]}>{b.dayOfMonth}</Text>
              <View style={[styles.box, on && styles.boxOn, b.isToday && styles.boxToday, b.isToday && !on && { backgroundColor: palette.white }, b.future && styles.boxFuture]}>
                {b.label.endsWith(' min') ? (
                  <>
                    <Text style={[styles.boxNum, on && { color: palette.white }]}>{b.label.slice(0, -4)}</Text>
                    <Text style={[styles.boxUnit, on && { color: 'rgba(255,255,255,0.85)' }]}>min</Text>
                  </>
                ) : (
                  <Text style={[styles.boxText, on && { color: palette.white }, b.isToday && !on && { color: palette.orange600 }]}>{b.label}</Text>
                )}
              </View>
            </View>
          );
        })}
      </View>
      <View style={styles.key}>
        <View style={styles.keyItem}><View style={[styles.keySwatch, { backgroundColor: palette.sky600 }]} /><EText variant="small">minutes de travail</EText></View>
        <View style={styles.keyItem}><View style={[styles.keySwatch, { borderWidth: 2, borderColor: palette.orange600 }]} /><EText variant="small">aujourd’hui</EText></View>
        <View style={styles.keyItem}><View style={[styles.keySwatch, styles.boxFuture]} /><EText variant="small">à venir</EText></View>
      </View>
      {!worked && (prev.minutes > 0 || prev.activeDays > 0) ? (
        <EText variant="meta" style={{ marginTop: 10 }}>Semaine dernière{'\u00a0'}: {nb(durationLabel(prev.minutes))}, en {workDaysText(prev.activeDays)}.</EText>
      ) : null}
    </ESection>
  );
}

/** Mes matières : accès direct ; pointillés = pas encore commencée. Les pourcentages restent dans Progression. */
function Subjects({ items }: { items: Stats['bySubject'] }) {
  return (
    <ESection title="Mes matières" action="Apprendre" onAction={() => router.navigate('/apprendre')}>
      <View style={styles.pills}>
        {items.map((it) => {
          const s = SUBJECTS[it.subjectId];
          const started = it.activities > 0;
          return (
            <PressableScale key={it.subjectId} onPress={() => router.push({ pathname: '/matiere/[id]', params: { id: it.subjectId } })} accessibilityLabel={`${s.name}${started ? '' : ', pas encore commencée'}`} style={[styles.pill, !started && styles.pillNew]} pressedScale={0.96}>
              {started ? <View style={[styles.pillDot, { backgroundColor: s.tint }]} /> : null}
              <Text style={[styles.pillText, !started && { color: ink.meta }]}>{subjectDisplayName(it.subjectId)}</Text>
            </PressableScale>
          );
        })}
      </View>
      {items.some((i) => !i.activities) ? <EText variant="meta" style={{ marginTop: 12 }}>{fr('En pointillés : pas encore commencées.')}</EText> : null}
    </ESection>
  );
}

/** Conseil de méthode : la première phrase en citation, la suite en dessous. */
function Tip() {
  const i = mockTip.body.indexOf('. ');
  const quote = i > 0 ? mockTip.body.slice(0, i + 1) : mockTip.body;
  const rest = i > 0 ? mockTip.body.slice(i + 2) : '';
  return (
    <View style={styles.tip}>
      <EText variant="overline" tint={palette.orange600}>Conseil de méthode</EText>
      <Text style={styles.tipQuote}>{quote}</Text>
      {rest ? <EText variant="meta" style={{ marginTop: 8 }}>{rest}</EText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  who: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: palette.sky100, alignItems: 'center', justifyContent: 'center' },
  demo: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 11, paddingVertical: 5, borderRadius: 999, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.orange100 },
  today: { marginTop: 30, marginHorizontal: PAD, padding: 20, paddingBottom: 18, borderRadius: 22, backgroundColor: ink.text },
  todayTitle: { fontFamily: 'Fraunces_500Medium', fontSize: 23, lineHeight: 28, color: palette.white, marginTop: 10 },
  todayGo: { flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'flex-start', marginTop: 16, paddingVertical: 11, paddingHorizontal: 17, borderRadius: 999, backgroundColor: palette.white, maxWidth: '100%' },
  week: { flexDirection: 'row', gap: 6, marginTop: 14 },
  dayCol: { flex: 1, minWidth: 0, alignItems: 'center' },
  dayName: { fontFamily: 'Inter_600SemiBold', fontSize: 11, lineHeight: 14, color: ink.meta },
  dayNum: { fontFamily: 'Fraunces_500Medium', fontSize: 15, lineHeight: 19, color: ink.text, marginTop: 2 },
  box: { alignSelf: 'stretch', height: 46, marginTop: 8, borderRadius: 12, backgroundColor: palette.beige100, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  boxOn: { backgroundColor: palette.sky600 },
  boxToday: { borderWidth: 2, borderColor: palette.orange600 },
  boxFuture: { backgroundColor: 'transparent', borderWidth: 1.5, borderStyle: 'dashed', borderColor: palette.beige200 },
  boxNum: { fontFamily: 'Inter_700Bold', fontSize: 13, lineHeight: 16, color: ink.text },
  boxUnit: { fontFamily: 'Inter_500Medium', fontSize: 10.5, lineHeight: 13, color: ink.meta },
  boxText: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: ink.faint },
  key: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 6, marginTop: 12 },
  keyItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  keySwatch: { width: 12, height: 12, borderRadius: 4 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 8, maxWidth: '100%', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.beige200 },
  pillNew: { backgroundColor: 'transparent', borderStyle: 'dashed' },
  pillDot: { width: 8, height: 8, borderRadius: 4 },
  // Pas de flexShrink : dans une étiquette dont la largeur dépend de son texte, Android peut arrondir la mesure vers le bas
  // et rogner la dernière lettre. Le nom garde sa largeur naturelle (l'étiquette reste limitée à la largeur de l'écran).
  pillText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, lineHeight: 19, color: ink.text },
  tip: { marginTop: 48, marginHorizontal: PAD, paddingLeft: 16, borderLeftWidth: 3, borderLeftColor: palette.orange600 },
  tipQuote: { fontFamily: 'Fraunces_500Medium_Italic', fontSize: 20, lineHeight: 27, color: ink.text, marginTop: 10 },
});
