import Router from '@koa/router';
import {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
  toggleEnabledFlag
} from '../db';
import { validate } from '../middleware/validation';
import { NotFoundError, ConflictError } from '../utils/errors';
import {
  createSkillSchema,
  updateSkillSchema,
  toggleEnabledSchema,
  CreateSkillInput,
  UpdateSkillInput,
  ToggleEnabledInput
} from './validators';
import { Skill } from '../../shared/types/skill';

const router = new Router({ prefix: '/api' });

// Helper function to ensure skill exists
function ensureSkillExists(id: string): Skill {
  const skill = getSkillById(id);
  if (!skill) {
    throw new NotFoundError('Skill not found');
  }
  return skill;
}

// Helper functions for standardized API responses
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  count?: number;
}

function successResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    ...(message && { message })
  };
}

function listResponse<T>(data: T[], count?: number): ApiResponse<T[]> {
  return {
    success: true,
    data,
    count: count ?? data.length
  };
}

function messageResponse(message: string): ApiResponse {
  return {
    success: true,
    message
  };
}

// GET /api/skills - Retrieve all skills with optional query parameters
router.get('/skills', async (ctx) => {
  const { search, sortBy, sortOrder } = ctx.query;

  const skills = getAllSkills(
    typeof search === 'string' ? search : undefined,
    typeof sortBy === 'string' ? sortBy : undefined,
    typeof sortOrder === 'string' ? sortOrder.toUpperCase() : undefined
  );

  ctx.status = 200;
  ctx.body = listResponse(skills);
});

// GET /api/skills/:id - Retrieve a single skill by ID
router.get('/skills/:id', async (ctx) => {
  const { id } = ctx.params;
  const skill = getSkillById(id);

  if (!skill) {
    throw new NotFoundError('Skill not found');
  }

  ctx.status = 200;
  ctx.body = successResponse(skill);
});

// POST /api/skills - Create a new skill
router.post('/skills', validate(createSkillSchema), async (ctx) => {
  const skillData = ctx.request.body as CreateSkillInput;

  // Check if skill with this ID already exists
  const existingSkill = getSkillById(skillData.id);
  if (existingSkill) {
    throw new ConflictError('A skill with this ID already exists');
  }

  const newSkill = createSkill(skillData);

  ctx.status = 201;
  ctx.body = successResponse(newSkill, 'Skill created successfully');
});

// PUT /api/skills/:id - Update an existing skill
router.put('/skills/:id', validate(updateSkillSchema), async (ctx) => {
  const { id } = ctx.params;
  const skillData = ctx.request.body as UpdateSkillInput;

  ensureSkillExists(id);
  const updatedSkill = updateSkill(id, skillData);

  ctx.status = 200;
  ctx.body = successResponse(updatedSkill, 'Skill updated successfully');
});

// DELETE /api/skills/:id - Remove a skill
router.delete('/skills/:id', async (ctx) => {
  const { id } = ctx.params;

  ensureSkillExists(id);
  const deleted = deleteSkill(id);

  if (!deleted) {
    throw new Error('Failed to delete skill');
  }

  ctx.status = 200;
  ctx.body = messageResponse('Skill deleted successfully');
});

// PATCH /api/skills/:id/toggle - Toggle enabled flags
router.patch('/skills/:id/toggle', validate(toggleEnabledSchema), async (ctx) => {
  const { id } = ctx.params;
  const { system, value } = ctx.request.body as ToggleEnabledInput;

  ensureSkillExists(id);
  const updatedSkill = toggleEnabledFlag(id, system, value);

  if (!updatedSkill) {
    throw new NotFoundError('Skill not found');
  }

  ctx.status = 200;
  ctx.body = successResponse(updatedSkill, `Skill ${system} flag updated successfully`);
});

export default router;
