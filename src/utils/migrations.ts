import { query } from './database';
import { Logger } from './logger';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) UNIQUE,
      executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`);
    // Add more migration scripts here
    Logger.info('Migrations executed successfully.');
  } catch (err) {
    Logger.error('Error running migrations', err);
    throw err;
  }
};
