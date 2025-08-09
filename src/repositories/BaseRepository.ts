import { Pool } from 'pg';

export class BaseRepository {
  protected db: Pool;

  constructor(db: Pool) {
    this.db = db;
  }

  protected async executeQuery(query: string, params: any[]): Promise<any> {
    try {
      const result = await this.db.query(query, params);
      return result.rows;
    } catch (error) {
      console.error('Error executing query:', error);
      throw new Error('Database error');
    }
  }
}