import { authenticate } from '../services/auth';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  it('should authenticate user with correct credentials', () => {
    const result = authenticate(mockUser.email, 'correctPassword');
    expect(result).toBe(true);
  });

  it('should not authenticate user with incorrect credentials', () => {
    const result = authenticate(mockUser.email, 'wrongPassword');
    expect(result).toBe(false);
  });
});