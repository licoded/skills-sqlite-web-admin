import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Skill } from '../../../shared/types/skill';

// Define the form schema with Zod
const skillSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  directory: z.string().min(1, 'Directory is required'),
  repo_owner: z.string().optional(),
  repo_name: z.string().optional(),
  repo_branch: z.string().optional(),
  readme_url: z.string().optional(),
  enabled_claude: z.boolean(),
  enabled_codex: z.boolean(),
  enabled_gemini: z.boolean(),
  enabled_opencode: z.boolean(),
});

type SkillFormData = z.infer<typeof skillSchema>;

interface SkillFormProps {
  skill?: Skill;
  onSubmit: (data: SkillFormData) => void;
  onCancel: () => void;
  submitting?: boolean;
}

const SkillForm: React.FC<SkillFormProps> = ({ skill, onSubmit, onCancel, submitting }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
    defaultValues: skill || {
      id: '',
      name: '',
      description: '',
      directory: '',
      repo_owner: '',
      repo_name: '',
      repo_branch: 'main',
      readme_url: '',
      enabled_claude: false,
      enabled_codex: false,
      enabled_gemini: false,
      enabled_opencode: false,
    },
  });

  // Watch the values to update the form dynamically if needed
  const watchedValues = watch();

  const handleToggleChange = (field: keyof SkillFormData) => {
    setValue(field, !watchedValues[field] as any, { shouldDirty: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-6">
          <label htmlFor="id" className="block text-sm font-medium text-gray-700">
            ID
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="id"
              {...register('id')}
              disabled={!!skill} // Disable ID field when editing
              className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                !!skill ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
            {errors.id && (
              <p className="mt-2 text-sm text-red-600">{errors.id.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="name"
              {...register('name')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <div className="mt-1">
            <textarea
              id="description"
              rows={3}
              {...register('description')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.description && (
              <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="directory" className="block text-sm font-medium text-gray-700">
            Directory
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="directory"
              {...register('directory')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.directory && (
              <p className="mt-2 text-sm text-red-600">{errors.directory.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="repo_owner" className="block text-sm font-medium text-gray-700">
            Repository Owner
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="repo_owner"
              {...register('repo_owner')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.repo_owner && (
              <p className="mt-2 text-sm text-red-600">{errors.repo_owner.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="repo_name" className="block text-sm font-medium text-gray-700">
            Repository Name
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="repo_name"
              {...register('repo_name')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.repo_name && (
              <p className="mt-2 text-sm text-red-600">{errors.repo_name.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="repo_branch" className="block text-sm font-medium text-gray-700">
            Repository Branch
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="repo_branch"
              {...register('repo_branch')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.repo_branch && (
              <p className="mt-2 text-sm text-red-600">{errors.repo_branch.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="readme_url" className="block text-sm font-medium text-gray-700">
            README URL
          </label>
          <div className="mt-1">
            <input
              type="text"
              id="readme_url"
              {...register('readme_url')}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            {errors.readme_url && (
              <p className="mt-2 text-sm text-red-600">{errors.readme_url.message}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-6">
          <legend className="text-sm font-medium text-gray-900">AI System Enabled Flags</legend>
          <div className="mt-4 space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="enabled_claude"
                {...register('enabled_claude')}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="enabled_claude" className="ml-3 block text-sm font-medium text-gray-700">
                Claude
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="enabled_codex"
                {...register('enabled_codex')}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="enabled_codex" className="ml-3 block text-sm font-medium text-gray-700">
                Codex
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="enabled_gemini"
                {...register('enabled_gemini')}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="enabled_gemini" className="ml-3 block text-sm font-medium text-gray-700">
                Gemini
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="enabled_opencode"
                {...register('enabled_opencode')}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="enabled_opencode" className="ml-3 block text-sm font-medium text-gray-700">
                OpenCode
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : skill ? 'Update Skill' : 'Create Skill'}
        </button>
      </div>
    </form>
  );
};

export default SkillForm;