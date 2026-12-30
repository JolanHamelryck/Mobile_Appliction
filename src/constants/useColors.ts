import { COLORS, DARK_COLORS, type Colors } from './colors';
import { useSettingsStore } from '@/state/useSettingsStore';

export function useColors(): Colors {
  return useSettingsStore((state) => state.darkMode) ? DARK_COLORS : COLORS;
}
