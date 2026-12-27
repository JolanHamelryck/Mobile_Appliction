import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { dummyStops } from '@/services/dummyStops';
import type { Stop } from '@/types/Stop';

interface PersistedTourState {
  visitedStopIds: string[];
  favouriteStopIds: string[];
  selectedFloor: number;
  isTourCompleted: boolean;
}

export interface TourState extends PersistedTourState {
  stops: Stop[];
  currentStopId: string | null;
  isTourCompleted: boolean;
  hasHydrated: boolean;
  markVisited: (id: string) => void;
  setCurrentStop: (id: string) => void;
  exitTour: () => void;
  finishTour: () => void;
  toggleFavourite: (id: string) => void;
  setFloor: (floor: number) => void;
  resetProgress: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export const useTourStore = create<TourState>()(
  persist<TourState, [], [], PersistedTourState>(
    (set) => ({
      stops: dummyStops,
      currentStopId: null,
      isTourCompleted: false,
      hasHydrated: false,
      visitedStopIds: [],
      favouriteStopIds: [],
      selectedFloor: 0,
      markVisited: (id) =>
        set((state) =>
          state.visitedStopIds.includes(id)
            ? state
            : { visitedStopIds: [...state.visitedStopIds, id] },
        ),
      setCurrentStop: (id) => set({ currentStopId: id, isTourCompleted: false }),
      exitTour: () => set({ currentStopId: null }),
      finishTour: () =>
        set((state) => ({
          currentStopId: null,
          isTourCompleted: state.stops.every((stop) =>
            state.visitedStopIds.includes(stop.id),
          ),
        })),
      toggleFavourite: (id) =>
        set((state) => ({
          favouriteStopIds: state.favouriteStopIds.includes(id)
            ? state.favouriteStopIds.filter((stopId) => stopId !== id)
            : [...state.favouriteStopIds, id],
        })),
      setFloor: (floor) => set({ selectedFloor: floor }),
      resetProgress: () =>
        set({ currentStopId: null, visitedStopIds: [], isTourCompleted: false }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'ucll-tour-state',
      storage: createJSONStorage(() => AsyncStorage),
      // Persist user progress and preferences, not the static stop catalog or actions.
      partialize: (state) => ({
        visitedStopIds: state.visitedStopIds,
        favouriteStopIds: state.favouriteStopIds,
        selectedFloor: state.selectedFloor,
        isTourCompleted: state.isTourCompleted,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const selectVisitedCount = (state: TourState): number =>
  state.visitedStopIds.length;

export const selectTotalStops = (state: TourState): number => state.stops.length;

export const selectProgressPercent = (state: TourState): number =>
  state.stops.length === 0
    ? 0
    : Math.round((state.visitedStopIds.length / state.stops.length) * 100);

export const selectNextUnvisitedStop = (state: TourState): Stop | null =>
  state.stops.find((stop) => !state.visitedStopIds.includes(stop.id)) ?? null;
