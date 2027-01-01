import { Activity, ActivityInput } from '../entities/Activity';
import { DomainError } from '../errors/DomainError';
import { ActivityRepository } from '../repositories/ActivityRepository';
import { SportRepository } from '../repositories/SportRepository';
import { Clock } from '../services/Clock';
import { IdGenerator } from '../services/IdGenerator';
import { isValidISODate } from '../utils/date';

export class RecordActivityUseCase {
  constructor(
    private readonly sportRepository: SportRepository,
    private readonly activityRepository: ActivityRepository,
    private readonly clock: Clock,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(input: ActivityInput): Promise<Activity> {
    const sport = await this.sportRepository.getById(input.sportId);
    if (!sport) {
      throw new DomainError('sportNotFound');
    }
    if (!isValidISODate(input.date)) {
      throw new DomainError('invalidActivityDate');
    }
    if (
      input.distanceKm !== undefined &&
      (!Number.isFinite(input.distanceKm) || input.distanceKm <= 0)
    ) {
      throw new DomainError('invalidDistance');
    }
    const hasDistanceGoal = sport.goals.some(goal => goal.unit === 'km');
    if (hasDistanceGoal && input.distanceKm === undefined) {
      throw new DomainError('distanceRequired');
    }
    const now = this.clock.now();
    const activity: Activity = {
      id: this.idGenerator.generate('activity'),
      sportId: input.sportId,
      date: input.date,
      distanceKm: input.distanceKm,
      createdAt: now.toISOString(),
    };
    await this.activityRepository.add(activity);
    return activity;
  }
}
