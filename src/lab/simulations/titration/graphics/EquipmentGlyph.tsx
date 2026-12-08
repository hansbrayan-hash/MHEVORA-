import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { palette } from '@/theme';
import type { EquipmentId } from '../content';

const S = palette.sky600;
const F = '#E6F3FC';

/** Pictogrammes vectoriels du matériel (légers, utilisables hors ligne). */
export function EquipmentGlyph({ id, size = 44 }: { id: EquipmentId; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Rect x={0} y={0} width={48} height={48} rx={12} fill={palette.sky50} />
      {GLYPHS[id]}
    </Svg>
  );
}

const GLYPHS: Record<EquipmentId, React.ReactNode> = {
  burette: (
    <>
      <Rect x={21} y={5} width={6} height={30} rx={2} fill={F} stroke={S} strokeWidth={1.5} />
      <Path d="M18 36 h12" stroke={palette.orange400} strokeWidth={3} strokeLinecap="round" />
      <Path d="M23 38 L24 44 L25 38" stroke={S} strokeWidth={1.5} fill="none" />
      <Path d="M21 11 h3 M21 17 h3 M21 23 h3 M21 29 h3" stroke={S} strokeWidth={1} />
    </>
  ),
  pipette: (
    <>
      <Path d="M24 4 V16 M24 32 V44" stroke={S} strokeWidth={2} strokeLinecap="round" />
      <Rect x={19} y={16} width={10} height={16} rx={5} fill={F} stroke={S} strokeWidth={1.5} />
      <Path d="M21 9 h6" stroke={palette.orange400} strokeWidth={1.5} />
    </>
  ),
  propipette: (
    <>
      <Circle cx={24} cy={20} r={10} fill="#F5C7B0" stroke={palette.orange600} strokeWidth={1.5} />
      <Rect x={21} y={29} width={6} height={14} rx={2} fill="#F5C7B0" stroke={palette.orange600} strokeWidth={1.5} />
    </>
  ),
  erlenmeyer: <Path d="M20 6 V17 L9 39 Q8 42 11 42 H37 Q40 42 39 39 L28 17 V6 Z" fill={F} stroke={S} strokeWidth={1.6} strokeLinejoin="round" />,
  support: (
    <>
      <Rect x={8} y={39} width={32} height={4} rx={2} fill={palette.beige400} />
      <Rect x={13} y={5} width={3} height={35} rx={1} fill="#9AA8B7" />
      <Rect x={16} y={14} width={16} height={3} rx={1} fill="#9AA8B7" />
    </>
  ),
  agitateur: (
    <>
      <Rect x={7} y={24} width={34} height={15} rx={4} fill={palette.white} stroke={S} strokeWidth={1.5} />
      <Circle cx={34} cy={31.5} r={3} fill={palette.sky100} stroke={S} strokeWidth={1} />
      <Rect x={15} y={19} width={12} height={3} rx={1.5} fill={palette.ink300} />
    </>
  ),
  becher: <Path d="M11 8 H37 V40 Q37 42 35 42 H13 Q11 42 11 40 Z M9 8 H11" fill={F} stroke={S} strokeWidth={1.6} strokeLinejoin="round" />,
  eprouvette: (
    <>
      <Rect x={19} y={5} width={10} height={34} rx={2} fill={F} stroke={S} strokeWidth={1.5} />
      <Path d="M14 42 H34" stroke={S} strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
  fiole: (
    <>
      <Path d="M22 5 V22 Q10 26 10 34 Q10 43 24 43 Q38 43 38 34 Q38 26 26 22 V5 Z" fill={F} stroke={S} strokeWidth={1.6} />
      <Path d="M21 12 h6" stroke={palette.orange400} strokeWidth={1.5} />
    </>
  ),
  bunsen: (
    <>
      <Rect x={20} y={20} width={8} height={18} fill="#9AA8B7" />
      <Rect x={13} y={38} width={22} height={5} rx={2} fill="#7D8C9C" />
      <Path d="M24 5 Q30 12 24 19 Q18 12 24 5" fill={palette.orange300} stroke={palette.orange600} strokeWidth={1} />
    </>
  ),
};
