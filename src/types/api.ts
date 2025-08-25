/* API types */

/**
 * Represents a standard API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiError;
}

/**
 * Represents an API error.
 */
export interface ApiError {
  code: number;
  message: string;
}

/**
 * Represents pagination information.
 */
export interface Pagination {
  total: number;
  page: number;
  pageSize: number;
}
