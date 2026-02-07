// swaggerJson.js - Provides the swagger definition as a JSON object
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
            example: 'local:create-mcp-app'
          },
          name: {
            type: 'string',
            description: 'Name of the skill',
            example: 'Create MCP App'
          },
          description: {
            type: 'string',
            description: 'Description of the skill',
            example: 'This skill should be used when the user asks to "create an MCP App"'
          },
          directory: {
            type: 'string',
            description: 'Directory path of the skill',
            example: 'create-mcp-app'
          },
          repo_owner: {
            type: 'string',
            description: 'Repository owner (if hosted remotely)',
            example: 'some-user'
          },
          repo_name: {
            type: 'string',
            description: 'Repository name (if hosted remotely)',
            example: 'some-repo'
          },
          repo_branch: {
            type: 'string',
            description: 'Repository branch (defaults to main)',
            example: 'main'
          },
          readme_url: {
            type: 'string',
            description: 'URL to the README file',
            example: 'https://github.com/user/repo/blob/main/README.md'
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
            example: 'local:new-skill'
          },
          name: {
            type: 'string',
            description: 'Name of the skill',
            example: 'New Skill'
          },
          description: {
            type: 'string',
            description: 'Description of the skill',
            example: 'This is a new skill'
          },
          directory: {
            type: 'string',
            description: 'Directory path of the skill',
            example: 'new-skill'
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
  },
  paths: {
    '/skills': {
      get: {
        summary: 'Get all skills',
        description: 'Retrieve a list of all skills with optional search and sorting',
        parameters: [
          {
            name: 'search',
            in: 'query',
            description: 'Search term to filter skills by name or description',
            required: false,
            schema: {
              type: 'string'
            }
          },
          {
            name: 'sortBy',
            in: 'query',
            description: 'Field to sort by (name or installed_at)',
            required: false,
            schema: {
              type: 'string'
            }
          },
          {
            name: 'sortOrder',
            in: 'query',
            description: 'Sort order (ASC or DESC)',
            required: false,
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'List of skills retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Skill' }
                    },
                    count: { type: 'number' }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Create a new skill',
        description: 'Add a new skill to the system',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateSkillData' }
            }
          }
        },
        responses: {
          '201': {
            description: 'Skill created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { $ref: '#/components/schemas/Skill' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '409': {
            description: 'Conflict - skill with this ID already exists',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/skills/{id}': {
      get: {
        summary: 'Get a skill by ID',
        description: 'Retrieve a specific skill by its ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the skill to retrieve',
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'Skill retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { $ref: '#/components/schemas/Skill' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Skill not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          }
        }
      },
      put: {
        summary: 'Update a skill',
        description: 'Update an existing skill by its ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the skill to update',
            schema: {
              type: 'string'
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateSkillData' }
            }
          }
        },
        responses: {
          '200': {
            description: 'Skill updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { $ref: '#/components/schemas/Skill' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Skill not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          }
        }
      },
      delete: {
        summary: 'Delete a skill',
        description: 'Remove a skill by its ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the skill to delete',
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'Skill deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Skill not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/skills/{id}/toggle': {
      patch: {
        summary: 'Toggle enabled flag for a skill',
        description: 'Toggle the enabled status for one of the AI systems',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of the skill',
            schema: {
              type: 'string'
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ToggleEnabledData' }
            }
          }
        },
        responses: {
          '200': {
            description: 'Skill flag toggled successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { $ref: '#/components/schemas/Skill' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Bad request - invalid system or value',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Skill not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    message: { type: 'string' }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};