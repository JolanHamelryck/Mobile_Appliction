import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useTourStore } from '@/state/useTourStore';
import { dummyStops } from '@/services/dummyStops';
import { TourStopScreenContent } from './TourStopScreenContent';

const withTourStoreState: Decorator = (Story, context) => {
  useEffect(() => {
    const withoutImage = context.name === 'Without Image';
    useTourStore.setState({
      stops: withoutImage ? dummyStops.map((stop) => ({ ...stop, imageUrl: '' })) : dummyStops,
      currentStopId: 'library',
      hasHydrated: true,
      visitedStopIds: ['entrance'],
    });
  }, [context.name]);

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

export const WithoutImage: Story = {};
