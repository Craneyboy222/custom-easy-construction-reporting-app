import Queue from 'bull';
import { Logger } from '../utils/logger';

export class QueueService {
  private queue: Queue.Queue;

  constructor() {
    this.queue = new Queue('jobQueue');

    this.queue.process(async (job) => {
      try {
        // Process job
        Logger.info(`Processing job: ${job.id}`);
      } catch (error) {
        Logger.error('Error processing job', error);
        throw error;
      }
    });
  }

  async addJob(data: any) {
    try {
      await this.queue.add(data);
    } catch (error) {
      Logger.error('Error adding job to queue', error);
    }
  }
}