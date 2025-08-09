/* Authentication types */

/**
 * Interface representing a JWT token payload.
 */
export interface JWTPayload {
  userId: number;
  email: string;
  role: UserRole;
}

/**
 * Interface for login response containing JWT token.
 */
export interface LoginResponse {
  token: string;
  user: User;
}
