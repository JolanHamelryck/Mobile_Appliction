import { View, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface NavProps {
  children: React.ReactNode;
}

export function Nav({ children }: NavProps) {
  const styles = useThemedStyles(createStyles);
  return <View style={styles.base}>{children}</View>;
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: { flexDirection: 'row' },
});
