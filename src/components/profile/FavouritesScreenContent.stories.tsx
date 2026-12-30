import type { Meta, StoryObj } from '@storybook/react';
import { FavouritesScreenContent } from './FavouritesScreenContent';

const meta: Meta<typeof FavouritesScreenContent> = { title: 'Profile/Favourites', component: FavouritesScreenContent };
export default meta;
type Story = StoryObj<typeof FavouritesScreenContent>;
export const Default: Story = {};
