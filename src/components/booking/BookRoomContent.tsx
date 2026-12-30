import { useCallback, useState } from 'react';
import { Linking, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { BOOKING_URL } from '@/constants/links';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { parseBookingLink } from '@/services/bookingLink';
import { Card } from '../primitives/Card';
import { Screen } from '../primitives/Screen';
import { Text } from '../primitives/Text';
import { QrScanner } from '../scan/QrScanner';
import { StyledButton } from '../StyledButton';

export function BookRoomContent() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof parseBookingLink>>(null);
  const [invalid, setInvalid] = useState(false);
  const [openError, setOpenError] = useState<string | null>(null);

  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  useFocusEffect(useCallback(() => () => setScanning(false), []));

  const openLink = (url: string) => {
    setOpenError(null);
    void Linking.openURL(url).catch(() => setOpenError(t.booking.openError));
  };
  const scanAgain = () => {
    setResult(null);
    setInvalid(false);
    setScanning(true);
  };

  return (
    <Screen style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t.booking.title}</Text>
      <Card style={styles.card}>
        <Text>{t.booking.intro}</Text>
        <StyledButton label={t.booking.open} testID="booking-open-button" onPress={() => openLink(BOOKING_URL)} />
      </Card>
      {openError !== null && <Text color={colors.error}>{openError}</Text>}
      <Text style={styles.heading}>{t.booking.scanHeading}</Text>
      {!scanning && result === null && !invalid && (
        <StyledButton label={t.booking.scan} testID="booking-scan-button" onPress={scanAgain} />
      )}
      {scanning && (
        <QrScanner active={scanning} onCode={(raw) => {
          const parsed = parseBookingLink(raw);
          setScanning(false);
          setResult(parsed);
          setInvalid(parsed === null);
        }} />
      )}
      {invalid && (
        <Card style={styles.card}>
          <Text color={colors.error}>{t.booking.invalid}</Text>
          <StyledButton label={t.booking.scanAgain} testID="booking-scan-again-button" onPress={scanAgain} />
        </Card>
      )}
      {result !== null && (
        <Card style={styles.card}>
          <Text weight="bold">{result.room !== null ? t.booking.room(result.room) : t.booking.roomFound}</Text>
          <StyledButton label={t.booking.openRoom} testID="booking-scan-open-button" onPress={() => {
            const refreshed = parseBookingLink(result.url);
            if (refreshed !== null) {
              openLink(refreshed.url);
            } else {
              setOpenError(t.booking.rescanError);
            }
          }} />
          <StyledButton label={t.booking.scanAgain} testID="booking-scan-again-button" variant="secondary" onPress={scanAgain} />
        </Card>
      )}
    </Screen>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  screen: { backgroundColor: COLORS.screen },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 20, gap: 16 },
  title: { color: COLORS.text, fontSize: 28, lineHeight: 34, fontWeight: '700' },
  heading: { color: COLORS.text, fontSize: 20, lineHeight: 28, fontWeight: '700', marginTop: 8 },
  card: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 16, gap: 12 },
});
