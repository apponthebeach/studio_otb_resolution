import { IdGenerator } from '../../domain/services/IdGenerator';

export class LocalIdGenerator implements IdGenerator {
  generate(prefix: string): string {
    return `${prefix}_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .slice(2, 10)}`;
  }
}
