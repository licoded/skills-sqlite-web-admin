import { Skill, CreateSkillData, UpdateSkillData, ToggleEnabledData } from '../../../shared/types/skill';

const API_BASE_URL = 'http://localhost:3001/api';

// Generic API call function
async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Skills API functions
export const skillsApi = {
  getAll: (search?: string, sortBy?: string, sortOrder?: string) => {
    let url = '/skills';
    const params = new URLSearchParams();

    if (search) params.append('search', search);
    if (sortBy) params.append('sortBy', sortBy);
    if (sortOrder) params.append('sortOrder', sortOrder);

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    return apiCall<{ success: boolean; data: Skill[]; count: number }>(url);
  },

  getById: (id: string) => {
    return apiCall<{ success: boolean; data: Skill }>(`/skills/${id}`);
  },

  create: (skill: CreateSkillData) => {
    return apiCall<{ success: boolean; data: Skill; message: string }>(`/skills`, {
      method: 'POST',
      body: JSON.stringify(skill),
    });
  },

  update: (id: string, skill: UpdateSkillData) => {
    return apiCall<{ success: boolean; data: Skill; message: string }>(`/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(skill),
    });
  },

  delete: (id: string) => {
    return apiCall<{ success: boolean; message: string }>(`/skills/${id}`, {
      method: 'DELETE',
    });
  },

  toggleEnabled: (id: string, toggleData: ToggleEnabledData) => {
    return apiCall<{ success: boolean; data: Skill; message: string }>(`/skills/${id}/toggle`, {
      method: 'PATCH',
      body: JSON.stringify(toggleData),
    });
  },
};