import { SportRepository } from '../../src/domain/repositories/SportRepository';
import { Clock } from '../../src/domain/services/Clock';
import { IdGenerator } from '../../src/domain/services/IdGenerator';
import { AddSportUseCase } from '../../src/domain/usecases/AddSportUseCase';

const createUseCase = () => {
  const sportRepository: SportRepository = {
    list: jest.fn(async () => []),
    getById: jest.fn(async () => null),
    add: jest.fn(async () => undefined),
  };
  const clock: Clock = { now: () => new Date(2027, 0, 1, 12) };
  const idGenerator: IdGenerator = {
    generate: prefix => `${prefix}-test`,
  };
  return {
    useCase: new AddSportUseCase(sportRepository, clock, idGenerator),
    sportRepository,
  };
};

describe('AddSportUseCase', () => {
  it('creates a sport with yearly goals', async () => {
    const { useCase, sportRepository } = createUseCase();
    const sport = await useCase.execute({
      name: '  Running  ',
      goals: [
        { unit: 'outings', target: 150 },
        { unit: 'km', target: 1500 },
      ],
    });

    expect(sport).toMatchObject({
      id: 'sport-test',
      name: 'Running',
      year: 2027,
      goals: [
        { unit: 'outings', target: 150 },
        { unit: 'km', target: 1500 },
      ],
    });
    expect(sportRepository.add).toHaveBeenCalledWith(sport);
  });

  it('requires at least one goal', async () => {
    const { useCase } = createUseCase();
    await expect(
      useCase.execute({ name: 'Running', goals: [] }),
    ).rejects.toMatchObject({ code: 'atLeastOneGoal' });
  });

  it('rejects invalid goals', async () => {
    const { useCase } = createUseCase();
    await expect(
      useCase.execute({
        name: 'Running',
        goals: [{ unit: 'outings', target: 1.5 }],
      }),
    ).rejects.toMatchObject({ code: 'invalidGoalTarget' });
    await expect(
      useCase.execute({
        name: 'Running',
        goals: [{ unit: 'km', target: 0 }],
      }),
    ).rejects.toMatchObject({ code: 'invalidGoalTarget' });
  });
});
