import { ParameterizedContext } from 'koa';

/**
 * Application state interface
 * Used to type ctx.state for passing data between middleware
 */
export interface AppState {
  requestId?: string;
  startTime?: number;
  // Add more state properties as needed
}

/**
 * Typed Koa context
 * Use this type for route handlers and middleware
 */
export type AppContext = ParameterizedContext<AppState>;
