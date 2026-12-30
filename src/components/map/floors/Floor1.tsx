import { StyleSheet } from 'react-native';
import Svg, { Circle, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';

export function Floor1() {
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 400 600"
      preserveAspectRatio="xMidYMid meet"
      style={styles.floor}
    >
      <Rect width={400} height={600} fill={colors.screen} />
      <Rect x={32} y={251} width={336} height={98} rx={24} fill={colors.background} />
      <Rect x={164} y={38} width={72} height={524} rx={22} fill={colors.background} />

      <Rect x={28} y={38} width={112} height={178} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={260} y={38} width={112} height={178} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={28} y={384} width={112} height={178} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={260} y={384} width={112} height={178} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={24} y={230} width={116} height={138} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={260} y={230} width={116} height={138} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />

      <Rect x={170} y={440} width={60} height={46} rx={8} fill={colors.surface} stroke={colors.grey} strokeWidth={1.5} />
      <Path d="M178 474h8v-8h8v-8h8v-8h8" fill="none" stroke={colors.grey} strokeWidth={2} />
      <SvgText x={200} y={501} textAnchor="middle" fill={colors.text} fontSize={9}>{t.map.stairs}</SvgText>

      <Circle cx={322} cy={298} r={15} fill={colors.primaryLight} />
      <SvgText x={322} y={301} textAnchor="middle" fill={colors.primaryText} fontSize={9} fontWeight="700">WC</SvgText>
      <Rect x={176} y={58} width={48} height={31} rx={7} fill={colors.primary} />
      <SvgText x={200} y={78} textAnchor="middle" fill={colors.white} fontSize={8} fontWeight="700">{t.map.entrance}</SvgText>
    </Svg>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  floor: { backgroundColor: COLORS.screen },
});
