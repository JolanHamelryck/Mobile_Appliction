import { Rect, Text as SvgText } from 'react-native-svg';
import { useColors, useTranslation } from '@/state/useAppearance';
import { FloorPlan } from './FloorPlan';

export function Floor0() {
  const colors = useColors();
  const t = useTranslation();

  return (
    <FloorPlan>
      <Rect x={28} y={70} width={136} height={160} rx={16} fill={colors.screen} stroke={colors.borderStrong} strokeWidth={1.5} />
      <SvgText x={96} y={98} textAnchor="middle" fill={colors.text} fontSize={13} fontWeight="700">{t.map.mainHall}</SvgText>
      <SvgText x={96} y={117} textAnchor="middle" fill={colors.textMuted} fontSize={12}>D080</SvgText>
      <Rect x={136} y={452} width={128} height={100} rx={16} fill={colors.primaryLight} stroke={colors.borderStrong} strokeWidth={1.5} />
      <SvgText x={200} y={535} textAnchor="middle" fill={colors.primaryText} fontSize={13} fontWeight="700">{t.map.entranceLabel}</SvgText>
    </FloorPlan>
  );
}
