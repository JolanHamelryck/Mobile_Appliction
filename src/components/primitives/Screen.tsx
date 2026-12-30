import {
  ScrollView,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

// Tab headers are hidden, so every screen keeps clear of the status bar and notch itself.
const EDGES = ['top', 'left', 'right'] as const;

interface ScreenProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  scrollable?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  showsVerticalScrollIndicator?: boolean;
  testID?: string;
  scrollViewRef?: React.RefObject<ScrollView>;
}

export function Screen({
  children,
  padding = 'md',
  scrollable = true,
  style,
  contentContainerStyle,
  showsVerticalScrollIndicator,
  testID,
  scrollViewRef,
}: ScreenProps) {
  const styles = useThemedStyles(createStyles);
  if (!scrollable) {
    return (
      <SafeAreaView edges={EDGES} style={[styles.container, styles[padding], style]} testID={testID}>
        {children}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={EDGES} style={[styles.scroll, style]} testID={testID}>
      <ScrollView
        ref={scrollViewRef}
        style={styles.scroll}
        contentContainerStyle={[styles.content, styles[padding], contentContainerStyle]}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  scroll: { flex: 1 },
  container: { flex: 1 },
  content: { flexGrow: 1 },
  none: {},
  sm: {},
  md: {},
  lg: {},
});
