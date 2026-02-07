import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { Skill } from '../shared/types/skill';

// Get the current directory to construct the correct database path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to the SQLite database using an absolute path
const dbPath = path.resolve(__dirname, '..', '..', 'db', 'cc-switch.db');
const db = new Database(dbPath);

// Create the database instance with connection options
db.pragma('journal_mode = WAL'); // Enable WAL mode for better concurrency

// Type guard to ensure we have the expected schema
function validateSkillSchema() {
  try {
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='skills'").all();
    if (tables.length === 0) {
      throw new Error('Skills table does not exist in the database');
    }

    // Check if the skills table has the expected columns
    const columns = db.prepare("PRAGMA table_info(skills)").all() as Array<{name: string}>;
    const columnNames = columns.map((col) => col.name);

    const expectedColumns = [
      'id', 'name', 'description', 'directory',
      'repo_owner', 'repo_name', 'repo_branch', 'readme_url',
      'enabled_claude', 'enabled_codex', 'enabled_gemini', 'enabled_opencode',
      'installed_at'
    ];

    for (const col of expectedColumns) {
      if (!columnNames.includes(col)) {
        throw new Error(`Missing expected column '${col}' in skills table`);
      }
    }

    console.log('Database schema validation passed');
  } catch (error) {
    console.error('Database schema validation failed:', error);
    throw error;
  }
}

validateSkillSchema();

// Functions for CRUD operations on skills

export function getAllSkills(search?: string, sortBy?: string, sortOrder?: string): Skill[] {
  let query = 'SELECT * FROM skills';
  const params: string[] = [];

  if (search) {
    query += ` WHERE name LIKE ? OR description LIKE ?`;
    params.push(`%${search}%`, `%${search}%`);
  }

  // Default sort by name if not specified
  if (!sortBy || !['name', 'installed_at'].includes(sortBy)) {
    sortBy = 'name';
  }

  // Default sort order is ascending
  if (!sortOrder || !['ASC', 'DESC'].includes(sortOrder.toUpperCase())) {
    sortOrder = 'ASC';
  }

  query += ` ORDER BY ${sortBy} ${sortOrder}`;

  return db.prepare(query).all(...params) as Skill[];
}

export function getSkillById(id: string): Skill | undefined {
  return db.prepare('SELECT * FROM skills WHERE id = ?').get(id) as Skill | undefined;
}

export function createSkill(skill: Partial<Skill>): Skill | undefined {
  const {
    id, name, description, directory, repo_owner, repo_name,
    repo_branch, readme_url, enabled_claude, enabled_codex,
    enabled_gemini, enabled_opencode
  } = skill;

  const stmt = db.prepare(`
    INSERT INTO skills (
      id, name, description, directory, repo_owner, repo_name,
      repo_branch, readme_url, enabled_claude, enabled_codex,
      enabled_gemini, enabled_opencode, installed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id, name, description, directory, repo_owner, repo_name,
    repo_branch || 'main', readme_url,
    enabled_claude ? 1 : 0, enabled_codex ? 1 : 0,
    enabled_gemini ? 1 : 0, enabled_opencode ? 1 : 0,
    Date.now()
  );

  return getSkillById(id!);
}

export function updateSkill(id: string, skill: Partial<Skill>): Skill | undefined {
  // Build dynamic SET clause based on provided fields
  const updates = [];
  const params = [];

  for (const [key, value] of Object.entries(skill)) {
    if (key !== 'id' && key !== 'installed_at') { // Don't allow changing id or installed_at
      updates.push(`${key} = ?`);
      params.push(value);
    }
  }

  if (updates.length === 0) {
    throw new Error('No fields to update');
  }

  params.push(id); // Add ID for WHERE clause

  const query = `UPDATE skills SET ${updates.join(', ')} WHERE id = ?`;
  const stmt = db.prepare(query);
  stmt.run(...params);

  return getSkillById(id);
}

export function deleteSkill(id: string) {
  const stmt = db.prepare('DELETE FROM skills WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0; // Return true if a row was deleted
}

export function toggleEnabledFlag(id: string, system: string, value: boolean) {
  const allowedSystems = ['claude', 'codex', 'gemini', 'opencode'];

  if (!allowedSystems.includes(system)) {
    throw new Error(`Invalid system: ${system}. Must be one of: ${allowedSystems.join(', ')}`);
  }

  const column = `enabled_${system}`;
  const stmt = db.prepare(`UPDATE skills SET ${column} = ? WHERE id = ?`);
  const result = stmt.run(value ? 1 : 0, id);

  if (result.changes === 0) {
    return null; // Skill not found
  }

  return getSkillById(id);
}