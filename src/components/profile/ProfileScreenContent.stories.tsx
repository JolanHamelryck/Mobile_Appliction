import { useEffect } from "react";
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { dummyStops } from "@/services/dummyStops";
import { useAuthStore } from "@/state/useAuthStore";
import { useSettingsStore } from "@/state/useSettingsStore";
import { useTourStore } from "@/state/useTourStore";
import { ProfileScreenContent } from "./ProfileScreenContent";

const withGuestState: Decorator = (Story) => {
  useEffect(() => {
    useAuthStore.setState({ user: null, isAuthenticated: false });
    useTourStore.setState({
      currentStopId: null,
      favouriteStopIds: [],
      hasHydrated: true,
      isTourCompleted: false,
      stops: dummyStops,
      visitedStopIds: [],
    });
    useSettingsStore.setState({ language: "en", darkMode: false });
  }, []);

  return <Story />;
};

const withLoggedInState: Decorator = (Story) => {
  useEffect(() => {
    const stops = dummyStops.slice(0, 5);
    useAuthStore.setState({
      user: { id: "story-student", email: "student@example.edu", name: "Alex" },
      isAuthenticated: true,
    });
    useTourStore.setState({
      currentStopId: null,
      favouriteStopIds: [],
      hasHydrated: true,
      isTourCompleted: false,
      stops,
      visitedStopIds: stops.slice(0, 4).map((stop) => stop.id),
    });
    useSettingsStore.setState({ language: "en", darkMode: false });
  }, []);

  return <Story />;
};

const meta: Meta<typeof ProfileScreenContent> = {
  title: "Screens/ProfileScreenContent",
  component: ProfileScreenContent,
};

export default meta;
type Story = StoryObj<typeof ProfileScreenContent>;

export const Guest: Story = {
  decorators: [withGuestState],
};

export const LoggedInWithProgress: Story = {
  decorators: [withLoggedInState],
};
