import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Platform, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, LinearTransition } from 'react-native-reanimated';
import { AppText, Button, Chip, PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { getLesson } from '@/content';
import { practiceFor } from '@/content/practice';
import { chaptersOf, findChapter } from '@/content/programme';
import { haptic, useReduceMotion } from '@/motion';
import { colors, motion, palette, radius, spacing } from '@/theme';
import { isDraftEmpty, openQuestionDraft, saveQuestionDraft, submitQuestion, type PickedFile } from '@/tracking/ask';
import { deleteActivity, getActivities, useActivity } from '@/tracking/store';
import { useActivityTimer } from '@/tracking/useActivityTimer';
import type { SubjectId } from '@/types/education';
import { ClassificationConfirm } from './ClassificationConfirm';
import { useStudentSubjects } from './useStudentSubjects';

const ATTACH: { kind: PickedFile['kind']; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { kind: 'exercise_photo', label: 'Photo d’exercice', icon: 'camera-outline' },
  { kind: 'draft_photo', label: 'Photo du brouillon', icon: 'create-outline' },
  { kind: 'pdf', label: 'PDF', icon: 'document-outline' },
  { kind: 'exam', label: 'Épreuve complète', icon: 'documents-outline' },
];

/**
 * Poser une question (texte, photo, PDF, épreuve) dans un espace matière ou sans matière précisée.
 * Le travail est enregistré dès la première action, reprend après interruption, et n'est rangé dans une matière
 * qu'avec certitude — sinon l'élève confirme.
 */
export function AskPanel({ hint }: { hint: SubjectId | null }) {
  const subjects = useStudentSubjects();
  const reduced = useReduceMotion();
  const [draftId, setDraftId] = useState<string | undefined>();
  const [text, setText] = useState('');
  const [files, setFiles] = useState<PickedFile[]>([]);
  const [busy, setBusy] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<string | undefined>();
  const [resumed, setResumed] = useState(false);
  const activity = useActivity(submitted);
  const onInteraction = useActivityTimer(draftId);
  const textRef = useRef(text);
  textRef.current = text;

  // Brouillon interrompu dans cet espace : repris automatiquement.
  useEffect(() => {
    const draft = getActivities()
      .filter((a) => !a.deleted && a.kind === 'question' && a.status !== 'completed' && (a.resume?.hint ?? null) === hint && String(a.resume?.text ?? '').trim())
      .sort((a, b) => b.updatedAt - a.updatedAt)[0];
    if (draft) {
      setDraftId(draft.id);
      setText(String(draft.resume?.text ?? ''));
      setResumed(true);
    }
  }, [hint]);

  // Brouillon vide abandonné : supprimé (pas d'activité fantôme dans l'historique).
  useEffect(() => () => {
    if (draftId && !submitted && isDraftEmpty(draftId) && !textRef.current.trim()) deleteActivity(draftId);
  }, [draftId, submitted]);

  const ensureDraft = () => {
    onInteraction();
    if (draftId) return draftId;
    const id = openQuestionDraft(hint);
    setDraftId(id);
    return id;
  };

  const onChangeText = (t: string) => {
    setText(t);
    saveQuestionDraft(ensureDraft(), t);
  };

  async function pick(kind: PickedFile['kind']) {
    ensureDraft();
    try {
      if (kind === 'pdf' || kind === 'exam') {
        const r = await DocumentPicker.getDocumentAsync({ type: kind === 'exam' ? ['application/pdf', 'image/jpeg', 'image/png'] : 'application/pdf', copyToCacheDirectory: true });
        if (r.canceled || !r.assets[0]) return;
        const f = r.assets[0];
        addFile({ kind, uri: f.uri, name: f.name, mime: f.mimeType ?? (f.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg') });
        return;
      }
      const fromCamera = await chooseSource();
      if (fromCamera === null) return;
      if (fromCamera) {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) return Alert.alert('Appareil photo', 'Autorise l’appareil photo dans les réglages, ou choisis une photo de ta galerie.');
      }
      const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.7 };
      const r = fromCamera ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
      if (r.canceled || !r.assets[0]) return;
      const img = r.assets[0];
      addFile({ kind, uri: img.uri, name: img.fileName ?? `${kind === 'draft_photo' ? 'brouillon' : 'exercice'}.jpg`, mime: img.mimeType ?? 'image/jpeg' });
    } catch {
      Alert.alert('Import impossible', 'Le fichier n’a pas pu être ouvert.');
    }
  }

  function addFile(f: PickedFile) {
    haptic.select();
    setFiles((list) => [...list.filter((x) => x.uri !== f.uri), f]);
  }

  async function send() {
    if (!text.trim() && !files.length) return;
    setBusy(true);
    try {
      const id = ensureDraft();
      const out = await submitQuestion({ draftId: id, text, files, hint, subjects });
      setWarnings(out.warnings);
      setSubmitted(out.id);
      haptic.success();
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setDraftId(undefined);
    setSubmitted(undefined);
    setText('');
    setFiles([]);
    setWarnings([]);
    setResumed(false);
  }

  if (activity) return <Outcome activityId={activity.id} warnings={warnings} onNew={reset} />;

  return (
    <Animated.View layout={reduced ? undefined : LinearTransition.duration(motion.duration.base)} style={{ gap: spacing.md }} onTouchStart={onInteraction}>
      {resumed ? <Chip label="Brouillon repris là où tu t’étais arrêté" color={colors.primaryDark} background={colors.primarySoft} /> : null}
      <TextInput
        value={text}
        onChangeText={onChangeText}
        placeholder={hint ? `Ta question de ${SUBJECTS[hint].name.toLowerCase()}…` : 'Écris ta question, ou envoie une photo, un PDF, une épreuve…'}
        placeholderTextColor={colors.textMuted}
        multiline
        maxLength={4000}
        style={styles.input}
        accessibilityLabel="Ta question"
      />
      <View style={styles.attach}>
        {ATTACH.map((a) => (
          <PressableScale key={a.kind} onPress={() => pick(a.kind)} accessibilityLabel={a.label}>
            <View style={styles.attachBtn}>
              <Ionicons name={a.icon} size={18} color={colors.primaryDark} />
              <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }}>{a.label}</AppText>
            </View>
          </PressableScale>
        ))}
      </View>
      {files.map((f) => (
        <Animated.View key={f.uri} entering={reduced ? undefined : FadeIn.duration(motion.duration.fast)} style={styles.file}>
          <Ionicons name={f.mime === 'application/pdf' ? 'document-text-outline' : 'image-outline'} size={18} color={colors.textSecondary} />
          <AppText variant="caption" style={{ flex: 1 }} numberOfLines={1}>{f.name} · {ATTACH.find((x) => x.kind === f.kind)?.label}</AppText>
          <PressableScale onPress={() => setFiles((l) => l.filter((x) => x.uri !== f.uri))} accessibilityLabel={`Retirer ${f.name}`}>
            <Ionicons name="close-circle" size={20} color={colors.textMuted} />
          </PressableScale>
        </Animated.View>
      ))}
      {busy ? (
        <View style={styles.busy}>
          <ActivityIndicator color={colors.primary} />
          <AppText variant="caption" color="textSecondary">{files.length ? 'Lecture des fichiers (OCR) et identification…' : 'Identification…'}</AppText>
        </View>
      ) : (
        <Button label="Envoyer" icon="send" onPress={send} />
      )}
    </Animated.View>
  );
}

function chooseSource(): Promise<boolean | null> {
  if (Platform.OS === 'web') return Promise.resolve(false);
  return new Promise((resolve) =>
    Alert.alert('Photo', 'D’où vient la photo ?', [
      { text: 'Prendre une photo', onPress: () => resolve(true) },
      { text: 'Galerie', onPress: () => resolve(false) },
      { text: 'Annuler', style: 'cancel', onPress: () => resolve(null) },
    ]),
  );
}

/** Résultat : où la question est rangée (ou demande de confirmation), qualité de lecture, ressources pour avancer. */
function Outcome({ activityId, warnings, onNew }: { activityId: string; warnings: string[]; onNew: () => void }) {
  const a = useActivity(activityId);
  const reduced = useReduceMotion();
  const [editing, setEditing] = useState(false);
  if (!a) return null;
  const pending = a.classification.status === 'pending';
  const s = a.subjectId ? SUBJECTS[a.subjectId] : null;
  const chapter = a.subjectId ? findChapter(a.subjectId, a.chapterId) : undefined;
  const notions = chapter?.notions?.filter((n) => a.notions.includes(n.id)) ?? [];
  const lessons = (chapter?.lessonIds ?? []).map(getLesson).filter((l) => !!l);
  const practice = a.subjectId ? practiceFor(a.subjectId) : { quizzes: [], decks: [] };
  const quizzes = practice.quizzes.filter((q) => !a.chapterId || q.chapterId === a.chapterId);
  const exam = a.attachments?.find((x) => x.exam)?.exam;

  return (
    <Animated.View entering={reduced ? undefined : FadeInDown.duration(motion.duration.base)} style={{ gap: spacing.md }}>
      {pending || editing ? (
        <ClassificationConfirm activity={a} onDone={() => setEditing(false)} />
      ) : (
        <View style={[styles.saved, { backgroundColor: s?.tintSoft ?? palette.beige100 }]}>
          <Ionicons name="checkmark-circle" size={22} color={s?.tint ?? colors.success} />
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="bodyStrong">Enregistré dans {s?.name}{chapter ? ` › ${chapter.title}` : ''}</AppText>
            {notions.length ? <AppText variant="caption" color="textSecondary">Notions : {notions.map((n) => n.label).join(', ')}</AppText> : null}
            <AppText variant="caption" color="textSecondary">{a.classification.source === 'student' ? 'Classement confirmé par toi.' : `Identification automatique (confiance ${Math.round(a.classification.confidence * 100)} %).`}</AppText>
          </View>
          <PressableScale onPress={() => setEditing(true)} accessibilityLabel="Modifier la matière">
            <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }}>Modifier</AppText>
          </PressableScale>
        </View>
      )}
      {exam && (exam.sequence || exam.docType) ? (
        <AppText variant="caption" color="textSecondary">
          Épreuve reconnue : {[exam.docType ? exam.docType.replace(/_/g, ' ') : null, exam.sequence ? `séquence ${exam.sequence}` : null, exam.classLevel].filter(Boolean).join(' · ')}
        </AppText>
      ) : null}
      {warnings.length ? (
        <View style={styles.warn}>
          {warnings.map((w) => (
            <AppText key={w} variant="caption" tint={palette.orange600}>• {w}</AppText>
          ))}
        </View>
      ) : null}
      <AppText variant="caption" color="textMuted">
        La réponse rédigée par MHÉVORA n’est pas encore disponible : ta question est enregistrée dans ton historique et rattachée à ton programme. Une question posée compte comme notion travaillée, pas comme compétence confirmée.
      </AppText>
      {!pending && (lessons.length || quizzes.length) ? (
        <View style={{ gap: spacing.sm }}>
          <AppText variant="bodyStrong">Pour avancer</AppText>
          {lessons.map((l) => (
            <Button key={l!.id} label={`Cours : ${l!.title}`} icon="book-outline" variant="secondary" onPress={() => router.push({ pathname: '/lecon/[id]', params: { id: l!.id } })} />
          ))}
          {quizzes.map((q) => (
            <Button key={q.id} label={`S’entraîner : ${q.title}`} icon="help-circle-outline" variant="secondary" onPress={() => router.push({ pathname: '/entrainement/[id]', params: { id: q.id } })} />
          ))}
        </View>
      ) : null}
      {!pending && a.subjectId && !a.chapterId && chaptersOf(a.subjectId).length ? (
        <AppText variant="caption" color="textMuted">Chapitre non déterminé avec certitude : touche « Modifier » pour le préciser.</AppText>
      ) : null}
      <Button label="Nouvelle question" icon="add" variant="ghost" onPress={onNew} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  input: { minHeight: 110, textAlignVertical: 'top', borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.md, fontSize: 15, color: colors.text, backgroundColor: colors.surface },
  attach: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  attachBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill, backgroundColor: colors.primarySoft },
  file: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: radius.md, backgroundColor: palette.beige100 },
  busy: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  saved: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg },
  warn: { gap: 2, padding: spacing.md, borderRadius: radius.md, backgroundColor: palette.orange50 },
});
