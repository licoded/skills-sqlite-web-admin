export interface Skill {
  id: string;
  name: string;
  description?: string;
  directory: string;
  repo_owner?: string;
  repo_name?: string;
  repo_branch?: string;
  readme_url?: string;
  enabled_claude: boolean;
  enabled_codex: boolean;
  enabled_gemini: boolean;
  enabled_opencode: boolean;
  installed_at: number;
}

export interface CreateSkillData {
  id: string;
  name: string;
  description?: string;
  directory: string;
  repo_owner?: string;
  repo_name?: string;
  repo_branch?: string;
  readme_url?: string;
  enabled_claude: boolean;
  enabled_codex: boolean;
  enabled_gemini: boolean;
  enabled_opencode: boolean;
}

export interface UpdateSkillData {
  name?: string;
  description?: string;
  directory?: string;
  repo_owner?: string;
  repo_name?: string;
  repo_branch?: string;
  readme_url?: string;
  enabled_claude?: boolean;
  enabled_codex?: boolean;
  enabled_gemini?: boolean;
  enabled_opencode?: boolean;
}

export interface ToggleEnabledData {
  system: 'claude' | 'codex' | 'gemini' | 'opencode';
  value: boolean;
}