// Test helper functions for skills API testing

import { expect } from 'vitest';
import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from '../../routes/skills';
import { errorHandler } from '../../middleware/errorHandler';
import { TEST_SKILL_ID } from './constants';

/**
 * Creates a test Koa app instance with all necessary middleware
 */
export function createTestApp(): Koa {
  const app = new Koa();
  app.use(errorHandler);
  app.use(cors());
  app.use(bodyParser());
  app.use(router.routes());
  app.use(router.allowedMethods());
  return app;
}

/**
 * Creates test skill data with optional overrides
 */
export function createTestSkillData(overrides = {}) {
  return {
    id: TEST_SKILL_ID,
    name: 'Test Skill',
    description: 'A test skill for Vitest',
    directory: 'test-skill',
    repo_owner: 'test-owner',
    repo_name: 'test-repo',
    repo_branch: 'main',
    enabled_claude: true,
    enabled_codex: false,
    enabled_gemini: false,
    enabled_opencode: false,
    ...overrides
  };
}

/**
 * Asserts that the response is a successful API response
 */
export function expectSuccessResponse(response: any, expectedData?: any) {
  expect(response.body).toHaveProperty('success', true);
  if (expectedData) {
    expect(response.body).toHaveProperty('data');
    Object.entries(expectedData).forEach(([key, value]) => {
      expect(response.body.data).toHaveProperty(key, value);
    });
  }
}

/**
 * Asserts that the response is an error API response
 */
export function expectErrorResponse(response: any, expectedMessage?: string) {
  expect(response.body).toHaveProperty('success', false);
  if (expectedMessage) {
    expect(response.body).toHaveProperty('message', expectedMessage);
  }
}
