import type { Colors } from "@/constants/colors";
import { useColors, useThemedStyles, useTranslation } from "@/state/useAppearance";
import { useTourStore } from "@/state/useTourStore";
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { NavigationIcon } from "./NavigationIcon";

function tabIcon(name: React.ComponentProps<typeof NavigationIcon>["name"]) {
  return ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
    <NavigationIcon name={name} color={color} size={size} focused={focused} />
  );
}

export function NavigationBar() {
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();
  const returnToWelcome = useTourStore((state) => state.returnToWelcome);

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
        options={{ title: t.tabs.tour, tabBarIcon: tabIcon("tour") }}
        listeners={{ tabPress: returnToWelcome }}
      />
      <Tabs.Screen name="map" options={{ title: t.tabs.map, tabBarIcon: tabIcon("map") }} />
      <Tabs.Screen name="book" options={{ title: t.tabs.book, tabBarIcon: tabIcon("book") }} />
      <Tabs.Screen
        name="profile"
        options={{ title: t.tabs.profile, tabBarIcon: tabIcon("profile") }}
      />
      <Tabs.Screen
        name="login"
        options={{
          href: null,
        }}
      />
      {/* MOVED/RENAMED: The stop-code route was removed; room booking keeps its QR scanner. */}
    </Tabs>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  scene: { backgroundColor: COLORS.screen },
  tabBar: { backgroundColor: COLORS.screen, borderTopColor: COLORS.borderLight },
  label: { fontWeight: "600" },
});
