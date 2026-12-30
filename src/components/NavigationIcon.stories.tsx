import type { Meta, StoryObj } from '@storybook/react';
import { COLORS } from '@/constants/colors';
import { NavigationIcon } from './NavigationIcon';

const meta: Meta<typeof NavigationIcon> = {
  title: 'Navigation/NavigationIcon',
  component: NavigationIcon,
  args: { color: COLORS.grey, size: 32, focused: false },
};

export default meta;
type Story = StoryObj<typeof NavigationIcon>;

export const Tour: Story = { args: { name: 'tour' } };
export const Map: Story = { args: { name: 'map' } };
export const Book: Story = { args: { name: 'book' } };
export const Profile: Story = { args: { name: 'profile' } };
export const Active: Story = {
  args: { name: 'tour', color: COLORS.primaryText, focused: true },
};
