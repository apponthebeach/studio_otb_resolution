import { Sport } from '../../domain/entities/Sport';
import { SportRepository } from '../../domain/repositories/SportRepository';
import { AsyncStorageCollection } from './AsyncStorageCollection';

const STORAGE_KEY = '@resolutions/sports';

export class AsyncStorageSportRepository implements SportRepository {
  private readonly collection = new AsyncStorageCollection<Sport>(STORAGE_KEY);

  list(): Promise<Sport[]> {
    return this.collection.list();
  }

  async getById(id: string): Promise<Sport | null> {
    const sports = await this.list();
    return sports.find(sport => sport.id === id) ?? null;
  }

  add(sport: Sport): Promise<void> {
    return this.collection.add(sport);
  }
}
