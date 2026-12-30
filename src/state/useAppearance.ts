import { useMemo } from 'react';
import type { Colors } from '@/constants/colors';
import { useColors } from '@/constants/useColors';
import { TRANSLATIONS } from '@/constants/translations';
import type { Stop } from '@/types/Stop';
import { useSettingsStore } from './useSettingsStore';

export { useColors } from '@/constants/useColors';

export function useThemedStyles<T>(createStyles: (colors: Colors) => T): T {
  const colors = useColors();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}

export function useTranslation() {
  const language = useSettingsStore((state) => state.language);
  return TRANSLATIONS[language];
}

export function useTranslatedStop() {
  const language = useSettingsStore((state) => state.language);
  return (stop: Stop): Stop => translateStop(stop, language);
}

export function translateStop(stop: Stop, language: 'en' | 'nl'): Stop {
  if (language !== 'nl' || !stop.nl) return stop;
  return {
    ...stop,
    title: stop.nl.title ?? stop.title,
    description: stop.nl.description ?? stop.description,
    category: stop.nl.category ?? stop.category,
    studentTip: stop.nl.studentTip ?? stop.studentTip,
  };
}
