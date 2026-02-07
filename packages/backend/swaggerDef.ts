/**
 * Swagger definition for Skills API
 */

export const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'Skills Management API',
    version: '1.0.0',
    description: 'API for managing skills in the cc-switch system',
  },
  servers: [
    {
      url: 'http://localhost:3001/api',
      description: 'Development server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
      },
    },
    schemas: {
      Skill: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique identifier for the skill',
            example: 'local:my-skill'
          },
          name: {
            type: 'string',
            description: 'Name of the skill',
            example: 'My Awesome Skill'
          },
          description: {
            type: 'string',
            description: 'Description of the skill',
            example: 'This is a description of my awesome skill'
          },
          directory: {
            type: 'string',
            description: 'Directory path of the skill',
            example: 'my-awesome-skill'
          },
          repo_owner: {
            type: 'string',
            description: 'Repository owner (if hosted remotely)',
            example: 'my-username'
          },
          repo_name: {
            type: 'string',
            description: 'Repository name (if hosted remotely)',
            example: 'my-awesome-skill-repo'
          },
          repo_branch: {
            type: 'string',
            description: 'Repository branch (defaults to main)',
            example: 'main'
          },
          readme_url: {
            type: 'string',
            description: 'URL to the README file',
            example: 'https://github.com/my-username/my-awesome-skill-repo/blob/main/README.md'
          },
          enabled_claude: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Claude',
            example: true
          },
          enabled_codex: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Codex',
            example: false
          },
          enabled_gemini: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Gemini',
            example: true
          },
          enabled_opencode: {
            type: 'boolean',
            description: 'Whether the skill is enabled for OpenCode',
            example: false
          },
          installed_at: {
            type: 'number',
            description: 'Timestamp when the skill was installed',
            example: 1678886400000
          }
        },
        required: ['id', 'name', 'directory']
      },
      CreateSkillData: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique identifier for the skill',
            example: 'local:my-new-skill'
          },
          name: {
            type: 'string',
            description: 'Name of the skill',
            example: 'My New Skill'
          },
          description: {
            type: 'string',
            description: 'Description of the skill',
            example: 'This is a description of my new skill'
          },
          directory: {
            type: 'string',
            description: 'Directory path of the skill',
            example: 'my-new-skill'
          },
          repo_owner: {
            type: 'string',
            description: 'Repository owner (if hosted remotely)',
            example: 'my-username'
          },
          repo_name: {
            type: 'string',
            description: 'Repository name (if hosted remotely)',
            example: 'my-new-skill-repo'
          },
          repo_branch: {
            type: 'string',
            description: 'Repository branch (defaults to main)',
            example: 'main'
          },
          readme_url: {
            type: 'string',
            description: 'URL to the README file',
            example: 'https://github.com/my-username/my-new-skill-repo/blob/main/README.md'
          },
          enabled_claude: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Claude',
            example: true
          },
          enabled_codex: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Codex',
            example: false
          },
          enabled_gemini: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Gemini',
            example: true
          },
          enabled_opencode: {
            type: 'boolean',
            description: 'Whether the skill is enabled for OpenCode',
            example: false
          }
        },
        required: ['id', 'name', 'directory']
      },
      UpdateSkillData: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the skill',
            example: 'Updated Skill Name'
          },
          description: {
            type: 'string',
            description: 'Description of the skill',
            example: 'Updated description'
          },
          directory: {
            type: 'string',
            description: 'Directory path of the skill',
            example: 'updated-skill-path'
          },
          repo_owner: {
            type: 'string',
            description: 'Repository owner (if hosted remotely)',
            example: 'updated-owner'
          },
          repo_name: {
            type: 'string',
            description: 'Repository name (if hosted remotely)',
            example: 'updated-repo-name'
          },
          repo_branch: {
            type: 'string',
            description: 'Repository branch (defaults to main)',
            example: 'develop'
          },
          readme_url: {
            type: 'string',
            description: 'URL to the README file',
            example: 'https://github.com/updated-owner/updated-repo-name/blob/main/README.md'
          },
          enabled_claude: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Claude',
            example: false
          },
          enabled_codex: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Codex',
            example: true
          },
          enabled_gemini: {
            type: 'boolean',
            description: 'Whether the skill is enabled for Gemini',
            example: false
          },
          enabled_opencode: {
            type: 'boolean',
            description: 'Whether the skill is enabled for OpenCode',
            example: true
          }
        }
      },
      ToggleEnabledData: {
        type: 'object',
        properties: {
          system: {
            type: 'string',
            enum: ['claude', 'codex', 'gemini', 'opencode'],
            description: 'The system to toggle the flag for',
            example: 'claude'
          },
          value: {
            type: 'boolean',
            description: 'The new value for the flag',
            example: true
          }
        },
        required: ['system', 'value']
      }
    }
  }
};