export interface Stop {
  id: string;
  order: number;
  title: string;
  description: string;
  category: string;
  building: string;
  floor: number;
  mapX: number;
  mapY: number;
  imageUrl: string;
  studentTip: string;
  nl?: Partial<Pick<Stop, 'title' | 'description' | 'category' | 'studentTip'>>;
}
