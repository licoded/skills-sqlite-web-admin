import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from '../routes/skills';
import { errorHandler } from '../middleware/errorHandler';

// Create test app instance
const app = new Koa();
app.use(errorHandler);
app.use(cors());
app.use(bodyParser());
app.use(router.routes());
app.use(router.allowedMethods());

const testSkillId = 'test-skill-vitest-001';

describe('Skills API', () => {
  // Cleanup test data after all tests
  afterAll(async () => {
    // Clean up test skill if it exists
    await request(app.callback())
      .delete(`/api/skills/${testSkillId}`)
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

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should support search query parameter', async () => {
      const response = await request(app.callback())
        .get('/api/skills?search=react')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should support sorting parameters', async () => {
      const response = await request(app.callback())
        .get('/api/skills?sortBy=name&sortOrder=DESC')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('GET /api/skills/:id', () => {
    it('should return a single skill by ID', async () => {
      const response = await request(app.callback())
        .get('/api/skills/local:create-mcp-app')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('name');
    });

    it('should return 404 for non-existent skill', async () => {
      const response = await request(app.callback())
        .get('/api/skills/non-existent-skill-id')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Skill not found');
    });
  });

  describe('POST /api/skills', () => {
    it('should create a new skill with valid data', async () => {
      const newSkill = {
        id: testSkillId,
        name: 'Test Skill',
        description: 'A test skill for Vitest',
        directory: 'test-skill',
        repo_owner: 'test-owner',
        repo_name: 'test-repo',
        repo_branch: 'main',
        enabled_claude: true,
        enabled_codex: false,
        enabled_gemini: false,
        enabled_opencode: false
      };

      const response = await request(app.callback())
        .post('/api/skills')
        .send(newSkill)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('id', testSkillId);
      expect(response.body.data).toHaveProperty('name', 'Test Skill');
    });

    it('should return 400 for missing required fields', async () => {
      const invalidSkill = {
        name: 'Incomplete Skill'
      };

      const response = await request(app.callback())
        .post('/api/skills')
        .send(invalidSkill)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 409 for duplicate skill ID', async () => {
      const duplicateSkill = {
        id: testSkillId,
        name: 'Duplicate Skill',
        directory: 'duplicate-dir'
      };

      const response = await request(app.callback())
        .post('/api/skills')
        .send(duplicateSkill)
        .expect(409);

      expect(response.body).toHaveProperty('success', false);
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
        .put(`/api/skills/${testSkillId}`)
        .send(updates)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('name', 'Updated Test Skill');
      expect(response.body.data).toHaveProperty('description', 'Updated description');
    });

    it('should return 404 for non-existent skill', async () => {
      const updates = { name: 'Updated Name' };

      const response = await request(app.callback())
        .put('/api/skills/non-existent-id')
        .send(updates)
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Skill not found');
    });
  });

  describe('PATCH /api/skills/:id/toggle', () => {
    it('should toggle enabled flag', async () => {
      const toggleData = {
        system: 'claude',
        value: false
      };

      const response = await request(app.callback())
        .patch(`/api/skills/${testSkillId}/toggle`)
        .send(toggleData)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('enabled_claude', 0);
    });

    it('should return 400 for invalid system', async () => {
      const invalidToggle = {
        system: 'invalid-system',
        value: true
      };

      const response = await request(app.callback())
        .patch(`/api/skills/${testSkillId}/toggle`)
        .send(invalidToggle)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('DELETE /api/skills/:id', () => {
    it('should delete an existing skill', async () => {
      const response = await request(app.callback())
        .delete(`/api/skills/${testSkillId}`)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 404 for non-existent skill', async () => {
      const response = await request(app.callback())
        .delete('/api/skills/non-existent-id')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Skill not found');
    });
  });
});
