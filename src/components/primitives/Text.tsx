import {
  Text as RNText,
  StyleSheet,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { FONT_SIZE, type Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface TextProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  color?: string;
  align?: 'left' | 'center' | 'right';
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
}

export function Text({
  children,
  size = 'md',
  weight = 'normal',
  color,
  align = 'left',
  numberOfLines,
  style,
}: TextProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <RNText
      style={[
        styles.base,
        styles[size],
        styles[weight],
        { textAlign: align },
        color !== undefined && { color },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  base: { color: colors.textDefault },
  sm: { fontSize: FONT_SIZE.sm, lineHeight: 16 },
  md: { fontSize: FONT_SIZE.md, lineHeight: 20 },
  lg: { fontSize: FONT_SIZE.lg, lineHeight: 24 },
  xl: { fontSize: FONT_SIZE.xl, lineHeight: 28 },
  normal: { fontWeight: '400' },
  medium: { fontWeight: '500' },
  bold: { fontWeight: '700' },
});
