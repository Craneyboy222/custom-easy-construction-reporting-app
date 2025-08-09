/* Validation types */

/**
 * Interface representing validation errors.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Interface for validation result.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
