import { useEffect } from 'react';
import { Linking } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { userEvent, within } from 'storybook/test';
import { CameraMockProvider } from '../../../.storybook/mocks/expo-camera';
import { BookRoomContent } from './BookRoomContent';

const Tabs = createBottomTabNavigator();
const withNavigation: Decorator = (Story) => (
  <NavigationContainer>
    <Tabs.Navigator screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
      <Tabs.Screen name="Booking">{() => <Story />}</Tabs.Screen>
    </Tabs.Navigator>
  </NavigationContainer>
);

const mockLinking: Decorator = (Story) => {
  useEffect(() => {
    const originalOpenURL = Linking.openURL;
    const originalOpenSettings = Linking.openSettings;
    Linking.openURL = async () => {};
    Linking.openSettings = async () => {};
    return () => {
      Linking.openURL = originalOpenURL;
      Linking.openSettings = originalOpenSettings;
    };
  }, []);
  return <Story />;
};

const meta: Meta<typeof BookRoomContent> = {
  title: 'Booking/BookRoomContent',
  component: BookRoomContent,
  decorators: [withNavigation, mockLinking],
};
export default meta;
type Story = StoryObj<typeof BookRoomContent>;

const openScanner: NonNullable<Story['play']> = async ({ canvasElement }) => {
  await userEvent.click(within(canvasElement).getByTestId('booking-scan-button'));
};

export const Default: Story = {};
export const ScannerGranted: Story = {
  decorators: [(Story) => <CameraMockProvider status="granted"><Story /></CameraMockProvider>],
  play: openScanner,
};
export const ValidCode: Story = {
  decorators: [(Story) => <CameraMockProvider status="granted" code="https://rooster.ucll.be/freemeetingtime/overview?rooms=B012"><Story /></CameraMockProvider>],
  play: openScanner,
};
export const InvalidCode: Story = {
  decorators: [(Story) => <CameraMockProvider status="granted" code="https://example.com/"><Story /></CameraMockProvider>],
  play: openScanner,
};
export const CameraDenied: Story = {
  decorators: [(Story) => <CameraMockProvider status="denied"><Story /></CameraMockProvider>],
  play: openScanner,
};
