import Redis from 'ioredis';

const redis = new Redis();

export const cache = {
  get: (key: string) => redis.get(key),
  set: (key: string, value: any, ttl: number) => redis.set(key, value, 'EX', ttl),
  del: (key: string) => redis.del(key)
};
