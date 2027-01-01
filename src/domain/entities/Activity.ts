export interface Activity {
  id: string;
  sportId: string;
  date: string;
  distanceKm?: number;
  createdAt: string;
}

export interface ActivityInput {
  sportId: string;
  date: string;
  distanceKm?: number;
}
