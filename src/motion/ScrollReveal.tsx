import { useRef, type PropsWithChildren } from 'react';
import { type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedReaction, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { motion } from '@/theme';
import { useScrollContext } from './MotionScrollView';
import { GateContext } from './gate';
import { useReduceMotion } from './useMotion';

/**
 * Apparition au défilement : l'élément se révèle une seule fois quand il entre dans l'écran.
 * Hors d'un MotionScrollView, il se comporte comme une apparition simple.
 */
export function ScrollReveal({ delay = 0, style, children }: PropsWithChildren<{ delay?: number; style?: StyleProp<ViewStyle> }>) {
  const ctx = useScrollContext();
  const reduced = useReduceMotion();
  const top = useSharedValue(-1);
  const p = useSharedValue(reduced ? 1 : 0);
  const gate = useSharedValue(0);
  const ref = useRef<{ measureInWindow: (cb: (x: number, y: number) => void) => void } | null>(null);
  const measured = useRef(false);

  useAnimatedReaction(
    () => (top.value < 0 || !ctx ? -1 : ctx.y.value + ctx.viewport * 0.92 - top.value),
    (visible) => {
      if (gate.value === 0 && (visible > 0 || (!ctx && top.value >= 0))) {
        gate.value = 1;
        p.value = reduced ? 1 : withDelay(delay, withTiming(1, { duration: motion.duration.slow, easing: motion.easing }));
      }
    },
    [reduced, delay],
  );

  const onLayout = (e: LayoutChangeEvent) => {
    if (measured.current) return;
    measured.current = true;
    top.value = e.nativeEvent.layout.y; // repli immédiat, affiné ci-dessous
    // Position dans le contenu défilant = position à l'écran + défilement courant.
    ref.current?.measureInWindow((_x: number, y: number) => {
      if (Number.isFinite(y)) top.value = Math.max(0, y + (ctx?.y.value ?? 0));
    });
  };

  const anim = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ translateY: (1 - p.value) * motion.rise * 1.5 }] }));
  return (
    <GateContext.Provider value={gate}>
      <Animated.View ref={ref as never} onLayout={onLayout} style={[style, anim]}>
        {children}
      </Animated.View>
    </GateContext.Provider>
  );
}
