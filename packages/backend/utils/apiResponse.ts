// Standardized API response helpers

/**
 * Standard API response structure
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  count?: number;
}

/**
 * Creates a successful response with data
 */
export function successResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    ...(message && { message })
  };
}

/**
 * Creates a successful response for list data with optional count
 */
export function listResponse<T>(data: T[], count?: number): ApiResponse<T[]> {
  return {
    success: true,
    data,
    count: count ?? data.length
  };
}

/**
 * Creates a successful response with only a message
 */
export function messageResponse(message: string): ApiResponse {
  return {
    success: true,
    message
  };
}
