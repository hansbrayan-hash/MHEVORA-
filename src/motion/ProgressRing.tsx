import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors } from '@/theme';
import { useGatedValue } from './gate';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  value: number; // 0 → 1
  size?: number;
  stroke?: number;
  colors?: readonly [string, string];
  track?: string;
  delay?: number;
  children?: ReactNode;
}

/** Anneau de progression qui se trace jusqu'à la valeur réelle. */
export function ProgressRing({ value, size = 120, stroke = 10, colors: grad = [colors.primary, colors.primaryDark], track = colors.primarySoft, delay = 0, children }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  const p = useGatedValue(clamped, { delay });
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - p.value) }));
  const id = `ring-${grad[0]}-${grad[1]}`.replace(/[^a-z0-9-]/gi, '');
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={grad[0]} />
            <Stop offset="1" stopColor={grad[1]} />
          </LinearGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <AnimatedCircle cx={size / 2} cy={size / 2} r={r} stroke={`url(#${id})`} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${c} ${c}`} animatedProps={animatedProps} />
      </Svg>
      {children}
    </View>
  );
}
