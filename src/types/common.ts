/* Common types */

/**
 * Generic type representing a Dictionary.
 */
export type Dictionary<T> = {
  [key: string]: T;
};

/**
 * Interface for pagination options.
 */
export interface PaginationOptions {
  page: number;
  pageSize: number;
}

/**
 * Interface for pagination response.
 */
export interface PaginationResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
