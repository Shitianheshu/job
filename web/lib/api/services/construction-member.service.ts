/**
 * Construction Member Service
 * Handles construction member-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface ConstructionMember {
  id: string;
  constructionId: string;
  employeeId: string;
  role: string;
  startDate: string;
  endDate: string | null;
  construction?: {
    id: string;
    name: string;
  };
  employee?: {
    id: string;
    name: string;
    employeeCode?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface CreateConstructionMemberInput {
  constructionId: string;
  employeeId: string;
  role: string;
  startDate: string;
  endDate?: string | null;
}

export interface UpdateConstructionMemberInput {
  constructionId?: string;
  employeeId?: string;
  role?: string;
  startDate?: string;
  endDate?: string | null;
}

interface ConstructionMemberQueryParams extends QueryParams {
  constructionId?: string;
  employeeId?: string;
  role?: string;
}

/**
 * Get paginated list of construction members
 */
export async function getConstructionMembers(
  params?: ConstructionMemberQueryParams
): Promise<PaginatedResponse<ConstructionMember>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<ConstructionMember>>(`/construction-members${queryString}`);
}

/**
 * Get single construction member by ID
 */
export async function getConstructionMember(id: string): Promise<ConstructionMember> {
  return get<ConstructionMember>(`/construction-members/${id}`);
}

/**
 * Create new construction member
 */
export async function createConstructionMember(data: CreateConstructionMemberInput): Promise<ConstructionMember> {
  return post<ConstructionMember>('/construction-members', data);
}

/**
 * Update existing construction member
 */
export async function updateConstructionMember(
  id: string,
  data: UpdateConstructionMemberInput
): Promise<ConstructionMember> {
  return put<ConstructionMember>(`/construction-members/${id}`, data);
}

/**
 * Delete construction member
 */
export async function deleteConstructionMember(id: string): Promise<void> {
  return del<void>(`/construction-members/${id}`);
}
