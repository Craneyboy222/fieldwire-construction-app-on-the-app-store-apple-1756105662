import Redis from 'ioredis';

class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  async get(key: string) {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Redis GET error:', error);
      throw error;
    }
  }

  async set(key: string, value: string, ttl: number) {
    try {
      await this.client.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Redis SET error:', error);
      throw error;
    }
  }
}

export default new CacheService();