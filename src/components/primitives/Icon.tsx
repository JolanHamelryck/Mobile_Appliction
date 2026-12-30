import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles } from '@/state/useAppearance';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface IconProps {
  name: IoniconsName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 24, color }: IconProps) {
  const styles = useThemedStyles(createStyles);
  return <Ionicons name={name} size={size} color={color} style={styles.base} />;
}

const createStyles = (_colors: Colors) => StyleSheet.create({
  base: {},
});
