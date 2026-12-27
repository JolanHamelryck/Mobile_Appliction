import { Pressable, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '@/constants/colors';
import { Spinner } from './primitives/Spinner';
import { Text } from './primitives/Text';

interface StyledButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  isLoading?: boolean;
  testID?: string;
}

export function StyledButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  isLoading = false,
  testID,
}: StyledButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={[styles.base, styles[variant], isDisabled && styles.disabled]}
      testID={testID}
    >
      {isLoading ? (
        <Spinner
          size="small"
          color={
            isDisabled
              ? COLORS.grey
              : variant === 'primary'
                ? COLORS.white
                : COLORS.primary
          }
        />
      ) : (
        <Text
          weight="medium"
          color={
            isDisabled
              ? COLORS.grey
              : variant === 'primary'
                ? COLORS.white
                : COLORS.primary
          }
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: COLORS.primary },
  secondary: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  disabled: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
