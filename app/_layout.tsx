import { useEffect, useRef, useState } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import type { Colors } from '../src/constants/colors';
import { useColors, useThemedStyles } from '../src/state/useAppearance';
import { Spinner } from '../src/components/primitives/Spinner';
import { Screen } from '../src/components/primitives/Screen';
import { Stack } from '../src/components/primitives/Stack';
import { isSupabaseConfigured } from '../src/services/supabaseClient';
import { useAuthStore } from '../src/state/useAuthStore';
import { useSettingsStore } from '../src/state/useSettingsStore';
import { useTourStore } from '../src/state/useTourStore';

export default function RootLayout() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const loadStops = useTourStore((state) => state.loadStops);
  const settingsHasHydrated = useSettingsStore((state) => state.hasHydrated);
  const tourHasHydrated = useTourStore((state) => state.hasHydrated);
  const darkMode = useSettingsStore((state) => state.darkMode);
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const [hasMounted, setHasMounted] = useState(false);
  const stopsLoadStarted = useRef(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    return initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!tourHasHydrated || stopsLoadStarted.current) {
      return;
    }

    stopsLoadStarted.current = true;
    void loadStops();
  }, [loadStops, tourHasHydrated]);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Keep server and first-client markup identical while stored language and tour progress load.
  const storesAreHydrated = settingsHasHydrated && tourHasHydrated;

  return (
    <SafeAreaProvider>
      {/* Follow the in-app theme rather than the phone's setting, so the clock stays readable. */}
      <StatusBar style={darkMode ? 'light' : 'dark'} />
      {hasMounted && storesAreHydrated ? (
        <Slot />
      ) : (
        <Screen padding="none" scrollable={false} style={styles.loadingScreen}>
          <Stack flex={1} align="center" justify="center">
            <Spinner size="large" color={colors.primary} />
          </Stack>
        </Screen>
      )}
    </SafeAreaProvider>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  loadingScreen: { backgroundColor: COLORS.background },
});
