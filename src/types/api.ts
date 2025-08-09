/* API types */

/**
 * Type representing possible API methods.
 */
export type APIMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

/**
 * Interface representing an API request configuration.
 */
export interface APIRequestConfig {
  url: string;
  method: APIMethod;
  headers?: Record<string, string>;
  body?: any;
}

/**
 * Interface representing a generic API response.
 */
export interface APIResponse<T> {
  data: T;
  status: number;
  error?: string;
}
