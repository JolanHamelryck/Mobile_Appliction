import { useState } from 'react';
import { Modal, Pressable, SafeAreaView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PANORAMA_URLS } from '@/constants/links';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Row } from '../primitives/Row';
import { Text } from '../primitives/Text';
import { PanoramaView } from './PanoramaView';

interface PanoramaButtonProps {
  stopId: string;
  title: string;
}

// Renders nothing for stops without a 360° photo. Sits on top of the stop photo.
export function PanoramaButton({ stopId, title }: PanoramaButtonProps) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const imageUrl = PANORAMA_URLS[stopId];

  if (!imageUrl) return null;

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.tour.openPanorama}
        testID={`panorama-open-${stopId}`}
        onPress={() => setOpen(true)}
        style={styles.badge}
      >
        <Ionicons name="sync-outline" size={16} color={colors.text} />
        <Text style={styles.badgeText}>360°</Text>
      </Pressable>
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <SafeAreaView style={styles.viewer}>
          <Row style={styles.header} justify="space-between">
            <Text style={styles.title}>
              {stopId === 'find-your-study-spot' ? t.tour.coffeeLoungePanorama : title}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.tour.closePanorama}
              testID="panorama-close-button"
              onPress={() => setOpen(false)}
              style={styles.close}
            >
              <Ionicons name="close" size={22} color={colors.text} />
            </Pressable>
          </Row>
          <PanoramaView imageUrl={imageUrl} />
          <Text style={styles.hint}>{t.tour.panoramaHint}</Text>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.screen,
  },
  badgeText: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  viewer: { flex: 1, backgroundColor: COLORS.screen },
  header: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12 },
  title: { flex: 1, color: COLORS.text, fontSize: 18, lineHeight: 24, fontWeight: '700' },
  close: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  hint: { color: COLORS.textMuted, textAlign: 'center', padding: 12, fontSize: 12 },
});
