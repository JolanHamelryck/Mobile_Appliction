import { View, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface ContainerProps {
  children: React.ReactNode;
  flex?: number;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Container({ children, flex, padding = 'none' }: ContainerProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.base, flex !== undefined && { flex }, styles[padding]]}>
      {children}
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
  none: {},
  sm: {},
  md: {},
  lg: {},
});
