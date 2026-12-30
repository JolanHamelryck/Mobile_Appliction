import { ActivityIndicator, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface SpinnerProps {
  size?: 'small' | 'large';
  color?: string;
}

export function Spinner({ size = 'small', color }: SpinnerProps) {
  const styles = useThemedStyles(createStyles);
  return <ActivityIndicator size={size} color={color} style={styles.base} />;
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
});
