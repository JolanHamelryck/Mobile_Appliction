import { Pressable, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles, useTranslation } from '@/state/useAppearance';
import { useTourStore } from '@/state/useTourStore';
import { FLOORS } from './floors';
import { Row } from '../primitives/Row';
import { Text } from '../primitives/Text';

export function FloorSelector() {
  const selectedFloor = useTourStore((state) => state.selectedFloor);
  const setFloor = useTourStore((state) => state.setFloor);
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const floors = Object.keys(FLOORS).map(Number).sort((a, b) => a - b);

  return (
    <Row style={styles.segmentedControl}>
      {floors.map((floor) => {
        const selected = selectedFloor === floor;

        return (
          <Pressable
            key={floor}
            accessibilityRole="button"
            accessibilityLabel={`${t.map.floor} ${floor === 0 ? t.map.groundFloor : floor}`}
            accessibilityState={{ selected }}
            testID={`floor-selector-${floor}`}
            onPress={() => setFloor(floor)}
            style={[styles.segment, selected && styles.selectedSegment]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {floor === 0 ? 'G' : floor}
            </Text>
          </Pressable>
        );
      })}
    </Row>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  segmentedControl: {
    alignSelf: 'center',
    padding: 4,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
  },
  segment: {
    minWidth: 52,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  selectedSegment: { backgroundColor: COLORS.raised },
  label: { color: COLORS.grey, fontSize: 14, fontWeight: '600' },
  selectedLabel: { color: COLORS.primaryText },
});
