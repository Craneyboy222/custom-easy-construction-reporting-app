import { seedDatabase } from '../utils/seeding';
import { Logger } from '../utils/logger';

export const runSeeding = async () => {
  try {
    await seedDatabase();
    Logger.info('Seeding completed successfully.');
  } catch (err) {
    Logger.error('Error running seeding', err);
    throw err;
  }
};
