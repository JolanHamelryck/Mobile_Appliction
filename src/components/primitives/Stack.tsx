import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface StackProps {
  children: React.ReactNode;
  gap?: 'none' | 'sm' | 'md' | 'lg';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  flex?: number;
  style?: StyleProp<ViewStyle>;
}

export function Stack({
  children,
  gap = 'none',
  align = 'stretch',
  justify = 'flex-start',
  padding = 'none',
  flex,
  style,
}: StackProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View
      style={[
        styles.base,
        styles[`gap_${gap}` as keyof typeof styles],
        styles[`padding_${padding}` as keyof typeof styles],
        { alignItems: align, justifyContent: justify },
        flex !== undefined && { flex },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: { flexDirection: 'column' },
  gap_none: {},
  gap_sm: {},
  gap_md: {},
  gap_lg: {},
  padding_none: {},
  padding_sm: {},
  padding_md: {},
  padding_lg: {},
});
