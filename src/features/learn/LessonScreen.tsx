import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { Extrapolation, FadeIn, interpolate, useAnimatedRef, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText, PrimaryPill } from '@/components/editorial';
import { EmptyState, PressableScale } from '@/components/ui';
import { SUBJECTS, subjectCovers, subjectDisplayName } from '@/constants/curriculum';
import { getLesson, type LessonBlock } from '@/content';
import { practiceForChapter } from '@/content/practice';
import { chaptersOf, findChapter } from '@/content/programme';
import { LibrarySection } from '@/features/library/LibrarySection';
import { useReduceMotion } from '@/motion';
import { fonts, ink, palette, radius, spacing } from '@/theme';
import { completeActivity, useActivities, useActivity } from '@/tracking/store';
import { useTrackedActivity } from '@/tracking/useTrackedActivity';
import type { SubjectId } from '@/types/education';
import { LabBlockCard } from './components/LabBlockCard';
import { LessonFigure } from './figures';
import { TableauView } from '@/math/TableauView';
import { frenchTypo as fr, lessonContents, lessonOutline, lessonStatus, readingTime } from './lessonModel';

const SUCCESS_FG = '#2C7A52';
const SUCCESS_BG = '#E6F4EC';
const BAR_H = 56;

/**
 * Lecture d'un cours : une colonne de texte confortable (16/26), un sommaire qui mène à chaque partie,
 * des encadrés distincts pour les définitions, propriétés, exemples et pièges, et une fin de cours
 * qui propose de vérifier ce qui a été retenu. Le temps de lecture est enregistré comme avant
 * (consultation, sans valoir preuve de compétence).
 */
/** `section` (facultatif) : numéro de partie (0 = première) à afficher à l'ouverture, ex. « méthode à revoir » depuis Progression. */
export function LessonScreen({ id, section }: { id: string; section?: number }) {
  const insets = useSafeAreaInsets();
  const lesson = getLesson(id);
  const activities = useActivities();
  const tracked = useTrackedActivity(
    lesson ? { kind: 'lesson', refId: lesson.id, subjectId: lesson.subjectId, chapterId: lesson.chapterId ?? null, notions: lesson.notionIds ?? [], title: lesson.title, classification: { source: 'catalog', confidence: 1, status: 'confirmed' } } : null,
  );
  const activity = useActivity(tracked.id);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const y = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    y.value = e.contentOffset.y;
  });
  const [contentH, setContentH] = useState(1);
  const { height: viewportH } = useWindowDimensions();
  const bodyY = useRef(0);
  const blockY = useRef<Record<number, number>>({});
  const outline = useMemo(() => (lesson ? lessonOutline(lesson.blocks) : []), [lesson]);
  const numberOf = useMemo(() => Object.fromEntries(outline.map((o) => [o.blockIndex, o.number])), [outline]);
  const jumped = useRef(false);
  useEffect(() => {
    if (jumped.current || section === undefined || !outline[section] || contentH <= 1) return;
    const blockIndex = outline[section].blockIndex;
    // Laisse le temps aux blocs de se mesurer avant de défiler jusqu'à la partie demandée.
    const t = setTimeout(() => {
      if (blockY.current[blockIndex] === undefined) return;
      jumped.current = true;
      const target = bodyY.current + blockY.current[blockIndex] - (insets.top + spacing.sm + BAR_H) - 8;
      scrollRef.current?.scrollTo({ y: Math.max(0, target), animated: false });
    }, 350);
    return () => clearTimeout(t);
  }, [section, outline, contentH, insets.top, scrollRef]);

  if (!lesson) return <EmptyState icon="alert-circle-outline" title="Cours introuvable" description="Ce cours n’existe pas ou n’est pas encore disponible." />;
  const subject = SUBJECTS[lesson.subjectId];
  const chapter = findChapter(lesson.subjectId, lesson.chapterId);
  const chapterNumber = chapter ? chaptersOf(lesson.subjectId).indexOf(chapter) + 1 : null;
  const contents = lessonContents(lesson.blocks);
  const barTop = insets.top + spacing.sm;
  const read = activity?.status === 'completed' || lessonStatus(activities, lesson.id) === 'read';
  const goTo = (blockIndex: number) => {
    const target = bodyY.current + (blockY.current[blockIndex] ?? 0) - (barTop + BAR_H) - 8;
    scrollRef.current?.scrollTo({ y: Math.max(0, target), animated: true });
  };

  const meta = [readingTime(lesson), `${outline.length} parties`, contents.examples ? `${contents.examples} exemple${contents.examples > 1 ? 's' : ''} corrigé${contents.examples > 1 ? 's' : ''}` : null].filter(Boolean).join(' · ');

  return (
    <View style={{ flex: 1, backgroundColor: ink.paper }} onTouchStart={tracked.onInteraction}>
      <Animated.ScrollView
        ref={scrollRef}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: barTop + BAR_H, paddingBottom: insets.bottom + 64, paddingHorizontal: 22 }}
      >
        <View style={styles.column} onLayout={(e) => setContentH(e.nativeEvent.layout.height + barTop + BAR_H)}>
          {/* En-tête */}
          <EText variant="overline" tint={darker(subject.tint)} style={{ marginTop: 8 }}>
            {fr(`${subjectDisplayName(lesson.subjectId)} · ${chapterNumber ? `Chapitre ${chapterNumber} · ` : ''}${lesson.chapter}`)}
          </EText>
          <Text style={styles.title} accessibilityRole="header">{fr(lesson.title)}</Text>
          <EText variant="meta" style={{ marginTop: 10 }}>{meta}</EText>
          {read ? (
            <View style={styles.readChip}>
              <Ionicons name="checkmark-circle" size={15} color={SUCCESS_FG} />
              <EText variant="small" tint={SUCCESS_FG}>Déjà lu</EText>
            </View>
          ) : null}

          {lesson.objectives?.length ? (
            <View style={styles.objectives}>
              <EText variant="rowTitle">À la fin de ce cours, tu sauras&nbsp;:</EText>
              {lesson.objectives.map((o) => (
                <Bullet key={o} color={subject.tint}>{fr(o)}</Bullet>
              ))}
            </View>
          ) : null}

          {outline.length > 1 ? (
            <View style={styles.toc}>
              <EText variant="overline" tint={ink.meta}>Sommaire</EText>
              {outline.map((o, i) => (
                <PressableScale key={o.blockIndex} onPress={() => goTo(o.blockIndex)} accessibilityLabel={`Aller à la partie ${o.number} : ${o.title}`} pressedScale={0.99}>
                  <View style={[styles.tocRow, i === outline.length - 1 && { borderBottomWidth: 0 }]}>
                    <Text style={[styles.tocNum, { color: darker(subject.tint) }]}>{o.number}</Text>
                    <EText variant="rowTitleLight" style={{ flex: 1 }}>{fr(o.title)}</EText>
                    <Ionicons name="arrow-down" size={15} color={ink.faint} />
                  </View>
                </PressableScale>
              ))}
            </View>
          ) : null}

          {/* Corps du cours */}
          <View onLayout={(e) => (bodyY.current = e.nativeEvent.layout.y)}>
            {lesson.blocks.map((b, i) => (
              <View key={i} onLayout={(e) => (blockY.current[i] = e.nativeEvent.layout.y)}>
                <Block block={b} number={numberOf[i]} tint={subject.tint} />
              </View>
            ))}
          </View>

          {/* Fin de cours */}
          <View style={styles.end}>
            {read ? (
              <View style={[styles.readChip, { alignSelf: 'flex-start', marginTop: 0 }]}>
                <Ionicons name="checkmark-circle" size={15} color={SUCCESS_FG} />
                <EText variant="small" tint={SUCCESS_FG}>Cours lu · enregistré dans ton journal</EText>
              </View>
            ) : (
              <PrimaryPill label="J’ai terminé ce cours" onPress={() => tracked.id && completeActivity(tracked.id)} />
            )}
          </View>
          <AfterLesson subjectId={lesson.subjectId} chapterId={lesson.chapterId} lessonId={lesson.id} tint={subject.tint} />

          {lesson.review === 'pending' ? (
            <EText variant="small" style={styles.source}>
              Cours rédigé par MHÉVORA d’après le programme de Terminale&nbsp;C. Il n’a pas encore été relu par un enseignant&nbsp;: si tu repères une erreur, signale-la à ton professeur.
            </EText>
          ) : null}

          <View style={{ marginTop: 40 }}>
            <LibrarySection title="Pour s’entraîner" filter={{ subject: lesson.subjectId }} limit={4} />
          </View>
        </View>
      </Animated.ScrollView>
      <ReadingBar y={y} top={barTop} title={lesson.title} tint={subject.tint} track={subject.tintSoft} scrollable={Math.max(1, contentH - viewportH)} onBack={() => (router.canGoBack() ? router.back() : chapter ? router.replace({ pathname: '/chapitre/[id]', params: { id: chapter.id, matiere: lesson.subjectId } }) : router.replace('/apprendre'))} />
    </View>
  );
}

/** « Vérifie ce que tu as retenu » : flashcards du chapitre si elles existent, sinon on le dit, et l'entraînement réel. */
function AfterLesson({ subjectId, chapterId, lessonId, tint }: { subjectId: SubjectId; chapterId?: string; lessonId: string; tint: string }) {
  const chapter = findChapter(subjectId, chapterId);
  if (!chapter) return null;
  const { quizzes, decks } = practiceForChapter(subjectId, chapter.id, subjectCovers);
  const next = chapter.lessonIds.slice(chapter.lessonIds.indexOf(lessonId) + 1).map(getLesson).find(Boolean);
  const open = (id: string) => router.push({ pathname: '/entrainement/[id]', params: { id } });
  return (
    <View style={styles.after}>
      <Text style={styles.afterTitle} accessibilityRole="header">Vérifie ce que tu as retenu</Text>
      {decks.length ? (
        decks.map((d) => <NextRow key={d.id} icon="albums-outline" title={d.title} meta={`Flashcards · ${d.cards.length} cartes`} onPress={() => open(d.id)} tint={tint} />)
      ) : (
        <EText variant="body" style={{ marginTop: 8 }}>Les flashcards de ce chapitre arrivent à la prochaine étape de MHÉVORA.</EText>
      )}
      {quizzes.length ? (
        <>
          <EText variant="meta" style={{ marginTop: 18 }}>Entraîne-toi aussi sur ce chapitre&nbsp;:</EText>
          {quizzes.map((q) => <NextRow key={q.id} icon="help-circle-outline" title={q.title} meta={`Questionnaire · ${q.questions.length} questions`} onPress={() => open(q.id)} tint={tint} />)}
        </>
      ) : null}
      {next ? <NextRow icon="book-outline" title={next.title} meta="Cours suivant" onPress={() => router.replace({ pathname: '/lecon/[id]', params: { id: next.id } })} tint={tint} /> : null}
      <PressableScale onPress={() => router.push({ pathname: '/chapitre/[id]', params: { id: chapter.id, matiere: subjectId } })} accessibilityLabel={`Voir le chapitre ${chapter.title}`} hitSlop={8} style={{ marginTop: 18, alignSelf: 'flex-start' }}>
        <EText variant="link">{fr(`Voir tout le chapitre « ${chapter.title} »`)}</EText>
      </PressableScale>
    </View>
  );
}

function NextRow({ icon, title, meta, onPress, tint }: { icon: keyof typeof Ionicons.glyphMap; title: string; meta: string; onPress: () => void; tint: string }) {
  return (
    <PressableScale onPress={onPress} accessibilityLabel={`${meta} : ${title}`} pressedScale={0.99}>
      <View style={styles.nextRow}>
        <View style={[styles.nextIcon, { backgroundColor: palette.white }]}>
          <Ionicons name={icon} size={18} color={darker(tint)} />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <EText variant="rowTitle">{fr(title)}</EText>
          <EText variant="meta">{meta}</EText>
        </View>
        <Ionicons name="chevron-forward" size={18} color={ink.faint} />
      </View>
    </PressableScale>
  );
}

/* ---------- Barre de lecture ---------- */

function ReadingBar({ y, top, title, tint, track, scrollable, onBack }: { y: SharedValue<number>; top: number; title: string; tint: string; track: string; scrollable: number; onBack: () => void }) {
  const fill = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, (y.value / scrollable) * 100))}%` }));
  const titleStyle = useAnimatedStyle(() => ({ opacity: interpolate(y.value, [70, 130], [0, 1], Extrapolation.CLAMP) }));
  const bg = useAnimatedStyle(() => ({ backgroundColor: `rgba(251,248,243,${interpolate(y.value, [0, 40], [0, 0.97], Extrapolation.CLAMP)})` }));
  return (
    <Animated.View style={[styles.bar, { paddingTop: top }, bg]}>
      <View style={styles.barRow}>
        <PressableScale onPress={onBack} style={styles.back} accessibilityLabel="Retour">
          <Ionicons name="chevron-back" size={22} color={ink.text} />
        </PressableScale>
        <Animated.View style={[{ flex: 1 }, titleStyle]}>
          <EText variant="rowTitle" numberOfLines={2} style={{ fontSize: 14, lineHeight: 18 }}>{title}</EText>
        </Animated.View>
      </View>
      <View style={[styles.track, { backgroundColor: track }]}>
        <Animated.View style={[styles.fill, { backgroundColor: tint }, fill]} />
      </View>
    </Animated.View>
  );
}

/* ---------- Blocs ---------- */

function Block({ block, number, tint }: { block: LessonBlock; number?: number; tint: string }) {
  const dark = darker(tint);
  switch (block.type) {
    case 'section':
    case 'heading':
      return (
        <View style={styles.section}>
          {number ? <Text style={[styles.sectionNum, { color: dark }]}>{String(number).padStart(2, '0')}</Text> : null}
          <Text style={styles.sectionTitle} accessibilityRole="header">{fr(block.type === 'section' ? block.title : block.text)}</Text>
        </View>
      );
    case 'text':
      return <Text style={styles.p}>{fr(block.text)}</Text>;
    case 'list':
      return (
        <View style={{ marginTop: 14, gap: 8 }}>
          {block.items.map((it) => <Bullet key={it} color={tint}>{fr(it)}</Bullet>)}
        </View>
      );
    case 'table':
      return (
        <View style={{ marginTop: 18 }}>
          <TableauView tableau={block.table} teinte={dark} />
        </View>
      );
    case 'definition':
      return (
        <View style={[styles.definition, { borderLeftColor: tint }]}>
          <EText variant="overline" tint={dark}>Définition</EText>
          <Text style={styles.term}>{fr(block.term)}</Text>
          <Text style={[styles.p, { marginTop: 6 }]}>{fr(block.text)}</Text>
        </View>
      );
    case 'property':
      return (
        <View style={[styles.box, { backgroundColor: soft(tint) }]}>
          <EText variant="overline" tint={dark}>{PROPERTY_LABEL[block.kind]}</EText>
          <Text style={styles.term}>{fr(block.title)}</Text>
          {block.text ? <Text style={[styles.p, { marginTop: 6 }]}>{fr(block.text)}</Text> : null}
          {block.formula ? <Formula text={block.formula} inBox /> : null}
        </View>
      );
    case 'formula':
      return (
        <View style={{ marginTop: 18 }}>
          <Formula text={block.formula} />
          {block.caption ? <EText variant="meta" style={{ marginTop: 8, textAlign: 'center' }}>{fr(block.caption)}</EText> : null}
          {block.legend?.length ? (
            <View style={styles.legend}>
              {block.legend.map(([sym, meaning]) => (
                <View key={sym} style={styles.legendRow}>
                  <Text style={styles.legendSym}>{sym}</Text>
                  <EText variant="meta" style={{ flex: 1 }}>{fr(meaning)}</EText>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      );
    case 'code':
      // Le code reste tel quel : pas de typographie française (« ; » et « : » font partie du langage).
      return (
        <View style={{ marginTop: 18 }}>
          {block.language ? <EText variant="overline" tint={ink.meta}>{block.language}</EText> : null}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.code} contentContainerStyle={{ padding: 14 }}>
            <Text style={styles.codeText} selectable>{block.code}</Text>
          </ScrollView>
          {block.caption ? <EText variant="meta" style={{ marginTop: 8 }}>{fr(block.caption)}</EText> : null}
        </View>
      );
    case 'keypoint':
      return (
        <View style={[styles.definition, { borderLeftColor: tint }]}>
          <EText variant="overline" tint={dark}>{block.title}</EText>
          <Text style={[styles.p, { marginTop: 6 }]}>{fr(block.text)}</Text>
        </View>
      );
    case 'example':
      return <Example block={block} tint={tint} />;
    case 'note': {
      const n = NOTE[block.kind];
      return (
        <View style={[styles.note, { backgroundColor: n.bg }]}>
          <Ionicons name={n.icon} size={18} color={n.fg} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <EText variant="overline" tint={n.fg}>{n.label}</EText>
            <Text style={[styles.p, { marginTop: 4 }]}>{fr(block.text)}</Text>
          </View>
        </View>
      );
    }
    case 'method':
      return (
        <View style={styles.method}>
          <EText variant="overline" tint={dark}>Méthode</EText>
          <Text style={styles.term}>{fr(block.title)}</Text>
          <View style={{ marginTop: 10, gap: 12 }}>
            {block.steps.map((s, i) => (
              <View key={i} style={styles.step}>
                <View style={[styles.stepNum, { backgroundColor: tint }]}><Text style={styles.stepNumText}>{i + 1}</Text></View>
                <Text style={[styles.p, { marginTop: 0, flex: 1 }]}>{fr(s)}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    case 'figure':
      return (
        <View style={styles.figure}>
          <LessonFigure id={block.figure} tint={tint} />
          <EText variant="meta" style={{ marginTop: 10 }}>{fr(block.caption)}</EText>
        </View>
      );
    case 'summary':
      return (
        <View style={styles.summary}>
          <Text style={styles.summaryTitle} accessibilityRole="header">À retenir</Text>
          <View style={{ marginTop: 12, gap: 10 }}>
            {block.items.map((it) => (
              <View key={it} style={styles.step}>
                <Ionicons name="checkmark" size={18} color={palette.sky200} style={{ marginTop: 3 }} />
                <Text style={[styles.p, { marginTop: 0, flex: 1, color: palette.white }]}>{fr(it)}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    case 'lab':
      return <View style={{ marginTop: 22 }}><LabBlockCard block={block} /></View>;
  }
}

/** Exemple : l'énoncé d'abord ; la solution seulement quand l'élève la demande. */
function Example({ block, tint }: { block: Extract<LessonBlock, { type: 'example' }>; tint: string }) {
  const [open, setOpen] = useState(false);
  const reduced = useReduceMotion();
  const dark = darker(tint);
  return (
    <View style={styles.example}>
      <EText variant="overline" tint={dark}>Exemple</EText>
      <Text style={styles.term}>{fr(block.title)}</Text>
      <Text style={[styles.p, { marginTop: 6 }]}>{fr(block.statement)}</Text>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(220)} style={styles.solution}>
          <EText variant="overline" tint={ink.meta}>Solution</EText>
          {block.steps.map((s, i) => (
            <View key={i} style={[styles.step, { marginTop: 10 }]}>
              <Text style={[styles.solNum, { color: dark }]}>{i + 1}.</Text>
              <Text style={[styles.p, { marginTop: 0, flex: 1 }]}>{fr(s)}</Text>
            </View>
          ))}
          {block.result ? (
            <View style={[styles.result, { borderColor: tint }]}>
              <EText variant="small">Résultat</EText>
              <Text style={styles.resultText}>{fr(block.result)}</Text>
            </View>
          ) : null}
        </Animated.View>
      ) : (
        <>
          <EText variant="meta" style={{ marginTop: 12 }}>Cherche d’abord, puis compare avec la solution.</EText>
          <PressableScale onPress={() => setOpen(true)} accessibilityLabel={`Voir la solution : ${block.title}`} style={[styles.reveal, { borderColor: tint }]} pressedScale={0.98}>
            <Ionicons name="eye-outline" size={17} color={dark} />
            <EText variant="link" tint={dark}>Voir la solution</EText>
          </PressableScale>
        </>
      )}
    </View>
  );
}

function Formula({ text, inBox }: { text: string; inBox?: boolean }) {
  return (
    <View style={[styles.formula, inBox && { backgroundColor: palette.white, marginTop: 12 }]}>
      {text.split('\n').map((line) => (
        // Une ligne courte ne se coupe jamais ; une formule en mots peut passer à la ligne entre deux mots.
        <Text key={line} style={styles.formulaText}>{line.length <= 26 ? fr(line).replace(/ /g, '\u00a0') : fr(line)}</Text>
      ))}
    </View>
  );
}

function Bullet({ children, color }: { children: ReactNode; color: string }) {
  return (
    <View style={styles.step}>
      <View style={[styles.bullet, { backgroundColor: color }]} />
      <Text style={[styles.p, { marginTop: 0, flex: 1 }]}>{children}</Text>
    </View>
  );
}

const PROPERTY_LABEL = { propriete: 'Propriété', theoreme: 'Théorème', loi: 'Loi' } as const;
const NOTE = {
  attention: { label: 'Attention', icon: 'alert-circle-outline', fg: '#B45F1F', bg: palette.orange50 },
  remarque: { label: 'Remarque', icon: 'information-circle-outline', fg: palette.sky800, bg: palette.sky50 },
  astuce: { label: 'Astuce', icon: 'bulb-outline', fg: SUCCESS_FG, bg: SUCCESS_BG },
} as const;

/** Teinte de matière assombrie pour le texte (contraste suffisant sur fond clair). */
function darker(hex: string, k = 0.72): string {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.round(v * k);
  return `rgb(${c((n >> 16) & 255)}, ${c((n >> 8) & 255)}, ${c(n & 255)})`;
}
/** Teinte très claire pour les encadrés. */
function soft(hex: string): string {
  if (!hex.startsWith('#')) return palette.sky50;
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.round(v + (255 - v) * 0.9);
  return `rgb(${c((n >> 16) & 255)}, ${c((n >> 8) & 255)}, ${c(n & 255)})`;
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 680, alignSelf: 'center' },
  title: { fontFamily: fonts.serif, fontSize: 31, lineHeight: 37, letterSpacing: -0.3, color: ink.text, marginTop: 10 },
  readChip: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', marginTop: 12, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, backgroundColor: SUCCESS_BG },
  objectives: { marginTop: 26, gap: 10 },
  toc: { marginTop: 28, paddingTop: 16, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(19,36,58,0.18)' },
  tocRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.12)' },
  tocNum: { fontFamily: fonts.serif, fontSize: 18, lineHeight: 22, width: 20 },
  section: { marginTop: 44, paddingTop: 18, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(19,36,58,0.18)' },
  sectionNum: { fontFamily: fonts.sansSemi, fontSize: 12, lineHeight: 16, letterSpacing: 1.5 },
  sectionTitle: { fontFamily: fonts.serif, fontSize: 25, lineHeight: 31, color: ink.text, marginTop: 4 },
  p: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 26, color: ink.body, marginTop: 14 },
  term: { fontFamily: fonts.sansSemi, fontSize: 16.5, lineHeight: 23, color: ink.text, marginTop: 4 },
  definition: { marginTop: 22, paddingLeft: 16, borderLeftWidth: 3, paddingVertical: 2 },
  box: { marginTop: 22, padding: 18, borderRadius: 16 },
  code: { marginTop: 6, borderRadius: 12, backgroundColor: palette.beige100 },
  codeText: { fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }), fontSize: 13, lineHeight: 20, color: ink.text },
  formula: { marginTop: 4, paddingVertical: 16, paddingHorizontal: 14, borderRadius: 14, backgroundColor: palette.beige100, alignItems: 'center', gap: 6 },
  formulaText: { fontFamily: fonts.sansMedium, fontSize: 18, lineHeight: 27, color: ink.text, textAlign: 'center' },
  legend: { marginTop: 12, gap: 6 },
  legendRow: { flexDirection: 'row', gap: 12, alignItems: 'baseline' },
  legendSym: { fontFamily: fonts.sansSemi, fontSize: 14, lineHeight: 19, color: ink.text, minWidth: 56 },
  example: { marginTop: 22, padding: 18, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(19,36,58,0.12)', backgroundColor: palette.white },
  solution: { marginTop: 16, paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(19,36,58,0.18)' },
  solNum: { fontFamily: fonts.sansSemi, fontSize: 16, lineHeight: 26, minWidth: 18 },
  result: { marginTop: 14, borderLeftWidth: 3, paddingLeft: 12, paddingVertical: 2 },
  resultText: { fontFamily: fonts.sansSemi, fontSize: 17, lineHeight: 25, color: ink.text, marginTop: 2 },
  reveal: { marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.pill, borderWidth: 1.5 },
  note: { marginTop: 22, flexDirection: 'row', gap: 12, padding: 16, borderRadius: 14 },
  method: { marginTop: 22, padding: 18, borderRadius: 16, backgroundColor: palette.beige100 },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNum: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepNumText: { fontFamily: fonts.sansSemi, fontSize: 12.5, lineHeight: 16, color: palette.white },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 10 },
  figure: { marginTop: 22, padding: 14, borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: 'rgba(19,36,58,0.08)' },
  summary: { marginTop: 44, padding: 22, borderRadius: 20, backgroundColor: palette.ink900 },
  summaryTitle: { fontFamily: fonts.serif, fontSize: 25, lineHeight: 31, color: palette.white },
  end: { marginTop: 32 },
  after: { marginTop: 40, paddingTop: 22, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(19,36,58,0.18)' },
  afterTitle: { fontFamily: fonts.serif, fontSize: 25, lineHeight: 31, color: ink.text },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, padding: 14, borderRadius: 14, backgroundColor: palette.beige100 },
  nextIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  source: { marginTop: 36, lineHeight: 18 },
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: 18, paddingBottom: spacing.sm },
  track: { height: 3, marginHorizontal: 18, borderRadius: 2, overflow: 'hidden', marginBottom: spacing.xs },
  fill: { height: '100%', borderRadius: 2 },
  back: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(19,36,58,0.1)' },
});
