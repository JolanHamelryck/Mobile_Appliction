import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useTourStore } from '@/state/useTourStore';
import { TourStopScreenContent } from './TourStopScreenContent';

const withTourStoreState: Decorator = (Story) => {
  useEffect(() => {
    useTourStore.setState({
      currentStopId: 'library',
      hasHydrated: true,
      visitedStopIds: ['entrance'],
    });
  }, []);

  return <Story />;
};

const meta: Meta<typeof TourStopScreenContent> = {
  title: 'Screens/TourStopScreenContent',
  component: TourStopScreenContent,
  decorators: [withTourStoreState],
};

export default meta;
type Story = StoryObj<typeof TourStopScreenContent>;

export const Library: Story = {};
