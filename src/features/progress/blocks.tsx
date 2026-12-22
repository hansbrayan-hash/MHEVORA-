import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState, type PropsWithChildren, type ReactNode } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MasteryLine } from '@/components/charts/MasteryLine';
import { RegularityGrid } from '@/components/charts/RegularityGrid';
import { Disclosure, EFraction, ERow, ESection, EText, MoreToggle } from '@/components/editorial';
import { TAB_BAR_HEIGHT } from '@/components/navigation/TabBar';
import { PressableScale } from '@/components/ui';
import { SUBJECTS } from '@/constants/curriculum';
import { MotionScrollView } from '@/motion';
import { masteryHistory } from '@/services/progressService';
import { editorial, ink, palette, spacing } from '@/theme';
import { activityCountText } from '@/tracking/attempts';
import { CONFIRMATION_RULES, type CompetencyState } from '@/tracking/competencies';
import { libelleAffiche } from '@/tracking/objectives';
import { NOTION_STATUS_LABEL, type NotionState, type NotionStatus } from '@/tracking/notions';
import { MIN_EVALUATIONS_FOR_RATE, type Stats } from '@/tracking/stats';
import type { SubjectId } from '@/types/education';
import { durationLabel } from '@/utils/format';
import { byCloseness, competencyAdvice, missingShort } from './headline';
import { isActiveDay, lastDays, regularityGrid } from './model';

/**
 * Blocs éditoriaux partagés par Progression, Mon journal et le Bilan d'une matière.
 * Mêmes données qu'avant (tracking/stats), présentées en listes et en phrases plutôt qu'en cartes et en barres.
 */

export const PAD = 20;
const SUCCESS_FG = '#2C7A52';
const SUCCESS_BG = '#E6F4EC';

/** Défilement d'un écran éditorial : marges latérales, zones sûres et place pour la barre d'onglets. */
export function EditorialScroll({ children, noTabBar }: PropsWithChildren<{ noTabBar?: boolean }>) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: ink.paper }}>
      <MotionScrollView contentContainerStyle={{ paddingBottom: insets.bottom + (noTabBar ? 0 : TAB_BAR_HEIGHT) + 56 }}>{children}</MotionScrollView>
    </View>
  );
}

/** Bloc avec les marges latérales standard. */
export function Pad({ children, style }: PropsWithChildren<{ style?: object }>) {
  return <View style={[{ paddingHorizontal: PAD }, style]}>{children}</View>;
}

/** Lien de retour discret (« ‹ Progression »). */
export function BackLink({ label, fallback }: { label: string; fallback: '/progression' | '/apprendre' | '/profil' }) {
  return (
    <PressableScale onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback))} accessibilityLabel={`Retour : ${label}`} style={styles.back} hitSlop={8}>
      <Ionicons name="chevron-back" size={18} color={palette.sky600} />
      <EText variant="link">{label}</EText>
    </PressableScale>
  );
}

/* ---------- Compétences ---------- */

function Chip({ ok, label }: { ok: boolean; label: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: ok ? SUCCESS_BG : palette.beige100 }]}>
      <Text style={[editorial.small, { fontFamily: 'Inter_600SemiBold', color: ok ? SUCCESS_FG : ink.meta }]}>{ok ? '✓ ' : '○ '}{label}</Text>
    </View>
  );
}

function criteria(c: CompetencyState): { ok: boolean; label: string }[] {
  const out = [
    { ok: !c.gaps.successes, label: c.gaps.successes ? `${c.successes}/${CONFIRMATION_RULES.successes} réussites` : `${CONFIRMATION_RULES.successes} réussites` },
    { ok: !c.gaps.context, label: c.gaps.context ? 'autre situation' : `${CONFIRMATION_RULES.contexts} situations` },
    { ok: !c.gaps.day, label: c.gaps.day ? 'autre jour' : `${CONFIRMATION_RULES.days} jours` },
  ];
  if (c.gaps.last) out.push({ ok: false, label: 'dernière évaluation réussie' });
  if (c.gaps.recent) out.push({ ok: false, label: '75 % de réussite récente' });
  return out;
}

function CompetencyItem({ c, open, onToggle, showSubject, last }: { c: CompetencyState; open: boolean; onToggle: () => void; showSubject: boolean; last: boolean }) {
  const confirmed = c.status === 'confirmed';
  const where = showSubject ? `${SUBJECTS[c.subjectId].shortName} · ` : '';
  const meta = confirmed ? `${where}Compétence maîtrisée` : `${where}Manque : ${missingShort(c.gaps)}`;
  return (
    <View style={[open && styles.open]}>
      <PressableScale onPress={onToggle} accessibilityLabel={`${c.label}, ${meta}${open ? ', replier' : ', voir le détail'}`} accessibilityState={{ expanded: open }} pressedScale={0.99}>
        <View style={[styles.compRow, (last || open) && { borderBottomWidth: 0 }]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <EText variant="rowTitle">{c.label}</EText>
            {!open ? <EText variant="meta" tint={confirmed ? SUCCESS_FG : undefined} style={{ marginTop: 2 }}>{meta}</EText> : null}
          </View>
          <EFraction value={`${c.successes}/${c.attempts}`} label={c.successes > 1 ? 'réussites' : 'réussite'} />
        </View>
      </PressableScale>
      {open ? (
        <View style={{ paddingBottom: 16 }}>
          {showSubject ? <EText variant="meta">{SUBJECTS[c.subjectId].name}</EText> : null}
          <View style={styles.chips}>{criteria(c).map((k) => <Chip key={k.label} {...k} />)}</View>
          <EText variant="body" style={{ marginTop: 10, fontSize: 13.5, lineHeight: 20 }}>{confirmed ? 'Réussie seule, plusieurs fois, dans des situations différentes et sur plusieurs jours.' : competencyAdvice(c.gaps)}</EText>
        </View>
      ) : null}
    </View>
  );
}

/** Compétences : les plus proches de la confirmation d'abord, détail des critères au toucher. */
export function CompetencySection({ stats, showSubject = false, visible = 3 }: { stats: Stats; showSubject?: boolean; visible?: number }) {
  const list = [...stats.confirmed, ...byCloseness(stats.inProgress)];
  const [openId, setOpenId] = useState<string | null>(byCloseness(stats.inProgress)[0]?.id ?? null);
  const [all, setAll] = useState(false);
  const shown = all ? list : list.slice(0, visible);
  const nc = stats.confirmed.length;
  const intro = list.length
    ? `${nc} ${nc > 1 ? 'maîtrisées' : 'maîtrisée'} · ${stats.inProgress.length} en consolidation. Une compétence est un savoir-faire large ; le suivi de chaque chapitre la découpe en objectifs plus précis, suivis à part.`
    : 'Elles apparaîtront après ta première évaluation (questionnaire, exercice ou simulation). Poser une question ou lire un cours ne suffit pas à en valider une.';
  return (
    <ESection title="Compétences" intro={intro}>
      {shown.map((c, i) => (
        <CompetencyItem key={c.id} c={c} showSubject={showSubject} open={openId === c.id} onToggle={() => setOpenId((o) => (o === c.id ? null : c.id))} last={i === shown.length - 1} />
      ))}
      {list.length > visible ? (
        <MoreToggle open={all} onToggle={() => setAll((a) => !a)} closed={`Voir ${list.length - visible > 1 ? `les ${list.length - visible} autres compétences` : 'l’autre compétence'}`} />
      ) : null}
    </ESection>
  );
}

/* ---------- Régularité ---------- */

export function RegularitySection({ days, today, children }: { days: Stats['days']; today: Date; children?: ReactNode }) {
  const { width } = useWindowDimensions();
  const active = lastDays(days, today, 30).filter(isActiveDay).length;
  const cell = Math.max(12, Math.min(24, Math.floor((Math.min(width, 520) - 2 * PAD - 11 * 4) / 12)));
  return (
    <ESection title="Régularité" intro={active ? `${active} ${active > 1 ? 'jours actifs' : 'jour actif'} sur les 30 derniers.` : 'Aucun jour actif sur les 30 derniers. Un jour compte dès une activité ou une minute de travail.'}>
      <View style={{ marginTop: 14 }}>
        <RegularityGrid grid={regularityGrid(days, today, 12)} cell={cell} />
      </View>
      {children}
    </ESection>
  );
}

/* ---------- Mon journal ---------- */

export function JournalTeaser({ subjectId }: { subjectId?: SubjectId }) {
  const open = () => router.push(subjectId ? { pathname: '/journal', params: { subjectId } } : '/journal');
  return (
    <PressableScale onPress={open} accessibilityLabel="Ouvrir mon journal" pressedScale={0.985} style={styles.journal}>
      <EText variant="overline" tint={palette.sky200}>Mon journal</EText>
      <Text style={styles.journalTitle}>Tout ton travail, jour par jour.</Text>
      <EText variant="body" tint="rgba(255,255,255,0.72)" style={{ marginTop: 8, fontSize: 13.5, lineHeight: 20 }}>Questionnaires, flashcards, questions et simulations, avec chaque tentative.</EText>
      <EText variant="link" tint={palette.sky200} style={{ marginTop: 16 }}>Ouvrir mon journal →</EText>
    </PressableScale>
  );
}

/* ---------- Détails à la demande ---------- */

export function ChapterList({ chapters, showSubject }: { chapters: Stats['chapters']; showSubject: boolean }) {
  return (
    <View>
      {chapters.map((c, i) => (
        <ERow
          key={`${c.subjectId}/${c.chapterId}`}
          title={c.title}
          dot={showSubject ? SUBJECTS[c.subjectId].tint : undefined}
          meta={[showSubject && SUBJECTS[c.subjectId].shortName, activityCountText(c.distinct, c.activities, true), durationLabel(c.minutes)].filter(Boolean).join(' · ')}
          last={i === chapters.length - 1}
        />
      ))}
    </View>
  );
}

const NOTION_ORDER: NotionStatus[] = ['mastered', 'difficulty', 'practiced', 'studied', 'discovered'];
const NOTION_HELP: Record<NotionStatus, string> = {
  mastered: 'Réussie seule, plusieurs fois, dans des situations différentes.',
  difficulty: 'Plusieurs essais encore fragiles : à reprendre calmement.',
  practiced: 'Déjà mise en œuvre dans un exercice, un questionnaire ou une simulation.',
  studied: 'Vue dans un cours ou une démonstration, pas encore évaluée.',
  discovered: 'Rencontrée dans une question ou un document.',
};
const NOTION_TINT: Record<NotionStatus, string> = { mastered: SUCCESS_FG, difficulty: palette.orange600, practiced: palette.sky800, studied: ink.meta, discovered: ink.faint };

export function NotionDossier({ notions, showSubject }: { notions: NotionState[]; showSubject: boolean }) {
  if (!notions.length) return <EText variant="meta">Les notions apparaîtront dès qu’une activité sera reliée à un chapitre. Rien n’est compté tant que tu ne l’as pas travaillé.</EText>;
  return (
    <View style={{ gap: 18 }}>
      {NOTION_ORDER.map((status) => {
        const list = notions.filter((n) => n.status === status);
        if (!list.length) return null;
        return (
          <View key={status}>
            <EText variant="overline" tint={NOTION_TINT[status]}>{NOTION_STATUS_LABEL[status]} · {list.length}</EText>
            <EText variant="small" style={{ marginTop: 4 }}>{NOTION_HELP[status]}</EText>
            {list.map((n) => (
              <EText key={n.key} variant="body" style={{ marginTop: 8 }}>
                {showSubject ? `${SUBJECTS[n.subjectId].shortName} · ` : ''}{n.label}
                {n.attempts ? <Text style={{ color: ink.meta }}>{`  ${n.successes}/${n.attempts}`}</Text> : null}
              </EText>
            ))}
          </View>
        );
      })}
      <EText variant="small">Une question ou la lecture d’un cours fait découvrir ou étudier une notion, sans la valider.</EText>
    </View>
  );
}

/** Première lettre en majuscule (certaines causes d'erreur sont rédigées comme une phrase adressée à l'élève). */
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export function ErrorList({ errors }: { errors: Stats['recurringErrors'] }) {
  return (
    <View>
      {errors.map((e, i) => (
        <ERow key={e.code} title={majuscule(libelleAffiche(e.code, e.label))} light dot={e.resolved ? palette.success : palette.orange600} meta={`${e.count} fois${e.resolved ? ' · dépassée depuis' : ''}`} last={i === errors.length - 1} />
      ))}
    </View>
  );
}

export function CorrectionList({ corrections }: { corrections: Stats['corrections'] }) {
  return (
    <View>
      {corrections.map((c, i) => (
        <ERow key={c.activityId} title={c.title} light meta={`${c.before ?? '?'} % avant correction → ${c.after ?? '?'} % après`} last={i === corrections.length - 1} />
      ))}
    </View>
  );
}

export function ReadingHelp() {
  return (
    <View style={{ gap: 10 }}>
      <EText variant="body">« Bonnes réponses » : part des réponses justes dans tes évaluations. Ce taux s’affiche à partir de {MIN_EVALUATIONS_FOR_RATE} évaluations ; avant, un tiret n’est pas un échec. Une réponse partielle compte comme incorrecte.</EText>
      <EText variant="body">« Compétence maîtrisée » : 3 réussites autonomes, dans au moins 2 situations différentes et sur 2 jours, la dernière évaluation étant réussie. Poser une question ou lire un cours ne suffit pas.</EText>
      <EText variant="body">« Objectif maîtrisé » (suivi d’un chapitre) : une étape plus précise, maîtrisée quand chacun de ses niveaux (connaître, comprendre, appliquer) l’est. Une compétence regroupe souvent plusieurs objectifs : l’une peut être maîtrisée avant l’autre, sans contradiction.</EText>
      <EText variant="body">« Erreur confirmée » : une erreur constatée par une règle de vérification. Une « difficulté probable » ou un « point incertain » ne sont pas encore des erreurs avérées.</EText>
      <EText variant="body">Les durées sont calculées sur le temps exact puis arrondies à l’affichage : la somme des matières peut différer d’une minute du total.</EText>
    </View>
  );
}

/** Disclosures communes au bas de Progression et du Bilan (seulement celles qui ont du contenu). */
export function DetailDisclosures({ stats, showSubject, extra, tint = palette.sky600 }: { stats: Stats; showSubject: boolean; extra?: ReactNode; tint?: string }) {
  const history = masteryHistory(stats);
  return (
    <View>
      {stats.chapters.length ? (
        <Disclosure title={showSubject ? 'Chapitres étudiés' : 'Chapitres travaillés'} badge={`${stats.chapters.length}`}>
          <ChapterList chapters={stats.chapters} showSubject={showSubject} />
        </Disclosure>
      ) : null}
      <Disclosure title="Dossier de notions" badge={stats.notionStates.length ? `${stats.notionStates.length}` : undefined}>
        <NotionDossier notions={stats.notionStates} showSubject={showSubject} />
      </Disclosure>
      {stats.recurringErrors.length ? (
        <Disclosure title="Erreurs récurrentes" badge={`${stats.recurringErrors.length}`}>
          <ErrorList errors={stats.recurringErrors} />
        </Disclosure>
      ) : null}
      {stats.corrections.length ? (
        <Disclosure title="Après correction" badge={`${stats.corrections.length}`}>
          <CorrectionList corrections={stats.corrections} />
        </Disclosure>
      ) : null}
      {history.length >= 2 ? (
        <Disclosure title="Évolution des bonnes réponses">
          <MasteryLine history={history} tint={tint} />
        </Disclosure>
      ) : null}
      {extra}
      <Disclosure title="Comment lire ces chiffres ?" last>
        <ReadingHelp />
      </Disclosure>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  chip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  compRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  open: { backgroundColor: palette.white, marginHorizontal: -PAD, paddingHorizontal: PAD, borderLeftWidth: 3, borderLeftColor: palette.sky500, marginVertical: 4 },
  journal: { marginTop: 48, marginHorizontal: PAD, padding: 20, paddingTop: 22, borderRadius: 22, backgroundColor: ink.text },
  journalTitle: { fontFamily: 'Fraunces_500Medium_Italic', fontSize: 26, lineHeight: 30, color: palette.white, marginTop: 10 },
});
