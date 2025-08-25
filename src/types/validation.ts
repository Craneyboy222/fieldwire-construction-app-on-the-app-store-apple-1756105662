/* Validation types */

/**
 * Represents a validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation check.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
