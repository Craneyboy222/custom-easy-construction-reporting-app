import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async seedDatabase() {
    try {
      await this.pool.query("INSERT INTO Users (name, email, password_hash, role) VALUES ('Admin', 'admin@example.com', 'hashed_password', 'admin')");
      // Add more seeding data as needed
    } catch (err) {
      throw new Error('Error seeding database: ' + err.message);
    }
  }
}

export default new SeedingService();