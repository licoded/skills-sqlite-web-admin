import { z } from 'zod';

/**
 * Zod schemas for request validation
 */

export const createSkillSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  directory: z.string().min(1, 'Directory is required'),
  repo_owner: z.string().optional(),
  repo_name: z.string().optional(),
  repo_branch: z.string().optional(),
  readme_url: z.string().url().optional().or(z.literal('')),
  enabled_claude: z.boolean().optional().default(false),
  enabled_codex: z.boolean().optional().default(false),
  enabled_gemini: z.boolean().optional().default(false),
  enabled_opencode: z.boolean().optional().default(false),
});

export const updateSkillSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  directory: z.string().min(1).optional(),
  repo_owner: z.string().optional(),
  repo_name: z.string().optional(),
  repo_branch: z.string().optional(),
  readme_url: z.string().url().optional().or(z.literal('')),
  enabled_claude: z.boolean().optional(),
  enabled_codex: z.boolean().optional(),
  enabled_gemini: z.boolean().optional(),
  enabled_opencode: z.boolean().optional(),
});

export const toggleEnabledSchema = z.object({
  system: z.enum(['claude', 'codex', 'gemini', 'opencode']),
  value: z.boolean(),
});

// Inferred types from Zod schemas
export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
export type ToggleEnabledInput = z.infer<typeof toggleEnabledSchema>;
