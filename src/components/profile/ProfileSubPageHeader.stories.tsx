import type { Meta, StoryObj } from '@storybook/react';
import { ProfileSubPageHeader } from './ProfileSubPageHeader';

const meta: Meta<typeof ProfileSubPageHeader> = {
  title: 'Profile/ProfileSubPageHeader',
  component: ProfileSubPageHeader,
};

export default meta;
type Story = StoryObj<typeof ProfileSubPageHeader>;

export const Default: Story = {
  args: { title: 'Help', backTestID: 'help-back-button' },
};
