import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { Floor1 } from './Floor1';

const meta: Meta<typeof Floor1> = { title: 'Map/Floor1', component: Floor1 };
export default meta;
type Story = StoryObj<typeof Floor1>;
export const FirstFloor: Story = {
  render: () => <View style={styles.preview}><Floor1 /></View>,
};

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 400 / 600 },
});
