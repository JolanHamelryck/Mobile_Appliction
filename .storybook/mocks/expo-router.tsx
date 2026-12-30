import { Pressable, Text, View, type PressableProps } from 'react-native';

type LinkProps = PressableProps & { href: string };

export function Link({ children, ...props }: LinkProps) {
  return <Pressable {...props}>{children}</Pressable>;
}

// Stories use a no-op router instead of requiring Expo Router context.
export const router = { navigate: () => {}, replace: () => {}, push: () => {}, back: () => {}, dismissTo: () => {} };

export function useRouter() {
  return router;
}

function MockTabs({ children }: { children: React.ReactNode }) {
  return <View accessibilityRole="tablist">{children}</View>;
}

function MockTabScreen({ options }: { options?: { title?: string; href?: string | null } }) {
  if (options?.href === null) return null;
  return <Text accessibilityRole="tab">{options?.title}</Text>;
}

export const Tabs = Object.assign(MockTabs, { Screen: MockTabScreen });
