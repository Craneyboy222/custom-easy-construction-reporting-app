/* Constants */

// Define application-wide constants
export const MAX_IMAGE_UPLOAD_SIZE = 10 * 1024 * 1024; // 10 MB
export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif'];
export const DEFAULT_USER_ROLE = 'viewer';
export const API_BASE_URL = 'https://api.example.com';

// Role-based access levels
export const ROLE_ACCESS_LEVEL = {
  admin: 3,
  editor: 2,
  viewer: 1
};
