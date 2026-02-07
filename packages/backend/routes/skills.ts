import Router from '@koa/router';
import {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
  toggleEnabledFlag
} from '../db';
import { Skill, CreateSkillData, UpdateSkillData, ToggleEnabledData } from '../../shared/types/skill';

const router = new Router({ prefix: '/api' });

// GET /api/skills - Retrieve all skills with optional query parameters
router.get('/skills', (ctx) => {
  try {
    const { search, sortBy, sortOrder } = ctx.query;

    const skills = getAllSkills(
      typeof search === 'string' ? search : undefined,
      typeof sortBy === 'string' ? sortBy : undefined,
      typeof sortOrder === 'string' ? sortOrder.toUpperCase() : undefined
    );

    ctx.status = 200;
    ctx.body = {
      success: true,
      data: skills,
      count: skills.length
    };
  } catch (error: any) {
    console.error('Error fetching skills:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

// GET /api/skills/:id - Retrieve a single skill by ID
router.get('/skills/:id', (ctx) => {
  try {
    const { id } = ctx.params;
    const skill = getSkillById(id);

    if (!skill) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Skill not found'
      };
      return;
    }

    ctx.status = 200;
    ctx.body = {
      success: true,
      data: skill
    };
  } catch (error: any) {
    console.error('Error fetching skill:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

// POST /api/skills - Create a new skill
router.post('/skills', (ctx) => {
  try {
    const skillData: CreateSkillData = ctx.request.body;

    // Basic validation
    if (!skillData.id || !skillData.name || !skillData.directory) {
      ctx.status = 400;
      ctx.body = {
        success: false,
        message: 'ID, name, and directory are required fields'
      };
      return;
    }

    // Check if skill with this ID already exists
    const existingSkill = getSkillById(skillData.id);
    if (existingSkill) {
      ctx.status = 409;
      ctx.body = {
        success: false,
        message: 'A skill with this ID already exists'
      };
      return;
    }

    const newSkill = createSkill(skillData);

    ctx.status = 201;
    ctx.body = {
      success: true,
      data: newSkill,
      message: 'Skill created successfully'
    };
  } catch (error: any) {
    console.error('Error creating skill:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

// PUT /api/skills/:id - Update an existing skill
router.put('/skills/:id', (ctx) => {
  try {
    const { id } = ctx.params;
    const skillData: UpdateSkillData = ctx.request.body;

    // Check if skill exists
    const existingSkill = getSkillById(id);
    if (!existingSkill) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Skill not found'
      };
      return;
    }

    const updatedSkill = updateSkill(id, skillData);

    ctx.status = 200;
    ctx.body = {
      success: true,
      data: updatedSkill,
      message: 'Skill updated successfully'
    };
  } catch (error: any) {
    console.error('Error updating skill:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

// DELETE /api/skills/:id - Remove a skill
router.delete('/skills/:id', (ctx) => {
  try {
    const { id } = ctx.params;

    // Check if skill exists
    const existingSkill = getSkillById(id);
    if (!existingSkill) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Skill not found'
      };
      return;
    }

    const deleted = deleteSkill(id);

    if (deleted) {
      ctx.status = 200;
      ctx.body = {
        success: true,
        message: 'Skill deleted successfully'
      };
    } else {
      ctx.status = 500;
      ctx.body = {
        success: false,
        message: 'Failed to delete skill'
      };
    }
  } catch (error: any) {
    console.error('Error deleting skill:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

// PATCH /api/skills/:id/toggle - Toggle enabled flags
router.patch('/skills/:id/toggle', (ctx) => {
  try {
    const { id } = ctx.params;
    const { system, value }: ToggleEnabledData = ctx.request.body;

    if (!system || typeof value !== 'boolean') {
      ctx.status = 400;
      ctx.body = {
        success: false,
        message: 'System and value are required. Value must be a boolean.'
      };
      return;
    }

    // Check if skill exists
    const existingSkill = getSkillById(id);
    if (!existingSkill) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Skill not found'
      };
      return;
    }

    const updatedSkill = toggleEnabledFlag(id, system, value);

    if (!updatedSkill) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Skill not found'
      };
      return;
    }

    ctx.status = 200;
    ctx.body = {
      success: true,
      data: updatedSkill,
      message: `Skill ${system} flag updated successfully`
    };
  } catch (error: any) {
    console.error('Error toggling skill flag:', error);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: error.message || 'Internal server error'
    };
  }
});

export default router;