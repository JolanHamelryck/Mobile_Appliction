import { Image, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useT } from '@/i18n';
import { getWelcomeImageSource } from '@/services/stopImage';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { useSettingsStore } from '@/state/useSettingsStore';
import {
  selectNextUnvisitedStop,
  selectTotalStops,
  selectVisitedCount,
  useTourStore,
} from '@/state/useTourStore';
import { StyledButton } from './StyledButton';
import { EmptyState } from './primitives/EmptyState';
import { Row } from './primitives/Row';
import { Screen } from './primitives/Screen';
import { Spinner } from './primitives/Spinner';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { TourCompletedContent } from './tour/TourCompletedContent';
import { TourStopScreenContent } from './tour/TourStopScreenContent';

export function HomeScreenContent() {
  const currentStopId = useTourStore((state) => state.currentStopId);
  const isTourCompleted = useTourStore((state) => state.isTourCompleted);
  const isLoadingStops = useTourStore((state) => state.isLoadingStops);
  const stopsError = useTourStore((state) => state.stopsError);
  const stops = useTourStore((state) => state.stops);
  const loadStops = useTourStore((state) => state.loadStops);
  const nextUnvisitedStop = useTourStore(selectNextUnvisitedStop);
  const visitedCount = useTourStore(selectVisitedCount);
  const totalStops = useTourStore(selectTotalStops);
  const firstStop = useTourStore((state) => state.stops[0] ?? null);
  const setCurrentStop = useTourStore((state) => state.setCurrentStop);
  const language = useSettingsStore((state) => state.language);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const translate = useT();

  if (isLoadingStops) {
    return (
      <Screen padding="none" style={styles.scroll}>
        <Stack flex={1} align="center" justify="center">
          <Spinner size="large" color={colors.primary} />
        </Stack>
      </Screen>
    );
  }

  if (stopsError !== null && stops.length === 0) {
    return (
      <Screen padding="none" style={styles.scroll}>
        <Stack flex={1} align="center" justify="center">
          <EmptyState
            title={t.home.loadError}
            description={stopsError}
            action={
              <StyledButton
                label={t.home.retry}
                testID="stops-retry-button"
                onPress={() => {
                  void loadStops(true);
                }}
              />
            }
          />
        </Stack>
      </Screen>
    );
  }

  if (isTourCompleted) {
    return <TourCompletedContent />;
  }

  if (currentStopId !== null) {
    return <TourStopScreenContent />;
  }

  const startTour = () => {
    const startStop = nextUnvisitedStop ?? firstStop;
    if (startStop) {
      setCurrentStop(startStop.id);
    }
  };

  return (
    <Screen
      padding="none"
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Row style={styles.header}>
        <Row style={styles.brand}>
          <Text style={styles.brandName}>UCLL</Text>
          <Text style={styles.brandDescription}>VIRTUAL{"\n"}TOUR</Text>
        </Row>
        <Row style={styles.languagePicker}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Nederlands"
            accessibilityState={{ selected: language === 'nl' }}
            testID="home-language-nl"
            onPress={() => setLanguage('nl')}
          >
            <Text style={language === 'nl' ? styles.languageActive : styles.languageInactive}>
              NL
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="English"
            accessibilityState={{ selected: language === 'en' }}
            testID="home-language-en"
            onPress={() => setLanguage('en')}
          >
            <Text style={language === 'en' ? styles.languageActive : styles.languageInactive}>
              EN
            </Text>
          </Pressable>
        </Row>
      </Row>

      <Image
        source={getWelcomeImageSource()}
        style={styles.heroImage}
        resizeMode="cover"
        accessibilityLabel={t.home.heroLabel}
      />

      <Stack style={styles.intro}>
        <Text style={styles.eyebrow}>{t.home.eyebrow}</Text>
        <Text style={styles.title}>{translate('home.title')}</Text>
        <Text style={styles.description}>{t.home.description}</Text>
      </Stack>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={visitedCount > 0 && visitedCount < totalStops ? t.home.resume : t.home.start}
        testID="start-tour-button"
        onPress={startTour}
        style={styles.primaryButton}
      >
        <Text style={styles.primaryButtonText}>
          {visitedCount > 0 && visitedCount < totalStops ? t.home.resume : t.home.start}
        </Text>
        <Text style={styles.primaryArrow}>→</Text>
      </Pressable>

      <Link
        href="/map"
        accessibilityRole="link"
        accessibilityLabel={t.home.explore}
        testID="explore-freely-link"
        style={styles.secondaryButton}
      >
        <Text style={styles.secondaryButtonText}>{t.home.explore}</Text>
      </Link>
      <Link href="/book" accessibilityRole="button" accessibilityLabel={t.home.book} testID="book-open-button" style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>{t.home.book}</Text>
      </Link>
    </Screen>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.screen },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 12,
  },
  header: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  brand: { alignItems: 'center' },
  brandName: { color: COLORS.primary, fontSize: 28, lineHeight: 34, fontWeight: '900' },
  brandDescription: {
    color: COLORS.text,
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '700',
    marginLeft: 10,
  },
  languagePicker: {
    alignItems: 'center',
    padding: 4,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },
  languageInactive: {
    color: COLORS.grey,
    fontSize: 12,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  languageActive: {
    color: COLORS.primaryText,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: COLORS.raised,
  },
  heroImage: { width: '100%', height: 'auto', aspectRatio: 371 / 322, borderRadius: 18 },
  intro: { marginTop: 20, marginBottom: 20 },
  eyebrow: { color: COLORS.primaryText, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  title: { color: COLORS.text, fontSize: 32, lineHeight: 38, fontWeight: '700', marginTop: 10 },
  description: { color: COLORS.textMuted, fontSize: 15, lineHeight: 23, marginTop: 10 },
  primaryButton: {
    minHeight: 54,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  primaryArrow: { color: COLORS.white, fontSize: 22, marginLeft: 10, lineHeight: 25 },
  secondaryButton: { alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 12 },
  secondaryButtonText: { color: COLORS.primaryText, fontSize: 14, fontWeight: '700' },
});
