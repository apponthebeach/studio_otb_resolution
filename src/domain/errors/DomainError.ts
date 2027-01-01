export type DomainErrorCode =
  | 'sportNameRequired'
  | 'atLeastOneGoal'
  | 'invalidGoalTarget'
  | 'duplicateGoal'
  | 'sportNotFound'
  | 'invalidActivityDate'
  | 'distanceRequired'
  | 'invalidDistance';

export class DomainError extends Error {
  constructor(readonly code: DomainErrorCode) {
    super(code);
    this.name = 'DomainError';
  }
}
