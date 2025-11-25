/**
 * Construction Type Service
 * Handles construction type-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  ConstructionType,
  PaginatedResponse,
  QueryParams,
} from '../types';

/**
 * Get paginated list of construction types
 */
export async function getConstructionTypes(
  params?: QueryParams
): Promise<PaginatedResponse<ConstructionType>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<ConstructionType>>(`/construction-types${queryString}`);
}

/**
 * Get single construction type by ID
 */
export async function getConstructionType(id: string): Promise<ConstructionType> {
  return get<ConstructionType>(`/construction-types/${id}`);
}

/**
 * Create new construction type
 */
export async function createConstructionType(data: { name: string; description?: string }): Promise<ConstructionType> {
  return post<ConstructionType>('/construction-types', data);
}

/**
 * Update existing construction type
 */
export async function updateConstructionType(
  id: string,
  data: { name?: string; description?: string }
): Promise<ConstructionType> {
  return put<ConstructionType>(`/construction-types/${id}`, data);
}

/**
 * Delete construction type
 */
export async function deleteConstructionType(id: string): Promise<void> {
  return del(`/construction-types/${id}`);
}
