/* Error types */

/**
 * Represents a generic application error.
 */
export interface AppError {
  name: string;
  message: string;
  stack?: string;
}

/**
 * Represents a network error.
 */
export interface NetworkError extends AppError {
  statusCode: number;
  endpoint: string;
}
