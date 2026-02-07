# React Web Admin System for Skills Management

## Context

This project aims to create a React-based web administration system to view and manage the `skills` table in the SQLite database located at `db/cc-switch.db`. The database currently contains 371 skills with metadata including name, description, directory path, repository information, and enabled flags for different AI systems (Claude, Codex, Gemini, OpenCode).

**Why this is needed:**
- Provide a user-friendly interface to view and manage skills
- Enable CRUD operations on the skills table
- Allow toggling enabled flags for different AI systems
- Support searching and filtering through the large collection of skills

**Current state:**
- Project directory with initial setup (React + Node.js + monorepo structure)
- SQLite database exists with 371 skills
- SQLite Database Expert skill installed for reference

## Skills Table Schema

```sql
CREATE TABLE skills (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    directory TEXT NOT NULL,
    repo_owner TEXT,
    repo_name TEXT,
    repo_branch TEXT DEFAULT 'main',
    readme_url TEXT,
    enabled_claude BOOLEAN NOT NULL DEFAULT 0,
    enabled_codex BOOLEAN NOT NULL DEFAULT 0,
    enabled_gemini BOOLEAN NOT NULL DEFAULT 0,
    enabled_opencode BOOLEAN NOT NULL DEFAULT 0,
    installed_at INTEGER NOT NULL DEFAULT 0
);
```

## Architecture Overview

### Tech Stack

**Frontend:**
- React 18+ with TypeScript
- Vite (fast build tool and dev server)
- TanStack Query (React Query) for data fetching and caching
- Tailwind CSS v4 + shadcn/ui for UI components
- React Hook Form + Zod for form validation

**Backend:**
- Node.js + Koa
- better-sqlite3 (synchronous SQLite driver for Node.js)
- CORS enabled for local development
- RESTful API design

**Development:**
- TypeScript for type safety
- ESLint + Prettier for code quality
- Concurrent dev servers (Vite + Koa)

## Project Structure

```
skills-web-admin/
├── db/
│   └── cc-switch.db          # Existing SQLite database
├── packages/
│   ├── frontend/             # React frontend application
│   │   ├── src/
│   │   │   ├── main.tsx      # React entry point
│   │   │   ├── App.tsx       # Main app component
│   │   │   ├── components/
│   │   │   │   ├── SkillsTable.tsx   # Skills list/table view
│   │   │   │   ├── SkillForm.tsx     # Add/Edit skill form
│   │   │   │   └── SkillCard.tsx     # Individual skill display
│   │   │   ├── hooks/
│   │   │   │   └── useSkills.ts      # TanStack Query hooks
│   │   │   ├── lib/
│   │   │   │   └── api.ts            # API client functions
│   │   │   └── types/                # Type imports from shared
│   ├── backend/              # Koa backend API
│   │   ├── index.ts          # Koa server entry point
│   │   ├── db.ts             # SQLite connection and queries
│   │   ├── config/           # Configuration files
│   │   │   └── swaggerJson.ts  # Swagger/OpenAPI specification
│   │   ├── utils/            # Utility functions
│   │   │   ├── apiResponse.ts    # API response helpers
│   │   │   └── resourceHelpers.ts # Resource validation helpers
│   │   ├── routes/
│   │   │   └── skills.ts     # Skills API routes
│   │   └── tests/
│   │       └── utils/        # Test utilities
│   │           ├── constants.ts  # Test constants
│   │           └── helpers.ts    # Test helper functions
│   └── shared/               # Shared types and utilities
│       └── types/
│           └── skill.ts      # Shared TypeScript types
├── public/
├── package.json
├── pnpm-workspace.yaml       # Pnpm workspace configuration
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Current Work Progress

### Completed Implementation:

1. **Project Structure** - Created the complete monorepo structure with proper organization
2. **Backend API** - Built a Koa server with all CRUD endpoints for skills management
3. **Database Layer** - Implemented secure SQLite operations with parameterized queries
4. **Frontend** - Created React application with TanStack Query for data management
5. **UI Components** - Built SkillsTable and SkillForm components with full functionality
6. **Type Safety** - Established shared TypeScript types across frontend and backend
7. **Configuration** - Set up Vite, Tailwind CSS, and all necessary configurations
8. **API Documentation** - Integrated Swagger UI for interactive API documentation
9. **Backend Optimization** - Cleaned up unused variables, fixed TypeScript issues, and optimized swagger implementation
10. **Koa-TypeScript Best Practices** - Refactored backend with centralized error handling, Zod validation middleware, and typed context
11. **Type Safety Enhancement** - Removed all `any` types from backend, added Zod inferred types and proper TypeScript types
12. **Testing Infrastructure** - Implemented Vitest + Supertest for API integration testing with comprehensive test coverage
13. **Code Quality Refactoring** - Used `/refactor` skill to systematically improve backend code quality: extracted constants (ALLOWED_SYSTEMS, DEFAULT_SORT_BY), created helper functions (boolToInt, ensureSkillExists) to eliminate duplication, standardized API response patterns, and improved test code quality with reusable test helpers
14. **Backend Code Organization** - Systematically extracted and organized utility functions: created `utils/apiResponse.ts` for response helpers, `utils/resourceHelpers.ts` for validation, `tests/utils/` for test utilities, and `config/` for configuration files. Added `sendResponse()` helper to simplify response handling across all routes
15. **Documentation Enhancement** - Optimized Git commit guidelines with clear language usage rules (Chinese + English technical terms), and added comprehensive development workflow best practices including task management, task-decomposition skill usage, and INVEST principles

### Current Status:

- Backend is production-ready with proper error handling, validation, and testing
- Backend follows Koa-TypeScript best practices with centralized middleware patterns
- All TypeScript types are properly defined (no `any` types)
- Comprehensive integration tests implemented with Vitest + Supertest
- API endpoints are fully tested and documented with Swagger UI
- **Backend code is well-organized with clear separation of concerns:**
  - Utility functions extracted to `utils/` directory
  - Test helpers centralized in `tests/utils/`
  - Configuration files organized in `config/`
  - Response handling simplified with `sendResponse()` helper
- **Development workflow is well-documented with clear guidelines:**
  - Git commit practices with task-based workflow
  - Task management using task-decomposition skill
  - INVEST principles for task breakdown
- Frontend components are mostly implemented but need integration
- pnpm workspace commands are documented for proper monorepo management

## Implementation Plan

### Phase 1: Project Initialization

**1.1 Initialize Node.js project**
- Create `package.json` with dependencies
- Install React, TypeScript, Vite, Express, better-sqlite3
- Install TanStack Query, Tailwind CSS, shadcn/ui
- Install React Hook Form, Zod for forms

**1.2 Configure build tools**
- Create `tsconfig.json` for TypeScript configuration
- Create `vite.config.ts` for Vite bundler
- Create `tailwind.config.js` for Tailwind CSS
- Add npm scripts for dev, build, and concurrent servers

### Phase 2: Backend API Development

**2.1 Database layer** (`server/db.ts`)
- Create SQLite connection using better-sqlite3
- Implement parameterized queries for security (prevent SQL injection)
- Create functions for CRUD operations:
  - `getAllSkills()` - fetch all skills with optional filters
  - `getSkillById(id)` - fetch single skill
  - `createSkill(data)` - insert new skill
  - `updateSkill(id, data)` - update existing skill
  - `deleteSkill(id)` - delete skill
  - `toggleEnabled(id, system)` - toggle enabled flags

**2.2 API routes** (`server/routes/skills.ts`)
- `GET /api/skills` - list all skills (with search/filter query params)
- `GET /api/skills/:id` - get single skill
- `POST /api/skills` - create new skill
- `PUT /api/skills/:id` - update skill
- `DELETE /api/skills/:id` - delete skill
- `PATCH /api/skills/:id/toggle` - toggle enabled flags

**2.3 Koa server** (`server/index.ts`)
- Set up Koa with CORS middleware
- Mount skills routes
- Error handling middleware
- Listen on port 3001

### Phase 3: Frontend Development

**3.1 TypeScript types** (`src/types/skill.ts`)
- Define `Skill` interface matching database schema
- Define form validation schemas using Zod
- Export types for use across components

**3.2 API client** (`src/lib/api.ts`)
- Create fetch wrapper functions for all API endpoints
- Handle errors and response parsing
- Base URL configuration for API calls

**3.3 TanStack Query hooks** (`src/hooks/useSkills.ts`)
- `useSkills()` - fetch and cache all skills
- `useSkill(id)` - fetch single skill
- `useCreateSkill()` - mutation for creating skill
- `useUpdateSkill()` - mutation for updating skill
- `useDeleteSkill()` - mutation for deleting skill
- `useToggleEnabled()` - mutation for toggling flags
- Configure query client with proper cache invalidation

**3.4 UI Components**

`src/components/SkillsTable.tsx`:
- Display all skills in a responsive table
- Search/filter functionality (by name, description)
- Sort by columns (name, installed_at)
- Toggle switches for enabled flags (Claude, Codex, Gemini, OpenCode)
- Action buttons (Edit, Delete)
- Pagination for large datasets

`src/components/SkillForm.tsx`:
- Form for creating/editing skills
- React Hook Form + Zod validation
- Fields: id, name, description, directory, repo info, enabled flags
- Submit and cancel actions
- Error handling and validation messages

`src/App.tsx`:
- Main layout with header
- Route to SkillsTable (main view)
- Modal/dialog for SkillForm
- TanStack Query provider setup
- Tailwind CSS styling

### Phase 4: Integration & Polish

**4.1 Styling with Tailwind + shadcn/ui**
- Initialize Tailwind CSS v4 configuration
- Install shadcn/ui components (Table, Button, Dialog, Form, Input, Switch)
- Create consistent design system with proper spacing and colors
- Responsive design for mobile and desktop

**4.2 Error handling**
- Display error messages from API
- Loading states during data fetching
- Empty states when no skills exist
- Confirmation dialogs for delete operations

**4.3 Development workflow**
- Set up concurrent dev servers (Vite on :5173, Koa on :3001)
- Hot module replacement for fast development
- TypeScript type checking during development

## Critical Files to Create

### Backend Files
- `server/index.ts` - Express server setup with CORS and routes
- `server/db.ts` - SQLite connection and CRUD operations using better-sqlite3
- `server/routes/skills.ts` - RESTful API endpoints for skills management

### Frontend Files
- `src/main.tsx` - React app entry point with QueryClient provider
- `src/App.tsx` - Main application component with layout
- `src/types/skill.ts` - TypeScript interfaces and Zod schemas
- `src/lib/api.ts` - API client functions for backend communication
- `src/hooks/useSkills.ts` - TanStack Query hooks for data fetching
- `src/components/SkillsTable.tsx` - Main table view with search/filter
- `src/components/SkillForm.tsx` - Form for create/edit operations

### Configuration Files
- `package.json` - Root package with pnpm workspace setup
- `pnpm-workspace.yaml` - Workspace configuration for monorepo
- `tsconfig.json` - Base TypeScript configuration
- `tsconfig.base.json` - Shared TypeScript base config for all packages
- `vite.config.ts` - Vite bundler configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `src/index.css` - Global styles with Tailwind directives

## Security Considerations

Following SQLite Database Expert skill best practices:

1. **SQL Injection Prevention**
   - Use parameterized queries in all database operations
   - Never concatenate user input into SQL strings
   - Use better-sqlite3's prepared statements

2. **Input Validation**
   - Validate all inputs on both frontend (Zod) and backend
   - Sanitize user-provided data before database operations
   - Enforce required fields and data types

3. **Error Handling**
   - Catch and handle database errors gracefully
   - Return appropriate HTTP status codes
   - Don't expose internal error details to frontend

## Verification Steps

### 1. Backend API Testing
```bash
# Start backend server (using pnpm workspace filter)
pnpm --filter=@backend/server dev

# Test endpoints with curl or Postman
curl http://localhost:3001/api/skills
curl http://localhost:3001/api/skills/:id
```

### 2. Frontend Testing
```bash
# Start both servers concurrently
pnpm dev

# Open browser to http://localhost:5173
# Verify the following functionality:
```

**View Skills:**
- Table displays all 371 skills from database
- Columns show: name, description, repo info, enabled flags
- Search/filter works correctly
- Pagination handles large dataset

**Create Skill:**
- Click "Add Skill" button opens form
- Form validation works (required fields, format checks)
- Submit creates new skill in database
- Table updates automatically with new skill

**Edit Skill:**
- Click edit button on any skill opens form with pre-filled data
- Modify fields and submit updates the skill
- Changes reflect immediately in table

**Delete Skill:**
- Click delete button shows confirmation dialog
- Confirm deletion removes skill from database
- Table updates to remove deleted skill

**Toggle Enabled Flags:**
- Toggle switches for Claude, Codex, Gemini, OpenCode
- Clicking toggle updates database immediately
- Visual feedback shows current state

### 3. Database Integrity Check
```bash
# Verify database is not corrupted
sqlite3 db/cc-switch.db "PRAGMA integrity_check;"

# Check skills count matches
sqlite3 db/cc-switch.db "SELECT COUNT(*) FROM skills;"
```

## Additional Notes

**Skills to Use During Implementation:**
- `fullstack-developer` - For overall React + Node.js development
- `react-expert` - For React 18+ patterns and best practices
- `tailwind-v4-shadcn` - For UI styling and component setup
- `tanstack-query` - For data fetching and caching patterns
- `react-hook-form-zod` - For form validation
- `sqlite-database-expert` - For secure database operations

**Development Order:**
1. Set up project structure and dependencies first
2. Build backend API and test with curl/Postman
3. Build frontend components incrementally
4. Integrate and test end-to-end
5. Polish UI and add error handling

## Backend API Design Principles

**API Design:**
- Follow RESTful API design principles using `api-design-principles` skill
- Consistent endpoint naming: `/api/skills` (plural), `/api/skills/:id` (singular)
- Standard HTTP status codes (200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error)
- JSON responses with consistent structure
- Proper request validation and error responses
- Interactive API documentation using Swagger UI at `/api-docs`

**API Endpoints:**
- `GET /api/skills` - Retrieve all skills with optional query parameters for filtering and pagination
- `GET /api/skills/:id` - Retrieve a single skill by ID
- `POST /api/skills` - Create a new skill with proper validation
- `PUT /api/skills/:id` - Update an existing skill with full replacement
- `PATCH /api/skills/:id/toggle` - Toggle enabled flags for AI systems
- `DELETE /api/skills/:id` - Remove a skill from the database
- `GET /api-docs` - Interactive Swagger UI for API documentation

**Security & Validation:**
- Input validation for all request bodies and parameters
- SQL injection prevention using parameterized queries
- Rate limiting to prevent abuse

## Backend API Testing Strategy

**✅ Implemented Testing Infrastructure:**

The backend now has comprehensive integration tests using Vitest + Supertest.

**Test Location:**
- `packages/backend/tests/skills.test.ts` - Skills API integration tests

**Running Tests:**
```bash
# Run all tests
pnpm --filter=@backend/server test

# Watch mode (for development)
pnpm --filter=@backend/server test:watch

# Generate coverage report
pnpm --filter=@backend/server test:coverage
```

**Test Coverage:**
- ✅ GET /api/skills - List all skills with search and sorting
- ✅ GET /api/skills/:id - Get single skill by ID
- ✅ POST /api/skills - Create new skill with validation
- ✅ PUT /api/skills/:id - Update existing skill
- ✅ PATCH /api/skills/:id/toggle - Toggle enabled flags
- ✅ DELETE /api/skills/:id - Delete skill
- ✅ Error handling tests (404, 400, 409 status codes)
- ✅ Zod validation tests for request bodies

**Unit Testing:**
- Test individual functions in `packages/backend/db.ts` using Vitest
- Validate database queries with mock data
- Test error handling paths
- Verify type safety with TypeScript

**Integration Testing:**
- Test API endpoints using Supertest with Koa
- Verify proper HTTP status codes and response formats
- Test edge cases and error conditions
- Validate request body parsing and validation

**API-Specific Test Scenarios:**
1. CRUD operations with valid/invalid inputs
2. Database connection and transaction handling
3. Query parameter processing (search, sort, pagination)
4. Error response consistency
5. Performance under load (for 371 skills)

**Testing Skills for Backend:**
- `vitest` - For unit testing of Node.js functions and business logic
- `supertest` - For API endpoint integration testing with Koa
- `database-testing` - For database-specific testing patterns
- `api-testing` - For comprehensive API testing strategies
- `sqlite-database-expert` - For secure database operation testing

## Recommended Skills to Use During Implementation:

**Core Development:**
- `fullstack-developer` - For overall React + Node.js development
- `react-expert` - For React 18+ patterns and best practices
- `tailwind-v4-shadcn` - For UI styling and component setup
- `tanstack-query` - For data fetching and caching patterns
- `react-hook-form-zod` - For form validation
- `koa` - For building robust Koa-based backend
- `sqlite-database-expert` - For secure database operations

**API Design & Documentation:**
- `api-design-principles` - For RESTful API design best practices
- `openapi-spec-generation` - For generating OpenAPI specifications

**TypeScript & Type Safety:**
- `typescript-advanced-types` - For advanced TypeScript patterns in shared types
- `typescript-expert` - For overall TypeScript best practices

**Monorepo Management:**
- `monorepo-management` - For pnpm workspace setup and management
- `monorepo-architect` - For structuring the monorepo properly

**Testing & Quality:**
- `vitest` - For unit and integration testing of React components and Node.js functions
- `playwright-expert` - For comprehensive end-to-end testing of the UI
- `webapp-testing` - For general web application testing strategies

**Project Management & Planning:**
- `task-decomposition` - To break down complex tasks into manageable pieces
- `executing-plans` - To help carry out the implementation systematically
- `project-creator` - For project structure and setup assistance

**Code Quality & Maintenance:**
- `code-review-excellence` - To ensure high-quality code standards
- `refactor` - For improving code quality during development
- `commits` - For conventional commit messaging
- `spec-miner` - To understand and document existing code patterns

**Specification & Compliance:**
- `spec-to-code-compliance` - To ensure implementation matches requirements
- `find-skills` - To discover additional helpful skills during development

**Collaboration:**
- `pr-creator` - For creating well-structured pull requests if working in a team

## Testing Strategy

To help discover and resolve bugs effectively, implement the following testing approaches:

**Backend Testing:**
- Unit tests for database functions (`server/db.ts`) using Vitest
- API integration tests for all endpoints (`server/routes/skills.ts`) with SuperTest
- Parameterized query validation tests to prevent SQL injection
- Error handling tests for invalid inputs and database failures

**Frontend Testing:**
- Component unit tests for UI components using Vitest + React Testing Library
- Integration tests for form submissions and API interactions
- End-to-end tests for complete user workflows using Playwright
- Type checking validation to catch compile-time errors

**Key Test Scenarios:**
1. Database CRUD operations with various input combinations
2. Form validation with valid and invalid inputs
3. UI state changes (toggling enabled flags, pagination)
4. Error boundary handling and user feedback
5. Concurrent user operations (if applicable)

**Bug Discovery Approach:**
- Test with boundary values (empty strings, max length fields)
- Test error paths (database failures, network timeouts)
- Validate sanitization of user inputs
- Verify data consistency between frontend and backend
- Test pagination with large datasets (edge cases with 371 skills)

## Key Success Criteria:
- All 371 skills display correctly in the table
- CRUD operations work without errors
- No SQL injection vulnerabilities
- Responsive design works on mobile and desktop
- Fast performance with TanStack Query caching

## Project Structure & Shared Types

The monorepo structure enables code sharing between frontend and backend, particularly type definitions. The `/packages/shared/types` directory will contain TypeScript interfaces that both frontend and backend can import, ensuring type consistency across the entire application.

**Shared Types Benefits:**
- Consistent data contracts between frontend and backend
- Compile-time safety when API shapes change
- Reduced duplication of type definitions
- Improved developer experience with consistent typing

**Monorepo Management:**
- Use pnpm workspaces for efficient dependency management
- Link packages automatically with proper TypeScript path mappings
- Streamlined development workflow with shared tooling
- Atomic commits affecting multiple packages

## pnpm Workspace Commands

This project uses pnpm workspaces for monorepo management. Use the following commands:

### Running Development Servers

**Backend only:**
```bash
pnpm --filter=@backend/server dev
```

**Frontend only:**
```bash
pnpm --filter=@frontend/app dev
```

**Both servers concurrently (recommended):**
```bash
pnpm dev
```

### Package Management

**Install dependencies for all packages:**
```bash
pnpm install
```

**Install dependency in specific package:**
```bash
pnpm --filter=@backend/server add <package-name>
pnpm --filter=@frontend/app add <package-name>
```

**Run scripts in specific package:**
```bash
pnpm --filter=@backend/server <script-name>
```

### Type Checking

**Check all packages:**
```bash
pnpm type-check
```

**Check backend only:**
```bash
pnpm type-check:backend
```

## Avoiding Deviations from Plan

To ensure strict adherence to the plan:

1. **Skill Activation**: Ensure all recommended skills are activated before proceeding with code changes
2. **Package Manager**: Use pnpm workspace commands as documented in the "pnpm Workspace Commands" section above. Always use `pnpm --filter=<package-name>` for package-specific operations
3. **File Structure**: Maintain the exact project structure outlined in the plan
4. **Git Operations**: Initialize git and create appropriate commits as development progresses
5. **Documentation**: Maintain documentation files like this claude.md as specified
6. **Version Management**: Use Volta to pin Node.js versions consistently
7. **Confirmation Workflow**: Always wait for explicit user confirmation before proceeding to the next task after identifying an issue

## Development Workflow Best Practices

### Task Management

**使用 Task 工具进行任务跟踪：**
- 对于复杂的多步骤任务，使用 `TaskCreate` 创建任务列表
- 开始工作前使用 `TaskUpdate` 将任务状态设为 `in_progress`
- 完成后立即使用 `TaskUpdate` 将任务状态设为 `completed`
- 使用 `TaskList` 查看所有任务的状态和进度

**任务分解原则（使用 task-decomposition skill）：**
- 当遇到复杂任务时，主动使用 `/task-decomposition` skill 进行分解
- 遵循 INVEST 原则：
  - **I**ndependent（独立）：任务之间尽量独立，减少依赖
  - **N**egotiable（可协商）：任务范围可以调整
  - **V**aluable（有价值）：每个任务都应该产生可见的价值
  - **E**stimable（可估算）：任务大小应该可以估算（通常 1-4 小时）
  - **S**mall（小）：任务足够小，可以在短时间内完成
  - **T**estable（可测试）：有明确的验收标准

**任务执行工作流：**
1. 使用 task-decomposition 分解复杂任务
2. 使用 TaskCreate 创建任务列表
3. 按推荐顺序执行任务（通常从最小、最独立的任务开始）
4. 每完成一个任务：
   - 验证代码正确性（TypeScript 编译、测试通过）
   - 提交 git 保存代码
   - 使用 TaskUpdate 标记任务为 completed
5. 继续下一个任务

## Next Steps

1. Backend API 完成后先进行测试，等待用户确认后再继续前端或其他部分
2. 后端 API 完成与测试 (Backend API completion and testing)
3. 前端组件开发与集成 (Frontend components development and integration)
4. 整体功能测试与调试 (Overall functionality testing and debugging)
5. 错误处理与日志记录完善 (Error handling and logging enhancement)
6. 自动化测试流程建立 (Automated testing pipeline setup)

## Git Commit Guidelines

### General Commit Practices
- Include all modified files in commits, including those not yet tracked by Git
- Make atomic commits that address a single logical change
- **完成一个 task 后立即提交 git 保存代码**
  - 每个 task 对应一个独立的提交
  - 提交前确保 TypeScript 编译通过
  - 避免在一个提交中混合多个 task 的更改
- Write clear, descriptive commit messages that explain the "why" behind changes
- Use present tense and imperative mood in commit descriptions
- Verify all changes are intentional before committing

### 提交信息约定

本项目采用基于 Vue.js 的 conventional commit 格式：

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

#### 格式规则
- **type**: 必需。表示提交的类型（见下列表）。
- **scope**: 可选。支持中英文，表示影响的模块，如 `frontend`、`backend`、`db`、`api`、`components`、`ci`、`build`、`docs` 等常见模块，也可使用特定功能模块如 `formula`、`parser`、`git`、`CMake` 等。
- **description**: 必需。中文 + 英文专有名词/术语，描述变更内容，长度 5-80 字符。
- **body**: 可选。提供更详细的背景信息、动机或变更原因（如果需要）。
- **footer**: 可选。用于标注破坏性更改或关联问题/PR编号。

#### 提交类型
- `feat`: 新功能实现
- `fix`: 修复 bug
- `docs`: 文档更新
- `dx`: 开发者体验改进 (Developer Experience)
- `style`: 代码风格调整 (不影响逻辑)
- `refactor`: 重构 (不新增功能)
- `perf`: 性能优化
- `test`: 添加或修改测试
- `workflow`: 工作流配置变更
- `build`: 构建系统或外部依赖
- `ci`: 持续集成设置
- `chore`: 维护任务 (无生产代码变更)
- `types`: 类型定义变更
- `wip`: 工作进行中
- `revert`: 撤销之前提交

#### 最佳实践

**语言使用规范：**
- **type**：必须使用上述列出的英文关键词（如 `feat`、`fix`、`refactor` 等）
- **scope**：推荐使用英文（如 `api`、`backend`、`tests`），保持简洁
- **description**：使用中文描述，技术术语保留英文
  - 技术术语示例：API、CRUD、SQL、TypeScript、React、Koa 等
  - 文件名/目录名保留原样：如 `skills.ts`、`utils/helpers.ts`
  - 示例：`添加 skills CRUD 端点`、`提取 API 响应辅助函数`
- **body/footer**：同 description 规则，中文为主，技术术语用英文

**格式规范：**
- 保持第一行（subject）在 50 个字符以内
- description 首字母大写（中文无需考虑）
- 不要以句号结尾
- 如需详细说明，在 body 中添加（每行不超过 72 字符）
- 在 footer 中引用相关 issue 或 PR（如适用）

**文档 scope 命名规范：**
- 文档文件的 scope 应匹配实际文件名（小写，去除扩展名）
- `CLAUDE.md` → `docs(claude)`
- `README.md` → `docs(readme)`
- `CONTRIBUTING.md` → `docs(contributing)`

#### 示例
- `feat(api): 添加 skills CRUD 端点`
- `fix(db): 解决 skill 查询中的 SQL 注入漏洞`
- `refactor(components): 改进 SkillsTable 性能`
- `docs(claude): 更新项目实现进度和最佳实践`
- `docs(readme): 更新安装说明`
- `test(backend): 为技能创建添加集成测试`
- `chore(ci): 更新构建管道依赖项`

#### 重要注意事项
- 当进行 git 提交时，不要在提交信息中添加联名作者信息（如"Co-Authored-By:", "Signed-off-by:"等）
- 对于协作工作，请优先配对或在提交描述本身中明确归属
- 适当地使用恢复提交来撤销有问题的更改
- 与现有提交历史模式保持一致