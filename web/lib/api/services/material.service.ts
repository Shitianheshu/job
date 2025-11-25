/**
 * Material Service
 * Handles material-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Material,
  CreateMaterialInput,
  UpdateMaterialInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface MaterialQueryParams extends QueryParams {
  preferredVendorId?: string;
}

/**
 * Get paginated list of materials
 */
export async function getMaterials(
  params?: MaterialQueryParams
): Promise<PaginatedResponse<Material>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Material>>(`/materials${queryString}`);
}

/**
 * Get single material by ID
 */
export async function getMaterial(id: string): Promise<Material> {
  return get<Material>(`/materials/${id}`);
}

/**
 * Create new material
 */
export async function createMaterial(data: CreateMaterialInput): Promise<Material> {
  return post<Material>('/materials', data);
}

/**
 * Update existing material
 */
export async function updateMaterial(
  id: string,
  data: UpdateMaterialInput
): Promise<Material> {
  return put<Material>(`/materials/${id}`, data);
}

/**
 * Delete material
 */
export async function deleteMaterial(id: string): Promise<void> {
  return del<void>(`/materials/${id}`);
}
