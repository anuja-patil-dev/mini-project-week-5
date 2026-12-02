// stations/station.model.ts
export interface Station {
  id: number;
  name: string;
  city: string;
  type: 'automatic' | 'manual';
  installedOn: string;          // "yyyy-MM-dd"
  active: boolean;
  lastReadingC: number | null;  // Celsius, or null if never read
  lastReadingAt: string | null; // date and time of that reading
}