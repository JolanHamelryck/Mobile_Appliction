import { StyleSheet, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { Floor2 } from './Floor2';

const meta: Meta<typeof Floor2> = { title: 'Map/Floor2', component: Floor2 };
export default meta;
type Story = StoryObj<typeof Floor2>;
export const SecondFloor: Story = {
  render: () => <View style={styles.preview}><Floor2 /></View>,
};

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 400 / 600 },
});
