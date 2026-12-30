import { useEffect } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { useAuthStore } from '@/state/useAuthStore';
import { LoginScreenContent } from './LoginScreenContent';

const withMockLogin: Decorator = (Story) => {
  useEffect(() => {
    const login = useAuthStore.getState().login;
    useAuthStore.setState({ login: async () => {} });
    return () => useAuthStore.setState({ login });
  }, []);
  return <Story />;
};

const meta: Meta<typeof LoginScreenContent> = {
  title: 'Screens/LoginScreenContent',
  component: LoginScreenContent,
  decorators: [withMockLogin],
};
export default meta;
type Story = StoryObj<typeof LoginScreenContent>;
export const Default: Story = {};
