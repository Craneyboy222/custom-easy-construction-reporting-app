import { Pool } from 'pg';
import { validateUser, validateProject, validateReport, validateTask, validateMedia } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async getUsers() {
    try {
      const res = await this.pool.query('SELECT * FROM Users');
      return res.rows;
    } catch (err) {
      throw new Error('Error retrieving users: ' + err.message);
    }
  }

  async createUser(user) {
    try {
      validateUser(user);
      const res = await this.pool.query('INSERT INTO Users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *', [user.name, user.email, user.password_hash, user.role]);
      return res.rows[0];
    } catch (err) {
      throw new Error('Error creating user: ' + err.message);
    }
  }

  // Implement similar methods for projects, reports, tasks, media with corresponding validations
}

export default new DatabaseService();