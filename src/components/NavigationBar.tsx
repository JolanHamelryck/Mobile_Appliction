import type { Colors } from "@/constants/colors";
import { useColors, useThemedStyles, useTranslation } from "@/state/useAppearance";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, type ColorValue } from "react-native";

type IconName = keyof typeof Ionicons.glyphMap;

function tabIcon(active: IconName, inactive: IconName) {
  return ({ color, size, focused }: { color: ColorValue; size: number; focused: boolean }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color as string} />
  );
}

export function NavigationBar() {
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: styles.scene,
        tabBarActiveTintColor: colors.primaryText,
        tabBarInactiveTintColor: colors.grey,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: t.tabs.tour, tabBarIcon: tabIcon("play-circle", "play-circle-outline") }}
      />
      <Tabs.Screen name="map" options={{ title: t.tabs.map, tabBarIcon: tabIcon("map", "map-outline") }} />
      <Tabs.Screen
        name="profile"
        options={{ title: t.tabs.profile, tabBarIcon: tabIcon("person-circle", "person-circle-outline") }}
      />
      <Tabs.Screen
        name="login"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen name="book" options={{ href: null }} />
      {/* MOVED/RENAMED: The stop-code route was removed; room booking keeps its QR scanner. */}
    </Tabs>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  scene: { backgroundColor: COLORS.screen },
  tabBar: { backgroundColor: COLORS.screen, borderTopColor: COLORS.borderLight },
  label: { fontWeight: "600" },
});
