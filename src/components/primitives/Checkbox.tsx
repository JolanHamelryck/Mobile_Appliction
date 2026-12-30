import { Pressable, View, StyleSheet } from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  testID?: string;
}

export function Checkbox({ label, checked, onChange, testID }: CheckboxProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable onPress={() => onChange(!checked)} style={styles.container} testID={testID}>
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Text size="sm">✓</Text>}
      </View>
      <Text size="md">{label}</Text>
    </Pressable>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  box: {},
  boxChecked: {},
});
