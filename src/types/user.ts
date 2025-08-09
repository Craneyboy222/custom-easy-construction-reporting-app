/* User types */

/**
 * Enum representing user roles in the application.
 */
export enum UserRole {
  Admin = 'Admin',
  ProjectManager = 'ProjectManager',
  FieldWorker = 'FieldWorker',
  Guest = 'Guest'
}

/**
 * Interface representing a User entity.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}
