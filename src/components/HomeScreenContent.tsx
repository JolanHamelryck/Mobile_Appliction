import { Image, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { useSettingsStore } from '@/state/useSettingsStore';
import {
  selectNextUnvisitedStop,
  selectTotalStops,
  selectVisitedCount,
  useTourStore,
} from '@/state/useTourStore';
import { Row } from './primitives/Row';
import { Screen } from './primitives/Screen';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { TourCompletedContent } from './tour/TourCompletedContent';
import { TourStopScreenContent } from './tour/TourStopScreenContent';

export function HomeScreenContent() {
  const currentStopId = useTourStore((state) => state.currentStopId);
  const isTourCompleted = useTourStore((state) => state.isTourCompleted);
  const hasHydrated = useTourStore((state) => state.hasHydrated);
  const nextUnvisitedStop = useTourStore(selectNextUnvisitedStop);
  const visitedCount = useTourStore(selectVisitedCount);
  const totalStops = useTourStore(selectTotalStops);
  const firstStop = useTourStore((state) => state.stops[0] ?? null);
  const setCurrentStop = useTourStore((state) => state.setCurrentStop);
  const language = useSettingsStore((state) => state.language);
  const setLanguage = useSettingsStore((state) => state.setLanguage);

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
        source={require('../../public/images/campus-welcome.png')}
        style={styles.heroImage}
        resizeMode="cover"
        accessibilityLabel="Students walking through the UCLL campus"
      />

      <Stack style={styles.intro}>
        <Text style={styles.eyebrow}>MEET YOUR CAMPUS</Text>
        <Text style={styles.title}>Welcome to UCLL</Text>
        <Text style={styles.description}>
          Find your favourite spots, get student tips and feel at home before day one.
        </Text>
      </Stack>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !hasHydrated }}
        disabled={!hasHydrated}
        testID="start-tour-button"
        onPress={startTour}
        style={styles.primaryButton}
      >
        <Text style={styles.primaryButtonText}>
          {visitedCount > 0 && visitedCount < totalStops ? 'Continue the tour' : 'Start the tour'}
        </Text>
        <Text style={styles.primaryArrow}>→</Text>
      </Pressable>

      <Link
        href="/map"
        accessibilityRole="link"
        testID="explore-freely-link"
        style={styles.secondaryButton}
      >
        <Text style={styles.secondaryButtonText}>Explore freely</Text>
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.white },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  header: {
    minHeight: 76,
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
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },
  heroImage: { width: '100%', aspectRatio: 371 / 322, borderRadius: 18 },
  intro: { marginTop: 24, marginBottom: 24 },
  eyebrow: { color: COLORS.primary, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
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
  secondaryButton: { alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  secondaryButtonText: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
});
