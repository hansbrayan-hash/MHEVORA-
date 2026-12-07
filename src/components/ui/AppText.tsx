import { Text, type TextProps } from 'react-native';
import { colors, typography, type ColorToken, type TypographyVariant } from '@/theme';

interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
  /** Couleur libre (ex. teinte d'une matière) ; prioritaire sur `color`. */
  tint?: string;
  align?: 'left' | 'center' | 'right';
}

export function AppText({ variant = 'body', color = 'text', tint, align, style, ...rest }: AppTextProps) {
  return (
    <Text
      style={[typography[variant], { color: tint ?? colors[color], textAlign: align }, style]}
      {...rest}
    />
  );
}
