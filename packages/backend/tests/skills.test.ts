import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from '../routes/skills';
import { errorHandler } from '../middleware/errorHandler';

// Test constants
const TEST_SKILL_ID = 'test-skill-vitest-001';
const NON_EXISTENT_ID = 'non-existent-skill-id';
const EXISTING_SKILL_ID = 'local:create-mcp-app';

// Helper function to create test app instance
function createTestApp(): Koa {
  const app = new Koa();
  app.use(errorHandler);
  app.use(cors());
  app.use(bodyParser());
  app.use(router.routes());
  app.use(router.allowedMethods());
  return app;
}

// Helper function to create test skill data
function createTestSkillData(overrides = {}) {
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

// Helper function to assert successful response
function expectSuccessResponse(response: any, expectedData?: any) {
  expect(response.body).toHaveProperty('success', true);
  if (expectedData) {
    expect(response.body).toHaveProperty('data');
    Object.entries(expectedData).forEach(([key, value]) => {
      expect(response.body.data).toHaveProperty(key, value);
    });
  }
}

// Helper function to assert error response
function expectErrorResponse(response: any, expectedMessage?: string) {
  expect(response.body).toHaveProperty('success', false);
  if (expectedMessage) {
    expect(response.body).toHaveProperty('message', expectedMessage);
  }
}

const app = createTestApp();

describe('Skills API', () => {
  // Cleanup test data after all tests
  afterAll(async () => {
    // Clean up test skill if it exists
    await request(app.callback())
      .delete(`/api/skills/${TEST_SKILL_ID}`)
      .expect((res) => {
        // Accept both 200 (deleted) and 404 (already deleted)
        expect([200, 404]).toContain(res.status);
      });
  });

  describe('GET /api/skills', () => {
    it('should return all skills with success status', async () => {
      const response = await request(app.callback())
        .get('/api/skills')
        .expect(200);

      expectSuccessResponse(response);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should support search query parameter', async () => {
      const response = await request(app.callback())
        .get('/api/skills?search=react')
        .expect(200);

      expectSuccessResponse(response);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should support sorting parameters', async () => {
      const response = await request(app.callback())
        .get('/api/skills?sortBy=name&sortOrder=DESC')
        .expect(200);

      expectSuccessResponse(response);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('GET /api/skills/:id', () => {
    it('should return a single skill by ID', async () => {
      const response = await request(app.callback())
        .get(`/api/skills/${EXISTING_SKILL_ID}`)
        .expect(200);

      expectSuccessResponse(response);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('name');
    });

    it('should return 404 for non-existent skill', async () => {
      const response = await request(app.callback())
        .get(`/api/skills/${NON_EXISTENT_ID}`)
        .expect(404);

      expectErrorResponse(response, 'Skill not found');
    });
  });

  describe('POST /api/skills', () => {
    it('should create a new skill with valid data', async () => {
      const newSkill = createTestSkillData();

      const response = await request(app.callback())
        .post('/api/skills')
        .send(newSkill)
        .expect(201);

      expectSuccessResponse(response, { id: TEST_SKILL_ID, name: 'Test Skill' });
    });

    it('should return 400 for missing required fields', async () => {
      const invalidSkill = { name: 'Incomplete Skill' };

      const response = await request(app.callback())
        .post('/api/skills')
        .send(invalidSkill)
        .expect(400);

      expectErrorResponse(response);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 409 for duplicate skill ID', async () => {
      const duplicateSkill = createTestSkillData({ name: 'Duplicate Skill' });

      const response = await request(app.callback())
        .post('/api/skills')
        .send(duplicateSkill)
        .expect(409);

      expectErrorResponse(response);
      expect(response.body.message).toContain('already exists');
    });
  });

  describe('PUT /api/skills/:id', () => {
    it('should update an existing skill', async () => {
      const updates = {
        name: 'Updated Test Skill',
        description: 'Updated description',
        enabled_codex: true
      };

      const response = await request(app.callback())
        .put(`/api/skills/${TEST_SKILL_ID}`)
        .send(updates)
        .expect(200);

      expectSuccessResponse(response, {
        name: 'Updated Test Skill',
        description: 'Updated description'
      });
    });

    it('should return 404 for non-existent skill', async () => {
      const updates = { name: 'Updated Name' };

      const response = await request(app.callback())
        .put(`/api/skills/${NON_EXISTENT_ID}`)
        .send(updates)
        .expect(404);

      expectErrorResponse(response, 'Skill not found');
    });
  });

  describe('PATCH /api/skills/:id/toggle', () => {
    it('should toggle enabled flag', async () => {
      const toggleData = {
        system: 'claude',
        value: false
      };

      const response = await request(app.callback())
        .patch(`/api/skills/${TEST_SKILL_ID}/toggle`)
        .send(toggleData)
        .expect(200);

      expectSuccessResponse(response, { enabled_claude: 0 });
    });

    it('should return 400 for invalid system', async () => {
      const invalidToggle = {
        system: 'invalid-system',
        value: true
      };

      const response = await request(app.callback())
        .patch(`/api/skills/${TEST_SKILL_ID}/toggle`)
        .send(invalidToggle)
        .expect(400);

      expectErrorResponse(response);
    });
  });

  describe('DELETE /api/skills/:id', () => {
    it('should delete an existing skill', async () => {
      const response = await request(app.callback())
        .delete(`/api/skills/${TEST_SKILL_ID}`)
        .expect(200);

      expectSuccessResponse(response);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 404 for non-existent skill', async () => {
      const response = await request(app.callback())
        .delete(`/api/skills/${NON_EXISTENT_ID}`)
        .expect(404);

      expectErrorResponse(response, 'Skill not found');
    });
  });
});
