import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslatedStop, useTranslation } from '@/state/useAppearance';
import { useTourStore } from '@/state/useTourStore';
import { Card } from '../primitives/Card';
import { EmptyState } from '../primitives/EmptyState';
import { Row } from '../primitives/Row';
import { Screen } from '../primitives/Screen';
import { Text } from '../primitives/Text';
import { ProfileSubPageHeader } from './ProfileSubPageHeader';

export function FavouritesScreenContent() {
  const stops = useTourStore((state) => state.stops);
  const favouriteStopIds = useTourStore((state) => state.favouriteStopIds);
  const toggleFavourite = useTourStore((state) => state.toggleFavourite);
  const setCurrentStop = useTourStore((state) => state.setCurrentStop);
  const translateStop = useTranslatedStop();
  const t = useTranslation();
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const router = useRouter();
  const favourites = stops.filter((stop) => favouriteStopIds.includes(stop.id));

  return (
    <Screen style={styles.screen} contentContainerStyle={styles.content}>
      <ProfileSubPageHeader title={t.profile.favourites} backTestID="favourites-back-button" />
      {favourites.length === 0 ? (
        <EmptyState title={t.profile.favourites} description={t.profile.noFavourites} />
      ) : favourites.map((stop) => {
        const translated = translateStop(stop);
        return (
          <Card key={stop.id} style={styles.card}>
            <Row>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={translated.title}
                testID={`profile-favourite-${stop.id}`}
                style={styles.stop}
                onPress={() => {
                  setCurrentStop(stop.id);
                  router.navigate('/');
                }}
              >
                <Text weight="bold">{translated.title}</Text>
                <Text>{translated.category}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t.tour.removeFavourite}
                accessibilityState={{ selected: true }}
                testID={`favourite-toggle-${stop.id}`}
                onPress={() => toggleFavourite(stop.id)}
                style={styles.heart}
              >
                <Ionicons name="heart" size={24} color={colors.primary} />
              </Pressable>
            </Row>
          </Card>
        );
      })}
    </Screen>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  screen: { backgroundColor: colors.screen },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', gap: 18, padding: 20 },
  card: { padding: 16, backgroundColor: colors.surface, borderRadius: 16 },
  stop: { flex: 1, minHeight: 48, justifyContent: 'center' },
  heart: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
