import { createContext, useContext, type PropsWithChildren, type ReactNode } from 'react';
import { useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue, type SharedValue } from 'react-native-reanimated';

interface ScrollCtx {
  y: SharedValue<number>;
  viewport: number;
}
const Ctx = createContext<ScrollCtx | null>(null);

/** Position de défilement partagée (lue sur le fil d'animation, sans re-rendu React). */
export function useScrollContext() {
  return useContext(Ctx);
}

interface Props {
  contentContainerStyle?: StyleProp<ViewStyle>;
  /** Élément fixe au-dessus (ex. en-tête qui réagit au défilement), qui reçoit la position. */
  overlay?: (y: SharedValue<number>) => ReactNode;
  scrollY?: SharedValue<number>;
}

/**
 * ScrollView d'écran : expose la position de défilement aux animations enfants (ScrollReveal, en-têtes).
 * Le gestionnaire tourne sur le fil d'interface : le défilement n'est jamais ralenti par les animations.
 */
export function MotionScrollView({ contentContainerStyle, overlay, scrollY, children }: PropsWithChildren<Props>) {
  const own = useSharedValue(0);
  const y = scrollY ?? own;
  const { height } = useWindowDimensions();
  const onScroll = useAnimatedScrollHandler((e) => {
    y.value = e.contentOffset.y;
  });
  return (
    <Ctx.Provider value={{ y, viewport: height }}>
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={contentContainerStyle}>
        {children}
      </Animated.ScrollView>
      {overlay?.(y)}
    </Ctx.Provider>
  );
}
