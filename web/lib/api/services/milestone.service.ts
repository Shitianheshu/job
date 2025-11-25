/**
 * Milestone Service
 * Handles milestone-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Milestone {
  id: string;
  constructionId: string;
  name: string;
  description: string | null;
  targetDate: string;
  actualDate: string | null;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  order: number | null;
  construction?: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export interface CreateMilestoneInput {
  constructionId: string;
  name: string;
  description?: string | null;
  targetDate: string;
  actualDate?: string | null;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  order?: number | null;
}

export interface UpdateMilestoneInput {
  constructionId?: string;
  name?: string;
  description?: string | null;
  targetDate?: string;
  actualDate?: string | null;
  status?: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  order?: number | null;
}

interface MilestoneQueryParams extends QueryParams {
  constructionId?: string;
  status?: string;
}

/**
 * Get paginated list of milestones
 */
export async function getMilestones(
  params?: MilestoneQueryParams
): Promise<PaginatedResponse<Milestone>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Milestone>>(`/milestones${queryString}`);
}

/**
 * Get single milestone by ID
 */
export async function getMilestone(id: string): Promise<Milestone> {
  return get<Milestone>(`/milestones/${id}`);
}

/**
 * Create new milestone
 */
export async function createMilestone(data: CreateMilestoneInput): Promise<Milestone> {
  return post<Milestone>('/milestones', data);
}

/**
 * Update existing milestone
 */
export async function updateMilestone(
  id: string,
  data: UpdateMilestoneInput
): Promise<Milestone> {
  return put<Milestone>(`/milestones/${id}`, data);
}

/**
 * Delete milestone
 */
export async function deleteMilestone(id: string): Promise<void> {
  return del<void>(`/milestones/${id}`);
}
