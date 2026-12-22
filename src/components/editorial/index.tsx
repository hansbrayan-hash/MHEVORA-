import { Ionicons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { PressableScale } from '@/components/ui/PressableScale';
import { MathTexteCourt, texteEnClair } from '@/math/MathView';
import { useReduceMotion } from '@/motion/useMotion';
import { editorial, ink, palette, spacing, type EditorialVariant } from '@/theme';
import { upperChildren } from '@/utils/uppercase';

/**
 * Composants éditoriaux (Phase 2) : des titres, des listes et des espaces blancs plutôt que des cartes.
 * Aucun texte n'est coupé par « … » : tout passe à la ligne.
 */

/** Les « overline » sont écrits en majuscules ici, pas par le style (voir utils/uppercase : rognage sur Android). */
export function EText({ variant = 'body', tint, style, children, ...rest }: TextProps & { variant?: EditorialVariant; tint?: string; style?: StyleProp<TextStyle> }) {
  return <Text style={[editorial[variant], tint ? { color: tint } : null, style]} {...rest}>{variant === 'overline' ? upperChildren(children) : children}</Text>;
}

/** Mot ou groupe mis en valeur dans un titre Fraunces (italique, couleur d'accent). */
export function Em({ children, tint = palette.sky600 }: { children: ReactNode; tint?: string }) {
  return <Text style={[editorial.display, { fontFamily: 'Fraunces_500Medium_Italic', color: tint }]}>{children}</Text>;
}

/** Section éditoriale : titre Fraunces, lien facultatif à droite, phrase d'introduction. */
export function ESection({ title, action, onAction, intro, children, style }: { title: string; action?: string; onAction?: () => void; intro?: string; children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.section, style]}>
      <View style={styles.sectionHead}>
        <EText variant="section" style={{ flex: 1 }} accessibilityRole="header">{title}</EText>
        {action && onAction ? (
          <PressableScale onPress={onAction} accessibilityLabel={action} hitSlop={10}>
            <EText variant="link">{action}</EText>
          </PressableScale>
        ) : null}
      </View>
      {intro ? <EText variant="meta" style={{ marginTop: 4 }}>{intro}</EText> : null}
      {children ? <View style={{ marginTop: spacing.xs }}>{children}</View> : null}
    </View>
  );
}

/** Ligne de liste : point de couleur facultatif, titre, détail, élément à droite. Séparée par un filet fin. */
export function ERow({ title, meta, dot, end, onPress, last, chevron = !!onPress, light, accessibilityLabel }: {
  title: string; meta?: string; dot?: string; end?: ReactNode; onPress?: () => void; last?: boolean; chevron?: boolean; light?: boolean; accessibilityLabel?: string;
}) {
  const body = (
    <View style={[styles.row, last && styles.rowLast]}>
      {dot ? <View style={[styles.dot, { backgroundColor: dot }]} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        {title.includes('$') ? (
          // Énoncé avec formules (questions de séance) : mis en page, jamais affiché en code brut.
          <MathTexteCourt t={title} style={editorial[light ? 'rowTitleLight' : 'rowTitle']} />
        ) : (
          <EText variant={light ? 'rowTitleLight' : 'rowTitle'}>{title}</EText>
        )}
        {meta ? <EText variant="meta" style={{ marginTop: 2 }}>{meta}</EText> : null}
      </View>
      {end}
      {chevron ? <Ionicons name="chevron-forward" size={18} color={ink.faint} style={{ marginTop: 1 }} /> : null}
    </View>
  );
  return onPress ? <PressableScale onPress={onPress} accessibilityLabel={accessibilityLabel ?? texteEnClair(title)} pressedScale={0.99}>{body}</PressableScale> : body;
}

/** Fraction « 3/3 » + légende, alignée à droite d'une ligne. */
export function EFraction({ value, label }: { value: string; label: string }) {
  return (
    <View style={{ alignItems: 'flex-end' }}>
      <EText variant="figureSmall">{value}</EText>
      <EText variant="small" style={{ marginTop: 2 }}>{label}</EText>
    </View>
  );
}

/** Section repliable : le détail secondaire n'apparaît qu'à la demande. */
export function Disclosure({ title, badge, children, defaultOpen = false, last }: { title: string; badge?: string; children: ReactNode; defaultOpen?: boolean; last?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduced = useReduceMotion();
  return (
    <Animated.View layout={reduced ? undefined : LinearTransition.duration(220)} style={[styles.disclosure, last && !open && styles.rowLast]}>
      <PressableScale onPress={() => setOpen((o) => !o)} accessibilityLabel={`${title}${open ? ', replier' : ', déplier'}`} accessibilityState={{ expanded: open }} pressedScale={0.99}>
        <View style={styles.disclosureHead}>
          <EText variant="rowTitleLight" style={{ flex: 1 }}>{title}</EText>
          {badge ? <View style={styles.badge}><EText variant="small">{badge}</EText></View> : null}
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={ink.faint} />
        </View>
      </PressableScale>
      {open ? <Animated.View entering={reduced ? undefined : FadeIn.duration(200)} style={{ paddingBottom: spacing.lg }}>{children}</Animated.View> : null}
    </Animated.View>
  );
}

/** Lien « Voir plus » qui déplie une liste. */
export function MoreToggle({ open, onToggle, closed, opened = 'Réduire' }: { open: boolean; onToggle: () => void; closed: string; opened?: string }) {
  return (
    <PressableScale onPress={onToggle} accessibilityLabel={open ? opened : closed} style={styles.more} pressedScale={0.98}>
      <EText variant="link">{open ? opened : closed}</EText>
      <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={palette.sky600} />
    </PressableScale>
  );
}

/** Chiffres secondaires : trois colonnes séparées par des filets, sans carte. */
export function FactStrip({ items, style }: { items: { value: string; unit?: string; label: string }[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.facts, style]}>
      {items.map((f, i) => (
        <View key={f.label} style={[styles.fact, i > 0 && styles.factSep]}>
          <Text style={editorial.figure}>
            {f.value}
            {f.unit ? <Text style={styles.unit}> {f.unit}</Text> : null}
          </Text>
          <EText variant="small" style={{ marginTop: 6 }}>{f.label}</EText>
        </View>
      ))}
    </View>
  );
}

/** Bouton principal d'un écran : une seule action, mise en avant. */
export function PrimaryPill({ label, onPress, tint = ink.text }: { label: string; onPress: () => void; tint?: string }) {
  return (
    <PressableScale onPress={onPress} accessibilityLabel={label} style={[styles.pill, { backgroundColor: tint }]}>
      <EText variant="button" style={{ flexShrink: 1 }}>{label}</EText>
      <Ionicons name="arrow-forward" size={17} color={palette.sky200} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 44 },
  sectionHead: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  rowLast: { borderBottomWidth: 0 },
  dot: { width: 9, height: 9, borderRadius: 5, marginTop: 6 },
  disclosure: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  disclosureHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 18 },
  badge: { backgroundColor: palette.beige100, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999 },
  more: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: spacing.sm },
  facts: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(19,36,58,0.14)' },
  fact: { flex: 1, paddingVertical: 16, paddingRight: spacing.sm },
  factSep: { paddingLeft: 14, borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: 'rgba(19,36,58,0.14)' },
  unit: { fontFamily: 'Fraunces_500Medium', fontSize: 15, color: ink.text },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'flex-start', paddingVertical: 13, paddingHorizontal: 18, borderRadius: 999, marginTop: 20, maxWidth: '100%' },
});
