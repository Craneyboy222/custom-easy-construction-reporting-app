import { Pool } from 'pg';
import { migrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async runMigrations() {
    try {
      for (const migration of migrations) {
        await this.pool.query(migration);
      }
    } catch (err) {
      throw new Error('Error running migrations: ' + err.message);
    }
  }
}

export default new MigrationService();