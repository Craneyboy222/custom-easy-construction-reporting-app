import { Queue, Worker, QueueScheduler } from 'bullmq';
import { logger } from './logger';

const connection = { host: 'localhost', port: 6379 };

export const createQueue = (name: string): Queue => {
  try {
    const queue = new Queue(name, { connection });
    new QueueScheduler(name, { connection });
    logger.info(`Queue created: ${name}`);
    return queue;
  } catch (error) {
    logger.error(`Error creating queue ${name}: ${error.message}`);
    throw error;
  }
};

export const addJobToQueue = async (queue: Queue, data: any): Promise<void> => {
  try {
    await queue.add('job', data);
    logger.info(`Job added to queue: ${queue.name}`);
  } catch (error) {
    logger.error(`Error adding job to queue ${queue.name}: ${error.message}`);
  }
};

export const createWorker = (name: string, processor: any): Worker => {
  try {
    const worker = new Worker(name, processor, { connection });
    logger.info(`Worker created for queue: ${name}`);
    return worker;
  } catch (error) {
    logger.error(`Error creating worker for queue ${name}: ${error.message}`);
    throw error;
  }
};