import { Platform, StyleSheet } from 'react-native';
import Svg, { G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';

interface FloorPlanProps {
  children?: React.ReactNode;
  showBookableRooms?: boolean;
}

export function FloorPlan({ children, showBookableRooms = false }: FloorPlanProps) {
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
      <G fontFamily={Platform.OS === 'ios' ? 'System' : 'sans-serif'}>
        <Rect x={12} y={16} width={376} height={568} rx={26} fill={colors.surface} stroke={colors.border} strokeWidth={2} />
        <Path d="M200 45v510" stroke={colors.screen} strokeWidth={66} strokeLinecap="round" />
        {children}
        {showBookableRooms && (
          <>
            <Rect x={236} y={270} width={136} height={150} rx={16} fill={colors.primaryLight} stroke={colors.borderStrong} strokeWidth={1.5} />
            <SvgText x={304} y={298} textAnchor="middle" fill={colors.primaryText} fontSize={13} fontWeight="700">{t.map.bookable}</SvgText>
            <SvgText x={304} y={316} textAnchor="middle" fill={colors.primaryText} fontSize={13} fontWeight="700">{t.map.rooms}</SvgText>
            <Rect x={282} y={344} width={44} height={30} rx={5} fill="none" stroke={colors.primaryText} strokeWidth={2} />
            <Path d="M297 344v30M311 344v30" fill="none" stroke={colors.primaryText} strokeWidth={2} />
          </>
        )}
        <Rect x={174} y={281} width={52} height={46} rx={9} fill={colors.surface} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Path d="M181 317h7v-7h7v-7h7v-7h7" fill="none" stroke={colors.grey} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <SvgText x={200} y={345} textAnchor="middle" fill={colors.textMuted} fontSize={11} fontWeight="600">{t.map.stairs}</SvgText>
      </G>
    </Svg>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  floor: { backgroundColor: COLORS.screen },
});
