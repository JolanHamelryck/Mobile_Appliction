import type { ComponentType } from 'react';
import { Floor0 } from './Floor0';
import { Floor1 } from './Floor1';
import { Floor2 } from './Floor2';

// Schematic plans show approximate relationships, not actual floor layouts.
export const FLOORS: Record<number, ComponentType> = {
  0: Floor0,
  1: Floor1,
  2: Floor2,
};
