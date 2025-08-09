import Redis from 'ioredis';
import { Logger } from '../utils/logger';

export class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  async set(key: string, value: string, expiry: number) {
    try {
      await this.client.set(key, value, 'EX', expiry);
    } catch (error) {
      Logger.error('Error setting cache', error);
    }
  }

  async get(key: string) {
    try {
      return await this.client.get(key);
    } catch (error) {
      Logger.error('Error getting cache', error);
      return null;
    }
  }
}