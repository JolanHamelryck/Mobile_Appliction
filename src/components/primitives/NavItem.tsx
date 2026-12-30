import { Pressable, StyleSheet } from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface NavItemProps {
  label: string;
  onPress: () => void;
  active?: boolean;
  icon?: string;
  testID?: string;
}

export function NavItem({ label, onPress, active = false, testID }: NavItemProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, active && styles.active]}
      testID={testID}
    >
      <Text size="md" weight={active ? 'bold' : 'normal'}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
  active: {},
});
