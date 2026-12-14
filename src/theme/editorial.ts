import type { TextStyle } from 'react-native';
import { palette } from './colors';

/**
 * Typographie éditoriale (Phase 2) : Fraunces pour les grands titres et les chiffres, Inter pour l'interface.
 * Familles chargées au démarrage (app/_layout.tsx). Avec ces polices, on ne fixe jamais `fontWeight`
 * (Android choisirait une autre graisse) : la graisse est dans le nom de la famille.
 * Tant que les polices ne sont pas chargées, le système affiche sa police par défaut (aucun texte masqué).
 * Utilisée pour l'instant par Progression, Mon journal et l'espace matière uniquement.
 */
export const fonts = {
  serif: 'Fraunces_500Medium',
  serifItalic: 'Fraunces_500Medium_Italic',
  serifRegular: 'Fraunces_400Regular',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemi: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',
} as const;

export const ink = {
  text: palette.ink900,
  body: palette.ink700,
  meta: palette.ink500,
  faint: palette.ink300,
  rule: 'rgba(19, 36, 58, 0.08)',
  paper: palette.beige50,
} as const;

export const editorial = {
  /** Titre principal d'écran (contextuel). */
  display: { fontFamily: fonts.serif, fontSize: 31, lineHeight: 35, letterSpacing: -0.3, color: ink.text },
  /** Nom de matière en tête de l'espace matière. */
  displayLarge: { fontFamily: fonts.serif, fontSize: 37, lineHeight: 42, letterSpacing: -0.4, color: ink.text },
  /** Titre de section. */
  section: { fontFamily: fonts.serif, fontSize: 23, lineHeight: 28, color: ink.text },
  /** Titre de jour dans le journal. */
  day: { fontFamily: fonts.serifItalic, fontSize: 21, lineHeight: 26, color: ink.text },
  /** Chiffre mis en valeur. */
  figure: { fontFamily: fonts.serif, fontSize: 26, lineHeight: 30, color: ink.text },
  figureSmall: { fontFamily: fonts.serif, fontSize: 21, lineHeight: 25, color: palette.sky800 },
  lead: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: ink.body },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: ink.body },
  rowTitle: { fontFamily: fonts.sansSemi, fontSize: 15.5, lineHeight: 21, color: ink.text },
  rowTitleLight: { fontFamily: fonts.sansMedium, fontSize: 15.5, lineHeight: 21, color: ink.text },
  meta: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 19, color: ink.meta },
  small: { fontFamily: fonts.sansMedium, fontSize: 12, lineHeight: 16, color: ink.meta },
  overline: { fontFamily: fonts.sansSemi, fontSize: 11, lineHeight: 14, letterSpacing: 1.5, textTransform: 'uppercase', color: palette.sky800 },
  link: { fontFamily: fonts.sansSemi, fontSize: 14, lineHeight: 20, color: palette.sky600 },
  button: { fontFamily: fonts.sansSemi, fontSize: 14.5, lineHeight: 20, color: palette.white },
  tab: { fontFamily: fonts.sansSemi, fontSize: 14, lineHeight: 20, color: ink.meta },
} satisfies Record<string, TextStyle>;

export type EditorialVariant = keyof typeof editorial;
