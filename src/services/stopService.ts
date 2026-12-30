import { getSupabaseClient } from './supabaseClient';
import type { Stop } from '@/types/Stop';

interface TourStopRow {
  id: string;
  order: number;
  title: string;
  description: string;
  category: string;
  building: string;
  floor: number;
  map_x: number;
  map_y: number;
  image_url: string;
  student_tip: string;
  title_nl?: string | null;
  description_nl?: string | null;
  category_nl?: string | null;
  student_tip_nl?: string | null;
}

export async function getStops(): Promise<Stop[]> {
  const { data, error } = await getSupabaseClient()
    .from('tour_stops')
    .select('*')
    .order('order', { ascending: true })
    .returns<TourStopRow[]>();

  if (error) {
    throw new Error(`Failed to load tour stops from Supabase: ${error.message}`);
  }

  return data.map((row) => ({
    id: row.id,
    order: row.order,
    title: row.title,
    description: row.description,
    category: row.category,
    building: row.building,
    floor: row.floor,
    mapX: row.map_x,
    mapY: row.map_y,
    imageUrl: row.image_url,
    studentTip: row.student_tip,
    nl: {
      title: row.title_nl ?? row.title,
      description: row.description_nl ?? row.description,
      category: row.category_nl ?? row.category,
      studentTip: row.student_tip_nl ?? row.student_tip,
    },
  }));
}
