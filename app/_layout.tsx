import { useEffect, useState } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { COLORS } from '../src/constants/colors';
import { Spinner } from '../src/components/primitives/Spinner';
import { Screen } from '../src/components/primitives/Screen';
import { Stack } from '../src/components/primitives/Stack';
import { isSupabaseConfigured } from '../src/services/supabaseClient';
import { useAuthStore } from '../src/state/useAuthStore';
import { useSettingsStore } from '../src/state/useSettingsStore';
import { useTourStore } from '../src/state/useTourStore';

export default function RootLayout() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const settingsHasHydrated = useSettingsStore((state) => state.hasHydrated);
  const tourHasHydrated = useTourStore((state) => state.hasHydrated);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    return initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Keep server and first-client markup identical while stored language and tour progress load.
  const storesAreHydrated = settingsHasHydrated && tourHasHydrated;

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      {hasMounted && storesAreHydrated ? (
        <Slot />
      ) : (
        <Screen padding="none" scrollable={false} style={styles.loadingScreen}>
          <Stack flex={1} align="center" justify="center">
            <Spinner size="large" color={COLORS.primary} />
          </Stack>
        </Screen>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingScreen: { backgroundColor: COLORS.background },
});
