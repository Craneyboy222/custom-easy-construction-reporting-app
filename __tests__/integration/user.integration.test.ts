import request from 'supertest';
import app from '../app';
import { mockUser } from '../test-utils/mocks';

describe('User Integration', () => {
  it('should fetch user details', async () => {
    const res = await request(app).get(`/api/users/${mockUser.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(mockUser);
  });
});