import { ActivityRepository } from '../../domain/repositories/ActivityRepository';
import { SportRepository } from '../../domain/repositories/SportRepository';
import { Clock } from '../../domain/services/Clock';
import { IdGenerator } from '../../domain/services/IdGenerator';
import { AddSportUseCase } from '../../domain/usecases/AddSportUseCase';
import { RecordActivityUseCase } from '../../domain/usecases/RecordActivityUseCase';
import { LocalIdGenerator } from '../id/LocalIdGenerator';
import { AsyncStorageActivityRepository } from '../persistence/AsyncStorageActivityRepository';
import { AsyncStorageSportRepository } from '../persistence/AsyncStorageSportRepository';
import { SystemClock } from '../time/SystemClock';

export class Container {
  readonly sportRepository: SportRepository;
  readonly activityRepository: ActivityRepository;
  readonly clock: Clock;
  readonly addSportUseCase: AddSportUseCase;
  readonly recordActivityUseCase: RecordActivityUseCase;

  constructor() {
    this.clock = new SystemClock();
    const idGenerator: IdGenerator = new LocalIdGenerator();
    this.sportRepository = new AsyncStorageSportRepository();
    this.activityRepository = new AsyncStorageActivityRepository();
    this.addSportUseCase = new AddSportUseCase(
      this.sportRepository,
      this.clock,
      idGenerator,
    );
    this.recordActivityUseCase = new RecordActivityUseCase(
      this.sportRepository,
      this.activityRepository,
      this.clock,
      idGenerator,
    );
  }
}

export const container = new Container();
