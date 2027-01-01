import AsyncStorage from '@react-native-async-storage/async-storage';

export class AsyncStorageCollection<T> {
  constructor(private readonly key: string) {}

  async list(): Promise<T[]> {
    try {
      const raw = await AsyncStorage.getItem(this.key);
      if (!raw) {
        return [];
      }
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }

  async add(item: T): Promise<void> {
    const items = await this.list();
    await AsyncStorage.setItem(this.key, JSON.stringify([...items, item]));
  }
}
