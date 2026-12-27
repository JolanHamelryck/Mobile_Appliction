// MOVED: tour feature, not map
import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { COLORS } from '@/constants/colors';
import { useTourStore } from '@/state/useTourStore';
import { Card } from '../primitives/Card';
import { Row } from '../primitives/Row';
import { Screen } from '../primitives/Screen';
import { Stack } from '../primitives/Stack';
import { Tag } from '../primitives/Tag';
import { Text } from '../primitives/Text';

export function TourStopScreenContent() {
  const stops = useTourStore((state) => state.stops);
  const currentStopId = useTourStore((state) => state.currentStopId);
  const markVisited = useTourStore((state) => state.markVisited);
  const setCurrentStop = useTourStore((state) => state.setCurrentStop);
  const exitTour = useTourStore((state) => state.exitTour);
  const finishTour = useTourStore((state) => state.finishTour);

  const currentIndex = stops.findIndex((stop) => stop.id === currentStopId);
  const currentStop = currentIndex >= 0 ? stops[currentIndex] : null;

  if (!currentStop) {
    return null;
  }

  const previousStop = stops[currentIndex - 1];
  const nextStop = stops[currentIndex + 1];
  const progress = Math.round((currentStop.order / stops.length) * 100);

  const goBack = () => {
    if (previousStop) {
      setCurrentStop(previousStop.id);
      return;
    }

    exitTour();
  };

  const goNext = () => {
    markVisited(currentStop.id);
    if (nextStop) {
      setCurrentStop(nextStop.id);
      return;
    }

    finishTour();
  };

  return (
    <Screen
      padding="none"
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Row style={styles.header} justify="space-between">
        <Stack>
          <Text style={styles.eyebrow}>UCLL VIRTUAL TOUR</Text>
          <Text style={styles.title}>Campus tour</Text>
        </Stack>
        <Card style={styles.mapIcon}>
          <Ionicons name="map-outline" size={22} color={COLORS.text} />
        </Card>
      </Row>

      <Image
        source={
          currentStop.imageUrl
            ? { uri: currentStop.imageUrl }
            : require('../../../public/images/library.png')
        }
        style={styles.heroImage}
        resizeMode="cover"
        accessibilityLabel={currentStop.title}
      />

      <Stack style={styles.body}>
        <Row style={styles.titleRow} justify="space-between">
          <Text style={styles.stopTitle}>{currentStop.title}</Text>
          <Tag style={styles.category}>
            <Ionicons name="book-outline" size={14} color={COLORS.primary} />
            <Text style={styles.categoryText}>{currentStop.category}</Text>
          </Tag>
        </Row>
        <Text style={styles.description}>{currentStop.description}</Text>

        <Card style={styles.tipCard}>
          <Card style={styles.tipIcon}>
            <Ionicons name="bulb-outline" size={21} color={COLORS.primary} />
          </Card>
          <Stack style={styles.tipCopy}>
            <Text style={styles.tipTitle}>Tip from a student</Text>
            <Text style={styles.tipText}>“{currentStop.studentTip}”</Text>
          </Stack>
        </Card>

        <Row style={styles.progressHeading} justify="space-between">
          <Text style={styles.progressTitle}>
            Stop {currentStop.order} of {stops.length}
          </Text>
          <Text style={styles.progressPercent}>{progress}%</Text>
        </Row>
        <View
          style={styles.progressTrack}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: stops.length, now: currentStop.order }}
        >
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <Row style={styles.actions} align="stretch">
          <Pressable
            accessibilityRole="button"
            testID="tour-back-button"
            onPress={goBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            testID={nextStop ? 'tour-next-button' : 'tour-finish-button'}
            onPress={goNext}
            style={({ pressed }) => [styles.nextButton, pressed && styles.pressed]}
          >
            <Text style={styles.nextButtonText}>{nextStop ? 'Next' : 'Finish'}</Text>
            <Ionicons name="arrow-forward" size={17} color={COLORS.white} />
          </Pressable>
        </Row>
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.white },
  content: { paddingBottom: 24 },
  header: {
    minHeight: 82,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  eyebrow: { color: COLORS.primary, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  title: { color: COLORS.text, fontSize: 25, lineHeight: 30, fontWeight: '700', marginTop: 3 },
  mapIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  heroImage: { width: '100%', aspectRatio: 422 / 284 },
  body: { paddingHorizontal: 20, paddingTop: 19 },
  titleRow: { flexWrap: 'wrap' },
  stopTitle: { color: COLORS.text, fontSize: 31, lineHeight: 38, fontWeight: '700' },
  category: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
  },
  categoryText: { color: COLORS.primary, fontSize: 11, fontWeight: '600', marginLeft: 5 },
  description: { color: COLORS.textMuted, fontSize: 14, lineHeight: 22, marginTop: 13 },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    marginTop: 18,
    borderRadius: 17,
    backgroundColor: COLORS.background,
  },
  tipIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    marginRight: 12,
  },
  tipCopy: { flex: 1 },
  tipTitle: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  tipText: { color: COLORS.textMuted, fontSize: 12, lineHeight: 18, marginTop: 4 },
  progressHeading: {
    flexDirection: 'row',
    marginTop: 23,
    marginBottom: 9,
  },
  progressTitle: { color: COLORS.text, fontSize: 12, fontWeight: '600' },
  progressPercent: { color: COLORS.grey, fontSize: 12 },
  progressTrack: { height: 6, overflow: 'hidden', borderRadius: 4, backgroundColor: COLORS.border },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: COLORS.primary },
  actions: { flexDirection: 'row', gap: 12, marginTop: 22 },
  backButton: {
    flex: 1,
    minHeight: 50,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  nextButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  nextButtonText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.8 },
});
