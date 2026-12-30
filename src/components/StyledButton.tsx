import { Pressable, StyleSheet } from 'react-native';
import { RADIUS, SPACING, type Colors } from '@/constants/colors';
import { useColors, useThemedStyles } from '@/state/useAppearance';
import { Icon } from './primitives/Icon';
import { Spinner } from './primitives/Spinner';
import { Text } from './primitives/Text';

interface StyledButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  isLoading?: boolean;
  icon?: React.ComponentProps<typeof Icon>['name'];
  testID?: string;
}

export function StyledButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  isLoading = false,
  icon,
  testID,
}: StyledButtonProps) {
  const isDisabled = disabled || isLoading;
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const contentColor = isDisabled
    ? colors.grey
    : variant === 'primary'
      ? colors.white
      : colors.primaryText;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={isDisabled}
      style={[styles.base, icon && styles.withIcon, styles[variant], isDisabled && styles.disabled]}
      testID={testID}
    >
      {isLoading ? (
        <Spinner size="small" color={contentColor} />
      ) : (
        <>
          <Text weight="medium" color={contentColor}>
            {label}
          </Text>
          {icon && <Icon name={icon} size={20} color={contentColor} />}
        </>
      )}
    </Pressable>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withIcon: { flexDirection: 'row', gap: SPACING.xs },
  primary: { backgroundColor: COLORS.primary },
  secondary: {
    backgroundColor: COLORS.screen,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  disabled: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
