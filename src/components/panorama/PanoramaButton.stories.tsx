import type { Meta, StoryObj } from '@storybook/react';
import { PanoramaButton } from './PanoramaButton';

const meta: Meta<typeof PanoramaButton> = {
  title: 'Panorama/PanoramaButton',
  component: PanoramaButton,
  args: { stopId: 'entrance', title: 'Entrance' },
};

export default meta;
type Story = StoryObj<typeof PanoramaButton>;

export const Entrance: Story = {};

export const CoffeeLounge: Story = {
  args: { stopId: 'find-your-study-spot', title: 'Find your study spot' },
};
