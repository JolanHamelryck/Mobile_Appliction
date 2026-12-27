import type { Meta, StoryObj } from '@storybook/react';
import { Menu } from './Menu';

const meta: Meta<typeof Menu> = { title: 'Primitives/Menu', component: Menu };
export default meta;
type Story = StoryObj<typeof Menu>;

export const Visible: Story = {
  args: {
    visible: true,
    onClose: () => {},
    testID: 'menu-visible',
    items: [
      { label: 'Edit', onPress: () => {} },
      { label: 'Delete', onPress: () => {} },
    ],
  },
};
export const Hidden: Story = {
  args: {
    visible: false,
    onClose: () => {},
    testID: 'menu-hidden',
    items: [{ label: 'Edit', onPress: () => {} }],
  },
};
