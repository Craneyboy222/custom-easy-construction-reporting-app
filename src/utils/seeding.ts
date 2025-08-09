import { query } from './database';
import { Logger } from './logger';

export const seedDatabase = async () => {
  try {
    await query(`INSERT INTO Users (name, email, password_hash, role) VALUES
      ('Admin', 'admin@example.com', 'hash', 'admin'),
      ('User', 'user@example.com', 'hash', 'user')
      ON CONFLICT DO NOTHING;`);
    Logger.info('Database seeded successfully.');
  } catch (err) {
    Logger.error('Error seeding database', err);
    throw err;
  }
};
