import { Sport } from '../entities/Sport';

export interface SportRepository {
  list(): Promise<Sport[]>;
  getById(id: string): Promise<Sport | null>;
  add(sport: Sport): Promise<void>;
}
