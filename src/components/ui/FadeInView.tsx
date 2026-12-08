import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Reveal } from '@/motion/Reveal';

interface FadeInViewProps {
  delay?: number;
  offset?: number;
  style?: StyleProp<ViewStyle>;
}

/** Apparition douce (compatibilité) : s'appuie désormais sur le système de mouvement commun. */
export function FadeInView({ delay = 0, offset, style, children }: PropsWithChildren<FadeInViewProps>) {
  return (
    <Reveal delay={delay} distance={offset} style={style}>
      {children}
    </Reveal>
  );
}
