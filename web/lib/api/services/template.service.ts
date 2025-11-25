/**
 * Template Service
 * Handles template-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Template {
  id: string;
  type: string;
  name: string;
  description: string | null;
  content: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateTemplateInput {
  type: string;
  name: string;
  description?: string | null;
  content?: string | null;
}

/**
 * Get paginated list of templates
 */
export async function getTemplates(
  params?: QueryParams
): Promise<PaginatedResponse<Template>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Template>>(`/templates${queryString}`);
}

/**
 * Create new template
 */
export async function createTemplate(data: CreateTemplateInput): Promise<Template> {
  return post<Template>('/templates', data);
}

/**
 * Delete template
 */
export async function deleteTemplate(id: string): Promise<void> {
  return del<void>(`/templates/${id}`);
}
