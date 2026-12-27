import {
  View,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, onPress, testID, style }: CardProps) {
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

const styles = StyleSheet.create({
  base: {},
});
