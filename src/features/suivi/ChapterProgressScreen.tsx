import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ESection, EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { SUBJECTS, subjectDisplayName } from '@/constants/curriculum';
import { getLesson } from '@/content';
import { chapterGuide, dimensionsOf, DIMENSION_LABEL } from '@/content/objectives';
import { chaptersOf, findChapter } from '@/content/programme';
import { listSimulations } from '@/lab';
import { lessonOutline, frenchTypo as fr } from '@/features/learn/lessonModel';
import { prerequisConseilles, propositionsAAfficher, sousChapitresDesElements, type PropositionVue } from '@/tracking/propositions';
import { BackLink, EditorialScroll, PAD } from '@/features/progress/blocks';
import { MathTexteCourt } from '@/math/MathView';
import { Reveal } from '@/motion';
import { useReduceMotion } from '@/motion/useMotion';
import { editorial, ink, palette } from '@/theme';
import { ACQUISITION_LABEL, elementsDeLObjectif, evaluateChapter, type ObjectiveProgress, type Recommendation } from '@/tracking/objectives';
import { useActivities } from '@/tracking/store';
import type { SubjectId } from '@/types/education';
import { darker, DIMENSION_STATUS_LABEL, DIMENSION_STATUS_TINT, soft, StateMark, SUCCESS_FG } from './marks';

const HAIR = 'rgba(19,36,58,0.14)';
const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;
/** Énoncé de question ou de carte, cité tel quel. */
const quote = (s: string) => `« ${s} »`;

/**
 * Page d'un chapitre (Progression) : description, objectifs et leur état, notions,
 * difficultés relevées et prochaines activités. Chaque objectif s'ouvre sur son diagnostic.
 * Rien n'est inventé : sans réponse, le diagnostic affiche « À évaluer ».
 */
export function ChapterProgressScreen({ subjectId, chapterId }: { subjectId: SubjectId; chapterId: string }) {
  const insets = useSafeAreaInsets();
  const activities = useActivities();
  const subject = SUBJECTS[subjectId];
  const chapter = findChapter(subjectId, chapterId);
  const number = chapter ? chaptersOf(subjectId).indexOf(chapter) + 1 : 0;
  const progress = useMemo(() => (chapter ? evaluateChapter(subjectId, chapter, number, activities) : null), [subjectId, chapter, number, activities]);
  // Prochaines activités : décidées par le moteur d'orientation (le seul professeur, phase G de la mission). Les
  // recommandations par objectif ne servent plus que pour un chapitre hors du référentiel.
  const [ouverture] = useState(() => Date.now());
  const orientees = useMemo(() => propositionsAAfficher(activities, { subjectId, chapterId }, ouverture), [activities, subjectId, chapterId, ouverture]);
  const conseils = useMemo(() => prerequisConseilles(activities, subjectId, chapterId, ouverture), [activities, subjectId, chapterId, ouverture]);
  const guide = chapterGuide(subjectId, chapterId);
  if (!chapter || !progress) return null;
  const dark = darker(subject.tint);
  const name = subjectDisplayName(subjectId);

  const difficulties = progress.objectives.flatMap((o) => o.errors.filter((e) => !e.resolved).map((e) => ({ ...e, objective: o.objective.label })));
  const seen = new Set<string>();
  const next: Recommendation[] = [];
  // Priorité : objectifs avec une erreur à reprendre, puis en consolidation, puis les autres.
  const rank = (o: ObjectiveProgress) => (o.errors.some((e) => !e.resolved) ? 0 : o.state === 'consolidating' ? 1 : o.state === 'discovered' ? 2 : 3);
  for (const o of [...progress.objectives].sort((a, b) => rank(a) - rank(b))) {
    if (o.state === 'mastered') continue;
    const r = o.recommendations[0];
    const k = r ? JSON.stringify(r.type === 'lesson' ? [r.type, r.id, r.section] : r.type === 'lab' ? [r.type] : [r.type, r.id]) : '';
    if (r && !seen.has(k)) seen.add(k), next.push(r);
  }

  const summary = progress.objectives.length
    ? `${ACQUISITION_LABEL[progress.state]} · ${progress.mastered}/${progress.evaluables} ${progress.evaluables > 1 ? 'objectifs maîtrisés' : 'objectif maîtrisé'}${progress.objectives.length > progress.evaluables ? ` · ${plural(progress.objectives.length - progress.evaluables, 'objectif se vérifie sur papier', 'objectifs se vérifient sur papier')}` : ''}`
    : `${ACQUISITION_LABEL[progress.state]}${progress.activities ? ` · ${plural(progress.activities, 'activité', 'activités')}` : ''}`;

  return (
    <EditorialScroll noTabBar>
      <LinearGradient colors={[soft(subject.tint, 0.86), ink.paper]} style={{ paddingTop: insets.top + 6, paddingBottom: 6 }}>
        <View style={{ paddingHorizontal: PAD }}>
          <BackLink label={name} fallback="/progression" />
          <Reveal index={0} style={{ marginTop: 18 }}>
            <EText variant="overline" tint={dark}>{`${name} · Chapitre ${number}`}</EText>
            <Text style={styles.title} accessibilityRole="header">{fr(chapter.title)}</Text>
            {guide ? <EText variant="lead" style={{ marginTop: 10 }}>{fr(guide.description)}</EText> : null}
            <View style={styles.state}>
              <StateMark state={progress.state} tint={subject.tint} />
              <EText variant="body" style={{ fontFamily: 'Inter_600SemiBold', flexShrink: 1 }}>{summary}</EText>
            </View>
          </Reveal>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: PAD }}>
        <ESection
          title="Objectifs"
          intro={progress.objectives.length ? 'Touche un objectif pour voir ce que tu réussis, ce qui reste à travailler et quoi faire ensuite.' : undefined}
        >
          {progress.objectives.length ? (
            progress.objectives.map((o, i) => <Objective key={o.objective.id} p={o} subjectId={subjectId} tint={subject.tint} orientees={orientees} last={i === progress.objectives.length - 1} />)
          ) : (
            <EText variant="body" style={{ marginTop: 6 }}>
              {fr('Objectifs à rédiger : MHÉVORA n’a pas encore détaillé les objectifs de ce chapitre. Ton travail y est quand même enregistré et sera relié aux objectifs dès qu’ils seront ajoutés.')}
            </EText>
          )}
          {guide ? <EText variant="small" style={{ marginTop: 12 }}>{fr(guide.source)}</EText> : null}
        </ESection>

        {chapter.notions?.length ? (
          <ESection title="Notions">
            <View style={styles.chips}>
              {chapter.notions.map((nt) => (
                <View key={nt.id} style={styles.chip}><EText variant="small" tint={ink.body}>{fr(nt.label)}</EText></View>
              ))}
            </View>
          </ESection>
        ) : null}

        <ESection title="Difficultés relevées">
          {difficulties.length ? (
            difficulties.slice(0, 4).map((d, i) => (
              <View key={d.code} style={[styles.line, i === Math.min(difficulties.length, 4) - 1 && { borderBottomWidth: 0 }]}>
                <MathTexteCourt t={fr(d.identified ? d.label : `Réponse fausse à ${quote(d.label)}`)} style={[editorial.rowTitle, { fontSize: 14.5 }]} />
                <EText variant="meta" style={{ marginTop: 2 }}>{fr(`${d.objective} · ${d.count > 1 ? `${d.count} fois` : 'une fois'}`)}</EText>
              </View>
            ))
          ) : (
            <EText variant="meta" style={{ marginTop: 4 }}>
              {progress.state === 'not_studied' ? 'À évaluer : aucune réponse enregistrée dans ce chapitre.' : 'Aucune difficulté en cours : les erreurs déjà relevées ont été corrigées, ou aucune n’a été commise.'}
            </EText>
          )}
        </ESection>

        <ESection title="À faire ensuite">
          {orientees.length ? (
            orientees.slice(0, 3).map((p, i) => <PropositionRow key={`${p.key}-${i}`} p={p} tint={dark} />)
          ) : next.length ? (
            next.slice(0, 3).map((r, i) => <RecoRow key={i} r={r} subjectId={subjectId} tint={dark} />)
          ) : (
            <EText variant="meta" style={{ marginTop: 4 }}>{progress.state === 'mastered' ? 'Chapitre maîtrisé : garde-le actif avec une révision de temps en temps.' : 'Aucune activité MHÉVORA n’est encore prête pour ce chapitre.'}</EText>
          )}
          {conseils.length ? (
            <EText variant="meta" style={{ marginTop: 12 }}>
              {fr(`Conseillé d’abord (sans obligation) : ${conseils.slice(0, 3).map((c) => `« ${c.titre} »`).join(', ')}${conseils.length > 3 ? '…' : ''}. Tu peux quand même ouvrir tout le chapitre.`)}
            </EText>
          ) : null}
          <PressableScale onPress={() => router.push({ pathname: '/chapitre/[id]', params: { id: chapterId, matiere: subjectId } })} accessibilityLabel="Ouvrir le chapitre dans Apprendre" style={{ alignSelf: 'flex-start', marginTop: 14 }} hitSlop={6}>
            <EText variant="link">Ouvrir le chapitre dans Apprendre →</EText>
          </PressableScale>
        </ESection>
      </View>
    </EditorialScroll>
  );
}

/** Un objectif : ligne repliée (état) puis diagnostic à la demande. */
function Objective({ p, subjectId, tint, orientees, last }: { p: ObjectiveProgress; subjectId: SubjectId; tint: string; orientees: PropositionVue[]; last: boolean }) {
  // Chapitre suivi par le moteur d'orientation : seules ses propositions sont montrées (phase H, un seul professeur).
  const parMoteur = orientees.length > 0;
  // Un objectif de synthèse se travaille dans les séances d'autres objectifs : leurs propositions le concernent aussi.
  const scs = sousChapitresDesElements(elementsDeLObjectif(p.objective));
  const lesMiennes = orientees.filter((x) => scs.has(x.key));
  const [open, setOpen] = useState(false);
  const reduced = useReduceMotion();
  const dims = dimensionsOf(subjectId);
  const acquired = p.dimensions.filter((d) => d.status === 'acquired').length;
  const short = p.horsApplication ? 'se vérifie sur papier' : `${acquired}/${p.dimensions.length} ${p.dimensions.length > 1 ? 'niveaux acquis' : 'niveau acquis'}`;
  return (
    <Animated.View layout={reduced ? undefined : LinearTransition.duration(220)} style={[styles.objective, last && !open && { borderBottomWidth: 0 }]}>
      <PressableScale onPress={() => setOpen((x) => !x)} accessibilityLabel={`${p.objective.label}, ${ACQUISITION_LABEL[p.state]}${open ? ', replier' : ', voir le diagnostic'}`} accessibilityState={{ expanded: open }} pressedScale={0.99}>
        <View style={styles.objHead}>
          <View style={{ paddingTop: 2 }}><StateMark state={p.state} tint={tint} /></View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <EText variant="rowTitle" style={{ fontSize: 15 }}>{fr(p.objective.label)}</EText>
            <EText variant="meta" style={{ marginTop: 3 }}>{fr(`${ACQUISITION_LABEL[p.state]} · ${short}`)}</EText>
          </View>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={ink.faint} style={{ marginTop: 2 }} />
        </View>
      </PressableScale>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(200)} style={styles.diag}>
          {p.horsApplication ? <EText variant="body" style={{ marginBottom: 12 }}>{fr(p.horsApplication)}</EText> : null}
          {p.travailleDans.length ? (
            <View style={{ marginBottom: 14 }}>
              <EText variant="overline" tint={ink.meta}>{p.horsApplication ? 'Pour t’entraîner' : 'Se travaille dans'}</EText>
              {!p.horsApplication ? <EText variant="small" style={{ marginTop: 4 }}>{fr(p.travailleDans.length > 1 ? 'Cet objectif regroupe les objectifs ci-dessous : il est maîtrisé quand ils le sont tous.' : 'Cet objectif se travaille dans l’objectif ci-dessous : il est maîtrisé quand celui-ci l’est.')}</EText> : null}
              {p.travailleDans.map((x) => (
                <View key={x.id} style={styles.bullet}>
                  <View style={{ marginTop: 2 }}><StateMark state={x.state} tint={tint} size={16} /></View>
                  <EText variant="body" style={{ flex: 1, fontSize: 14, lineHeight: 20 }}>{fr(`${x.label} — ${ACQUISITION_LABEL[x.state].toLowerCase()}`)}</EText>
                </View>
              ))}
            </View>
          ) : null}
          <EText variant="overline" tint={ink.meta}>Niveaux</EText>
          {p.dimensions.map((d) => {
            const info = dims.find((x) => x.id === d.id);
            const note = d.status === 'acquired'
              ? d.selfReportedOnly ? 'Acquise d’après tes réponses aux cartes mémoire (auto-évaluation).' : null
              : d.status === 'to_assess'
                ? d.assessable ? 'Pas encore de réponse à ce niveau.' : 'Aucune activité MHÉVORA ne l’évalue encore.'
                : `Il manque : ${d.missing.join(' ; ')}.`;
            return (
              <View key={d.id} style={styles.dim}>
                <View style={styles.dimHead}>
                  <EText variant="body" style={{ fontFamily: 'Inter_600SemiBold', flex: 1 }}>{DIMENSION_LABEL[d.id]}</EText>
                  <Text style={[styles.badge, { color: DIMENSION_STATUS_TINT[d.status] }]}>{DIMENSION_STATUS_LABEL[d.status]}{d.attempts ? ` · ${d.successes}/${d.attempts}` : ''}</Text>
                </View>
                {info ? <EText variant="small" style={{ marginTop: 2 }}>{fr(info.help)}</EText> : null}
                {note ? <EText variant="small" tint={d.status === 'in_progress' ? ink.body : undefined} style={{ marginTop: 4 }}>{fr(note)}</EText> : null}
              </View>
            );
          })}

          {p.toAssess ? (
            <View style={styles.block}>
              <EText variant="overline" tint={ink.meta}>Diagnostic</EText>
              <EText variant="body" style={{ marginTop: 6 }}>{fr(p.studied ? 'À évaluer : tu as étudié cet objectif, mais aucune réponse ne permet encore d’établir un diagnostic.' : 'À évaluer : aucune réponse enregistrée pour cet objectif.')}</EText>
            </View>
          ) : (
            <>
              {p.succeeded.length || p.competencyResults.some((c) => c.lastOutcome === 'success') ? (
                <View style={styles.block}>
                  <EText variant="overline" tint={SUCCESS_FG}>Ce que tu réussis</EText>
                  {p.succeeded.map((r) => <Bullet key={r.itemId} ok text={quote(r.label)} />)}
                  {p.competencyResults.filter((c) => c.lastOutcome === 'success').map((c) => <Bullet key={c.competencyId} ok text={`${c.label} (LAB)`} />)}
                </View>
              ) : null}
              {p.notYet.length || p.competencyResults.some((c) => c.lastOutcome !== 'success') ? (
                <View style={styles.block}>
                  <EText variant="overline" tint={palette.orange600}>Pas encore réussi</EText>
                  {p.notYet.map((r) => (
                    <View key={r.itemId}>
                      <Bullet text={quote(r.label)} />
                      {r.explanation ? <MathTexteCourt t={fr(`À retenir : ${r.explanation}`)} style={[editorial.small, styles.hint]} /> : null}
                    </View>
                  ))}
                  {p.competencyResults.filter((c) => c.lastOutcome !== 'success').map((c) => <Bullet key={c.competencyId} text={`${c.label} (LAB)`} />)}
                </View>
              ) : null}
              {p.errors.length ? (
                <View style={styles.block}>
                  <EText variant="overline" tint={ink.meta}>Erreurs relevées</EText>
                  {p.errors.map((e) => (
                    e.label.includes('$') ? (
                      // Énoncé avec formules : mis en page, puis le compte sur sa propre ligne.
                      <View key={e.code} style={{ marginTop: 6 }}>
                        <MathTexteCourt t={fr(e.identified ? e.label : `Réponse fausse à ${quote(e.label)}`)} style={[editorial.body, { fontSize: 14, lineHeight: 20 }]} />
                        <Text style={[editorial.body, { fontSize: 14, lineHeight: 20, color: e.resolved ? SUCCESS_FG : ink.meta }]}>{`${e.count > 1 ? `${e.count} fois` : 'une fois'} · ${e.resolved ? 'corrigée depuis' : 'à reprendre'}`}</Text>
                      </View>
                    ) : (
                      <EText key={e.code} variant="body" style={{ marginTop: 6, fontSize: 14, lineHeight: 20 }}>
                        {fr(e.identified ? e.label : `Réponse fausse à ${quote(e.label)}`)}
                        <Text style={{ color: e.resolved ? SUCCESS_FG : ink.meta }}>{`  ${e.count > 1 ? `${e.count} fois` : 'une fois'} · ${e.resolved ? 'corrigée depuis' : 'à reprendre'}`}</Text>
                      </EText>
                    )
                  ))}
                  {p.errors.some((e) => !e.identified) ? <EText variant="small" style={{ marginTop: 8 }}>{fr('Pour une réponse fausse à une question, MHÉVORA ne devine pas la cause de l’erreur : relis l’explication et la partie du cours indiquée.')}</EText> : null}
                </View>
              ) : null}
            </>
          )}

          {parMoteur ? (
            lesMiennes.length ? (
              <View style={styles.block}>
                <EText variant="overline" tint={ink.meta}>Quoi faire ensuite</EText>
                {lesMiennes.map((x, i) => <PropositionRow key={`${x.key}-${i}`} p={x} tint={darker(tint)} />)}
              </View>
            ) : p.state !== 'mastered' && !scs.size ? (
              <EText variant="small" style={{ marginTop: 14 }}>{fr('La prochaine activité de ce chapitre est proposée dans « À faire ensuite », plus bas.')}</EText>
            ) : null
          ) : p.recommendations.length ? (
            <View style={styles.block}>
              <EText variant="overline" tint={ink.meta}>Quoi faire ensuite</EText>
              {p.recommendations.map((r, i) => <RecoRow key={i} r={r} subjectId={subjectId} tint={darker(tint)} compact />)}
            </View>
          ) : p.state !== 'mastered' && p.unassessable.length ? (
            <EText variant="small" style={{ marginTop: 14 }}>{fr(`Pas encore d’activité MHÉVORA pour travailler : ${p.unassessable.map((d) => DIMENSION_LABEL[d].toLowerCase()).join(', ')}.`)}</EText>
          ) : null}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

function Bullet({ text, ok }: { text: string; ok?: boolean }) {
  return (
    <View style={styles.bullet}>
      <Ionicons name={ok ? 'checkmark' : 'ellipse-outline'} size={ok ? 15 : 11} color={ok ? SUCCESS_FG : palette.orange600} style={{ marginTop: ok ? 3 : 5, width: 15 }} />
      <MathTexteCourt t={fr(text)} style={[editorial.body, { flex: 1, fontSize: 14, lineHeight: 20 }]} />
    </View>
  );
}

function recoView(r: Recommendation, subjectId: SubjectId): { icon: keyof typeof Ionicons.glyphMap; title: string; meta: string; go: () => void } | null {
  if (r.type === 'lesson') {
    const lesson = getLesson(r.id);
    const part = lesson ? lessonOutline(lesson.blocks)[r.section] : undefined;
    if (!lesson) return null;
    return { icon: 'book-outline', title: part ? `Relire « ${part.title} »` : `Relire le cours`, meta: `${r.reason} · cours, partie ${r.section + 1}`, go: () => router.push({ pathname: '/lecon/[id]', params: { id: r.id, section: String(r.section) } }) };
  }
  if (r.type === 'quiz') return { icon: 'help-circle-outline', title: r.title, meta: `${r.reason} · questionnaire`, go: () => router.push({ pathname: '/entrainement/[id]', params: { id: r.id } }) };
  if (r.type === 'seance') return { icon: 'school-outline', title: r.title, meta: `${r.reason} · séance guidée`, go: () => router.push({ pathname: '/seance/[id]', params: { id: r.id } }) };
  if (r.type === 'deck') return { icon: 'albums-outline', title: r.title, meta: `${r.reason} · flashcards`, go: () => router.push({ pathname: '/entrainement/[id]', params: { id: r.id } }) };
  const sim = listSimulations({ competencyId: r.competencyId }).find((s) => s.modes.includes('practice') && s.curriculum.subjectId === subjectId) ?? listSimulations({ competencyId: r.competencyId }).find((s) => s.modes.includes('practice'));
  if (!sim) return null;
  return { icon: 'flask-outline', title: sim.title, meta: `${r.reason} · MHÉVORA LAB, mode pratique`, go: () => router.push({ pathname: '/lab/[id]', params: { id: sim.id, mode: 'practice' } }) };
}

/** Une proposition du moteur d'orientation : la décision, le sous-chapitre, la raison, puis l'activité à ouvrir. */
function PropositionRow({ p, tint }: { p: PropositionVue; tint: string }) {
  return (
    <PressableScale onPress={() => router.push(p.activite.lien)} accessibilityLabel={`${p.libelleDecision} : ${p.sousChapitre}. ${p.activite.titre}, ${p.activite.type}`} pressedScale={0.99}>
      <View style={styles.reco}>
        <Ionicons name={p.activite.icone} size={18} color={tint} style={{ marginTop: 1 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="small" style={{ color: palette.orange600, fontFamily: 'Inter_600SemiBold' }}>{p.libelleDecision}</EText>
          <EText variant="rowTitle" style={{ fontSize: 14.5, color: tint, marginTop: 2 }}>{fr(p.sousChapitre)}</EText>
          <MathTexteCourt t={fr(p.raison)} style={[editorial.small, { marginTop: 3 }]} />
          <EText variant="small" style={{ marginTop: 4, color: ink.text }}>{fr(`${p.activite.titre} · ${p.activite.type}`)}</EText>
        </View>
        <Ionicons name="chevron-forward" size={16} color={ink.faint} style={{ marginTop: 2 }} />
      </View>
    </PressableScale>
  );
}

function RecoRow({ r, subjectId, tint, compact }: { r: Recommendation; subjectId: SubjectId; tint: string; compact?: boolean }) {
  const v = recoView(r, subjectId);
  if (!v) return null;
  return (
    <PressableScale onPress={v.go} accessibilityLabel={`${v.title}, ${v.meta}`} pressedScale={0.99}>
      <View style={[styles.reco, compact && { paddingVertical: 9 }]}>
        <Ionicons name={v.icon} size={18} color={tint} style={{ marginTop: 1 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle" style={{ fontSize: 14.5, color: tint }}>{fr(v.title)}</EText>
          <EText variant="small" style={{ marginTop: 2 }}>{v.meta}</EText>
        </View>
        <Ionicons name="chevron-forward" size={16} color={ink.faint} style={{ marginTop: 2 }} />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  title: { ...editorial.display, fontSize: 32, lineHeight: 37, marginTop: 10 },
  state: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: palette.beige100, maxWidth: '100%' },
  objective: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: HAIR },
  objHead: { flexDirection: 'row', gap: 12, paddingVertical: 14 },
  diag: { paddingLeft: 32, paddingBottom: 18 },
  dim: { marginTop: 10 },
  dimHead: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  badge: { fontFamily: 'Inter_600SemiBold', fontSize: 12.5, lineHeight: 18 },
  block: { marginTop: 18 },
  bullet: { flexDirection: 'row', gap: 8, marginTop: 6 },
  hint: { marginLeft: 23, marginTop: 3 },
  line: { paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: HAIR },
  reco: { flexDirection: 'row', gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: HAIR },
});
