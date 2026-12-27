import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface SettingsState {
  language: 'nl' | 'en';
  darkMode: boolean;
  hasHydrated: boolean;
  setLanguage: (language: 'nl' | 'en') => void;
  toggleDarkMode: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: 'en',
      darkMode: false,
      hasHydrated: false,
      setLanguage: (language) => set({ language }),
      // Store the preference only; theme application is intentionally deferred.
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'ucll-settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        language: state.language,
        darkMode: state.darkMode,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
