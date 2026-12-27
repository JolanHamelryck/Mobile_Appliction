import {
  ScrollView,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

interface ScreenProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  scrollable?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  showsVerticalScrollIndicator?: boolean;
  testID?: string;
}

export function Screen({
  children,
  padding = 'md',
  scrollable = true,
  style,
  contentContainerStyle,
  showsVerticalScrollIndicator,
  testID,
}: ScreenProps) {
  if (!scrollable) {
    return (
      <View style={[styles.container, styles[padding], style]} testID={testID}>
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.scroll, style]}
      contentContainerStyle={[styles.content, styles[padding], contentContainerStyle]}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      testID={testID}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { flex: 1 },
  content: { flexGrow: 1 },
  none: {},
  sm: {},
  md: {},
  lg: {},
});
