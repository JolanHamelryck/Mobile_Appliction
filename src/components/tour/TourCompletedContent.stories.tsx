import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useTourStore } from '@/state/useTourStore';
import { TourCompletedContent } from './TourCompletedContent';

const withCompletedTourState: Decorator = (Story) => {
  useEffect(() => {
    const stops = useTourStore.getState().stops;
    useTourStore.setState({
      currentStopId: null,
      hasHydrated: true,
      isTourCompleted: true,
      visitedStopIds: stops.map((stop) => stop.id),
    });
  }, []);

  return <Story />;
};

const meta: Meta<typeof TourCompletedContent> = {
  title: 'Screens/TourCompletedContent',
  component: TourCompletedContent,
  decorators: [withCompletedTourState],
};

export default meta;
type Story = StoryObj<typeof TourCompletedContent>;

export const Completed: Story = {};
