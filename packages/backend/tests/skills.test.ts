import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { TEST_SKILL_ID, NON_EXISTENT_ID, EXISTING_SKILL_ID } from './utils/constants';
import {
  createTestApp,
  createTestSkillData,
  expectSuccessResponse,
  expectErrorResponse
} from './utils/helpers';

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
