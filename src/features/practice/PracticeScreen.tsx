import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeInRight, ZoomIn } from 'react-native-reanimated';
import { AppText, Button, Card, Chip, EmptyState, PressableScale, ProgressBar, Screen } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { getDeck, getQuiz, type FlashcardDeck, type Quiz } from '@/content/practice';
import { haptic, useReduceMotion } from '@/motion';
import { colors, motion, palette, radius, spacing } from '@/theme';
import { choiceOrder, scoreDeck, scoreQuiz } from '@/tracking/practice';
import { completeActivity, getActivity, startActivity, updateActivity } from '@/tracking/store';
import { useActivityTimer } from '@/tracking/useActivityTimer';

/** Questionnaire ou flashcards : chaque réponse est enregistrée au fil de l'eau ; une session interrompue se reprend. */
export function PracticeScreen({ id, resume }: { id: string; resume?: string }) {
  const quiz = getQuiz(id);
  const deck = getDeck(id);
  if (quiz) return <QuizRunner quiz={quiz} resumeId={resume} />;
  if (deck) return <DeckRunner deck={deck} resumeId={resume} />;
  return <EmptyState icon="help-circle-outline" title="Entraînement introuvable" description="Cet entraînement n’existe pas ou plus." />;
}

/** Démarre ou reprend l'activité (même session si l'élève revient). */
function useSession(kind: 'quiz' | 'flashcards', content: Quiz | FlashcardDeck, resumeId?: string) {
  const [activityId, setActivityId] = useState<string | undefined>();
  useEffect(() => {
    const previous = resumeId ? getActivity(resumeId) : undefined;
    if (previous && previous.status !== 'completed' && previous.refId === content.id) setActivityId(previous.id);
    else
      setActivityId(
        startActivity({ kind, refId: content.id, subjectId: content.subjectId, chapterId: content.chapterId, title: content.title, classification: { source: 'catalog', confidence: 1, status: 'confirmed' }, resume: { index: 0, answers: [] } }).id,
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content.id]);
  const saved = activityId ? (getActivity(activityId)?.resume as { index: number; answers: (number | boolean | null)[] } | undefined) : undefined;
  return { activityId, saved };
}

function Header({ title, subjectId, index, total }: { title: string; subjectId: Quiz['subjectId']; index: number; total: number }) {
  const s = SUBJECTS[subjectId];
  return (
    <View style={{ gap: spacing.sm }}>
      <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace('/apprendre'))} style={styles.back} accessibilityLabel="Quitter (reprise possible)">
        <Ionicons name="close" size={22} color={colors.text} />
        <AppText variant="caption" color="textSecondary">Quitter · tu pourras reprendre</AppText>
      </PressableScale>
      <Chip label={s.name} color={s.tint} background={s.tintSoft} />
      <AppText variant="title">{title}</AppText>
      <ProgressBar value={total ? index / total : 0} color={s.tint} trackColor={s.tintSoft} />
    </View>
  );
}

function QuizRunner({ quiz, resumeId }: { quiz: Quiz; resumeId?: string }) {
  const { activityId, saved } = useSession('quiz', quiz, resumeId);
  const reduced = useReduceMotion();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState<ReturnType<typeof scoreQuiz> | null>(null);
  const onInteraction = useActivityTimer(activityId, () => (done ? undefined : { index, answers }));

  useEffect(() => {
    if (saved) {
      setIndex(saved.index ?? 0);
      setAnswers((saved.answers as (number | null)[]) ?? []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activityId]);

  const q = quiz.questions[index];
  const order = q ? choiceOrder(`${quiz.id}/${q.id}`, q.choices.length) : [];

  function answer(choice: number) {
    if (picked !== null || !activityId) return;
    onInteraction();
    setPicked(choice);
    const next = [...answers];
    next[index] = choice;
    setAnswers(next);
    if (choice === q.answer) haptic.success();
    else haptic.warning();
    updateActivity(activityId, { resume: { index: index + 1, answers: next } });
  }

  function nextQuestion() {
    setPicked(null);
    if (index + 1 < quiz.questions.length) return setIndex(index + 1);
    const r = scoreQuiz(quiz, answers, Date.now());
    setDone(r);
    if (activityId) completeActivity(activityId, { result: { score: r.score, correct: r.correct, total: r.total, answers: quiz.questions.map((x, i) => ({ prompt: x.prompt, answer: answers[i] !== null && answers[i] !== undefined ? x.choices[answers[i]!] : '—', correct: answers[i] === x.answer })) }, evidence: r.evidence, errors: r.errors });
  }

  if (done) return <Summary title={quiz.title} subjectId={quiz.subjectId} score={done.score} detail={`${done.correct} bonne${done.correct > 1 ? 's' : ''} réponse${done.correct > 1 ? 's' : ''} sur ${done.total}`} errors={done.errors.map((e) => e.label)} />;

  return (
    <Screen noTabBar>
      <View onTouchStart={onInteraction} style={{ gap: spacing.lg }}>
        <Header title={quiz.title} subjectId={quiz.subjectId} index={index} total={quiz.questions.length} />
        {q ? (
          <Animated.View key={q.id} entering={reduced ? undefined : FadeInRight.duration(motion.duration.base)} style={{ gap: spacing.md }}>
            <AppText variant="overline" color="textSecondary">Question {index + 1} / {quiz.questions.length}</AppText>
            <AppText variant="subtitle">{q.prompt}</AppText>
            {order.map((c) => {
              const isAnswer = c === q.answer;
              const state = picked === null ? 'idle' : isAnswer ? 'right' : c === picked ? 'wrong' : 'idle';
              return (
                <PressableScale key={c} onPress={() => answer(c)} disabled={picked !== null} accessibilityLabel={q.choices[c]}>
                  <View style={[styles.choice, state === 'right' && styles.right, state === 'wrong' && styles.wrong]}>
                    <AppText style={{ flex: 1 }}>{q.choices[c]}</AppText>
                    {state === 'right' ? <Ionicons name="checkmark-circle" size={22} color={colors.success} /> : state === 'wrong' ? <Ionicons name="close-circle" size={22} color={colors.danger} /> : null}
                  </View>
                </PressableScale>
              );
            })}
            {picked !== null ? (
              <Animated.View entering={reduced ? undefined : FadeInDown.duration(motion.duration.base)} style={{ gap: spacing.md }}>
                <Card variant="muted">
                  <AppText variant="caption">{q.explanation}</AppText>
                </Card>
                <Button label={index + 1 < quiz.questions.length ? 'Question suivante' : 'Voir le bilan'} icon="arrow-forward" onPress={nextQuestion} />
              </Animated.View>
            ) : null}
          </Animated.View>
        ) : null}
      </View>
    </Screen>
  );
}

function DeckRunner({ deck, resumeId }: { deck: FlashcardDeck; resumeId?: string }) {
  const { activityId, saved } = useSession('flashcards', deck, resumeId);
  const reduced = useReduceMotion();
  const [index, setIndex] = useState(0);
  const [known, setKnown] = useState<(boolean | null)[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState<ReturnType<typeof scoreDeck> | null>(null);
  const onInteraction = useActivityTimer(activityId, () => (done ? undefined : { index, answers: known }));

  useEffect(() => {
    if (saved) {
      setIndex(saved.index ?? 0);
      setKnown((saved.answers as (boolean | null)[]) ?? []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activityId]);

  const card = deck.cards[index];
  function rate(v: boolean) {
    if (!activityId) return;
    onInteraction();
    const next = [...known];
    next[index] = v;
    setKnown(next);
    setRevealed(false);
    if (index + 1 < deck.cards.length) {
      setIndex(index + 1);
      updateActivity(activityId, { resume: { index: index + 1, answers: next } });
      return;
    }
    const r = scoreDeck(deck, next, Date.now());
    setDone(r);
    completeActivity(activityId, { result: { score: r.score, correct: r.correct, total: r.total, note: 'Auto-évaluation' }, evidence: r.evidence });
  }

  if (done) return <Summary title={deck.title} subjectId={deck.subjectId} score={done.score} detail={`${done.correct} carte${done.correct > 1 ? 's' : ''} sue${done.correct > 1 ? 's' : ''} sur ${done.total} (auto-évaluation : à confirmer par un questionnaire ou un exercice)`} errors={[]} />;

  return (
    <Screen noTabBar>
      <View onTouchStart={onInteraction} style={{ gap: spacing.lg }}>
        <Header title={deck.title} subjectId={deck.subjectId} index={index} total={deck.cards.length} />
        {card ? (
          <PressableScale onPress={() => setRevealed(true)} accessibilityLabel={revealed ? card.back : 'Retourner la carte'}>
            <Animated.View key={`${card.id}-${revealed}`} entering={reduced ? undefined : ZoomIn.duration(motion.duration.base)} style={[styles.card, revealed && { backgroundColor: SUBJECTS[deck.subjectId].tintSoft }]}>
              <AppText variant="overline" color="textSecondary">{revealed ? 'Réponse' : `Carte ${index + 1} / ${deck.cards.length}`}</AppText>
              <AppText variant="title" align="center">{revealed ? card.back : card.front}</AppText>
              {!revealed ? <AppText variant="caption" color="textMuted">Touche pour retourner</AppText> : null}
            </Animated.View>
          </PressableScale>
        ) : null}
        {revealed ? (
          <View style={styles.rateRow}>
            <Button label="Je ne savais pas" variant="secondary" icon="close" onPress={() => rate(false)} style={{ flex: 1 }} />
            <Button label="Je savais" icon="checkmark" onPress={() => rate(true)} style={{ flex: 1 }} />
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

function Summary({ title, subjectId, score, detail, errors }: { title: string; subjectId: Quiz['subjectId']; score: number; detail: string; errors: string[] }) {
  const s = SUBJECTS[subjectId];
  const reduced = useReduceMotion();
  return (
    <Screen noTabBar>
      <Animated.View entering={reduced ? undefined : FadeInDown.duration(motion.duration.slow)} style={{ gap: spacing.lg, marginTop: spacing.xxl }}>
        <Chip label={s.name} color={s.tint} background={s.tintSoft} />
        <AppText variant="display">{score} %</AppText>
        <AppText variant="subtitle">{title}</AppText>
        <AppText color="textSecondary">{detail}</AppText>
        {errors.length ? (
          <Card variant="muted" style={{ gap: spacing.xs }}>
            <AppText variant="bodyStrong">À retravailler</AppText>
            {errors.map((e) => (
              <AppText key={e} variant="caption" color="textSecondary">• {e}</AppText>
            ))}
          </Card>
        ) : null}
        <AppText variant="caption" color="textMuted">Résultat enregistré dans ta progression de {s.name.toLowerCase()}.</AppText>
        <Button label="Retour" icon="arrow-back" variant="secondary" onPress={() => (router.canGoBack() ? router.back() : router.replace('/apprendre'))} />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  choice: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  right: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.danger, backgroundColor: palette.orange50 },
  card: { minHeight: 220, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xl, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  rateRow: { flexDirection: 'row', gap: spacing.md },
});
