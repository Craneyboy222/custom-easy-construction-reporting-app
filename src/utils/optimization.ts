import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Connection pool size
  idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  connectionTimeoutMillis: 2000 // Return an error after 2 seconds if connection could not be established
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

export const optimizeDatabaseQueries = () => {
  return pool.query('CREATE INDEX IF NOT EXISTS idx_user_id ON Users(id);');
};
