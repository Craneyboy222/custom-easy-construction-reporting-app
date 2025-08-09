import { getUserById } from '../services/user';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  it('should return user details for a valid user ID', () => {
    const user = getUserById(mockUser.id);
    expect(user).toEqual(mockUser);
  });

  it('should return null for an invalid user ID', () => {
    const user = getUserById(999);
    expect(user).toBeNull();
  });
});