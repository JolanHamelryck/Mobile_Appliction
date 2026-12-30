import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { dummyStops } from '@/services/dummyStops';
import { useTourStore } from '@/state/useTourStore';
import { CampusMap } from './CampusMap';

const withGroundFloor: Decorator = (Story) => {
  useEffect(() => {
    useTourStore.setState({ selectedFloor: 0 });
  }, []);

  return <Story />;
};

const groundFloorStops = dummyStops.filter((stop) => stop.floor === 0);

const meta: Meta<typeof CampusMap> = {
  title: 'Map/CampusMap',
  component: CampusMap,
  decorators: [withGroundFloor],
};

export default meta;
type Story = StoryObj<typeof CampusMap>;

const args: Story['args'] = {
  stops: groundFloorStops,
  visitedStopIds: [],
  selectedStopId: null,
  onSelectStop: () => {},
};

export const Unvisited: Story = { args };
export const Visited: Story = { args: { ...args, visitedStopIds: ['entrance'] } };
export const Selected: Story = { args: { ...args, selectedStopId: 'entrance' } };
