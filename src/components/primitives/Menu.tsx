import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from './Text';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface MenuItem {
  label: string;
  onPress: () => void;
}

interface MenuProps {
  items: MenuItem[];
  visible: boolean;
  onClose: () => void;
  testID?: string;
}

export function Menu({ items, visible, onClose, testID }: MenuProps) {
  const styles = useThemedStyles(createStyles);
  if (!visible) return null;

  return (
    <View testID={testID} style={styles.root} pointerEvents="box-none">
      <Pressable
        onPress={onClose}
        style={styles.overlay}
        testID={testID ? `${testID}-overlay` : undefined}
      />
      <View style={styles.menu}>
        {items.map((item, index) => (
          <Pressable
            key={item.label}
            onPress={() => {
              item.onPress();
              onClose();
            }}
            style={styles.menuItem}
            testID={testID ? `${testID}-item-${index}` : undefined}
          >
            <Text size="md">{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  root: { ...StyleSheet.absoluteFillObject },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  menu: { position: 'absolute' },
  menuItem: {},
});
