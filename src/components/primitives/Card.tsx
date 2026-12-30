import {
  View,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, onPress, testID, style }: CardProps) {
  const styles = useThemedStyles(createStyles);
  if (onPress !== undefined) {
    return (
      <Pressable onPress={onPress} style={[styles.base, style]} testID={testID}>
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[styles.base, style]} testID={testID}>
      {children}
    </View>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
});
