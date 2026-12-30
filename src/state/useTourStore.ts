import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { dummyStops } from '@/services/dummyStops';
import { getStops } from '@/services/stopService';
import { isSupabaseConfigured } from '@/services/supabaseClient';
import type { Stop } from '@/types/Stop';

interface PersistedTourState {
  visitedStopIds: string[];
  favouriteStopIds: string[];
  selectedFloor: number;
  currentStopId: string | null;
  isTourCompleted: boolean;
}

export interface TourState extends PersistedTourState {
  stops: Stop[];
  isLoadingStops: boolean;
  hasStartedStopsLoad: boolean;
  stopsError: string | null;
  hasHydrated: boolean;
  selectedMapStopId: string | null;
  loadStops: (retry?: boolean) => Promise<void>;
  markVisited: (id: string) => void;
  setCurrentStop: (id: string) => void;
  setSelectedMapStopId: (id: string | null) => void;
  exitTour: () => void;
  returnToWelcome: () => void;
  finishTour: () => void;
  toggleFavourite: (id: string) => void;
  setFloor: (floor: number) => void;
  resetProgress: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

function stopsState(
  state: TourState,
  stops: Stop[],
  stopsError: string | null,
): Partial<TourState> {
  const stopIds = new Set(stops.map((stop) => stop.id));
  const visitedStopIds = state.visitedStopIds.filter((id) => stopIds.has(id));
  const visitedIds = new Set(visitedStopIds);

  return {
    stops,
    visitedStopIds,
    favouriteStopIds: state.favouriteStopIds.filter((id) => stopIds.has(id)),
    currentStopId:
      state.currentStopId !== null && stopIds.has(state.currentStopId)
        ? state.currentStopId
        : null,
    selectedMapStopId:
      state.selectedMapStopId !== null && stopIds.has(state.selectedMapStopId)
        ? state.selectedMapStopId
        : null,
    isTourCompleted:
      state.isTourCompleted &&
      stops.length > 0 &&
      stops.every((stop) => visitedIds.has(stop.id)),
    isLoadingStops: false,
    stopsError,
  };
}

export const useTourStore = create<TourState>()(
  persist<TourState, [], [], PersistedTourState>(
    (set, get) => ({
      stops: dummyStops,
      isLoadingStops: true,
      hasStartedStopsLoad: false,
      stopsError: null,
      currentStopId: null,
      isTourCompleted: false,
      hasHydrated: false,
      selectedMapStopId: null,
      visitedStopIds: [],
      favouriteStopIds: [],
      selectedFloor: 0,
      loadStops: async (retry = false) => {
        if (get().hasStartedStopsLoad && !retry) {
          return;
        }
        if (get().isLoadingStops && get().hasStartedStopsLoad) {
          return;
        }

        set({
          hasStartedStopsLoad: true,
          isLoadingStops: true,
          stopsError: null,
        });

        if (!isSupabaseConfigured()) {
          // Keep the tour and map usable when Supabase is unavailable or not seeded.
          set((state) => stopsState(state, dummyStops, null));
          return;
        }

        try {
          const remoteStops = await getStops();
          set((state) =>
            stopsState(state, remoteStops.length > 0 ? remoteStops : dummyStops, null),
          );
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : 'Failed to load tour stops from Supabase.';
          set((state) => stopsState(state, dummyStops, message));
        }
      },
      markVisited: (id) =>
        set((state) =>
          state.visitedStopIds.includes(id)
            ? state
            : { visitedStopIds: [...state.visitedStopIds, id] },
        ),
      setCurrentStop: (id) => set({ currentStopId: id, isTourCompleted: false }),
      setSelectedMapStopId: (id) => set({ selectedMapStopId: id }),
      exitTour: () => set({ currentStopId: null }),
      returnToWelcome: () => set({ currentStopId: null, isTourCompleted: false }),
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
      // Reset tour progress only; keep favourites, floor selection, and settings intact.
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
        // Persist the active stop so reload resumes in place; exitTour clears it when leaving.
        currentStopId: state.currentStopId,
        isTourCompleted: state.isTourCompleted,
        // The selected map pin is transient UI state, so do not persist it.
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) {
          return;
        }

        if (state.isTourCompleted) {
          state.exitTour();
        }

        // Validate stop IDs after loading the current catalog, not against temporary dummy data.
        state.setHasHydrated(true);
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
