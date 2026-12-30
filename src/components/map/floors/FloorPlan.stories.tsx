import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { FloorPlan } from './FloorPlan';

const meta: Meta<typeof FloorPlan> = {
  title: 'Map/FloorPlan',
  component: FloorPlan,
};

export default meta;
type Story = StoryObj<typeof FloorPlan>;

export const WithBookableRooms: Story = {
  render: () => <View style={styles.preview}><FloorPlan showBookableRooms /></View>,
};

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 400 / 600 },
});
