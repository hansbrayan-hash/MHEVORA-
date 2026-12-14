import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { memo, useCallback, useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useFrameCallback, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient as SvgLinear, Path, Polygon, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useSplashDone } from '@/features/intro/splashState';
import { useReduceMotion } from '@/motion';
import { palette } from '@/theme';
import type { AccentKind, SceneChoice } from './scenes';
import { ambianceAt, ambianceOpacity, cycleAt, INTRO_MS, LOOP_MS, phraseOpacity, sample, STILL_LOOP, TRACKS, window01, wordOpacity } from './timeline';

/**
 * Scène d'accueil : sculpture abstraite en 2,5D (couches SVG animées par Reanimated, sur le fil d'interface).
 * Aucune 3D temps réel : chaque couche est un dessin fixe que l'on déplace, tourne et met à l'échelle,
 * ce qui reste léger sur les téléphones Android d'entrée de gamme et fonctionne dans Expo Go.
 * L'animation s'arrête quand l'accueil n'est pas affiché, et devient une image fixe si les animations sont réduites.
 */

/** Ambiances de fond (haut → bas) : bleu ciel lumineux, bleu profond et doux, blanc et crème, orange clair. */
const AMBIANCE_COLORS: [string, string, string][] = [
  ['#CDE8FB', '#E9F5FD', '#FBF8F3'],
  ['#8DBBE0', '#BDD8EF', '#EDF3F9'],
  ['#FFFFFF', '#FBF5EC', '#F3EBDF'],
  ['#FFDDBD', '#FFEEDD', '#FBF6EF'],
];

const VB = 320;

interface Props {
  choice: SceneChoice;
  width: number;
  /** Libellé de la matière qui a inspiré la scène (affiché seulement si l'adaptation repose sur des données réelles). */
  subjectLabel?: string | null;
}

export function SculptureStage({ choice, width, subjectLabel }: Props) {
  const reduced = useReduceMotion();
  const splashDone = useSplashDone();
  const [focused, setFocused] = useState(true);
  useFocusEffect(useCallback(() => {
    setFocused(true);
    return () => setFocused(false);
  }, []));

  const intro = useSharedValue(reduced ? 1 : 0);
  const loop = useSharedValue(reduced ? STILL_LOOP : 0);
  const elapsed = useSharedValue(reduced ? 10_000 : 0);

  useEffect(() => {
    if (reduced) {
      intro.value = 1;
      loop.value = STILL_LOOP;
      elapsed.value = 10_000;
    } else if (splashDone && intro.value < 1) {
      intro.value = withTiming(1, { duration: INTRO_MS, easing: Easing.linear });
    }
  }, [reduced, splashDone, intro, loop, elapsed]);

  const frame = useFrameCallback((f) => {
    'worklet';
    if (intro.value < 1) return;
    // Temps réel (plafonné après une pause) : sur un téléphone lent, des images sautent mais la durée reste la même.
    const dt = Math.min(f.timeSincePreviousFrame ?? 16, 250);
    elapsed.value += dt;
    loop.value = (loop.value + dt / LOOP_MS) % 1;
  }, false);
  useEffect(() => {
    frame.setActive(focused && !reduced);
  }, [focused, reduced, frame]);

  const height = Math.round(Math.max(370, Math.min(width * 1.12, 490)));
  const size = Math.round(Math.min(width * 0.84, 320));
  const { scene } = choice;
  const m = scene.motion;
  const box = { width: size, height: size, left: (width - size) / 2, top: height * 0.5 - size * 0.5 + 22 };

  // ——— Fond et lumière ———
  const veil = useAnimatedStyle(() => ({ opacity: 1 - window01(intro.value, 0, 0.35) }));
  const light = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const x = (-0.55 + 0.55 * window01(intro.value, 0.15, 0.8)) * width + sway * 18 + morph * width * 0.12;
    return { opacity: window01(intro.value, 0.15, 0.6), transform: [{ translateX: x }, { translateY: -morph * 30 }] };
  });

  // ——— Typographie ———
  const brand = useAnimatedStyle(() => {
    const a = window01(intro.value, 0.42, 0.85) * (1 - window01(elapsed.value, 700, 1900));
    return { opacity: a, transform: [{ translateY: (1 - window01(intro.value, 0.42, 0.95)) * 18 }, { scale: 0.94 + 0.06 * window01(intro.value, 0.42, 1) }] };
  });

  // ——— Sculpture ———
  const group = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const breathe = sample(TRACKS.breathe, u);
    const enter = window01(intro.value, 0.12, 0.78);
    return {
      opacity: window01(intro.value, 0.1, 0.45),
      transform: [
        { perspective: 900 },
        { translateY: (1 - enter) * 60 - breathe * m.lift },
        { rotateY: `${sway * m.sway * 2.2 + morph * 14}deg` },
        { rotateX: `${morph * 8}deg` },
        { rotateZ: `${sway * 2 - morph * 5}deg` },
        { scale: (0.8 + 0.2 * enter) * (1 - 0.05 * morph) },
      ],
    };
  });
  const halo = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const morph = sample(TRACKS.morph, u);
    const spread = sample(TRACKS.spread, u);
    return { transform: [{ rotateZ: `${-12 + morph * 26 + spread * 6}deg` }, { scaleY: 1 - morph * 0.5 + spread * 0.12 }, { scaleX: 1 + spread * 0.06 - morph * 0.08 }] };
  });
  const backRibbon = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const spread = sample(TRACKS.spread, u);
    return { transform: [{ translateX: -sway * 7 - spread * 6 }, { translateY: -spread * 5 }, { rotateZ: `${-spread * 10 - morph * m.turn * 0.6}deg` }, { scale: 1 + spread * 0.05 + morph * 0.04 }] };
  });
  const core = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const breathe = sample(TRACKS.breathe, u);
    return { transform: [{ rotateZ: `${sway * 4 + morph * 16}deg` }, { scaleX: 1 - morph * 0.12 + breathe * 0.015 }, { scaleY: 1 + morph * 0.04 + breathe * 0.015 }] };
  });
  const shade = useAnimatedStyle(() => ({ opacity: 1 - 0.75 * window01(intro.value, 0.3, 0.95) }));
  const shine = useAnimatedStyle(() => ({ opacity: window01(intro.value, 0.45, 1) }));
  const frontRibbon = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const spread = sample(TRACKS.spread, u);
    return { transform: [{ translateX: sway * 9 + spread * 8 }, { translateY: spread * 6 - morph * 10 }, { rotateZ: `${spread * 12 + morph * m.turn * 0.5}deg` }, { scale: 1 + spread * 0.04 - morph * 0.03 }] };
  });
  const prism = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const sway = sample(TRACKS.sway, u);
    const morph = sample(TRACKS.morph, u);
    const spread = sample(TRACKS.spread, u);
    const breathe = sample(TRACKS.breathe, u);
    const s = size / VB;
    return {
      opacity: window01(intro.value, 0.55, 0.95),
      transform: [
        { translateX: (spread * 14 - morph * 150) * s },
        { translateY: (-spread * 10 + morph * 58 - breathe * 5) * s },
        { rotateZ: `${sway * 24 + morph * 200}deg` },
        { scale: 1 + morph * 0.25 },
      ],
    };
  });
  const accent = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const a = sample(TRACKS.accent, u);
    return { opacity: a, transform: [{ rotateZ: `${(1 - a) * -24 + u * m.turn * 0.4}deg` }, { scale: 0.74 + 0.26 * a }] };
  });
  const glints = useAnimatedStyle(() => ({ opacity: window01(intro.value, 0.6, 1), transform: [{ rotateZ: `${loop.value * 720}deg` }] }));
  const shadow = useAnimatedStyle(() => {
    const { u } = cycleAt(loop.value);
    const morph = sample(TRACKS.morph, u);
    const breathe = sample(TRACKS.breathe, u);
    return { opacity: window01(intro.value, 0.3, 0.9) * (0.9 - breathe * 0.15), transform: [{ scaleX: 1 - morph * 0.12 - breathe * 0.04 }] };
  });

  const caption = choice.source !== 'general' && subjectLabel
    ? choice.source === 'in_progress' ? `Scène inspirée de ton activité en cours · ${subjectLabel}` : `Scène inspirée de ta dernière matière · ${subjectLabel}`
    : null;

  return (
    <View
      style={[styles.stage, { height }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Animation MHÉVORA : une sculpture de rubans bleus et orangés autour d’un volume translucide, avec les mots ${scene.words.join(', ').toLowerCase()}.${caption ? ` ${caption}.` : ''}`}
    >
      {AMBIANCE_COLORS.map((c, i) => (
        <AmbianceLayer key={i} index={i} colors={c} loop={loop} />
      ))}
      <Animated.View pointerEvents="none" style={[styles.lightWrap, { width: width * 1.3, height: width * 1.3, left: -width * 0.15, top: height * 0.5 - width * 0.75 }, light]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="hl-light" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
              <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.28" />
              <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="50" cy="50" r="50" fill="url(#hl-light)" />
        </Svg>
      </Animated.View>

      {/* Grands mots, derrière la sculpture */}
      <View pointerEvents="none" style={[styles.words, { top: height * 0.05 }]}>
        <Animated.Text style={[styles.word, { fontSize: wordSize('MHÉVORA', width, 5), letterSpacing: 5 }, brand]} numberOfLines={1}>MHÉVORA</Animated.Text>
        {scene.words.map((w, i) => (
          <Word key={`${scene.id}-${w}-${i}`} text={w} index={i} loop={loop} width={width} />
        ))}
      </View>

      <Animated.View pointerEvents="none" style={[styles.abs, { width: size * 0.7, height: size * 0.1, left: (width - size * 0.7) / 2, top: box.top + size * 0.9 }, shadow]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 20" preserveAspectRatio="none">
          <Defs>
            <RadialGradient id="hl-shadow" cx="50" cy="10" r="50" gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={palette.sky800} stopOpacity="0.28" />
              <Stop offset="1" stopColor={palette.sky800} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Ellipse cx="50" cy="10" rx="50" ry="10" fill="url(#hl-shadow)" />
        </Svg>
      </Animated.View>

      <Animated.View pointerEvents="none" style={[styles.abs, box, group]}>
        <Layer style={halo}><HaloArt /></Layer>
        <Layer style={accent}><AccentArt kind={scene.accent} /></Layer>
        <Layer style={backRibbon}><BackRibbonArt /></Layer>
        <Layer style={core}>
          <CoreArt />
          <Animated.View style={[StyleSheet.absoluteFill, shade]}><CoreShadeArt /></Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, shine]}><CoreShineArt /></Animated.View>
        </Layer>
        <Layer style={frontRibbon}><FrontRibbonArt /></Layer>
        <Layer style={prism}><PrismArt /></Layer>
        <Layer style={glints}><GlintsArt /></Layer>
      </Animated.View>

      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: palette.beige50 }, veil]} />

      <View pointerEvents="none" style={styles.bottom}>
        <View style={{ height: 46 }}>
          {scene.phrases.map((p, i) => (
            <Phrase key={`${scene.id}-p${i}`} text={p} index={i} loop={loop} />
          ))}
        </View>
        {caption ? <Animated.Text style={[styles.caption, shine]} numberOfLines={2}>{caption}</Animated.Text> : null}
      </View>
    </View>
  );
}

/** Taille du grand mot : il tient sur une ligne, même à 360 px de large. */
// Marge de sécurité (0,8 em par lettre) : Android mesure parfois le texte un peu plus large que le navigateur.
const wordSize = (w: string, width: number, spacing = 1.5) => Math.floor(Math.min(58, (width - 48 - spacing * w.length) / (w.length * 0.8)));

function AmbianceLayer({ index, colors, loop }: { index: number; colors: [string, string, string]; loop: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({ opacity: ambianceOpacity(index, ambianceAt(loop.value)) }));
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>
      <LinearGradient colors={colors} locations={[0, 0.55, 1]} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

function Word({ text, index, loop, width }: { text: string; index: number; loop: SharedValue<number>; width: number }) {
  const style = useAnimatedStyle(() => {
    const o = wordOpacity(index, loop.value);
    return { opacity: o, transform: [{ translateY: (1 - o) * 22 }, { scale: 0.95 + 0.05 * o }] };
  });
  return <Animated.Text style={[styles.word, { fontSize: wordSize(text, width) }, style]} numberOfLines={1}>{text}</Animated.Text>;
}

function Phrase({ text, index, loop }: { text: string; index: number; loop: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const o = phraseOpacity(index, loop.value);
    return { opacity: o, transform: [{ translateY: (1 - o) * 8 }] };
  });
  return <Animated.Text style={[styles.phrase, style]} numberOfLines={2}>{text}</Animated.Text>;
}

function Layer({ style, children }: { style: ReturnType<typeof useAnimatedStyle>; children: ReactNode }) {
  return <Animated.View style={[StyleSheet.absoluteFill, style]} renderToHardwareTextureAndroid>{children}</Animated.View>;
}

/* ———————————————— Dessins (fixes ; seules leurs couches bougent) ———————————————— */

const Art = memo(function Art({ children }: { children: ReactNode }) {
  return <Svg width="100%" height="100%" viewBox={`0 0 ${VB} ${VB}`}>{children}</Svg>;
});

const HaloArt = memo(function HaloArt() {
  return (
    <Art>
      <Defs>
        <SvgLinear id="hl-halo" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.15" />
          <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.95" />
          <Stop offset="1" stopColor={palette.orange300} stopOpacity="0.5" />
        </SvgLinear>
      </Defs>
      <Ellipse cx="160" cy="172" rx="140" ry="40" fill="#FFFFFF" fillOpacity="0.16" stroke="url(#hl-halo)" strokeWidth="2.2" />
      <Ellipse cx="160" cy="172" rx="124" ry="33" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
    </Art>
  );
});

const BackRibbonArt = memo(function BackRibbonArt() {
  const d = 'M 58 214 C 30 132, 112 64, 196 84 C 276 104, 300 186, 244 228';
  return (
    <Art>
      <Defs>
        <SvgLinear id="hl-back" x1="0" y1="1" x2="1" y2="0">
          <Stop offset="0" stopColor={palette.orange100} />
          <Stop offset="0.45" stopColor={palette.orange300} />
          <Stop offset="0.8" stopColor={palette.orange400} />
          <Stop offset="1" stopColor={palette.orange600} />
        </SvgLinear>
      </Defs>
      <Path d={d} stroke="url(#hl-back)" strokeWidth="26" strokeLinecap="round" fill="none" />
      <Path d={d} stroke="#FFF8EE" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" fill="none" transform="translate(-4 -5)" />
      <Path d={d} stroke={palette.orange600} strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" fill="none" transform="translate(4 8)" />
    </Art>
  );
});

const PEBBLE = 'M 160 80 C 210 80, 224 138, 218 178 C 211 228, 180 246, 157 246 C 120 246, 99 214, 101 175 C 103 126, 118 80, 160 80 Z';

const CoreArt = memo(function CoreArt() {
  return (
    <Art>
      <Defs>
        <RadialGradient id="hl-core" cx="0.38" cy="0.3" r="0.8">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="0.28" stopColor={palette.sky100} />
          <Stop offset="0.65" stopColor={palette.sky400} />
          <Stop offset="1" stopColor={palette.sky800} />
        </RadialGradient>
        <SvgLinear id="hl-rim" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0.45" stopColor={palette.orange300} stopOpacity="0" />
          <Stop offset="1" stopColor={palette.orange300} stopOpacity="0.85" />
        </SvgLinear>
      </Defs>
      <Path d={PEBBLE} fill="url(#hl-core)" fillOpacity="0.94" />
      <Path d={PEBBLE} fill="url(#hl-rim)" />
      <Path d={PEBBLE} fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
      {/* Facette intérieure : donne l'épaisseur du volume translucide. */}
      <Path d="M 160 104 C 196 108, 204 150, 196 182 C 188 214, 168 222, 156 220" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
    </Art>
  );
});

const CoreShadeArt = memo(function CoreShadeArt() {
  return (
    <Art>
      <Defs>
        <SvgLinear id="hl-shade" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={palette.sky800} stopOpacity="0.05" />
          <Stop offset="1" stopColor={palette.sky800} stopOpacity="0.55" />
        </SvgLinear>
      </Defs>
      <Path d={PEBBLE} fill="url(#hl-shade)" />
    </Art>
  );
});

const CoreShineArt = memo(function CoreShineArt() {
  return (
    <Art>
      <Ellipse cx="138" cy="122" rx="13" ry="25" fill="#FFFFFF" fillOpacity="0.75" transform="rotate(-22 138 122)" />
      <Circle cx="150" cy="100" r="4" fill="#FFFFFF" />
    </Art>
  );
});

const FrontRibbonArt = memo(function FrontRibbonArt() {
  const d = 'M 40 148 C 92 254, 204 268, 264 192 C 292 156, 282 118, 250 110';
  return (
    <Art>
      <Defs>
        <SvgLinear id="hl-front" x1="0" y1="0" x2="1" y2="0.4">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="0.35" stopColor={palette.sky200} />
          <Stop offset="0.75" stopColor={palette.sky500} />
          <Stop offset="1" stopColor={palette.sky600} />
        </SvgLinear>
      </Defs>
      <Path d={d} stroke={palette.sky800} strokeOpacity="0.18" strokeWidth="22" strokeLinecap="round" fill="none" transform="translate(3 7)" />
      <Path d={d} stroke="url(#hl-front)" strokeWidth="20" strokeLinecap="round" fill="none" strokeOpacity="0.95" />
      <Path d={d} stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="3.5" strokeLinecap="round" fill="none" transform="translate(-2 -6)" />
    </Art>
  );
});

const PrismArt = memo(function PrismArt() {
  // Petit prisme à trois facettes, en haut à droite de la sculpture.
  const cx = 250, cy = 70;
  const p = (dx: number, dy: number) => `${cx + dx},${cy + dy}`;
  return (
    <Art>
      <Polygon points={`${p(0, -24)} ${p(0, 2)} ${p(-21, 12)}`} fill={palette.orange100} />
      <Polygon points={`${p(0, -24)} ${p(21, 12)} ${p(0, 2)}`} fill={palette.orange400} />
      <Polygon points={`${p(-21, 12)} ${p(0, 2)} ${p(21, 12)}`} fill={palette.orange600} />
      <Polygon points={`${p(0, -24)} ${p(21, 12)} ${p(-21, 12)}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
    </Art>
  );
});

const GlintsArt = memo(function GlintsArt() {
  return (
    <Art>
      <Defs>
        <RadialGradient id="hl-glint" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.8" />
          <Stop offset="1" stopColor={palette.sky200} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx="160" cy="22" r="9" fill="url(#hl-glint)" />
      <Circle cx="300" cy="196" r="7" fill="url(#hl-glint)" />
      <Circle cx="44" cy="262" r="8" fill="url(#hl-glint)" />
    </Art>
  );
});

/** Formes propres à chaque matière, dessinées autour de la sculpture pendant la transformation. */
const AccentArt = memo(function AccentArt({ kind }: { kind: AccentKind }) {
  const ink = palette.sky800;
  switch (kind) {
    case 'geometry':
      return (
        <Art>
          <Circle cx="160" cy="160" r="128" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 6" />
          <Polygon points="160,36 268,223 52,223" fill="none" stroke={ink} strokeOpacity="0.55" strokeWidth="1.6" />
          <Rect x="104" y="104" width="112" height="112" fill="none" stroke={palette.orange600} strokeOpacity="0.6" strokeWidth="1.4" transform="rotate(45 160 160)" />
          <Line x1="160" y1="36" x2="160" y2="223" stroke={ink} strokeOpacity="0.25" strokeWidth="1" />
          {[[160, 36], [268, 223], [52, 223]].map(([x, y]) => <Circle key={`${x}`} cx={x} cy={y} r="4.5" fill={palette.orange600} />)}
        </Art>
      );
    case 'orbits':
      return (
        <Art>
          <G transform="rotate(-20 160 160)">
            <Ellipse cx="160" cy="160" rx="146" ry="44" fill="none" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.8" />
            <Circle cx="306" cy="160" r="7" fill={palette.orange400} />
          </G>
          <G transform="rotate(30 160 160)">
            <Ellipse cx="160" cy="160" rx="132" ry="36" fill="none" stroke={palette.sky600} strokeOpacity="0.6" strokeWidth="1.4" />
            <Circle cx="28" cy="160" r="5.5" fill={palette.sky600} />
          </G>
          <Path d="M 28 286 Q 60 266 92 286 T 156 286 T 220 286 T 284 286" fill="none" stroke={palette.orange600} strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
        </Art>
      );
    case 'molecule': {
      const atoms: [number, number, number, string][] = [[64, 92, 15, palette.orange400], [262, 80, 11, palette.sky500], [278, 218, 16, palette.orange300], [50, 228, 11, palette.sky400], [160, 26, 9, palette.orange600]];
      return (
        <Art>
          <Defs>
            <RadialGradient id="hl-atom" cx="0.35" cy="0.3" r="0.75">
              <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
              <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          {atoms.map(([x, y]) => <Line key={`b${x}`} x1={x} y1={y} x2="160" y2="164" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />)}
          <Line x1="64" y1="92" x2="160" y2="26" stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />
          {atoms.map(([x, y, r, c]) => (
            <G key={`a${x}`}>
              <Circle cx={x} cy={y} r={r} fill={c} />
              <Circle cx={x} cy={y} r={r} fill="url(#hl-atom)" />
            </G>
          ))}
        </Art>
      );
    }
    case 'modules': {
      const cubes: [number, number, number][] = [[62, 98, 17], [94, 74, 12], [258, 94, 15], [276, 198, 18], [56, 210, 13], [246, 232, 12]];
      return (
        <Art>
          {cubes.map(([x, y, s]) => {
            const w = s * 0.87, h = s / 2;
            return (
              <G key={`c${x}`}>
                <Polygon points={`${x},${y - s} ${x + w},${y - h} ${x},${y} ${x - w},${y - h}`} fill={palette.sky100} />
                <Polygon points={`${x - w},${y - h} ${x},${y} ${x},${y + s} ${x - w},${y + h}`} fill={palette.sky400} />
                <Polygon points={`${x},${y} ${x + w},${y - h} ${x + w},${y + h} ${x},${y + s}`} fill={palette.sky600} />
              </G>
            );
          })}
          <Path d="M 62 116 L 62 196 M 258 112 L 276 180" stroke={palette.orange600} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 5" />
        </Art>
      );
    }
    case 'lines':
      return (
        <Art>
          {[[34, 62, 112], [34, 78, 92], [34, 94, 104], [196, 228, 92], [176, 244, 112], [206, 260, 82]].map(([x, y, w]) => (
            <Path key={`l${x}${y}`} d={`M ${x} ${y} C ${x + w * 0.3} ${y - 4}, ${x + w * 0.65} ${y + 4}, ${x + w} ${y}`} stroke={ink} strokeOpacity="0.38" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          ))}
          <Path d="M 270 58 L 256 70 L 270 82 M 286 58 L 272 70 L 286 82" stroke={palette.orange600} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Path d="M 34 222 L 48 234 L 34 246 M 50 222 L 64 234 L 50 246" stroke={palette.orange600} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Art>
      );
    default: {
      const pts: [number, number][] = [[52, 84], [104, 40], [222, 36], [284, 104], [296, 230], [214, 292], [94, 290], [28, 206]];
      return (
        <Art>
          <Path d={`M ${pts.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`} fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 6" />
          {pts.map(([x, y], i) => <Circle key={`d${i}`} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} fill={i % 3 === 0 ? palette.orange400 : '#FFFFFF'} />)}
        </Art>
      );
    }
  }
});

const styles = StyleSheet.create({
  stage: { marginHorizontal: 12, borderRadius: 30, overflow: 'hidden', backgroundColor: palette.beige50 },
  abs: { position: 'absolute' },
  lightWrap: { position: 'absolute' },
  words: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  word: { position: 'absolute', fontFamily: 'Fraunces_500Medium', color: palette.sky800, opacity: 0, textAlign: 'center', letterSpacing: 1.5 },
  bottom: { position: 'absolute', left: 22, right: 22, bottom: 20 },
  phrase: { position: 'absolute', left: 0, right: 0, bottom: 0, fontFamily: 'Fraunces_500Medium_Italic', fontSize: 17, lineHeight: 23, color: palette.sky800, opacity: 0 },
  caption: { marginTop: 8, fontFamily: 'Inter_500Medium', fontSize: 11.5, lineHeight: 15, color: palette.sky800 },
});

