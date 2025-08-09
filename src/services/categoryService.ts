import { Database } from '../database';
import { Logger } from '../logger';

class CategoryService {
  private db: Database;
  private logger: Logger;

  constructor(db: Database, logger: Logger) {
    this.db = db;
    this.logger = logger;
  }

  async getAllCategories() {
    try {
      const categories = await this.db.query('SELECT * FROM Categories');
      return categories.rows;
    } catch (error) {
      this.logger.error('Failed to retrieve categories', error);
      throw new Error('Error retrieving categories');
    }
  }

  async createCategory(name: string) {
    try {
      const result = await this.db.query(
        'INSERT INTO Categories (name) VALUES ($1) RETURNING *',
        [name]
      );
      return result.rows[0];
    } catch (error) {
      this.logger.error('Failed to create category', error);
      throw new Error('Error creating category');
    }
  }
}

export { CategoryService };