import { useEffect } from 'react';
import { Linking } from 'react-native';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { CameraMockProvider } from '../../../.storybook/mocks/expo-camera';
import { QrScanner } from './QrScanner';

const mockLinking: Decorator = (Story) => {
  useEffect(() => {
    const original = Linking.openSettings;
    Linking.openSettings = async () => {};
    return () => { Linking.openSettings = original; };
  }, []);
  return <Story />;
};

const meta: Meta<typeof QrScanner> = {
  title: 'Booking/QrScanner',
  component: QrScanner,
  args: { onCode: () => {}, active: true },
  decorators: [mockLinking],
};
export default meta;
type Story = StoryObj<typeof QrScanner>;

export const Undetermined: Story = {
  decorators: [(Story) => <CameraMockProvider status="undetermined"><Story /></CameraMockProvider>],
};
export const Granted: Story = {
  decorators: [(Story) => <CameraMockProvider status="granted"><Story /></CameraMockProvider>],
};
export const Denied: Story = {
  decorators: [(Story) => <CameraMockProvider status="denied"><Story /></CameraMockProvider>],
};
