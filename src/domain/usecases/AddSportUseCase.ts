import { Goal, Sport, SportInput } from '../entities/Sport';
import { DomainError } from '../errors/DomainError';
import { SportRepository } from '../repositories/SportRepository';
import { Clock } from '../services/Clock';
import { IdGenerator } from '../services/IdGenerator';

export class AddSportUseCase {
  constructor(
    private readonly sportRepository: SportRepository,
    private readonly clock: Clock,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(input: SportInput): Promise<Sport> {
    const name = input.name.trim();
    if (!name) {
      throw new DomainError('sportNameRequired');
    }
    if (input.goals.length === 0) {
      throw new DomainError('atLeastOneGoal');
    }
    const units = new Set<string>();
    const goals: Goal[] = input.goals.map(goal => {
      if (
        !Number.isFinite(goal.target) ||
        goal.target <= 0 ||
        (goal.unit === 'outings' && !Number.isInteger(goal.target))
      ) {
        throw new DomainError('invalidGoalTarget');
      }
      if (units.has(goal.unit)) {
        throw new DomainError('duplicateGoal');
      }
      units.add(goal.unit);
      return { unit: goal.unit, target: goal.target };
    });
    const now = this.clock.now();
    const sport: Sport = {
      id: this.idGenerator.generate('sport'),
      name,
      year: now.getFullYear(),
      goals,
      createdAt: now.toISOString(),
    };
    await this.sportRepository.add(sport);
    return sport;
  }
}
