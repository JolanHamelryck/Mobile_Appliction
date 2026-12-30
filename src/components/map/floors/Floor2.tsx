import { Rect, Text as SvgText } from 'react-native-svg';
import { useColors, useTranslation } from '@/state/useAppearance';
import { FloorPlan } from './FloorPlan';

export function Floor2() {
  const colors = useColors();
  const t = useTranslation();

  return (
    <FloorPlan>
      <Rect x={28} y={70} width={136} height={160} rx={16} fill={colors.screen} stroke={colors.borderStrong} strokeWidth={1.5} />
      <SvgText x={96} y={98} textAnchor="middle" fill={colors.text} fontSize={13} fontWeight="700">{t.map.library}</SvgText>
      <SvgText x={96} y={117} textAnchor="middle" fill={colors.textMuted} fontSize={12}>D230</SvgText>
      <Rect x={236} y={70} width={136} height={160} rx={16} fill={colors.primaryLight} stroke={colors.borderStrong} strokeWidth={1.5} />
      <SvgText x={304} y={98} textAnchor="middle" fill={colors.text} fontSize={13} fontWeight="700">{t.map.workspace}</SvgText>
      <SvgText x={304} y={117} textAnchor="middle" fill={colors.textMuted} fontSize={12}>D220</SvgText>
      <SvgText x={304} y={136} textAnchor="middle" fill={colors.primaryText} fontSize={11} fontWeight="700">{t.map.bookable} {t.map.rooms}</SvgText>
    </FloorPlan>
  );
}
