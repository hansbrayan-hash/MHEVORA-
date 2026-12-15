import { Ionicons } from '@expo/vector-icons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { getLesson } from '@/content';
import { getQuiz } from '@/content/practice';
import { chaptersOf } from '@/content/programme';
import { subjectDisplayName, SUBJECTS } from '@/constants/curriculum';
import { chapterContent } from '@/features/learn/LearnScreen';
import { chapterCoverage } from '@/features/progress/coverage';
import { GLYPH } from '@/features/subject/glyphs';
import { getSimulation } from '@/lab';
import { SIMULATION_ID } from '@/lab/simulations/titration/content';
import { ink, palette } from '@/theme';
import type { SubjectId } from '@/types/education';
import type { CardKey } from './timeline';

/**
 * Cartes de la scène d'accueil : de VRAIS éléments de l'application, en miniature, avec les vraies données
 * (matières de l'élève, plan des chapitres, cours sur les suites, quiz, simulation du LAB, chapitres travaillés).
 * Elles sont décoratives dans la scène (le bouton d'action, lui, ouvre l'écran réel) : rien n'y est inventé.
 */

export const CARD_W = 214;

const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? 's' : ''}`;

function subjectMeta(id: SubjectId): string {
  const chapters = chaptersOf(id);
  if (!chapters.length) return 'Chapitres en préparation';
  const withCourse = chapters.filter((c) => chapterContent(id, c).lessons.length > 0).length;
  return withCourse ? `${plural(chapters.length, 'chapitre')} · ${withCourse} avec un cours` : `${plural(chapters.length, 'chapitre')} · cours en préparation`;
}

function Apprendre({ subjects }: { subjects: SubjectId[] }) {
  return (
    <View style={s.pad}>
      <Text style={s.over}>Apprendre</Text>
      {subjects.slice(0, 4).map((id, i) => (
        <View key={id} style={[s.row, i === 3 && { borderBottomWidth: 0 }]}>
          <View style={[s.glyph, { backgroundColor: SUBJECTS[id].tintSoft }]}><Text style={[s.glyphT, { color: SUBJECTS[id].tint }]}>{GLYPH[id]}</Text></View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={s.rowT} numberOfLines={1}>{subjectDisplayName(id)}</Text>
            <Text style={s.meta} numberOfLines={1}>{subjectMeta(id)}</Text>
          </View>
          <Ionicons name="chevron-forward" size={11} color={ink.faint} />
        </View>
      ))}
    </View>
  );
}

function Matiere() {
  const chapters = chaptersOf('maths').slice(0, 4);
  return (
    <View style={s.pad}>
      <Text style={s.over}>Terminale C</Text>
      <Text style={s.h1}>Mathématiques</Text>
      <View style={s.tabs}>
        {['Cours', 'Question', 'Épreuves', 'Exercices', 'Bilan'].map((t, i) => <Text key={t} style={[s.tab, i === 0 && s.tabOn]}>{t}</Text>)}
      </View>
      {chapters.map((c, i) => {
        const has = chapterContent('maths', c).lessons.length > 0;
        return (
          <View key={c.id} style={[s.row, i === chapters.length - 1 && { borderBottomWidth: 0 }]}>
            <Text style={s.num}>{String(i + 1).padStart(2, '0')}</Text>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[s.rowT, !has && { color: ink.meta }]} numberOfLines={1}>{c.title}</Text>
              <Text style={s.meta} numberOfLines={1}>{has ? 'Cours disponible' : 'En préparation'}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Cours() {
  const lesson = getLesson('maths-suites');
  const prop = lesson?.blocks.find((b) => b.type === 'property');
  if (!lesson || !prop || prop.type !== 'property') return <View style={s.pad}><Text style={s.rowT}>Cours sur les suites</Text></View>;
  return (
    <View style={[s.pad, { backgroundColor: '#EEF6FD' }]}>
      <Text style={s.over}>{lesson.title}</Text>
      <Text style={[s.over, { color: palette.sky600, marginTop: 6 }]}>Propriété</Text>
      <Text style={s.rowT}>{prop.title}</Text>
      {prop.text ? <Text style={[s.meta, { marginTop: 2 }]} numberOfLines={3}>{prop.text}</Text> : null}
      {prop.formula ? <View style={s.formula}><Text style={s.formulaT}>{prop.formula}</Text></View> : null}
    </View>
  );
}

function Question() {
  return (
    <View style={s.pad}>
      <Text style={s.h1}>Poser une question</Text>
      <Text style={s.meta}>Texte, photo d’un exercice ou du brouillon, PDF, épreuve complète.</Text>
      <View style={s.input}><Text style={[s.meta, { color: ink.faint }]}>Écris ta question, ou envoie une photo…</Text></View>
      <View style={s.chips}>
        {[['camera-outline', 'Photo d’exercice'], ['document-outline', 'PDF'], ['copy-outline', 'Épreuve complète']].map(([icon, t]) => (
          <View key={t} style={s.chip}><Ionicons name={icon as 'camera-outline'} size={10} color={palette.sky800} /><Text style={s.chipT}>{t}</Text></View>
        ))}
      </View>
    </View>
  );
}

function Quiz() {
  const quiz = getQuiz('quiz-maths-suites-1');
  const q = quiz?.questions[0];
  if (!quiz || !q) return null;
  return (
    <View style={s.pad}>
      <Text style={[s.over, { color: palette.sky600 }]}>{subjectDisplayName(quiz.subjectId)}</Text>
      <Text style={s.rowT}>{quiz.title}</Text>
      <Text style={[s.over, { marginTop: 6 }]}>Question 1 / {quiz.questions.length}</Text>
      <Text style={[s.rowT, { fontSize: 11 }]}>{q.prompt}</Text>
      {q.choices.slice(0, 3).map((c, i) => (
        <View key={c} style={[s.choice, i === q.answer && s.choiceOk]}>
          <Text style={s.meta} numberOfLines={1}>{c}</Text>
          {i === q.answer ? <Ionicons name="checkmark-circle" size={11} color={palette.success} /> : null}
        </View>
      ))}
      <Text style={[s.meta, s.expl]} numberOfLines={3}>{q.explanation}</Text>
    </View>
  );
}

function Lab() {
  const sim = getSimulation(SIMULATION_ID);
  return (
    <View style={s.pad}>
      <Text style={[s.over, { color: palette.orange600 }]}>MHÉVORA LAB</Text>
      <Text style={s.h2}>{sim?.title ?? 'Dosage acide fort – base forte'}</Text>
      <Text style={s.meta} numberOfLines={2}>{sim?.subtitle ?? ''}</Text>
      {[['play-circle-outline', 'Démonstration'], ['compass-outline', 'Guidée'], ['ribbon-outline', 'Pratique']].map(([icon, t]) => (
        <View key={t} style={s.mode}>
          <Ionicons name={icon as 'play-circle-outline'} size={13} color={palette.sky600} />
          <Text style={[s.rowT, { flex: 1, fontSize: 11 }]}>{t}</Text>
          <View style={s.launch}><Text style={s.launchT}>Lancer</Text></View>
        </View>
      ))}
    </View>
  );
}

function Progression({ subjects, worked }: { subjects: SubjectId[]; worked: { subjectId: SubjectId; chapterId: string }[] }) {
  const items = subjects.slice(0, 6).map((id) => chapterCoverage(id, worked));
  const S = 34;
  const r = (S - 4) / 2;
  const len = 2 * Math.PI * r;
  return (
    <View style={s.pad}>
      <Text style={s.h1}>Ta progression</Text>
      <Text style={s.meta}>Chapitres travaillés, matière par matière.</Text>
      <View style={s.rings}>
        {items.map((c) => (
          <View key={c.subjectId} style={s.ring}>
            <View style={{ width: S, height: S }}>
              <Svg width={S} height={S}>
                <Circle cx={S / 2} cy={S / 2} r={r} stroke={palette.beige100} strokeWidth={4} fill="none" />
                {c.worked > 0 ? <Circle cx={S / 2} cy={S / 2} r={r} stroke={SUBJECTS[c.subjectId].tint} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={`${c.ratio * len} ${len}`} transform={`rotate(-90 ${S / 2} ${S / 2})`} /> : null}
              </Svg>
              <View style={StyleSheet.absoluteFill}><Text style={s.ringN}>{c.worked}<Text style={s.ringT}>/{c.total}</Text></Text></View>
            </View>
            <Text style={s.ringL} numberOfLines={1}>{SUBJECTS[c.subjectId].shortName}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export interface CardData {
  subjects: SubjectId[];
  worked: { subjectId: SubjectId; chapterId: string }[];
}

export const PreviewCard = memo(function PreviewCard({ card, data }: { card: CardKey; data: CardData }) {
  switch (card) {
    case 'apprendre': return <Apprendre subjects={data.subjects} />;
    case 'matiere': return <Matiere />;
    case 'cours': return <Cours />;
    case 'question': return <Question />;
    case 'quiz': return <Quiz />;
    case 'lab': return <Lab />;
    case 'progression': return <Progression subjects={data.subjects} worked={data.worked} />;
  }
});

const s = StyleSheet.create({
  pad: { padding: 12 },
  over: { fontFamily: 'Inter_700Bold', fontSize: 7.5, letterSpacing: 1.1, textTransform: 'uppercase', color: ink.meta },
  h1: { fontFamily: 'Fraunces_500Medium', fontSize: 17, color: ink.text, marginTop: 2, marginBottom: 2 },
  h2: { fontFamily: 'Inter_700Bold', fontSize: 14, lineHeight: 17, color: ink.text, marginTop: 3, marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  glyph: { width: 22, height: 22, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  glyphT: { fontFamily: 'Fraunces_500Medium', fontSize: 12 },
  rowT: { fontFamily: 'Inter_600SemiBold', fontSize: 11.5, color: ink.text },
  meta: { fontFamily: 'Inter_400Regular', fontSize: 9, lineHeight: 12.5, color: ink.meta },
  num: { fontFamily: 'Fraunces_400Regular', fontSize: 12, color: palette.sky600, width: 16 },
  tabs: { flexDirection: 'row', gap: 8, marginVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  tab: { fontFamily: 'Inter_500Medium', fontSize: 8.5, color: ink.meta, paddingBottom: 4 },
  tabOn: { color: ink.text, borderBottomWidth: 1.5, borderBottomColor: palette.sky600 },
  formula: { marginTop: 7, backgroundColor: palette.white, borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  formulaT: { fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 18, color: ink.text, textAlign: 'center' },
  input: { marginTop: 7, height: 38, borderRadius: 8, borderWidth: 1, borderColor: palette.sky100, padding: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 7 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: palette.sky50, borderRadius: 999, paddingHorizontal: 6, paddingVertical: 3 },
  chipT: { fontFamily: 'Inter_600SemiBold', fontSize: 8, color: palette.sky800 },
  choice: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: palette.sky100, borderRadius: 7, paddingHorizontal: 6, paddingVertical: 4, marginTop: 4 },
  choiceOk: { borderColor: palette.success, backgroundColor: palette.successSoft },
  expl: { marginTop: 5, backgroundColor: palette.beige50, borderRadius: 6, padding: 5 },
  mode: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6, backgroundColor: palette.white, borderRadius: 8, borderWidth: 1, borderColor: palette.beige100, padding: 6 },
  launch: { backgroundColor: palette.sky500, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  launchT: { fontFamily: 'Inter_700Bold', fontSize: 8.5, color: palette.white },
  rings: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 6, rowGap: 6 },
  ring: { width: '33.3%', alignItems: 'center' },
  ringN: { fontFamily: 'Inter_700Bold', fontSize: 9.5, color: ink.text, textAlign: 'center', lineHeight: 34 },
  ringT: { fontFamily: 'Inter_500Medium', fontSize: 7.5, color: ink.meta },
  ringL: { fontFamily: 'Inter_600SemiBold', fontSize: 8, color: ink.text, marginTop: 2 },
});
