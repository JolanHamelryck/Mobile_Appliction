import { getSupabaseClient } from './supabaseClient';
import type { Stop } from '@/types/Stop';
import { dummyStops } from './dummyStops';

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

type MapPosition = Pick<Stop, 'floor' | 'mapX' | 'mapY'>;

const LEGACY_MAP_POSITIONS: Record<string, MapPosition> = {
  entrance: { floor: 0, mapX: 200, mapY: 560 },
  library: { floor: 2, mapX: 90, mapY: 180 },
  'find-your-study-spot': { floor: 1, mapX: 130, mapY: 210 },
  cafeteria: { floor: 0, mapX: 310, mapY: 360 },
  'lecture-hall-a001': { floor: 0, mapX: 130, mapY: 420 },
  'student-services': { floor: 2, mapX: 300, mapY: 110 },
};

function mapPosition(row: TourStopRow): MapPosition {
  const position = { floor: row.floor, mapX: row.map_x, mapY: row.map_y };
  const legacy = LEGACY_MAP_POSITIONS[row.id];
  const current = dummyStops.find((stop) => stop.id === row.id);
  if (
    legacy && current &&
    position.floor === legacy.floor &&
    position.mapX === legacy.mapX &&
    position.mapY === legacy.mapY
  ) {
    return { floor: current.floor, mapX: current.mapX, mapY: current.mapY };
  }
  return position;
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
    ...mapPosition(row),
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
