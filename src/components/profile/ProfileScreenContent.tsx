import { useState } from "react";
import { Linking, Platform, Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import type { Colors } from "@/constants/colors";
import {
  useColors,
  useThemedStyles,
  useTranslation,
} from "@/state/useAppearance";
import { useAuthStore } from "@/state/useAuthStore";
import { useSettingsStore } from "@/state/useSettingsStore";
import {
  selectProgressPercent,
  selectTotalStops,
  selectVisitedCount,
  useTourStore,
} from "@/state/useTourStore";
import { StyledButton } from "../StyledButton";
import { Card } from "../primitives/Card";
import { Row } from "../primitives/Row";
import { Screen } from "../primitives/Screen";
import { Stack } from "../primitives/Stack";
import { Text } from "../primitives/Text";

export function ProfileScreenContent() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const visitedCount = useTourStore(selectVisitedCount);
  const totalStops = useTourStore(selectTotalStops);
  const progressPercent = useTourStore(selectProgressPercent);
  const favouriteStopIds = useTourStore((state) => state.favouriteStopIds);
  const resetProgress = useTourStore((state) => state.resetProgress);
  const language = useSettingsStore((state) => state.language);
  const darkMode = useSettingsStore((state) => state.darkMode);
  const toggleDarkMode = useSettingsStore((state) => state.toggleDarkMode);
  const explorerThreshold = Math.ceil(totalStops / 2);
  const languageName = language === "nl" ? "Nederlands" : "English";
  const [logoutError, setLogoutError] = useState(false);
  const router = useRouter();
  const COLORS = useColors();
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  return (
    <Screen
      padding="none"
      testID="profile-screen"
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Row style={styles.heading} justify="space-between">
        <Stack>
          <Text style={styles.eyebrow}>{t.profile.eyebrow}</Text>
          <Text style={styles.title}>{t.profile.title}</Text>
        </Stack>
        {Platform.OS !== "web" && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.scanner.openSettings}
            testID="profile-settings-button"
            onPress={() => {
              void Linking.openSettings();
            }}
            style={styles.settingsIcon}
          >
            <Ionicons name="options-outline" size={21} color={COLORS.text} />
          </Pressable>
        )}
      </Row>

      <Row style={styles.greeting}>
        <Card style={styles.avatar}>
          <Ionicons name="person-outline" size={25} color={COLORS.primary} />
        </Card>
        <Stack flex={1} style={styles.greetingCopy}>
          <Text style={styles.greetingTitle}>
            {t.profile.hello(user?.name || t.profile.explorer)}
          </Text>
          <Text style={styles.greetingDescription}>
            {user ? t.profile.signedIn : t.profile.guest}
          </Text>
        </Stack>
      </Row>

      {!user && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.profile.login}
          testID="profile-login-button"
          onPress={() => router.navigate("/login")}
          style={styles.loginButton}
        >
          <Text style={styles.loginButtonText}>{t.profile.login}</Text>
          <Ionicons name="arrow-up-outline" size={17} color={COLORS.white} style={styles.loginArrow} />
        </Pressable>
      )}
      {user && (
        <StyledButton
          label={t.profile.logout}
          testID="profile-logout-button"
          onPress={() => {
            setLogoutError(false);
            void logout().catch(() => setLogoutError(true));
          }}
        />
      )}
      {logoutError && <Text color={COLORS.error}>{t.profile.logoutError}</Text>}

      <Card style={styles.storyCard} testID="profile-story-card">
        <Row style={styles.storyHeading} justify="space-between">
          <Text style={styles.storyTitle}>{t.profile.story}</Text>
          <Ionicons name="git-branch-outline" size={20} color={COLORS.primary} />
        </Row>
        <Row style={styles.progressHeading} justify="space-between">
          <Text style={styles.progressTitle}>
            {t.tour.visited(visitedCount, totalStops)}
          </Text>
          <Text style={styles.progressPercent}>{progressPercent}%</Text>
        </Row>
        <View
          style={styles.progressTrack}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: totalStops, now: visitedCount }}
        >
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
        <Row style={styles.milestones}>
          <Stack style={styles.milestone} align="center">
            <Card
              style={[
                styles.milestoneIcon,
                visitedCount < 1 && styles.lockedIcon,
              ]}
            >
              <Ionicons
                name="footsteps-outline"
                size={17}
                color={visitedCount >= 1 ? COLORS.primary : COLORS.grey}
              />
            </Card>
            <Text style={[styles.milestoneLabel, visitedCount < 1 && styles.lockedLabel]}>
              {t.profile.firstSteps}
            </Text>
          </Stack>
          <Stack style={styles.milestone} align="center">
            <Card
              style={[
                styles.milestoneIcon,
                visitedCount < explorerThreshold && styles.lockedIcon,
              ]}
            >
              <Ionicons
                name="compass-outline"
                size={17}
                color={visitedCount >= explorerThreshold ? COLORS.primary : COLORS.grey}
              />
            </Card>
            <Text
              style={[
                styles.milestoneLabel,
                visitedCount < explorerThreshold && styles.lockedLabel,
              ]}
            >
              {t.profile.explorerBadge}
            </Text>
          </Stack>
          <Stack style={styles.milestone} align="center">
            <Card
              style={[
                styles.milestoneIcon,
                visitedCount < totalStops && styles.lockedIcon,
              ]}
            >
              <Ionicons
                name="flag-outline"
                size={17}
                color={visitedCount >= totalStops ? COLORS.primary : COLORS.grey}
              />
            </Card>
            <Text style={[styles.milestoneLabel, visitedCount < totalStops && styles.lockedLabel]}>
              {t.profile.finisher}
            </Text>
          </Stack>
        </Row>
      </Card>

      <Text style={styles.sectionLabel}>{t.profile.settings}</Text>
      <Card style={styles.settingsList}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.profile.language}
          testID="profile-language-button"
          onPress={() => router.navigate("/profile/language")}
          style={styles.settingRow}
        >
          <Ionicons name="language-outline" size={20} color={COLORS.grey} />
          <Text style={styles.settingLabel}>{t.profile.language}</Text>
          <Text style={styles.settingValue}>{languageName}</Text>
          <Ionicons name="chevron-forward" size={17} color={COLORS.grey} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.profile.favourites}
          testID="profile-favourites-button"
          onPress={() => router.navigate("/profile/favourites")}
          style={styles.settingRow}
        >
          <Ionicons name="heart-outline" size={20} color={COLORS.grey} />
          <Text style={styles.settingLabel}>{t.profile.favourites}</Text>
          <Text style={styles.settingValue}>{favouriteStopIds.length}</Text>
          <Ionicons name="chevron-forward" size={17} color={COLORS.grey} />
        </Pressable>
        <Row style={styles.settingRow}>
          <Ionicons name="moon-outline" size={20} color={COLORS.grey} />
          <Text style={styles.settingLabel}>{t.profile.darkMode}</Text>
          <Pressable
            accessibilityRole="switch"
            accessibilityLabel={t.profile.darkMode}
            accessibilityState={{ checked: darkMode }}
            aria-checked={darkMode}
            testID="dark-mode-switch"
            onPress={toggleDarkMode}
            style={[styles.switchTrack, darkMode && styles.switchTrackOn]}
          >
            <View style={styles.switchThumb} />
          </Pressable>
        </Row>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.profile.book}
          testID="profile-book-button"
          onPress={() => router.navigate("/book")}
          style={styles.settingRow}
        >
          <Ionicons name="calendar-outline" size={20} color={COLORS.grey} />
          <Text style={styles.settingLabel}>{t.profile.book}</Text>
          <Ionicons name="chevron-forward" size={17} color={COLORS.grey} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.profile.help}
          testID="profile-help-button"
          onPress={() => router.navigate("/profile/help")}
          style={[styles.settingRow, styles.lastSettingRow]}
        >
          <Ionicons name="help-circle-outline" size={20} color={COLORS.grey} />
          <Text style={styles.settingLabel}>{t.profile.help}</Text>
          <Ionicons name="chevron-forward" size={17} color={COLORS.grey} />
        </Pressable>
      </Card>
      <StyledButton
        label={t.profile.reset}
        variant="secondary"
        onPress={resetProgress}
        testID="profile-reset-button"
      />
    </Screen>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.screen },
  content: {
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  heading: {
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  eyebrow: { color: COLORS.primaryText, fontSize: 10, fontWeight: "700" },
  title: { color: COLORS.text, fontSize: 27, lineHeight: 32, fontWeight: "700", marginTop: 3 },
  settingsIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
  },
  greeting: { flexDirection: "row", alignItems: "center", marginTop: 8, marginBottom: 17 },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
    marginRight: 14,
  },
  greetingCopy: { flex: 1 },
  greetingTitle: { color: COLORS.text, fontSize: 20, fontWeight: "700" },
  greetingDescription: { color: COLORS.textMuted, fontSize: 12, marginTop: 5 },
  loginButton: {
    minHeight: 52,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  loginButtonText: { color: COLORS.white, fontSize: 14, fontWeight: "700" },
  loginArrow: { transform: [{ rotate: "45deg" }] },
  storyCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    marginTop: 21,
    marginBottom: 25,
  },
  storyHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  storyTitle: { color: COLORS.text, fontSize: 16, fontWeight: "700" },
  progressHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    marginBottom: 9,
  },
  progressTitle: { color: COLORS.text, fontSize: 12, fontWeight: "600" },
  progressPercent: { color: COLORS.grey, fontSize: 12 },
  progressTrack: {
    height: 6,
    overflow: "hidden",
    borderRadius: 4,
    backgroundColor: COLORS.progressTrack,
  },
  progressFill: { height: "100%", borderRadius: 4, backgroundColor: COLORS.primary },
  milestones: { flexDirection: "row", justifyContent: "space-around", marginTop: 16 },
  milestone: { alignItems: "center" },
  milestoneIcon: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
    marginBottom: 6,
  },
  lockedIcon: { backgroundColor: COLORS.border },
  milestoneLabel: { color: COLORS.text, fontSize: 10 },
  lockedLabel: { color: COLORS.grey },
  sectionLabel: { color: COLORS.textMuted, fontSize: 10, fontWeight: "700", marginBottom: 11 },
  settingsList: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
  },
  settingRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
    gap: 12,
  },
  lastSettingRow: { borderBottomWidth: 0 },
  settingLabel: { flex: 1, color: COLORS.text, fontSize: 14 },
  settingValue: { color: COLORS.grey, fontSize: 12 },
  switchTrack: {
    width: 50,
    height: 30,
    borderRadius: 15,
    padding: 3,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.text,
  },
  switchTrackOn: { justifyContent: "flex-end" },
  switchThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.screen,
  },
});
