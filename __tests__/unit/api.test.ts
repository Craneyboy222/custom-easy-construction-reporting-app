import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should fetch all users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('users');
  });

  it('should create a new user', async () => {
    const res = await request(app).post('/api/users').send({ name: 'John Doe', email: 'john@example.com', password: 'password123' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});