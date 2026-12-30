import {
  View,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface TagProps {
  label?: string;
  children?: React.ReactNode;
  onRemove?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function Tag({ label, children, onRemove, testID, style }: TagProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.base, style]} testID={testID}>
      {children ?? (label !== undefined && <Text size="sm">{label}</Text>)}
      {onRemove !== undefined && (
        <Pressable
          onPress={onRemove}
          style={styles.removeButton}
          testID={testID ? `${testID}-remove` : undefined}
        >
          <Text size="sm">×</Text>
        </Pressable>
      )}
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center' },
  removeButton: {},
});
