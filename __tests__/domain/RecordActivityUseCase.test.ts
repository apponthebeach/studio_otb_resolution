import { Sport } from '../../src/domain/entities/Sport';
import { ActivityRepository } from '../../src/domain/repositories/ActivityRepository';
import { SportRepository } from '../../src/domain/repositories/SportRepository';
import { Clock } from '../../src/domain/services/Clock';
import { IdGenerator } from '../../src/domain/services/IdGenerator';
import { RecordActivityUseCase } from '../../src/domain/usecases/RecordActivityUseCase';

const sport: Sport = {
  id: 'sport-1',
  name: 'Running',
  year: 2027,
  goals: [
    { unit: 'outings', target: 150 },
    { unit: 'km', target: 1500 },
  ],
  createdAt: '2027-01-01T00:00:00.000Z',
};

const createUseCase = () => {
  const sportRepository: SportRepository = {
    list: jest.fn(async () => [sport]),
    getById: jest.fn(async (id: string) => (id === sport.id ? sport : null)),
    add: jest.fn(async () => undefined),
  };
  const activityRepository: ActivityRepository = {
    list: jest.fn(async () => []),
    listBySport: jest.fn(async () => []),
    add: jest.fn(async () => undefined),
  };
  const clock: Clock = { now: () => new Date(2027, 0, 15, 12) };
  const idGenerator: IdGenerator = {
    generate: prefix => `${prefix}-test`,
  };
  return {
    useCase: new RecordActivityUseCase(
      sportRepository,
      activityRepository,
      clock,
      idGenerator,
    ),
    activityRepository,
  };
};

describe('RecordActivityUseCase', () => {
  it('records a valid outing', async () => {
    const { useCase, activityRepository } = createUseCase();
    const activity = await useCase.execute({
      sportId: sport.id,
      date: '2027-01-15',
      distanceKm: 10.5,
    });

    expect(activity).toMatchObject({
      id: 'activity-test',
      sportId: sport.id,
      date: '2027-01-15',
      distanceKm: 10.5,
    });
    expect(activityRepository.add).toHaveBeenCalledWith(activity);
  });

  it('requires distance when the sport has a distance goal', async () => {
    const { useCase } = createUseCase();
    await expect(
      useCase.execute({ sportId: sport.id, date: '2027-01-15' }),
    ).rejects.toMatchObject({ code: 'distanceRequired' });
  });

  it('rejects an invalid date', async () => {
    const { useCase } = createUseCase();
    await expect(
      useCase.execute({
        sportId: sport.id,
        date: '2027-02-30',
        distanceKm: 10,
      }),
    ).rejects.toMatchObject({ code: 'invalidActivityDate' });
  });

  it('rejects an unknown sport', async () => {
    const { useCase } = createUseCase();
    await expect(
      useCase.execute({
        sportId: 'unknown',
        date: '2027-01-15',
        distanceKm: 10,
      }),
    ).rejects.toMatchObject({ code: 'sportNotFound' });
  });
});
