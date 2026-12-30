import { Pressable, StyleSheet, View } from 'react-native';
import { useState } from 'react';
import type { Colors } from '@/constants/colors';
import {
  useColors,
  useThemedStyles,
  useTranslatedStop,
  useTranslation,
} from '@/state/useAppearance';
import { useTourStore } from '@/state/useTourStore';
import type { Stop } from '@/types/Stop';
import { FLOORS } from './floors';
import { Text } from '../primitives/Text';

interface CampusMapProps {
  stops: Stop[];
  visitedStopIds: string[];
  selectedStopId: string | null;
  onSelectStop: (stop: Stop) => void;
  onCalibrate?: (x: number, y: number) => void;
}

export function CampusMap({
  stops,
  visitedStopIds,
  selectedStopId,
  onSelectStop,
  onCalibrate,
}: CampusMapProps) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const selectedFloor = useTourStore((state) => state.selectedFloor);
  const Floor = FLOORS[selectedFloor] ?? FLOORS[0];
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const translateStop = useTranslatedStop();

  return (
    <View
      style={styles.canvas}
      onLayout={({ nativeEvent }) => setDimensions(nativeEvent.layout)}
    >
      {/* TODO: Add pinch-to-zoom and pan; the viewBox keeps the plan responsive for now. */}
      <Floor />
      {stops.map((stop) => {
        const visited = visitedStopIds.includes(stop.id);
        const selected = selectedStopId === stop.id;

        return (
          <Pressable
            key={stop.id}
            accessibilityRole="button"
            accessibilityLabel={`${translateStop(stop).title}, ${visited ? t.map.visited : t.map.notVisited}`}
            accessibilityState={{ selected }}
            testID={`map-pin-${stop.id}`}
            onPress={() => onSelectStop(stop)}
            style={[
              styles.pinHitArea,
              {
                left: `${(stop.mapX / 400) * 100}%`,
                top: `${(stop.mapY / 600) * 100}%`,
              },
            ]}
          >
            {selected && <View style={styles.selectedRing} />}
            <View
              style={[
                styles.pin,
                { backgroundColor: visited ? colors.primary : colors.grey },
              ]}
            >
              <Text style={styles.pinNumber}>{stop.order}</Text>
            </View>
          </Pressable>
        );
      })}
      {__DEV__ && onCalibrate && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.map.calibrate}
          testID="map-calibration-canvas"
          style={StyleSheet.absoluteFill}
          onPress={({ nativeEvent }) => {
            const event = nativeEvent as typeof nativeEvent & { offsetX?: number; offsetY?: number };
            const x = event.locationX ?? event.offsetX;
            const y = event.locationY ?? event.offsetY;
            if (dimensions.width > 0 && dimensions.height > 0 && x !== undefined && y !== undefined) {
              onCalibrate(
                Math.round(x / dimensions.width * 400),
                Math.round(y / dimensions.height * 600),
              );
            } else {
              console.warn('Unable to determine map calibration coordinates.');
            }
          }}
        />
      )}
    </View>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  canvas: {
    width: '100%',
    aspectRatio: 400 / 600,
    position: 'relative',
    overflow: 'hidden',
  },
  pinHitArea: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -22 }, { translateY: -22 }],
  },
  pin: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRing: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  pinNumber: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
