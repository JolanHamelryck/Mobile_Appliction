import type { Meta, StoryObj } from '@storybook/react';
import { dummyStops } from '@/services/dummyStops';
import { StopBottomSheet } from './StopBottomSheet';

const meta: Meta<typeof StopBottomSheet> = {
  title: 'Map/StopBottomSheet',
  component: StopBottomSheet,
};

export default meta;
type Story = StoryObj<typeof StopBottomSheet>;

export const Entrance: Story = {
  args: { stop: dummyStops[0], onClose: () => {} },
};

export const WithoutImage: Story = {
  args: { stop: dummyStops[3], onClose: () => {} },
};
