import { View, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export function Divider({ orientation = 'horizontal', spacing = 'none' }: DividerProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View
      style={[
        styles.base,
        orientation === 'horizontal' ? styles.horizontal : styles.vertical,
        styles[`spacing_${spacing}` as keyof typeof styles],
      ]}
    />
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
  horizontal: { height: 1, width: '100%' },
  vertical: { width: 1, height: '100%' },
  spacing_none: {},
  spacing_sm: {},
  spacing_md: {},
  spacing_lg: {},
});
