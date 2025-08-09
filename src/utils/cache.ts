import NodeCache from 'node-cache';
import { logger } from './logger';

const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

export const setCache = (key: string, value: any): void => {
  try {
    cache.set(key, value);
    logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    logger.error(`Error setting cache for key ${key}: ${error.message}`);
  }
};

export const getCache = (key: string): any => {
  try {
    const value = cache.get(key);
    logger.info(`Cache retrieved for key: ${key}`);
    return value;
  } catch (error) {
    logger.error(`Error retrieving cache for key ${key}: ${error.message}`);
    return null;
  }
};

export const deleteCache = (key: string): void => {
  try {
    cache.del(key);
    logger.info(`Cache deleted for key: ${key}`);
  } catch (error) {
    logger.error(`Error deleting cache for key ${key}: ${error.message}`);
  }
};