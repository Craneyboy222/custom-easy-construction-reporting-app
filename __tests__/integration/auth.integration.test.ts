import request from 'supertest';
import app from '../app';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Integration', () => {
  it('should login successfully with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: mockUser.email, password: 'correctPassword' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});