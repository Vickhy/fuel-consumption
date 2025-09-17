
export interface FillUpEntry {
  id: string;
  date: string; 
  odometer: number;
  liters: number;
  pricePerLiter: number;
  totalCost: number;
  consumption?: number; // e.g., L/100km
  distance?: number; // e.g., km
}
