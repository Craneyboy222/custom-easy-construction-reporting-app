import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/users should return a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/users should create a new user', async () => {
    const newUser = { name: 'New User', email: 'new@example.com', password: 'securePassword', role: 'user' };
    const response = await request(app).post('/api/users').send(newUser);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  // Add similar tests for projects, reports, tasks, and media endpoints
});