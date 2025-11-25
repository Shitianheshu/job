/**
 * Role Service
 * Handles role-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams, Role } from '../types';

export interface CreateRoleInput {
  name: string;
  code: string;
  description?: string | null;
  isActive?: boolean;
}

export interface UpdateRoleInput {
  name?: string;
  code?: string;
  description?: string | null;
  isActive?: boolean;
}

/**
 * Get paginated list of roles
 */
export async function getRoles(
  params?: QueryParams
): Promise<PaginatedResponse<Role>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Role>>(`/roles${queryString}`);
}

/**
 * Get single role by ID
 */
export async function getRole(id: string): Promise<Role> {
  return get<Role>(`/roles/${id}`);
}

/**
 * Create new role
 */
export async function createRole(data: CreateRoleInput): Promise<Role> {
  return post<Role>('/roles', data);
}

/**
 * Update existing role
 */
export async function updateRole(id: string, data: UpdateRoleInput): Promise<Role> {
  return put<Role>(`/roles/${id}`, data);
}

/**
 * Delete role
 */
export async function deleteRole(id: string): Promise<void> {
  return del<void>(`/roles/${id}`);
}
