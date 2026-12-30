import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { PANORAMA_URLS } from '@/constants/links';
import { PanoramaView } from './PanoramaView';

const meta: Meta<typeof PanoramaView> = {
  title: 'Panorama/PanoramaView',
  component: PanoramaView,
};

export default meta;
type Story = StoryObj<typeof PanoramaView>;

export const Entrance: Story = {
  render: () => (
    <View style={styles.preview}>
      <PanoramaView imageUrl={PANORAMA_URLS.entrance} />
    </View>
  ),
};

const styles = StyleSheet.create({
  preview: { width: '100%', height: 500 },
});
