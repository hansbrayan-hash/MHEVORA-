import { memo, useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedProps, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { ClipPath, Defs, Ellipse, G, Line, LinearGradient, Path, Rect, Stop, Text as SvgText, Circle } from 'react-native-svg';
import { palette } from '@/theme';
import { BURETTE } from '../science/apparatus';
import { BURETTE_GEO as B, ERLEN_GEO as E, VIEW, buretteY, erlenLevelY } from './geometry';

const ACircle = Animated.createAnimatedComponent(Circle);
const ALine = Animated.createAnimatedComponent(Line);
const AEllipse = Animated.createAnimatedComponent(Ellipse);
const ARect = Animated.createAnimatedComponent(Rect);

const GLASS = '#CFE6F6';
const GLASS_STROKE = palette.sky600;
const TITRANT = '#BFE0F7';

export interface LabBenchProps {
  show: { burette: boolean; agitateur: boolean; erlenmeyer: boolean };
  buretteFilled: boolean;
  erlenFilled: boolean;
  vPoured: number;
  erlenVolume: number;
  solutionColor: string;
  /** Débit actuel (mL/s). */
  flow: number;
  /** Ouverture du robinet 0 → 1 (affichage de la clé). */
  opening: number;
  agitation: boolean;
  /** Intensité 0 → 1 de la coloration locale autour de la goutte. */
  flash: number;
  flashColor: string;
  style?: ViewStyle;
}

const ERLEN_PATH = `M148,${E.neckTop} L148,318 L104,365 Q100,${E.baseY} 107,${E.baseY} L213,${E.baseY} Q220,${E.baseY} 216,365 L172,318 L172,${E.neckTop} Z`;

export const LabBench = memo(function LabBench(p: LabBenchProps) {
  const levelY = erlenLevelY(p.erlenVolume);
  const fallTarget = levelY + 2;

  /* Gouttes : fréquence = débit / volume d'une goutte. */
  const drop = useSharedValue(0);
  const dropwise = p.flow > 0 && p.flow <= 0.25;
  const period = dropwise ? Math.max(180, (BURETTE.dropVolume / p.flow) * 1000) : 0;
  useEffect(() => {
    cancelAnimation(drop);
    drop.value = 0;
    if (dropwise) drop.value = withRepeat(withTiming(1, { duration: Math.min(period, 900), easing: Easing.in(Easing.quad) }), -1, false);
  }, [dropwise, period, drop]);
  const target = useSharedValue(fallTarget);
  useEffect(() => {
    target.value = fallTarget;
  }, [fallTarget, target]);
  const dropProps = useAnimatedProps(() => ({
    cy: B.tipBottom + 3 + drop.value * (target.value - B.tipBottom - 3),
    opacity: drop.value > 0.02 ? 1 : 0,
  }));

  /* Filet continu quand le robinet est bien ouvert. */
  const stream = useSharedValue(0);
  const streaming = p.flow > 0.25;
  useEffect(() => {
    stream.value = withTiming(streaming ? 0.85 : 0, { duration: 150 });
  }, [streaming, stream]);
  const streamProps = useAnimatedProps(() => ({ opacity: stream.value }));

  /* Coloration locale : elle persiste d'autant plus longtemps qu'on approche de l'équivalence. */
  const flash = useSharedValue(0);
  useEffect(() => {
    if (p.flash > 0.02 && p.flow > 0) {
      flash.value = withSequence(withTiming(p.flash, { duration: 120 }), withTiming(0, { duration: 300 + 2200 * p.flash }));
    }
  }, [p.flash, p.flow, p.vPoured, flash]);
  const flashProps = useAnimatedProps(() => ({ opacity: flash.value }));

  /* Barreau aimanté : rotation vue de côté. */
  const spin = useSharedValue(0);
  useEffect(() => {
    cancelAnimation(spin);
    spin.value = 0;
    if (p.agitation && p.erlenFilled) spin.value = withRepeat(withTiming(1, { duration: 420, easing: Easing.linear }), -1, true);
  }, [p.agitation, p.erlenFilled, spin]);
  const barProps = useAnimatedProps(() => {
    const w = 6 + 16 * spin.value;
    return { width: w, x: E.cx - w / 2 };
  });

  const liquidTop = buretteY(p.vPoured);
  const handleAngle = -90 + 90 * p.opening; // -90 : fermé (clé perpendiculaire au tube) ; 0 : ouvert

  return (
    <View style={[styles.box, p.style]}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}>
        <Defs>
          <LinearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#AEBBC9" />
            <Stop offset="0.5" stopColor="#E7EDF3" />
            <Stop offset="1" stopColor="#9AA8B7" />
          </LinearGradient>
          <LinearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
            <Stop offset="0.35" stopColor={GLASS} stopOpacity="0.35" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0.7" />
          </LinearGradient>
          <ClipPath id="erlenClip">
            <Path d={ERLEN_PATH} />
          </ClipPath>
        </Defs>

        {/* Support : socle, tige, pince */}
        <Rect x={36} y={396} width={228} height={14} rx={5} fill={palette.beige400} />
        <Rect x={66} y={34} width={8} height={364} rx={3} fill="url(#metal)" />
        <Rect x={74} y={146} width={70} height={7} rx={2} fill="url(#metal)" />
        <Rect x={140} y={140} width={6} height={19} rx={2} fill="#8796A6" />

        {/* Agitateur magnétique */}
        {p.show.agitateur && (
          <G>
            <Rect x={92} y={372} width={136} height={24} rx={7} fill={palette.white} stroke={palette.beige200} strokeWidth={1.5} />
            <Circle cx={208} cy={384} r={6} fill={palette.sky100} stroke={GLASS_STROKE} strokeWidth={1} />
            <Circle cx={108} cy={384} r={3} fill={p.agitation ? '#3DB88B' : palette.ink300} />
          </G>
        )}

        {/* Erlenmeyer et solution */}
        {p.show.erlenmeyer && (
          <G>
            {p.erlenFilled && (
              <G clipPath="url(#erlenClip)">
                <Rect x={90} y={levelY} width={140} height={E.baseY - levelY + 2} fill={p.solutionColor} opacity={0.92} />
                <Rect x={90} y={levelY} width={140} height={2.5} fill="#FFFFFF" opacity={0.45} />
                <AEllipse cx={E.cx} cy={levelY + 7} rx={20} ry={6} fill={p.flashColor} animatedProps={flashProps} />
                <ARect y={363} height={4} rx={2} fill="#F5F7FA" stroke="#9AA8B7" strokeWidth={0.6} animatedProps={barProps} />
              </G>
            )}
            <Path d={ERLEN_PATH} fill="url(#glass)" stroke={GLASS_STROKE} strokeWidth={1.6} strokeLinejoin="round" />
            <Line x1={145} y1={E.neckTop} x2={175} y2={E.neckTop} stroke={GLASS_STROKE} strokeWidth={2} strokeLinecap="round" />
          </G>
        )}

        {/* Burette */}
        {p.show.burette && (
          <G>
            {p.buretteFilled && <Rect x={B.cx - B.halfWidth + 1.5} y={liquidTop} width={(B.halfWidth - 1.5) * 2} height={B.bottom - liquidTop} fill={TITRANT} />}
            {p.buretteFilled && <Path d={`M${B.cx - 6.5},${liquidTop} Q${B.cx},${liquidTop + 3} ${B.cx + 6.5},${liquidTop}`} stroke={GLASS_STROKE} strokeWidth={0.8} fill="none" />}
            <Rect x={B.cx - B.halfWidth} y={B.top} width={B.halfWidth * 2} height={B.bottom - B.top} rx={3} fill="url(#glass)" stroke={GLASS_STROKE} strokeWidth={1.4} />
            {Array.from({ length: 26 }, (_, ml) => (
              <G key={ml}>
                <Line x1={B.cx - B.halfWidth} x2={B.cx - B.halfWidth + (ml % 5 === 0 ? 7 : 4)} y1={buretteY(ml)} y2={buretteY(ml)} stroke={palette.ink700} strokeWidth={0.7} />
                {ml % 5 === 0 && (
                  <SvgText x={B.cx + B.halfWidth + 4} y={buretteY(ml) + 3} fontSize={8} fill={palette.ink700} fontWeight="600">
                    {ml}
                  </SvgText>
                )}
              </G>
            ))}
            {/* Robinet */}
            <Rect x={B.cx - 4} y={B.bottom} width={8} height={16} fill={p.buretteFilled ? TITRANT : GLASS} stroke={GLASS_STROKE} strokeWidth={1} />
            <Rect x={B.cx - 9} y={B.stopcockY - 5} width={18} height={10} rx={3} fill={palette.white} stroke={GLASS_STROKE} strokeWidth={1.2} />
            <G transform={`rotate(${handleAngle} ${B.cx} ${B.stopcockY})`}>
              <Rect x={B.cx - 3} y={B.stopcockY - 20} width={6} height={40} rx={3} fill={palette.orange400} />
            </G>
            <Path d={`M${B.cx - 3},${B.stopcockY + 8} L${B.cx - 1.5},${B.tipBottom} L${B.cx + 1.5},${B.tipBottom} L${B.cx + 3},${B.stopcockY + 8} Z`} fill={p.buretteFilled ? TITRANT : GLASS} stroke={GLASS_STROKE} strokeWidth={1} />
            {/* Écoulement */}
            <ALine x1={B.cx} x2={B.cx} y1={B.tipBottom} y2={fallTarget} stroke={TITRANT} strokeWidth={2.2} animatedProps={streamProps} />
            <ACircle cx={B.cx} r={2.6} fill={TITRANT} stroke={GLASS_STROKE} strokeWidth={0.5} animatedProps={dropProps} />
          </G>
        )}
      </Svg>
    </View>
  );
});

const styles = StyleSheet.create({
  box: { width: '100%', aspectRatio: VIEW.width / VIEW.height },
});

