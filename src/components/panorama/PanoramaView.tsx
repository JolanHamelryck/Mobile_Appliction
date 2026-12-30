import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { buildPanoramaHtml } from '@/services/panoramaHtml';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Spinner } from '../primitives/Spinner';
import { Text } from '../primitives/Text';

interface PanoramaViewProps {
  imageUrl: string;
}

export function PanoramaView({ imageUrl }: PanoramaViewProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  // React Native's URL class has no `origin`.
  const baseUrl = imageUrl.match(/^https?:\/\/[^/]+/)?.[0];

  return (
    <View style={styles.frame} testID="panorama-view">
      <WebView
        originWhitelist={['*']}
        source={{ html: buildPanoramaHtml(imageUrl, colors.screen), baseUrl }}
        scrollEnabled={false}
        bounces={false}
        onMessage={(event) => setStatus(event.nativeEvent.data === 'ready' ? 'ready' : 'error')}
        onError={() => setStatus('error')}
        style={styles.web}
      />
      {status !== 'ready' && (
        <View style={styles.overlay}>
          {status === 'loading' ? (
            <Spinner size="large" color={colors.primary} />
          ) : (
            <Text style={styles.error}>{t.tour.panoramaError}</Text>
          )}
        </View>
      )}
    </View>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  frame: { flex: 1 },
  web: { flex: 1, backgroundColor: COLORS.screen },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: COLORS.screen,
  },
  error: { color: COLORS.text, textAlign: 'center' },
});
