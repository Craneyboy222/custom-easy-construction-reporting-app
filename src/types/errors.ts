/* Error types */

/**
 * Interface representing an application error.
 */
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

/**
 * Type representing common application error codes.
 */
export type ErrorCode = 'NOT_FOUND' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'VALIDATION_ERROR' | 'INTERNAL_SERVER_ERROR';
