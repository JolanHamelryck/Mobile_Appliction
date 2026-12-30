import { useEffect } from "react";
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { dummyStops } from "@/services/dummyStops";
import { useTourStore } from "@/state/useTourStore";
import { MapScreenContent } from "./MapScreenContent";

const withLoadedStops: Decorator = (Story) => {
  useEffect(() => {
    useTourStore.setState({
      isLoadingStops: false,
      stops: dummyStops,
      stopsError: null,
    });
  }, []);

  return <Story />;
};

const meta: Meta<typeof MapScreenContent> = {
  title: "Screens/MapScreenContent",
  component: MapScreenContent,
  decorators: [withLoadedStops],
};

export default meta;
type Story = StoryObj<typeof MapScreenContent>;

export const Default: Story = {};
