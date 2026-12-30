import { Pressable, View, StyleSheet } from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface RadioProps {
  label: string;
  value: string;
  selected: boolean;
  onSelect: (value: string) => void;
  testID?: string;
}

export function Radio({ label, value, selected, onSelect, testID }: RadioProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      onPress={() => onSelect(value)}
      style={styles.container}
      testID={testID}
    >
      <View style={[styles.circle, selected && styles.circleSelected]}>
        {selected && <View style={styles.dot} />}
      </View>
      <Text size="md">{label}</Text>
    </Pressable>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', minHeight: 52, gap: 12 },
  circle: { width: 22, height: 22, borderWidth: 2, borderColor: colors.grey, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  circleSelected: { borderColor: colors.primary },
  dot: { width: 10, height: 10, borderRadius: 999, backgroundColor: colors.primary },
});
