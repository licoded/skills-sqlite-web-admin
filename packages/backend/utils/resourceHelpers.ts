// Resource validation helpers

import { NotFoundError } from './errors';

/**
 * Ensures a resource exists, throws NotFoundError if not found
 * @param resource - The resource to check (can be undefined)
 * @param errorMessage - Custom error message (optional)
 * @returns The resource if it exists
 * @throws NotFoundError if resource is undefined or null
 */
export function ensureExists<T>(
  resource: T | undefined | null,
  errorMessage: string = 'Resource not found'
): T {
  if (!resource) {
    throw new NotFoundError(errorMessage);
  }
  return resource;
}
