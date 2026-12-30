import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useTourStore } from '@/state/useTourStore';
import { FloorSelector } from './FloorSelector';

const withGroundFloorSelected: Decorator = (Story) => {
  useEffect(() => {
    useTourStore.setState({ selectedFloor: 0 });
  }, []);

  return <Story />;
};

const meta: Meta<typeof FloorSelector> = {
  title: 'Map/FloorSelector',
  component: FloorSelector,
  decorators: [withGroundFloorSelected],
};

export default meta;
type Story = StoryObj<typeof FloorSelector>;

export const Default: Story = {};
