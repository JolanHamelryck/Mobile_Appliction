import { View, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';
import { Text } from './Text';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.base, styles[variant]]}>
      <Text size="sm">{label}</Text>
    </View>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  default: {
    backgroundColor: COLORS.badgeDefault,
  },
  success: {
    backgroundColor: COLORS.successBackground,
  },
  warning: {
    backgroundColor: COLORS.warning,
  },
  error: {
    backgroundColor: COLORS.errorBackground,
  },
});
