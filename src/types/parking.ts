export type ParkingCategory = 'public' | 'flexible' | 'quick';

export interface ParkingSpot {
  id: string;
  name: string;
  category: ParkingCategory;
  location: string;
  isAvailable?: boolean; // undefined para públicos
  maxDuration?: number; // en minutos, solo para quick
  faculty?: string;
  floor?: number;
}

export interface Reservation {
  id: string;
  parkingSpotId: string;
  parkingSpotName: string;
  startTime: string;
  endTime: string;
  date: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface CategoryInfo {
  type: ParkingCategory;
  title: string;
  description: string;
  icon: string;
  color: string;
  available?: number;
  total?: number;
}
