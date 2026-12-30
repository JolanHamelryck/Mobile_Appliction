import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.base}>
      <Text size="lg" weight="bold" align="center">{title}</Text>
      {description !== undefined && <Text align="center">{description}</Text>}
      {action !== undefined && <View style={styles.action}>{action}</View>}
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  action: {},
});
