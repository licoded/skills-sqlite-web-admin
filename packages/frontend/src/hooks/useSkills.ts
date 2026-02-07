import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { skillsApi } from '../lib/api';
import { Skill, CreateSkillData, UpdateSkillData, ToggleEnabledData } from '../../../shared/types/skill';

export function useSkills(search?: string, sortBy?: string, sortOrder?: string) {
  return useQuery({
    queryKey: ['skills', search, sortBy, sortOrder],
    queryFn: () => skillsApi.getAll(search, sortBy, sortOrder).then(res => res.data),
  });
}

export function useSkill(id: string) {
  return useQuery({
    queryKey: ['skill', id],
    queryFn: () => skillsApi.getById(id).then(res => res.data),
    enabled: !!id, // Only run query if id is provided
  });
}

export function useCreateSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (skill: CreateSkillData) => skillsApi.create(skill),
    onSuccess: () => {
      // Invalidate and refetch skills list
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}

export function useUpdateSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, skill }: { id: string; skill: UpdateSkillData }) =>
      skillsApi.update(id, skill),
    onSuccess: (_, variables) => {
      // Invalidate and refetch the specific skill and the skills list
      queryClient.invalidateQueries({ queryKey: ['skill', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}

export function useDeleteSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => skillsApi.delete(id),
    onSuccess: () => {
      // Invalidate and refetch skills list
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}

export function useToggleEnabled() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, toggleData }: { id: string; toggleData: ToggleEnabledData }) =>
      skillsApi.toggleEnabled(id, toggleData),
    onSuccess: (_, variables) => {
      // Invalidate and refetch the specific skill and the skills list
      queryClient.invalidateQueries({ queryKey: ['skill', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });
}