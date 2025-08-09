import { Pool } from 'pg';
import { User } from '../models/User';

export class UserRepository {
  constructor(private db: Pool) {}

  async getAllUsers(): Promise<User[]> {
    try {
      const result = await this.db.query('SELECT * FROM Users');
      return result.rows;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new Error('Database error');
    }
  }

  async createUser(user: User): Promise<void> {
    try {
      await this.db.query('INSERT INTO Users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)', [user.name, user.email, user.passwordHash, user.role]);
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }
}