import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import Animated, { useAnimatedReaction, useAnimatedStyle, useFrameCallback, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useSplashDone } from '@/features/intro/splashState';
import { useReduceMotion } from '@/motion';
import { ink, palette } from '@/theme';
import { CARD_W, PreviewCard, type CardData } from './cards';
import { clamp01, easeInOut, easeOut, mix, range, restTime, SIGNATURE_AT, STEPS, TOTAL, type ObjectKey, type Route, type Step, type StepStatus } from './timeline';

/**
 * « MHÉVORA, un univers en mouvement » : scène d'accueil en couches.
 *   1. l'univers : images Blender du plateau MHÉVORA (la caméra s'approche, puis s'éloigne à la fin) ;
 *   2. un objet 3D pré-rendu par étape (Blender, fond transparent, version nette + version floue précalculée) ;
 *   3. une carte NATIVE qui affiche les vraies données de l'application ;
 *   4. les textes et le bouton d'action (natifs, accessibles) qui ouvrent l'écran réel.
 * Seulement des déplacements, rotations, échelles et fondus (Reanimated) : pas de flou calculé en direct.
 * La lecture complète se fait une fois par lancement ; ensuite la scène se pose sur l'étape utile à l'élève.
 * Elle s'arrête hors écran et devient une image fixe si les animations sont réduites.
 */

const A = require('../../../../assets/accueil-univers/fond.webp');
const PLATEAU: ImageSourcePropType[] = [
  require('../../../../assets/accueil-univers/plateau-0.webp'),
  require('../../../../assets/accueil-univers/plateau-1.webp'),
  require('../../../../assets/accueil-univers/plateau-2.webp'),
  require('../../../../assets/accueil-univers/plateau-3.webp'),
  require('../../../../assets/accueil-univers/plateau-4.webp'),
  require('../../../../assets/accueil-univers/plateau-5.webp'),
  require('../../../../assets/accueil-univers/plateau-6.webp'),
];
const OBJ: Record<ObjectKey, [ImageSourcePropType, ImageSourcePropType, number]> = {
  matieres: [require('../../../../assets/accueil-univers/matieres.webp'), require('../../../../assets/accueil-univers/matieres-flou.webp'), 440 / 337],
  'matieres-pull': [require('../../../../assets/accueil-univers/matieres-pull.webp'), require('../../../../assets/accueil-univers/matieres-pull-flou.webp'), 440 / 337],
  cours: [require('../../../../assets/accueil-univers/cours.webp'), require('../../../../assets/accueil-univers/cours-flou.webp'), 380 / 395],
  question: [require('../../../../assets/accueil-univers/question.webp'), require('../../../../assets/accueil-univers/question-flou.webp'), 423 / 349],
  exercices: [require('../../../../assets/accueil-univers/exercices.webp'), require('../../../../assets/accueil-univers/exercices-flou.webp'), 359 / 365],
  lab: [require('../../../../assets/accueil-univers/lab.webp'), require('../../../../assets/accueil-univers/lab-flou.webp'), 224 / 440],
  progression: [require('../../../../assets/accueil-univers/progression.webp'), require('../../../../assets/accueil-univers/progression-flou.webp'), 319 / 417],
};

const STARTS = STEPS.map((s) => s.a);
const N_FRAMES = PLATEAU.length;
/** Une lecture complète par lancement de l'application. */
let playedThisLaunch = false;

const STATUS_STYLE: Record<StepStatus, { bg: string; fg: string }> = {
  ok: { bg: '#E3F6EE', fg: '#1D7A57' },
  part: { bg: '#FFE9D2', fg: '#9A5313' },
  dev: { bg: '#FBE3E5', fg: '#A63A42' },
};

function go(route: Route) {
  switch (route) {
    case 'matiere-maths': return router.push({ pathname: '/matiere/[id]', params: { id: 'maths' } });
    case 'lecon-suites': return router.push({ pathname: '/lecon/[id]', params: { id: 'maths-suites' } });
    case 'quiz-suites': return router.push({ pathname: '/entrainement/[id]', params: { id: 'quiz-maths-suites-1' } });
    case 'lab-dosage': return router.push({ pathname: '/lab/[id]', params: { id: 'pct-dosage-acide-fort-base-forte' } });
    default: return router.navigate(route);
  }
}

interface Props {
  width: number;
  /** Étape sur laquelle la scène se pose (déduite de l'activité réellement à reprendre). */
  restStep: number;
  data: CardData;
}

export function UniversStage({ width, restStep, data }: Props) {
  const reduced = useReduceMotion();
  const splashDone = useSplashDone();
  const [focused, setFocused] = useState(true);
  useFocusEffect(useCallback(() => {
    setFocused(true);
    return () => setFocused(false);
  }, []));

  const k = width / 336;
  const height = Math.round(410 * k);
  const startFull = !playedThisLaunch && !reduced;
  const t = useSharedValue(startFull ? 0 : reduced ? restTime(restStep) : STEPS[restStep].a);
  const stopAt = useSharedValue(startFull ? TOTAL : restTime(restStep));
  const playing = useSharedValue(!reduced);
  const restAfter = useSharedValue(STEPS[restStep].a);
  const restStop = useSharedValue(restTime(restStep));
  useEffect(() => {
    restAfter.value = STEPS[restStep].a;
    restStop.value = restTime(restStep);
  }, [restStep, restAfter, restStop]);

  const markPlayed = useCallback(() => { playedThisLaunch = true; }, []);
  const frame = useFrameCallback((f) => {
    'worklet';
    if (!playing.value) return;
    const dt = Math.min(f.timeSincePreviousFrame ?? 16, 250) / 1000;
    const next = t.value + dt;
    if (next >= stopAt.value) {
      if (stopAt.value >= TOTAL) {
        // Fin de la lecture complète : on repart du début de l'étape utile et on s'y pose.
        t.value = restAfter.value;
        stopAt.value = restStop.value;
        scheduleOnRN(markPlayed);
      } else {
        t.value = stopAt.value;
        playing.value = false;
      }
    } else t.value = next;
  }, false);
  useEffect(() => {
    frame.setActive(focused && splashDone && !reduced);
  }, [focused, splashDone, reduced, frame]);

  // Étape et phase courantes (côté JS) : on ne garde montées que les étapes voisines, et seuls les boutons visibles sont actifs.
  const [cur, setCur] = useState(() => ({ i: 0, p: 0 }));
  const update = useCallback((i: number, p: number) => setCur((c) => (c.i === i && c.p === p ? c : { i, p })), []);
  useAnimatedReaction(
    () => {
      let i = 0;
      for (let j = 0; j < STARTS.length; j++) if (t.value >= STARTS[j]) i = j;
      const s2 = STEPS[i].phase2At;
      const p = s2 !== undefined && t.value - STARTS[i] >= s2 + 0.4 ? 1 : 0;
      return i * 2 + p;
    },
    (v, prev) => {
      if (v !== prev) scheduleOnRN(update, Math.floor(v / 2), v % 2);
    },
  );

  const jump = useCallback((i: number) => {
    if (reduced) {
      t.value = restTime(i);
      return;
    }
    t.value = STEPS[i].a;
    stopAt.value = i === 0 ? TOTAL : restTime(i);
    playing.value = true;
  }, [reduced, t, stopAt, playing]);
  const toggle = useCallback(() => {
    if (reduced) return;
    if (!playing.value && t.value >= stopAt.value - 0.01) stopAt.value = TOTAL;
    playing.value = !playing.value;
  }, [reduced, playing, t, stopAt]);

  const visible = useMemo(() => STEPS.map((_, i) => Math.abs(i - cur.i) <= 1), [cur.i]);

  return (
    <View style={[styles.stage, { width, height }]}>
      <Pressable onPress={toggle} style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel="Mettre en pause ou reprendre l’animation de présentation de MHÉVORA">
        <Background t={t} />
        <Plateau t={t} k={k} />
        {STEPS.map((s, i) => (i > 0 && visible[i] ? <StepLayers key={s.key} step={s} t={t} k={k} data={data} /> : null))}
        <Signature t={t} k={k} />
      </Pressable>
      {STEPS.map((s, i) => (visible[i] ? <StepTexts key={s.key} step={s} index={i} t={t} k={k} active={cur.i === i} phase={cur.i === i ? cur.p : 0} /> : null))}
      <StepBar t={t} k={k} onJump={jump} current={cur.i} />
    </View>
  );
}

function Background({ t }: { t: SharedValue<number> }) {
  const st = useAnimatedStyle(() => {
    const v = t.value;
    return { opacity: v >= 3.9 && v < 36.2 ? 1 : 0, transform: [{ scale: 1.15 + 0.03 * Math.sin(v / 3) }, { translateX: -6 * Math.sin(v / 5) }] };
  });
  return <Animated.Image source={A} style={[StyleSheet.absoluteFill, st]} resizeMode="cover" />;
}

/** Plateau MHÉVORA (Blender) : la caméra s'approche (0 → 3,2 s), plonge vers les livres, puis s'éloigne à la fin. */
function Plateau({ t, k }: { t: SharedValue<number>; k: number }) {
  const box = useAnimatedStyle(() => {
    const v = t.value;
    const o = v < 4.6 ? 1 - easeInOut(range(v, 4.0, 4.6)) : v >= SIGNATURE_AT ? easeInOut(range(v, SIGNATURE_AT, 36.2)) : 0;
    const dive = v < 30 ? easeInOut(range(v, 3.6, 4.6)) : 0;
    return { opacity: o, transform: [{ translateX: 0.26 * 336 * k * 1.6 * dive }, { translateY: -0.1 * 432 * k * 1.6 * dive }, { scale: 1 + 1.6 * dive }] };
  });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, box]}>
      {PLATEAU.map((src, j) => <PlateauFrame key={j} j={j} src={src} t={t} />)}
    </Animated.View>
  );
}

function PlateauFrame({ j, src, t }: { j: number; src: ImageSourcePropType; t: SharedValue<number> }) {
  const st = useAnimatedStyle(() => {
    const v = t.value;
    const last = N_FRAMES - 1;
    const g = v < 4.6 ? last * easeOut(v / 3.2) : last - (last / 2) * easeInOut(range(v, SIGNATURE_AT, 38.5));
    // Fondu enchaîné entre images voisines : l'image j est pleine quand g = j.
    return { opacity: j === 0 ? 1 : clamp01(1 - Math.max(0, j - g)) * (g >= j - 1 ? 1 : 0) };
  });
  return <Animated.Image source={src} style={[StyleSheet.absoluteFill, st]} resizeMode="cover" />;
}

function StepLayers({ step, t, k, data }: { step: Step; t: SharedValue<number>; k: number; data: CardData }) {
  const { a, b } = step;
  const D = b - a;
  const p2 = step.phase2At;
  const obj = step.obj ? OBJ[step.obj] : null;
  const obj2 = step.obj2 ? OBJ[step.obj2] : null;
  const ow = 290 * k;
  const oh = 250 * k;

  const objStyle = (which: 0 | 1, blurred: boolean) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const lt = t.value - a;
      const live = t.value >= a && t.value < b ? 1 : 0;
      const inK = easeOut(lt / 0.9);
      const outK = easeInOut(range(lt, D - 0.7, D));
      const focus = easeInOut(range(lt, 1.0, 1.8));
      const swap = step.swapAt !== undefined ? easeInOut(range(lt, step.swapAt, step.swapAt + 0.6)) : 0;
      const mine = which === 0 ? 1 - swap : swap;
      const sharpness = blurred ? mix(1, 0, inK) * 0.6 + focus : 1 - Math.min(1, focus + (1 - inK) * 0.6);
      const sc = mix(0.55, 1, inK) * mix(1, 0.86, focus) * mix(1, 1.25, outK);
      return {
        opacity: live * (1 - outK) * (which === 0 ? inK : 1) * mine * clamp01(sharpness),
        transform: [{ translateX: (mix(10, -34, focus) + mix(0, -90, outK)) * k }, { translateY: mix(160, 150, focus) * k }, { scale: sc }],
      };
    });
  const o0 = objStyle(0, false);
  const o0b = objStyle(0, true);
  const o1 = objStyle(1, false);
  const o1b = objStyle(1, true);

  const cardStyle = (phase: 0 | 1) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const lt = t.value - a;
      const live = t.value >= a && t.value < b ? 1 : 0;
      const cIn = easeOut(range(lt, 0.7, 1.9));
      const outK = easeInOut(range(lt, D - 0.7, D));
      const c2 = p2 !== undefined ? easeInOut(range(lt, p2, p2 + 0.8)) : 0;
      const rx = mix(48, 9, cIn);
      const ry = mix(-28, -14, cIn) + 4 * Math.sin(lt * 0.9) + mix(0, -70, outK);
      const cx = (mix(40, 106, cIn) + mix(0, -160, outK)) * k;
      const cy = (mix(260, 140, cIn) + 3 * Math.sin(lt * 1.3)) * k;
      const dx = phase === 0 ? -mix(0, 120, c2) * k : mix(120, 0, c2) * k;
      const dry = phase === 0 ? -mix(0, 50, c2) : mix(40, 0, c2);
      const op = phase === 0 ? cIn * (1 - c2) : c2;
      return {
        opacity: live * (1 - outK) * op,
        transform: [{ perspective: 800 }, { translateX: cx + dx }, { translateY: cy }, { rotateX: `${rx}deg` }, { rotateY: `${ry + dry}deg` }, { scale: mix(0.55, 1, cIn) }],
      };
    });
  const c0 = cardStyle(0);
  const c1 = cardStyle(1);
  const shadow = useAnimatedStyle(() => {
    const lt = t.value - a;
    const live = t.value >= a && t.value < b ? 1 : 0;
    const cIn = easeOut(range(lt, 0.7, 1.9));
    const outK = easeInOut(range(lt, D - 0.7, D));
    return { opacity: 0.9 * live * cIn * (1 - outK), transform: [{ translateX: (mix(40, 114, cIn) + mix(0, -160, outK)) * k }, { translateY: (mix(260, 140, cIn) + 222) * k }, { scaleX: mix(0.55, 1, cIn) }] };
  });
  const toast = useAnimatedStyle(() => {
    const lt = t.value - a;
    const live = t.value >= a && t.value < b ? 1 : 0;
    const o = easeInOut(range(lt, 2.4, 2.9)) * (1 - easeInOut(range(lt, D - 0.7, D)));
    return { opacity: live * o, transform: [{ translateX: mix(150, 136, o) * k }, { translateY: mix(300, 290, o) * k }] };
  });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {obj ? (
        <>
          <Animated.Image source={obj[1]} style={[styles.obj, { left: 18 * k, width: ow, height: oh }, o0b]} resizeMode="contain" />
          <Animated.Image source={obj[0]} style={[styles.obj, { left: 18 * k, width: ow, height: oh }, o0]} resizeMode="contain" />
        </>
      ) : null}
      {obj2 ? (
        <>
          <Animated.Image source={obj2[1]} style={[styles.obj, { left: 18 * k, width: ow, height: oh }, o1b]} resizeMode="contain" />
          <Animated.Image source={obj2[0]} style={[styles.obj, { left: 18 * k, width: ow, height: oh }, o1]} resizeMode="contain" />
        </>
      ) : null}
      <Animated.View style={[styles.shadow, shadow]} />
      {step.phases.map((ph, i) => (
        <Animated.View key={ph.card} style={[styles.card, { maxHeight: 214 }, i === 0 ? c0 : c1]}>
          <PreviewCard card={ph.card} data={data} />
          <View style={styles.cardFade} />
        </Animated.View>
      ))}
      {step.key === 'lab' ? (
        <Animated.View style={[styles.toast, toast]}>
          <Text style={styles.toastT}>Débit trop rapide</Text>
          <Text style={styles.toastB}>Près de l’équivalence, une seule goutte fait changer la couleur.</Text>
        </Animated.View>
      ) : null}
    </View>
  );
}

function StepTexts({ step, index, t, k, active, phase }: { step: Step; index: number; t: SharedValue<number>; k: number; active: boolean; phase: number }) {
  const { a, b } = step;
  const D = b - a;
  const p2 = step.phase2At;
  const txt = useAnimatedStyle(() => {
    const lt = t.value - a;
    const live = t.value >= a && t.value < b ? 1 : 0;
    const o = index === 0
      ? easeOut(range(t.value, 0.8, 1.6)) * (1 - easeInOut(range(t.value, 3.6, 4.2)))
      : easeOut(range(lt, 0.3, 1.0)) * (1 - easeInOut(range(lt, D - 0.5, D)));
    return { opacity: live * o, transform: [{ translateY: mix(8, 0, o) }] };
  });
  const ph = (i: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => {
      const lt = t.value - a;
      const c2 = p2 !== undefined ? easeInOut(range(lt, p2 + 0.2, p2 + 0.6)) : 0;
      return { opacity: i === 0 ? 1 - c2 : c2 };
    });
  const ph0 = ph(0);
  const ph1 = ph(1);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, txt]} pointerEvents="box-none">
      <View style={[styles.chip, { left: 14 * k }]} pointerEvents="none"><Text style={styles.chipT}>{step.chip}</Text></View>
      <Text style={[styles.title, { left: 16 * k }]} pointerEvents="none">{step.title}</Text>
      {step.phases.map((p, i) => {
        const on = active && i === phase;
        return (
          <Animated.View key={p.card} style={[StyleSheet.absoluteFill, i === 0 ? ph0 : ph1]} pointerEvents={on ? 'box-none' : 'none'}>
            <View style={[styles.status, { left: 16 * k, backgroundColor: STATUS_STYLE[p.status[0]].bg }]}>
              <Text style={[styles.statusT, { color: STATUS_STYLE[p.status[0]].fg }]}>{p.status[1]}</Text>
            </View>
            <Pressable onPress={() => go(p.route)} accessibilityRole="button" accessibilityLabel={p.cta} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]} hitSlop={8}>
              <Text style={styles.ctaT}>{p.cta}</Text>
              <Ionicons name="arrow-forward" size={13} color={palette.white} />
            </Pressable>
          </Animated.View>
        );
      })}
    </Animated.View>
  );
}

function Signature({ t, k }: { t: SharedValue<number>; k: number }) {
  const st = useAnimatedStyle(() => {
    const o = easeInOut(range(t.value, 37.2, 38.4)) * (t.value >= SIGNATURE_AT ? 1 : 0);
    return { opacity: o, transform: [{ translateY: mix(10, 0, o) }, { scale: mix(0.96, 1, o) }] };
  });
  return (
    <Animated.View style={[styles.sig, { top: 56 * k }, st]} pointerEvents="none">
      <Text style={styles.sigW}>MHÉVORA</Text>
      <View style={styles.sigL} />
      <Text style={styles.sigT}>JUST WAKE UP</Text>
    </Animated.View>
  );
}

function StepBar({ t, k, onJump, current }: { t: SharedValue<number>; k: number; onJump: (i: number) => void; current: number }) {
  return (
    <View style={[styles.bar, { left: 14 * k, right: 14 * k }]}>
      {STEPS.map((s, i) => (
        <Pressable key={s.key} onPress={() => onJump(i)} style={styles.segHit} hitSlop={{ top: 14, bottom: 10 }} accessibilityRole="button" accessibilityLabel={`Étape ${s.chip.replace(/^\d+ \/ 7 · /, '')}`} accessibilityState={{ selected: current === i }}>
          <View style={styles.seg}><Fill t={t} a={s.a} b={s.b} /></View>
        </Pressable>
      ))}
    </View>
  );
}

function Fill({ t, a, b }: { t: SharedValue<number>; a: number; b: number }) {
  const st = useAnimatedStyle(() => ({ width: `${100 * clamp01((t.value - a) / (b - a))}%` }));
  return <Animated.View style={[styles.segFill, st]} />;
}

const styles = StyleSheet.create({
  stage: { alignSelf: 'center', borderRadius: 26, overflow: 'hidden', backgroundColor: '#CFE6F8' },
  obj: { position: 'absolute', top: 0 },
  card: { position: 'absolute', left: 0, top: 0, width: CARD_W, borderRadius: 16, overflow: 'hidden', backgroundColor: palette.white, transformOrigin: 'center bottom', shadowColor: '#13243A', shadowOpacity: 0.35, shadowRadius: 18, shadowOffset: { width: 0, height: 14 }, elevation: 10 },
  cardFade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 22, backgroundColor: 'rgba(255,255,255,0.75)' },
  shadow: { position: 'absolute', left: 0, top: 0, width: 200, height: 22, borderRadius: 100, backgroundColor: 'rgba(19,36,58,0.16)' },
  toast: { position: 'absolute', left: 0, top: 0, width: 184, backgroundColor: palette.white, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 11, borderLeftWidth: 4, borderLeftColor: palette.orange600, shadowColor: '#13243A', shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 12 },
  toastT: { fontFamily: 'Inter_700Bold', fontSize: 12, color: '#9A5313' },
  toastB: { fontFamily: 'Inter_400Regular', fontSize: 10.5, lineHeight: 14, color: ink.text, marginTop: 2 },
  chip: { position: 'absolute', top: 14, backgroundColor: 'rgba(251,248,243,0.9)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  chipT: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.1, textTransform: 'uppercase', color: palette.sky800 },
  title: { position: 'absolute', top: 44, right: 16, fontFamily: 'Fraunces_500Medium', fontSize: 21, lineHeight: 25, color: ink.text },
  status: { position: 'absolute', top: 98, maxWidth: 290, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  statusT: { fontFamily: 'Inter_700Bold', fontSize: 10.5, lineHeight: 14 },
  cta: { position: 'absolute', right: 14, bottom: 30, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: palette.sky800, borderRadius: 14, paddingHorizontal: 13, paddingVertical: 9, shadowColor: '#13243A', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
  ctaT: { fontFamily: 'Inter_700Bold', fontSize: 12.5, color: palette.white },
  sig: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  sigW: { fontFamily: 'Fraunces_500Medium', fontSize: 32, letterSpacing: 7, color: palette.white, textShadowColor: 'rgba(27,90,134,0.6)', textShadowRadius: 18, textShadowOffset: { width: 0, height: 3 } },
  sigL: { width: 56, height: 2, backgroundColor: palette.orange400, marginTop: 8 },
  sigT: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 4, color: palette.white, marginTop: 6, textShadowColor: 'rgba(27,90,134,0.7)', textShadowRadius: 8 },
  bar: { position: 'absolute', bottom: 8, flexDirection: 'row', gap: 4 },
  segHit: { flex: 1, paddingVertical: 4 },
  seg: { height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.65)', overflow: 'hidden' },
  segFill: { height: '100%', backgroundColor: palette.orange600 },
});
