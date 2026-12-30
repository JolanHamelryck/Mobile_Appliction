import { Screen } from "../primitives/Screen";
import { Stack } from "../primitives/Stack";
import { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Colors } from "@/constants/colors";
import { useColors, useThemedStyles, useTranslatedStop, useTranslation } from "@/state/useAppearance";
import { Badge } from "../primitives/Badge";
import { Card } from "../primitives/Card";
import { EmptyState } from "../primitives/EmptyState";
import { Row } from "../primitives/Row";
import { Spinner } from "../primitives/Spinner";
import { Text } from "../primitives/Text";
import { useTourStore } from "@/state/useTourStore";
import { StyledButton } from "../StyledButton";
import { CampusMap } from "./CampusMap";
import { FloorSelector } from "./FloorSelector";
import { StopBottomSheet } from "./StopBottomSheet";
import { Link } from "expo-router";

export function MapScreenContent() {
  const scrollViewRef = useRef<ScrollView>(null);
  const stops = useTourStore((state) => state.stops);
  const selectedFloor = useTourStore((state) => state.selectedFloor);
  const visitedStopIds = useTourStore((state) => state.visitedStopIds);
  const isLoadingStops = useTourStore((state) => state.isLoadingStops);
  const stopsError = useTourStore((state) => state.stopsError);
  const loadStops = useTourStore((state) => state.loadStops);
  const selectedMapStopId = useTourStore((state) => state.selectedMapStopId);
  const setSelectedMapStopId = useTourStore((state) => state.setSelectedMapStopId);
  const setFloor = useTourStore((state) => state.setFloor);
  const [calibrating, setCalibrating] = useState(false);
  const [coordinates, setCoordinates] = useState<{ x: number; y: number } | null>(null);
  const stopsForFloor = stops.filter((stop) => stop.floor === selectedFloor);
  const selectedStop =
    stopsForFloor.find((stop) => stop.id === selectedMapStopId) ?? null;
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const translateStop = useTranslatedStop();

  if (isLoadingStops) {
    return (
      <Screen padding="none" scrollable={false} style={styles.screen}>
        <Stack flex={1} align="center" justify="center">
          <Spinner size="large" color={colors.primary} />
        </Stack>
      </Screen>
    );
  }

  if (stopsError !== null && stops.length === 0) {
    return (
      <Screen padding="none" scrollable={false} style={styles.screen}>
        <Stack flex={1} align="center" justify="center">
          <EmptyState
            title={t.map.loadError}
            description={stopsError}
            action={
              <StyledButton
                label={t.home.retry}
                testID="stops-retry-button"
                onPress={() => {
                  void loadStops(true);
                }}
              />
            }
          />
        </Stack>
      </Screen>
    );
  }

  return (
    <Screen padding="none" style={styles.screen} scrollViewRef={scrollViewRef}>
      <Stack style={styles.layout}>
        <Row style={styles.heading}>
          <Stack>
            <Text style={styles.eyebrow}>{t.map.eyebrow}</Text>
            <Text style={styles.title}>{t.map.title}</Text>
          </Stack>
          <Link href="/book" accessibilityRole="button" accessibilityLabel={t.home.book} testID="map-book-open-button" style={styles.bookButton}>
            <Ionicons name="calendar-outline" size={22} color={colors.text} />
          </Link>
        </Row>
        <FloorSelector />
        {__DEV__ && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.map.calibrate}
            accessibilityState={{ selected: calibrating }}
            testID="map-calibration-toggle"
            onPress={() => setCalibrating(!calibrating)}
            style={styles.calibration}
          >
            <Text>{t.map.calibrate}{calibrating ? ' ✓' : ''}</Text>
          </Pressable>
        )}
        {__DEV__ && calibrating && coordinates && <Text>{t.map.coordinates(coordinates.x, coordinates.y)}</Text>}
        <Stack style={styles.mapArea}>
          {stopsForFloor.length === 0 ? (
            <EmptyState
              title={t.map.emptyTitle}
              description={t.map.emptyText}
            />
          ) : (
            <CampusMap
              stops={stopsForFloor}
              visitedStopIds={visitedStopIds}
              selectedStopId={selectedMapStopId}
              onSelectStop={(stop) => setSelectedMapStopId(stop.id)}
              onCalibrate={calibrating ? (x, y) => setCoordinates({ x, y }) : undefined}
            />
          )}
          {selectedStop !== null && (
            <StopBottomSheet
              stop={selectedStop}
              onClose={() => setSelectedMapStopId(null)}
            />
          )}
        </Stack>
        <Text style={styles.caption}>{t.map.caption}</Text>
        <Text style={styles.listTitle}>{t.map.stops}</Text>
        {stops.map((stop) => (
          <Card key={stop.id} style={styles.stopCard}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={translateStop(stop).title}
              testID={`map-stop-list-${stop.id}`}
              onPress={() => {
                setFloor(stop.floor);
                setSelectedMapStopId(stop.id);
                scrollViewRef.current?.scrollTo({ y: 0, animated: true });
              }}
              style={styles.stopRow}
            >
              <Stack flex={1}>
                <Text weight="bold">{translateStop(stop).title}</Text>
                <Text>{t.map.floor} {stop.floor === 0 ? 'G' : stop.floor}</Text>
              </Stack>
              {visitedStopIds.includes(stop.id) && <Badge label={t.map.visited} variant="success" />}
              <Ionicons name="chevron-forward" size={18} color={colors.grey} />
            </Pressable>
          </Card>
        ))}
      </Stack>
    </Screen>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  screen: { backgroundColor: COLORS.screen },
  layout: { position: "relative", padding: 16, paddingBottom: 32, gap: 10 },
  heading: { marginBottom: 12, justifyContent: "space-between", alignItems: "center", zIndex: 1 },
  title: { color: COLORS.text, fontSize: 24, lineHeight: 30, fontWeight: "700" },
  eyebrow: { color: COLORS.primaryText, fontSize: 10, fontWeight: "700" },
  bookButton: { padding: 10, borderRadius: 14, backgroundColor: COLORS.surface },
  mapArea: { width: "100%", maxWidth: 360, alignSelf: "center", position: "relative" },
  caption: { color: COLORS.textMuted, fontSize: 12, textAlign: "center" },
  listTitle: { color: COLORS.text, fontSize: 20, fontWeight: "700", marginTop: 10 },
  stopCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 12 },
  stopRow: { minHeight: 48, flexDirection: "row", alignItems: "center", gap: 10 },
  calibration: { alignSelf: "center", padding: 8, borderRadius: 12, backgroundColor: COLORS.surface },
});
