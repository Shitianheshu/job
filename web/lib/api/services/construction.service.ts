/**
 * Construction Service
 * Handles construction-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Construction,
  CreateConstructionInput,
  UpdateConstructionInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface ConstructionQueryParams extends QueryParams {
  propertyId?: string;
  customerId?: string;
  status?: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

/**
 * Get paginated list of constructions
 */
export async function getConstructions(
  params?: ConstructionQueryParams
): Promise<PaginatedResponse<Construction>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Construction>>(`/constructions${queryString}`);
}

/**
 * Get single construction by ID
 */
export async function getConstruction(id: string): Promise<Construction> {
  return get<Construction>(`/constructions/${id}`);
}

/**
 * Create new construction
 */
export async function createConstruction(
  data: CreateConstructionInput
): Promise<Construction> {
  return post<Construction>('/constructions', data);
}

/**
 * Update existing construction
 */
export async function updateConstruction(
  id: string,
  data: UpdateConstructionInput
): Promise<Construction> {
  return put<Construction>(`/constructions/${id}`, data);
}

/**
 * Delete construction
 */
export async function deleteConstruction(id: string): Promise<void> {
  return del<void>(`/constructions/${id}`);
}
