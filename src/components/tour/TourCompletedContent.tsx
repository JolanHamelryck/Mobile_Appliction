import { useState } from 'react';
import { Linking, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { RADIUS, SPACING, type Colors } from '@/constants/colors';
import { UCLL_APP_URLS } from '@/constants/links';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { useTourStore, selectTotalStops, selectVisitedCount } from '@/state/useTourStore';
import { StyledButton } from '../StyledButton';
import { Card } from '../primitives/Card';
import { Screen } from '../primitives/Screen';
import { Stack } from '../primitives/Stack';
import { Text } from '../primitives/Text';

export function TourCompletedContent() {
  const [downloadError, setDownloadError] = useState(false);
  const visitedCount = useTourStore(selectVisitedCount);
  const totalStops = useTourStore(selectTotalStops);
  const resetProgress = useTourStore((state) => state.resetProgress);
  const router = useRouter();
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  const openUcllApp = () => {
    setDownloadError(false);
    const url = Platform.OS === 'ios'
      ? UCLL_APP_URLS.ios
      : Platform.OS === 'android'
        ? UCLL_APP_URLS.android
        : UCLL_APP_URLS.web;
    void Linking.openURL(url).catch(() => setDownloadError(true));
  };

  return (
    <Screen
      testID="tour-completed"
      padding="none"
      style={styles.screen}
    >
      <Stack flex={1} justify="center" style={styles.content}>
        <Card style={styles.celebrationIcon}>
          <Ionicons name="checkmark-circle" size={38} color={colors.success} />
        </Card>
        <Text align="center" style={styles.title}>{t.tour.completeTitle}</Text>
        <Text align="center" style={styles.description}>{t.tour.completeText}</Text>
        <StyledButton
          label={t.tour.downloadUcll}
          icon="download-outline"
          onPress={openUcllApp}
          testID="tour-completed-download-button"
        />
        {downloadError && <Text align="center" color={colors.error}>{t.tour.downloadUcllError}</Text>}
        <Card style={styles.progressCard}>
          <Text align="center" style={styles.progressText}>
            {t.tour.visited(visitedCount, totalStops)}
          </Text>
        </Card>
        <StyledButton
          label={t.tour.viewProfile}
          onPress={() => router.navigate('/profile')}
          testID="tour-completed-profile-button"
        />
        <StyledButton
          label={t.tour.restart}
          variant="secondary"
          onPress={resetProgress}
          testID="tour-completed-restart-button"
        />
      </Stack>
    </Screen>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  screen: { backgroundColor: COLORS.screen },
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
});
