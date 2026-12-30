import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useSettingsStore } from '@/state/useSettingsStore';
import { dummyStops } from '@/services/dummyStops';
import { useTourStore, type TourState } from '@/state/useTourStore';
import { HomeScreenContent } from './HomeScreenContent';

const withTourState =
  (state: Partial<TourState>): Decorator =>
  (Story) => {
    useEffect(() => {
      useTourStore.setState({
        currentStopId: null,
        hasHydrated: true,
        isLoadingStops: false,
        isTourCompleted: false,
        stops: dummyStops,
        stopsError: null,
        visitedStopIds: [],
        ...state,
      });
      useSettingsStore.setState({ language: 'en' });
    }, []);

    return <Story />;
  };

const meta: Meta<typeof HomeScreenContent> = {
  title: 'Screens/HomeScreenContent',
  component: HomeScreenContent,
};

export default meta;
type Story = StoryObj<typeof HomeScreenContent>;

export const Welcome: Story = { decorators: [withTourState({})] };

export const LoadingStops: Story = {
  decorators: [withTourState({ isLoadingStops: true })],
};

export const StopsError: Story = {
  decorators: [
    withTourState({
      isLoadingStops: false,
      stops: [],
      stopsError: 'Could not connect to Supabase.',
    }),
  ],
};
