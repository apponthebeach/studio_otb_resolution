import { Activity } from '../../domain/entities/Activity';
import { ActivityRepository } from '../../domain/repositories/ActivityRepository';
import { AsyncStorageCollection } from './AsyncStorageCollection';

const STORAGE_KEY = '@resolutions/activities';

export class AsyncStorageActivityRepository implements ActivityRepository {
  private readonly collection = new AsyncStorageCollection<Activity>(
    STORAGE_KEY,
  );

  list(): Promise<Activity[]> {
    return this.collection.list();
  }

  async listBySport(sportId: string): Promise<Activity[]> {
    const activities = await this.list();
    return activities.filter(activity => activity.sportId === sportId);
  }

  add(activity: Activity): Promise<void> {
    return this.collection.add(activity);
  }
}
