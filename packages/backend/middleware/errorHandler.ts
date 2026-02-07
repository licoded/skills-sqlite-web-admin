import { Middleware } from 'koa';
import { ZodIssue } from 'zod';

/**
 * Centralized error handling middleware
 * Must be placed first in the middleware chain to catch all errors
 */
export const errorHandler: Middleware = async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    const error = err as Error & { status?: number; expose?: boolean; errors?: ZodIssue[] };

    // Set status code
    ctx.status = error.status || 500;

    // Determine if we should expose the error message
    const shouldExpose = error.expose !== undefined ? error.expose : ctx.status < 500;

    // Build error response
    ctx.body = {
      success: false,
      message: shouldExpose ? error.message : 'Internal server error',
      ...(error.errors && { errors: error.errors }),
      ...(process.env.NODE_ENV === 'development' && {
        stack: error.stack,
        name: error.name
      })
    };

    // Emit error event for logging
    ctx.app.emit('error', err, ctx);
  }
};
