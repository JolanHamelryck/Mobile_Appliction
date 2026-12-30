import { useEffect, useRef, useState } from 'react';
import { AppState, Linking, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Card } from '../primitives/Card';
import { Spinner } from '../primitives/Spinner';
import { Stack } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { StyledButton } from '../StyledButton';

interface QrScannerProps {
  onCode: (raw: string) => void;
  active: boolean;
}

export function QrScanner({ onCode, active }: QrScannerProps) {
  const [permission, requestPermission, getPermission] = useCameraPermissions({ get: false });
  const [error, setError] = useState<string | null>(null);
  const [cameraKey, setCameraKey] = useState(0);
  const scanned = useRef(false);
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  useEffect(() => {
    if (!active) {
      scanned.current = false;
      return;
    }
    void getPermission().catch(() => setError(t.scanner.checkError));
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void getPermission().catch(() => setError(t.scanner.checkError));
      }
    });
    return () => subscription.remove();
  }, [active, getPermission, t]);

  const openSettings = () => {
    if (typeof Linking.openSettings !== 'function') {
      setError(t.scanner.settingsError);
      return;
    }
    void Linking.openSettings().catch(() => setError(t.scanner.settingsError));
  };

  if (!active) return null;

  if (error !== null) {
    return (
      <Card style={styles.card}>
        <Text color={colors.error}>{error}</Text>
        <StyledButton
          label={t.scanner.retry}
          testID="scanner-retry-button"
          onPress={() => {
            setError(null);
            setCameraKey((key) => key + 1);
            void getPermission().catch(() => setError(t.scanner.checkError));
          }}
        />
      </Card>
    );
  }

  if (permission === null) {
    return <Stack align="center" style={styles.card}><Spinner /><Text>{t.scanner.checking}</Text></Stack>;
  }

  if (!permission.granted) {
    const undetermined = permission.status === 'undetermined';
    return (
      <Card style={styles.card}>
        <Text>
          {undetermined ? t.scanner.explain : t.scanner.denied}
        </Text>
        <StyledButton
          label={undetermined ? t.scanner.allow : t.scanner.openSettings}
          testID={undetermined ? 'scanner-allow-button' : 'scanner-settings-button'}
          onPress={undetermined
            ? () => { void requestPermission().catch(() => setError(t.scanner.requestError)); }
            : openSettings}
        />
      </Card>
    );
  }

  return (
    <CameraView
      key={cameraKey}
      style={styles.camera}
      testID="scanner-camera"
      barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      onMountError={() => setError(t.scanner.startError)}
      onBarcodeScanned={({ data }) => {
        if (scanned.current) return;
        scanned.current = true;
        onCode(data);
      }}
    />
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 16, gap: 12 },
  camera: { width: '100%', height: 300, borderRadius: 16, overflow: 'hidden' },
});
