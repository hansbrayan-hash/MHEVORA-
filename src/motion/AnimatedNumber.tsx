import { StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import { colors, typography, type TypographyVariant } from '@/theme';
import { useGatedValue } from './gate';

const AnimatedInput = Animated.createAnimatedComponent(TextInput);

export type NumberFormat = 'int' | 'percent' | 'minutes';

/** Mise en forme partagée entre le fil JS (taille, accessibilité) et le fil d'animation. */
export function formatNumber(n: number, format: NumberFormat): string {
  'worklet';
  if (format === 'percent') return `${Math.round(n * 100)} %`;
  if (format === 'minutes') {
    const m = Math.round(n);
    return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 < 10 ? '0' : ''}${m % 60}` : `${m} min`;
  }
  const r = Math.round(n);
  return r >= 1000 ? `${Math.floor(r / 1000)} ${String(r % 1000).padStart(3, '0')}` : String(r);
}

interface Props {
  value: number;
  format?: NumberFormat;
  prefix?: string;
  suffix?: string;
  variant?: TypographyVariant;
  tint?: string;
  delay?: number;
  style?: StyleProp<TextStyle>;
}

/**
 * Compteur qui « monte » jusqu'à sa valeur réelle (calculé sur le fil d'animation, sans re-rendu).
 * Un texte invisible de la valeur finale réserve exactement la place : la mise en page ne bouge pas.
 */
export function AnimatedNumber({ value, format = 'int', prefix = '', suffix = '', variant = 'title', tint, delay = 0, style }: Props) {
  const v = useGatedValue(value, { delay });
  const finalText = `${prefix}${formatNumber(value, format)}${suffix}`;
  const textStyle = [typography[variant], { color: tint ?? colors.text }, style];

  const animatedProps = useAnimatedProps(() => {
    const text = `${prefix}${formatNumber(v.value, format)}${suffix}`;
    return { text, defaultValue: text } as never;
  });

  return (
    <View accessible accessibilityLabel={finalText}>
      <Text style={[textStyle, styles.ghost]} importantForAccessibility="no-hide-descendants">{finalText}</Text>
      <AnimatedInput
        editable={false}
        underlineColorAndroid="transparent"
        pointerEvents="none"
        importantForAccessibility="no"
        style={[styles.input, textStyle]}
        animatedProps={animatedProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ghost: { opacity: 0 },
  input: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: 0, textAlignVertical: 'top', margin: 0, includeFontPadding: false, borderWidth: 0 } as TextStyle,
});
