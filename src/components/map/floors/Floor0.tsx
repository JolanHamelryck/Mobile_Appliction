import { StyleSheet } from 'react-native';
import Svg, { Circle, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';

export function Floor0() {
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
      <Rect x={145} y={32} width={110} height={536} rx={24} fill={colors.background} />
      <Rect x={24} y={236} width={352} height={128} rx={24} fill={colors.background} />

      <Rect x={24} y={32} width={104} height={176} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={272} y={32} width={104} height={176} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={24} y={392} width={104} height={176} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={272} y={392} width={104} height={176} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={24} y={224} width={104} height={160} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />
      <Rect x={272} y={224} width={104} height={160} rx={14} fill={colors.screen} stroke={colors.border} strokeWidth={2} />

      <Rect x={172} y={112} width={56} height={46} rx={8} fill={colors.surface} stroke={colors.grey} strokeWidth={1.5} />
      <Path d="M180 146h8v-8h8v-8h8v-8h8" fill="none" stroke={colors.grey} strokeWidth={2} />
      <SvgText x={200} y={174} textAnchor="middle" fill={colors.text} fontSize={9}>{t.map.stairs}</SvgText>

      <Circle cx={76} cy={294} r={15} fill={colors.primaryLight} />
      <SvgText x={76} y={297} textAnchor="middle" fill={colors.primaryText} fontSize={9} fontWeight="700">WC</SvgText>
      <Rect x={178} y={535} width={44} height={31} rx={7} fill={colors.primary} />
      <SvgText x={200} y={555} textAnchor="middle" fill={colors.white} fontSize={8} fontWeight="700">{t.map.entrance}</SvgText>
    </Svg>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  floor: { backgroundColor: COLORS.screen },
});
