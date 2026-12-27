import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { HomeScreenContent } from './HomeScreenContent';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useTourStore } from '@/state/useTourStore';

const withWelcomeStoreState: Decorator = (Story) => {
  useEffect(() => {
    useTourStore.setState({
      currentStopId: null,
      hasHydrated: true,
      visitedStopIds: [],
    });
    useSettingsStore.setState({ language: 'en' });
  }, []);

  return <Story />;
};

const meta: Meta<typeof HomeScreenContent> = {
  title: 'Screens/HomeScreenContent',
  component: HomeScreenContent,
  decorators: [withWelcomeStoreState],
};

export default meta;
type Story = StoryObj<typeof HomeScreenContent>;

export const Welcome: Story = {};
