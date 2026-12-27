import { Pressable, type PressableProps } from 'react-native';

type LinkProps = PressableProps & { href: string };

export function Link({ children, ...props }: LinkProps) {
  return <Pressable {...props}>{children}</Pressable>;
}
