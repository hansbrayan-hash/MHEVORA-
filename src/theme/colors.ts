/**
 * Palette MHÉVORA — bleu ciel, blanc, orange clair, beige.
 * Toujours utiliser ces jetons plutôt que des couleurs codées en dur.
 */
export const palette = {
  sky50: '#F0F8FE',
  sky100: '#DDEFFC',
  sky200: '#B9DFF8',
  sky400: '#6CC0F2',
  sky500: '#43A9EA',
  sky600: '#2A8DD0',
  sky800: '#1B5A86',

  orange50: '#FFF6EC',
  orange100: '#FFE9D2',
  orange300: '#FFC48F',
  orange400: '#FFAD66',
  orange600: '#E9853A',

  beige50: '#FBF8F3',
  beige100: '#F5EEE3',
  beige200: '#EBE0CF',
  beige400: '#C9B79C',

  white: '#FFFFFF',
  ink900: '#13243A',
  ink700: '#34475F',
  ink500: '#66768A',
  ink300: '#A3AFBD',

  success: '#3DB88B',
  successSoft: '#E3F6EE',
  danger: '#E5636B',
} as const;

export const colors = {
  background: palette.beige50,
  surface: palette.white,
  surfaceMuted: palette.beige100,
  border: palette.beige200,

  primary: palette.sky500,
  primaryDark: palette.sky800,
  primarySoft: palette.sky100,

  accent: palette.orange400,
  accentDark: palette.orange600,
  accentSoft: palette.orange100,

  text: palette.ink900,
  textSecondary: palette.ink500,
  textMuted: palette.ink300,
  textOnPrimary: palette.white,

  success: palette.success,
  successSoft: palette.successSoft,
  danger: palette.danger,
} as const;

export const gradients = {
  hero: [palette.sky400, palette.sky600] as const,
  sunrise: [palette.orange300, palette.orange400] as const,
  calm: [palette.white, palette.beige100] as const,
};

export type ColorToken = keyof typeof colors;
