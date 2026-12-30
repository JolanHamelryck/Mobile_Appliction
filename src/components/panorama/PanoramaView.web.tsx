import { useRef, useState } from 'react';
import { Image, PanResponder, StyleSheet, View } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Text } from '../primitives/Text';

interface PanoramaViewProps {
  imageUrl: string;
}

// Browser preview only: the photo's server blocks WebGL from other sites, so drag it as a flat strip.
export function PanoramaView({ imageUrl }: PanoramaViewProps) {
  const [offset, setOffset] = useState(0);
  const [height, setHeight] = useState(0);
  const [failed, setFailed] = useState(false);
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const start = useRef(0);
  const current = useRef(0);
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { start.current = current.current; },
      onPanResponderMove: (_, gesture) => {
        current.current = start.current + gesture.dx;
        setOffset(current.current);
      },
    }),
  ).current;

  const width = height * 2;
  const shift = width ? ((offset % width) - width) % width : 0;

  return (
    <View
      testID="panorama-view"
      style={styles.frame}
      onLayout={(event) => setHeight(event.nativeEvent.layout.height)}
      {...responder.panHandlers}
    >
      {failed ? (
        <Text style={styles.error}>{t.tour.panoramaError}</Text>
      ) : (
        [0, 1, 2].map((copy) => (
          <Image
            key={copy}
            source={{ uri: imageUrl }}
            onError={() => setFailed(true)}
            style={[styles.photo, { width, height, left: shift + copy * width }]}
          />
        ))
      )}
    </View>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  frame: { flex: 1, overflow: 'hidden', backgroundColor: COLORS.screen },
  photo: { position: 'absolute', top: 0 },
  error: { color: COLORS.text, textAlign: 'center', margin: 24 },
});
