import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';
import { AppText, Button, Card, Chip, EmptyState, PressableScale, Screen } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { findChapter } from '@/content/programme';
import { DOC_TYPE_LABEL } from '@/services/libraryService';
import { MathTexteCourt } from '@/math/MathView';
import { colors, palette, radius, spacing, typography } from '@/theme';
import { libelleAffiche, libellesDesReponses } from '@/tracking/objectives';
import { minutesOf, OUTCOME_LABEL } from '@/tracking/stats';
import { completeActivity, deleteActivity, getActivities, startActivity, updateActivity, useActivity } from '@/tracking/store';
import { ACTIVITY_KIND_LABEL, type Activity } from '@/tracking/types';
import { ClassificationConfirm } from '@/features/subject/ClassificationConfirm';
import { KIND_ICON } from '@/features/subject/ActivityRow';

/** Détail d'une activité de l'historique : classement, lecture des fichiers, résultat, correction, reprise. */
export function ActivityScreen({ id }: { id: string }) {
  const a = useActivity(id);
  const [editing, setEditing] = useState(false);
  if (!a || a.deleted) return <EmptyState icon="time-outline" title="Activité introuvable" description="Elle a peut-être été supprimée." />;
  const s = a.subjectId ? SUBJECTS[a.subjectId] : null;
  const chapter = a.subjectId ? findChapter(a.subjectId, a.chapterId) : undefined;
  const pending = a.classification.status === 'pending' && a.status === 'completed';
  const followUps = getActivities().filter((x) => !x.deleted && x.followUpOf === a.id);

  return (
    <Screen noTabBar>
      <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace('/progression'))} style={styles.back} accessibilityLabel="Retour">
        <Ionicons name="chevron-back" size={22} color={colors.text} />
        <AppText variant="bodyStrong">Retour</AppText>
      </PressableScale>
      <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
        <View style={styles.row}>
          <Ionicons name={KIND_ICON[a.kind]} size={20} color={s?.tint ?? colors.accentDark} />
          <AppText variant="overline" tint={s?.tint ?? colors.accentDark}>{ACTIVITY_KIND_LABEL[a.kind]}</AppText>
        </View>
        <AppText variant="title">{a.title}</AppText>
        <AppText variant="caption" color="textSecondary">
          {new Date(a.startedAt).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })} · {Math.max(1, Math.round(minutesOf(a)))} min de travail réel
        </AppText>
        {s && !pending ? (
          // Retour à la ligne : un titre de chapitre long ne fait plus déborder l'écran (320 px, audit phase H).
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            <Chip label={`${s.name}${chapter ? ` › ${chapter.title}` : ''}`} color={s.tint} background={s.tintSoft} />
            <PressableScale onPress={() => setEditing((e) => !e)} accessibilityLabel="Modifier le classement">
              <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }}>{editing ? 'Fermer' : 'Modifier'}</AppText>
            </PressableScale>
          </View>
        ) : null}
      </View>

      <View style={{ gap: spacing.lg, marginTop: spacing.xl }}>
        {pending || editing ? <ClassificationConfirm activity={a} onDone={() => setEditing(false)} /> : null}
        <Resume a={a} />
        {a.attachments?.map((f, i) => (
          <Card key={i} variant="muted" style={{ gap: spacing.xs }}>
            <AppText variant="bodyStrong">{f.kind === 'text' ? 'Ta question' : f.name ?? 'Fichier'}</AppText>
            {f.exam && (f.exam.docType || f.exam.sequence) ? (
              <AppText variant="caption" color="textSecondary">
                {[f.exam.docType ? DOC_TYPE_LABEL[f.exam.docType] ?? f.exam.docType : null, f.exam.sequence ? `Séquence ${f.exam.sequence}` : null, f.exam.classLevel, f.exam.series.join('/')].filter(Boolean).join(' · ')}
              </AppText>
            ) : null}
            {f.quality ? (
              <AppText variant="caption" tint={f.quality.readable ? colors.success : palette.orange600}>
                {f.quality.readable ? `Lu${f.quality.ocr ? ' par OCR' : ''}` : 'Peu lisible : reprends la photo ou envoie un meilleur fichier'}
                {f.quality.illegiblePages?.length ? ` · pages illisibles : ${f.quality.illegiblePages.join(', ')}` : ''}
                {f.quality.incomplete?.length ? ` · document probablement incomplet` : ''}
              </AppText>
            ) : f.kind !== 'text' ? (
              <AppText variant="caption" color="textMuted">Fichier non analysé (serveur injoignable lors de l’envoi).</AppText>
            ) : null}
            {f.text ? <AppText variant="caption" numberOfLines={f.kind === 'text' ? undefined : 8}>{f.text}</AppText> : null}
          </Card>
        ))}
        {a.result?.answers?.length ? (
          <Card style={{ gap: spacing.sm }}>
            <AppText variant="bodyStrong">Réponses · {a.result.score} %</AppText>
            {a.result.answers.map((x, i) => (
              <View key={i} style={styles.row}>
                <Ionicons name={x.correct ? 'checkmark-circle' : 'close-circle'} size={16} color={x.correct ? colors.success : colors.danger} />
                <MathTexteCourt t={`${libellesDesReponses(a)[i] ?? x.prompt} — ${x.answer}`} style={[typography.caption, { flex: 1, color: colors.text }]} />
              </View>
            ))}
          </Card>
        ) : null}
        {a.evidence.some((e) => e.outcome === 'partial') ? (
          // Les réponses partiellement justes ne comptent pas comme bonnes réponses, mais restent identifiables ici.
          <Card style={{ gap: spacing.sm }}>
            <AppText variant="bodyStrong">Évaluation par compétence</AppText>
            {a.evidence.map((e, i) => (
              <View key={`${e.competencyId}-${i}`} style={styles.row}>
                <Ionicons name={e.outcome === 'success' ? 'checkmark-circle' : e.outcome === 'partial' ? 'remove-circle' : 'close-circle'} size={16} color={e.outcome === 'success' ? colors.success : e.outcome === 'partial' ? palette.orange600 : colors.danger} />
                <AppText variant="caption" style={{ flex: 1 }}>{e.label} — {OUTCOME_LABEL[e.outcome]}</AppText>
              </View>
            ))}
            <AppText variant="caption" color="textMuted">Une réponse partiellement juste n’est pas comptée dans les bonnes réponses.</AppText>
          </Card>
        ) : null}
        {a.errors.length ? (
          <Card variant="muted" style={{ gap: spacing.xs }}>
            <AppText variant="bodyStrong">Erreurs détectées</AppText>
            {a.errors.map((e) => (
              <MathTexteCourt key={e.code} t={`• ${libelleAffiche(e.code, e.label)}`} style={[typography.caption, { color: colors.textSecondary }]} />
            ))}
          </Card>
        ) : null}
        {(a.kind === 'document' || a.kind === 'exercise' || a.kind === 'correction') && !pending && !a.refId?.startsWith('seance:') ? <ResultEntry a={a} followUps={followUps} /> : null}
        <Button
          label="Supprimer de mon historique"
          icon="trash-outline"
          variant="ghost"
          onPress={() =>
            Alert.alert('Supprimer ?', 'Cette activité ne comptera plus dans tes statistiques.', [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Supprimer', style: 'destructive', onPress: () => (deleteActivity(a.id), router.back()) },
            ])
          }
        />
      </View>
    </Screen>
  );
}

/** Reprendre une activité interrompue là où elle s'est arrêtée. */
function Resume({ a }: { a: Activity }) {
  if (a.status === 'completed' || a.status === 'abandoned') return null;
  const go = () => {
    if ((a.kind === 'quiz' || a.kind === 'flashcards') && a.refId) router.push({ pathname: '/entrainement/[id]', params: { id: a.refId, resume: a.id } });
    else if (a.kind === 'lesson' && a.refId) router.push({ pathname: '/lecon/[id]', params: { id: a.refId } });
    else if (a.kind === 'exercise' && a.refId?.startsWith('seance:')) router.push({ pathname: '/seance/[id]', params: { id: a.refId.slice('seance:'.length), resume: a.id } });
    else if (a.kind === 'question') {
      const hint = a.resume?.hint as string | null | undefined;
      if (hint) router.push({ pathname: '/matiere/[id]', params: { id: hint, tab: 'question' } });
      else router.push('/question');
    }
  };
  return (
    <Card style={[styles.row, { backgroundColor: colors.primarySoft }]}>
      <Ionicons name="play-circle" size={24} color={colors.primaryDark} />
      <AppText variant="caption" style={{ flex: 1 }}>Activité interrompue : reprends-la là où tu t’étais arrêté.</AppText>
      <Button label="Reprendre" size="sm" onPress={go} />
    </Card>
  );
}

/** Note obtenue (déclarée par l'élève) et nouvelle tentative après correction : mesure l'évolution. */
function ResultEntry({ a, followUps }: { a: Activity; followUps: Activity[] }) {
  const [mark, setMark] = useState(a.result?.score !== undefined ? String(Math.round((a.result.score / 100) * 20 * 10) / 10) : '');
  const [mode, setMode] = useState<'result' | 'correction'>('result');
  const value = Number(mark.replace(',', '.'));
  const valid = mark.trim() !== '' && Number.isFinite(value) && value >= 0 && value <= 20;

  function save() {
    if (!valid) return;
    const score = Math.round((value / 20) * 100);
    if (mode === 'result') {
      updateActivity(a.id, (x) => ({ result: { ...x.result, score, note: 'Note déclarée par l’élève' } }));
      return;
    }
    const c = startActivity({
      kind: 'correction', refId: a.refId ?? a.id, followUpOf: a.id, subjectId: a.subjectId, chapterId: a.chapterId, notions: a.notions,
      title: `Après correction : ${a.title}`, classification: { source: 'student', confidence: 1, status: 'confirmed' }, startedAt: Date.now(),
    });
    completeActivity(c.id, { result: { score, note: 'Note déclarée par l’élève après correction' } });
    setMark('');
    setMode('result');
  }

  return (
    <Card style={{ gap: spacing.md }}>
      <AppText variant="bodyStrong">{mode === 'result' ? 'Mon résultat' : 'Nouvelle tentative après correction'}</AppText>
      <View style={styles.row}>
        <TextInput value={mark} onChangeText={setMark} keyboardType="decimal-pad" placeholder="Note" placeholderTextColor={colors.textMuted} style={styles.mark} maxLength={5} accessibilityLabel="Note sur 20" />
        <AppText variant="bodyStrong">/ 20</AppText>
        <View style={{ flex: 1 }} />
        <Button label="Enregistrer" size="sm" onPress={save} />
      </View>
      {a.result?.score !== undefined && mode === 'result' ? (
        <PressableScale onPress={() => (setMode('correction'), setMark(''))} accessibilityLabel="J’ai refait après correction">
          <AppText variant="caption" color="primaryDark" style={{ fontWeight: '700' }}>J’ai refait ce travail après correction →</AppText>
        </PressableScale>
      ) : null}
      {followUps.map((f) => (
        <AppText key={f.id} variant="caption" color="textSecondary">
          Après correction ({new Date(f.startedAt).toLocaleDateString('fr-FR')}) : {a.result?.score ?? '?'} % → {f.result?.score ?? '?'} %
        </AppText>
      ))}
      <AppText variant="caption" color="textMuted">Une note déclarée sert à suivre ton évolution ; elle ne suffit pas à montrer qu’une compétence est maîtrisée.</AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mark: { width: 80, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, fontSize: 16, color: colors.text, backgroundColor: palette.beige50 },
});
