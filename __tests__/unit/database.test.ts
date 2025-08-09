import { Pool } from 'pg';
import { createUser, getUserById, createProject, getProjectById, createReport, getReportById, createTask, getTaskById, createMedia, getMediaById } from '../src/database';

describe('Database Unit Tests', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  });

  afterAll(() => {
    pool.end();
  });

  test('createUser should insert a user into the database', async () => {
    const user = await createUser(pool, { name: 'Test User', email: 'test@example.com', password_hash: 'hashedPassword', role: 'admin' });
    expect(user).toHaveProperty('id');
  });

  test('getUserById should retrieve a user from the database', async () => {
    const user = await getUserById(pool, 1);
    expect(user).toHaveProperty('name', 'Test User');
  });

  // Add similar tests for createProject, getProjectById, createReport, getReportById, etc.
});