import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { useReduceMotion } from '@/motion';

/**
 * Animation d'ouverture MHÉVORA : les trois barres s'allument l'une après l'autre
 * (de l'ombre à la flamme) et le fond évolue avec elles : noir, puis bleu nuit, puis chaleur de braise.
 * La flamme apparaît, puis le nom s'écrit lettre par lettre, suivi de « JUST WAKE UP ».
 * Toucher l'écran la passe. Version courte et sans mouvement si l'élève réduit les animations.
 */

const NAME = 'MHÉVORA';
const TAGLINE = 'JUST WAKE UP';
// Fond : une couche par barre, de la même couleur que la barre qui s'allume (en plus sombre, pour garder le contraste).
const BG_BASE = ['#07080C', '#020306'] as const;
const BG_STEPS = [
  ['#2E3D52', '#141C28'] as const, // 1re barre : gris-bleu
  ['#1E6FA6', '#0B2C4A'] as const, // 2e barre : bleu
  ['#8A4A1C', '#3B3F55', '#1F5A88'] as const, // 3e barre : orange en haut, bleu clair en bas, comme la barre
];

// Géométrie du logo (repère 1024 de l'icône), réduite à l'échelle K.
const K = 0.44;
const ORIGIN = { x: 262, y: 110 };
const BARS = [
  { x: 262, h: 170, colors: ['#34475F', '#22344B'] as const, locations: undefined, border: true },
  { x: 452, h: 290, colors: ['#6CC0F2', '#2A8DD0'] as const, locations: undefined, border: false },
  { x: 642, h: 390, colors: ['#FFC48F', '#FFD9B3', '#6CC0F2'] as const, locations: [0, 0.45, 1] as const, border: false },
];
const BOTTOM = 780;
const FLAME = { cx: 702, cy: 225, scale: 0.95 };
const MARK_W = (762 - ORIGIN.x) * K;
const MARK_H = (BOTTOM - ORIGIN.y) * K;

// Rythme : chaque barre prend son temps (montée lente, pause avant la suivante).
const T = { barStart: 400, bar: 900, barGap: 850, flame: 2700, letters: 3300, letterGap: 85, tagline: 4500, tagGap: 60, hold: 6800, out: 450 };

export function IntroSplash({ onDone }: { onDone: () => void }) {
  const reduced = useReduceMotion();
  const bars = [useSharedValue(0), useSharedValue(0), useSharedValue(0)];
  const flame = useSharedValue(0);
  const halo = useSharedValue(0);
  const letters = useSharedValue(0);
  const line = useSharedValue(0);
  const tagline = useSharedValue(0);
  const screen = useSharedValue(1);
  const finished = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finish = (fadeMs: number) => {
    if (finished.current) return;
    finished.current = true;
    if (timer.current) clearTimeout(timer.current);
    screen.value = withTiming(0, { duration: fadeMs, easing: Easing.out(Easing.quad) });
    timer.current = setTimeout(onDone, fadeMs + 20);
  };

  useEffect(() => {
    if (reduced) {
      bars.forEach((b) => (b.value = 1));
      flame.value = 1;
      halo.value = 1;
      letters.value = NAME.length;
      line.value = 1;
      tagline.value = TAGLINE.length;
      timer.current = setTimeout(() => finish(250), 1300);
    } else {
      const ease = Easing.out(Easing.cubic);
      const slow = Easing.inOut(Easing.cubic);
      bars.forEach((b, i) => (b.value = withDelay(T.barStart + i * T.barGap, withTiming(1, { duration: T.bar, easing: slow }))));
      flame.value = withDelay(T.flame, withSpring(1, { damping: 11, stiffness: 140 }));
      halo.value = withDelay(T.flame, withSequence(withTiming(1, { duration: 500 }), withTiming(0.75, { duration: 700 })));
      letters.value = withDelay(T.letters, withTiming(NAME.length, { duration: NAME.length * T.letterGap + 260, easing: Easing.linear }));
      line.value = withDelay(T.letters + NAME.length * T.letterGap, withTiming(1, { duration: 520, easing: ease }));
      tagline.value = withDelay(T.tagline, withTiming(TAGLINE.length, { duration: TAGLINE.length * T.tagGap + 200, easing: Easing.linear }));
      timer.current = setTimeout(() => finish(T.out), T.hold);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const screenStyle = useAnimatedStyle(() => ({ opacity: screen.value }));
  const flameStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, flame.value * 1.4),
    transform: [{ translateY: (1 - flame.value) * 18 }, { scale: 0.4 + 0.6 * flame.value }],
  }));
  const haloStyle = useAnimatedStyle(() => ({ opacity: halo.value, transform: [{ scale: 0.7 + 0.3 * halo.value }] }));
  const bg1 = useAnimatedStyle(() => ({ opacity: bars[0].value }));
  const bg2 = useAnimatedStyle(() => ({ opacity: bars[1].value }));
  const bg3 = useAnimatedStyle(() => ({ opacity: bars[2].value }));
  const blueAura = useAnimatedStyle(() => ({ opacity: bars[1].value * (1 - 0.6 * bars[2].value) }));
  const warmAura = useAnimatedStyle(() => ({ opacity: Math.max(bars[2].value * 0.4, halo.value * 0.6) }));
  const lineStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: line.value }], opacity: line.value }));

  const flameSize = 150 * FLAME.scale * K;
  const haloSize = 340 * K;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.root, screenStyle]} accessibilityLabel="MHÉVORA, just wake up" accessibilityRole="image">
      <Pressable style={StyleSheet.absoluteFill} onPress={() => finish(220)}>
        <LinearGradient colors={BG_BASE} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        {BG_STEPS.map((c, i) => (
          <Animated.View key={i} style={[StyleSheet.absoluteFill, [bg1, bg2, bg3][i]]}>
            <LinearGradient colors={c} start={{ x: 0, y: 0 }} end={{ x: 0.3, y: 1 }} style={StyleSheet.absoluteFill} />
          </Animated.View>
        ))}
        <View style={styles.center}>
          <View style={{ width: MARK_W, height: MARK_H }}>
            <Animated.View style={[styles.abs, { left: -MARK_W * 0.7, top: MARK_H * 0.5 - MARK_W * 1.2 }, blueAura]}>
              <Svg width={MARK_W * 2.4} height={MARK_W * 2.4}>
                <Defs>
                  <RadialGradient id="blueAura">
                    <Stop offset="0" stopColor="#43A9EA" stopOpacity={0.35} />
                    <Stop offset="1" stopColor="#43A9EA" stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Circle cx="50%" cy="50%" r="50%" fill="url(#blueAura)" />
              </Svg>
            </Animated.View>
            <Animated.View style={[styles.abs, { left: -MARK_W * 0.7, top: MARK_H * 0.5 - MARK_W * 1.2 }, warmAura]}>
              <Svg width={MARK_W * 2.4} height={MARK_W * 2.4}>
                <Defs>
                  <RadialGradient id="warmAura">
                    <Stop offset="0" stopColor="#FF9A4D" stopOpacity={0.35} />
                    <Stop offset="1" stopColor="#FF9A4D" stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Circle cx="50%" cy="50%" r="50%" fill="url(#warmAura)" />
              </Svg>
            </Animated.View>

            {BARS.map((b, i) => (
              <Bar key={b.x} p={bars[i]} spec={b} />
            ))}

            <Animated.View style={[styles.abs, { width: haloSize, height: haloSize, left: (FLAME.cx - ORIGIN.x) * K - haloSize / 2, top: (FLAME.cy - ORIGIN.y) * K - haloSize / 2 }, haloStyle]}>
              <Svg width={haloSize} height={haloSize}>
                <Defs>
                  <RadialGradient id="halo">
                    <Stop offset="0" stopColor="#FFAD66" stopOpacity={0.55} />
                    <Stop offset="1" stopColor="#FFAD66" stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Circle cx="50%" cy="50%" r="50%" fill="url(#halo)" />
              </Svg>
            </Animated.View>

            <Animated.View style={[styles.abs, { width: flameSize, height: flameSize * 1.4, left: (FLAME.cx - ORIGIN.x) * K - flameSize / 2, top: (FLAME.cy - ORIGIN.y) * K - flameSize * 0.72 }, flameStyle]}>
              <Svg width={flameSize} height={flameSize * 1.4} viewBox="-70 -104 140 204">
                <Defs>
                  <SvgGradient id="fl" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor="#FFC48F" />
                    <Stop offset="0.55" stopColor="#FFAD66" />
                    <Stop offset="1" stopColor="#E9853A" />
                  </SvgGradient>
                </Defs>
                <Path d="M0 -100 C 20 -60 62 -30 62 22 C 62 66 34 96 0 96 C -34 96 -62 66 -62 22 C -62 -6 -46 -28 -30 -44 C -28 -18 -16 -6 -2 -2 C 4 -36 -2 -70 0 -100 Z" fill="url(#fl)" />
                <Path d="M0 -6 C 10 14 28 30 28 52 C 28 72 15 84 0 84 C -15 84 -28 72 -28 52 C -28 36 -14 22 0 -6 Z" fill="#FFF1D6" opacity={0.9} />
              </Svg>
            </Animated.View>
          </View>

          <View style={styles.word}>
            <View style={styles.letters}>
              {NAME.split('').map((ch, i) => (
                <Letter key={i} ch={ch} index={i} progress={letters} />
              ))}
            </View>
            <Animated.View style={[styles.line, lineStyle]} />
            <View style={[styles.letters, styles.taglineRow]}>
              {TAGLINE.split('').map((ch, i) => (
                <Letter key={i} ch={ch} index={i} progress={tagline} small />
              ))}
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function Bar({ p, spec }: { p: SharedValue<number>; spec: (typeof BARS)[number] }) {
  const w = 120 * K;
  const h = spec.h * K;
  // La barre monte depuis le bas puis passe de l'ombre à sa couleur.
  const grow = useAnimatedStyle(() => ({ transform: [{ scaleY: 0.08 + 0.92 * p.value }], opacity: Math.min(1, p.value * 3) }));
  const dim = useAnimatedStyle(() => ({ opacity: spec.border ? 0 : 1 - p.value }));
  return (
    <Animated.View
      style={[
        styles.abs,
        styles.bar,
        { left: (spec.x - ORIGIN.x) * K, top: (BOTTOM - spec.h - ORIGIN.y) * K, width: w, height: h, borderRadius: w / 2, transformOrigin: 'bottom' },
        spec.border && styles.barBorder,
        grow,
      ]}
    >
      <LinearGradient colors={spec.colors} locations={spec.locations} style={StyleSheet.absoluteFill} />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#22344B' }, dim]} />
    </Animated.View>
  );
}

function Letter({ ch, index, progress, small = false }: { ch: string; index: number; progress: SharedValue<number>; small?: boolean }) {
  // Chaque lettre « s'écrit » quand la progression l'atteint : fondu, petite montée, léger redressement.
  const style = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, progress.value - index));
    return { opacity: t, transform: [{ translateY: (1 - t) * 10 }, { skewX: `${(1 - t) * -12}deg` }] };
  });
  return <Animated.Text style={[small ? styles.tagLetter : styles.letter, style]}>{ch}</Animated.Text>;
}

const styles = StyleSheet.create({
  root: { zIndex: 100, elevation: 100, backgroundColor: BG_BASE[1] },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  abs: { position: 'absolute' },
  bar: { overflow: 'hidden' },
  barBorder: { borderWidth: 1.5, borderColor: '#4B5F78' },
  word: { marginTop: 44, alignItems: 'center' },
  letters: { flexDirection: 'row', paddingLeft: 7 },
  letter: { color: '#FFFFFF', fontSize: 34, fontWeight: '800', letterSpacing: 7 },
  taglineRow: { marginTop: 18, paddingLeft: 5 },
  tagLetter: { color: '#FFC48F', fontSize: 15, fontWeight: '700', letterSpacing: 5 },
  line: { marginTop: 10, height: 3, width: 120, borderRadius: 2, backgroundColor: '#FFAD66', transformOrigin: 'left' },
});
