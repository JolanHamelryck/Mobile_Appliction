import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { Floor0 } from './Floor0';

const meta: Meta<typeof Floor0> = {
  title: 'Map/Floor0',
  component: Floor0,
};

export default meta;
type Story = StoryObj<typeof Floor0>;

export const GroundFloor: Story = {
  render: () => (
    <View style={styles.preview}>
      <Floor0 />
    </View>
  ),
};

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 400 / 600 },
});
