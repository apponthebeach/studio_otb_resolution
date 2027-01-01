import { Activity } from '../entities/Activity';

export interface ActivityRepository {
  list(): Promise<Activity[]>;
  listBySport(sportId: string): Promise<Activity[]>;
  add(activity: Activity): Promise<void>;
}
