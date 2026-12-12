import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { AppText } from '@/components/ui';
import { Reveal } from '@/motion';
import { palette, radius, spacing } from '@/theme';
import { activityCountText } from '@/tracking/attempts';
import type { Student } from '@/types/education';

export const PROFILE_HEADER_HEIGHT = 300;

/**
 * En-tête du profil : le fond défile plus lentement que le contenu (profondeur), l'avatar rétrécit
 * et s'estompe pendant que la barre compacte prend le relais. Tiré vers le bas, le fond s'agrandit.
 * Phase 1 : plus d'anneau de pourcentage autour de l'avatar (il se lisait comme un niveau personnel) ;
 * le taux de bonnes réponses reste affiché, légendé, dans l'onglet Progression.
 */
export function ProfileHeader({ student, y, top, activities, distinct, isDemo }: { student: Student; y: SharedValue<number>; top: number; activities: number; distinct: number; isDemo: boolean }) {
  const bg = useAnimatedStyle(() => ({
    transform: [
      { translateY: y.value < 0 ? y.value : y.value * 0.5 },
      { scale: y.value < 0 ? 1 + -y.value / 400 : 1 },
    ],
  }));
  const identity = useAnimatedStyle(() => ({
    opacity: interpolate(y.value, [0, 160], [1, 0], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(y.value, [0, 160], [1, 0.86], Extrapolation.CLAMP) }, { translateY: interpolate(y.value, [0, 160], [0, 30], Extrapolation.CLAMP) }],
  }));
  const series = student.series === 'TI' ? 'TI/E' : student.series;

  return (
    <View style={{ height: PROFILE_HEADER_HEIGHT + top }}>
      <Animated.View style={[StyleSheet.absoluteFill, bg]}>
        <LinearGradient colors={[palette.sky400, palette.sky600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <View style={styles.orb1} />
        <View style={styles.orb2} />
      </Animated.View>
      <Animated.View style={[styles.identity, { paddingTop: top + spacing.xl }, identity]}>
        <Reveal from="none" scale>
          <View style={styles.frame}>
            <View style={styles.avatar}>
              <AppText variant="title" color="primaryDark">{student.firstName.charAt(0)}{student.lastName.charAt(0)}</AppText>
            </View>
          </View>
        </Reveal>
        <Reveal index={1} style={{ alignItems: 'center', gap: 2 }}>
          <AppText variant="title" tint={palette.white}>{student.firstName} {student.lastName}</AppText>
          <AppText variant="caption" tint="rgba(255,255,255,0.9)">{student.classLevel} {series} · {student.school}</AppText>
        </Reveal>
        <Reveal index={2} style={styles.badges}>
          <View style={styles.badge}><AppText variant="caption" tint={palette.sky800} style={styles.badgeText}>{student.educationSystem}</AppText></View>
          <View style={[styles.badge, { backgroundColor: palette.orange50 }]}><AppText variant="caption" tint={palette.orange600} style={styles.badgeText}>{activityCountText(distinct, activities)}</AppText></View>
          {isDemo ? <View style={[styles.badge, { backgroundColor: palette.white }]}><AppText variant="caption" tint={palette.orange600} style={styles.badgeText}>Compte de démonstration</AppText></View> : null}
        </Reveal>
      </Animated.View>
      <View style={styles.curve} />
    </View>
  );
}

const styles = StyleSheet.create({
  orb1: { position: 'absolute', width: 260, height: 260, borderRadius: 130, right: -90, top: -80, backgroundColor: 'rgba(255,255,255,0.12)' },
  orb2: { position: 'absolute', width: 180, height: 180, borderRadius: 90, left: -70, bottom: 10, backgroundColor: 'rgba(255,196,143,0.16)' },
  identity: { alignItems: 'center', gap: spacing.md },
  frame: { width: 104, height: 104, borderRadius: 52, borderWidth: 5, borderColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: palette.sky50, alignItems: 'center', justifyContent: 'center' },
  badges: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: spacing.xl },
  badge: { backgroundColor: palette.sky50, paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radius.pill },
  badgeText: { fontWeight: '700', fontSize: 12 },
  curve: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 28, backgroundColor: palette.beige50, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
});
