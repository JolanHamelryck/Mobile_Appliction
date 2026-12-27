import { StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '@/constants/colors';
import { useTourStore, selectTotalStops, selectVisitedCount } from '@/state/useTourStore';
import { StyledButton } from '../StyledButton';
import { Card } from '../primitives/Card';
import { Screen } from '../primitives/Screen';
import { Stack } from '../primitives/Stack';
import { Text } from '../primitives/Text';

export function TourCompletedContent() {
  const visitedCount = useTourStore(selectVisitedCount);
  const totalStops = useTourStore(selectTotalStops);
  const resetProgress = useTourStore((state) => state.resetProgress);

  return (
    <Screen
      testID="tour-completed"
      padding="none"
      scrollable={false}
      style={styles.screen}
    >
      <Stack flex={1} justify="center" style={styles.content}>
        <Card style={styles.celebrationIcon}>
          <Ionicons name="checkmark-circle" size={38} color={COLORS.success} />
        </Card>
        <Text align="center" style={styles.title}>Tour complete!</Text>
        <Text align="center" style={styles.description}>
          Congratulations! You have explored Campus Proximus.
        </Text>
        <Card style={styles.progressCard}>
          <Text align="center" style={styles.progressText}>
            {visitedCount} of {totalStops} stops visited
          </Text>
        </Card>
        <Link
          href="/profile"
          accessibilityRole="link"
          testID="tour-completed-profile-button"
          style={styles.profileButton}
        >
          <Text align="center" style={styles.profileButtonText}>View your profile</Text>
        </Link>
        <StyledButton
          label="Start again"
          variant="secondary"
          onPress={resetProgress}
          testID="tour-completed-restart-button"
        />
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: COLORS.white },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xl,
    gap: SPACING.md,
  },
  celebrationIcon: {
    width: 76,
    height: 76,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.successBackground,
  },
  title: { color: COLORS.text, fontSize: 28, lineHeight: 34, fontWeight: '700' },
  description: { color: COLORS.textMuted, fontSize: 15, lineHeight: 23 },
  progressCard: {
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.surface,
  },
  progressText: { color: COLORS.text, fontSize: 16, fontWeight: '600' },
  profileButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.button,
    backgroundColor: COLORS.primary,
  },
  profileButtonText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
});
