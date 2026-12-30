import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { RADIUS, SPACING, type Colors } from '@/constants/colors';
import {
  useColors,
  useThemedStyles,
  useTranslatedStop,
  useTranslation,
} from '@/state/useAppearance';
import { getStopImageSource } from '@/services/stopImage';
import { useTourStore } from '@/state/useTourStore';
import type { Stop } from '@/types/Stop';
import { PanoramaButton } from '../panorama/PanoramaButton';
import { StyledButton } from '../StyledButton';
import { Card } from '../primitives/Card';
import { Row } from '../primitives/Row';
import { Stack } from '../primitives/Stack';
import { Tag } from '../primitives/Tag';
import { Text } from '../primitives/Text';

interface StopBottomSheetProps {
  stop: Stop;
  onClose: () => void;
}

export function StopBottomSheet({ stop: sourceStop, onClose }: StopBottomSheetProps) {
  const router = useRouter();
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const stop = useTranslatedStop()(sourceStop);
  const isFavourite = useTourStore((state) => state.favouriteStopIds.includes(sourceStop.id));
  const toggleFavourite = useTourStore((state) => state.toggleFavourite);
  const setCurrentStop = useTourStore((state) => state.setCurrentStop);
  const floorLabel = stop.floor === 0 ? 'G' : stop.floor;
  const imageSource = getStopImageSource(stop.imageUrl);

  const visitStop = () => {
    setCurrentStop(stop.id);
    router.navigate('/');
  };

  return (
    <Card style={styles.sheet}>
      {imageSource ? (
        <View>
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={stop.title}
          />
          <PanoramaButton stopId={stop.id} title={stop.title} />
        </View>
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]} testID="map-image-placeholder">
          <Ionicons name="image-outline" size={32} color={colors.grey} />
        </View>
      )}
      <Row style={styles.titleRow} justify="space-between">
        <Stack flex={1} style={styles.titleCopy}>
          <Text style={styles.title}>{stop.title}</Text>
          <Text style={styles.location}>
            {stop.building} · {t.map.floor} {floorLabel}
          </Text>
        </Stack>
        <View testID="map-favourite-button">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isFavourite ? t.tour.removeFavourite : t.tour.addFavourite}
            accessibilityState={{ selected: isFavourite }}
            testID={`favourite-toggle-${stop.id}`}
            onPress={() => toggleFavourite(stop.id)}
            style={[styles.closeButton, styles.favouriteButton]}
          >
            <Ionicons
              name={isFavourite ? 'heart' : 'heart-outline'}
              size={21}
              color={isFavourite ? colors.primary : colors.text}
            />
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.map.close}
          testID="map-stop-sheet-close-button"
          onPress={onClose}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={21} color={colors.text} />
        </Pressable>
      </Row>
      <Row style={styles.actions} justify="space-between">
        <Tag label={stop.category} style={styles.category} />
        <StyledButton
          label={t.map.visit}
          onPress={visitStop}
          testID="map-visit-stop-button"
        />
      </Row>
    </Card>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: SPACING.sm,
    zIndex: 2,
    elevation: 8,
    padding: SPACING.sm,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.screen,
  },
  favouriteButton: { marginRight: SPACING.xs },
  image: {
    width: '100%',
    height: 104,
    borderRadius: RADIUS.button,
    marginBottom: SPACING.xs,
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  titleRow: { alignItems: 'center' },
  titleCopy: { marginRight: SPACING.xs },
  title: { color: COLORS.text, fontSize: 18, lineHeight: 22, fontWeight: '700' },
  location: { color: COLORS.textMuted, fontSize: 12, lineHeight: 16, marginTop: 3 },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.button,
    backgroundColor: COLORS.surface,
  },
  actions: { alignItems: 'center', marginTop: SPACING.xs },
  category: { backgroundColor: COLORS.primaryLight, paddingHorizontal: SPACING.sm },
});
