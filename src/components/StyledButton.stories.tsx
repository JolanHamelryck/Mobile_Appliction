import type { Meta, StoryObj } from '@storybook/react';
import { StyledButton } from './StyledButton';

const meta: Meta<typeof StyledButton> = {
  title: 'Components/StyledButton',
  component: StyledButton,
};
export default meta;
type Story = StoryObj<typeof StyledButton>;

export const Primary: Story = {
  args: { label: 'Continue', onPress: () => {}, testID: 'styled-button-primary' },
};
export const Secondary: Story = {
  args: {
    label: 'Cancel',
    onPress: () => {},
    variant: 'secondary',
    testID: 'styled-button-secondary',
  },
};
export const WithIcon: Story = {
  args: { label: 'Download', icon: 'download-outline', onPress: () => {}, testID: 'styled-button-icon' },
};
export const Disabled: Story = {
  args: {
    label: 'Continue',
    onPress: () => {},
    disabled: true,
    testID: 'styled-button-disabled',
  },
};
export const Loading: Story = {
  args: {
    label: 'Continue',
    onPress: () => {},
    isLoading: true,
    testID: 'styled-button-loading',
  },
};
