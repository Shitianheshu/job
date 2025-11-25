/**
 * Property Service
 * Handles property-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Property,
  CreatePropertyInput,
  UpdatePropertyInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface PropertyQueryParams extends QueryParams {
  customerId?: string;
}

/**
 * Get paginated list of properties
 */
export async function getProperties(
  params?: PropertyQueryParams
): Promise<PaginatedResponse<Property>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Property>>(`/properties${queryString}`);
}

/**
 * Get single property by ID
 */
export async function getProperty(id: string): Promise<Property> {
  return get<Property>(`/properties/${id}`);
}

/**
 * Create new property
 */
export async function createProperty(data: CreatePropertyInput): Promise<Property> {
  return post<Property>('/properties', data);
}

/**
 * Update existing property
 */
export async function updateProperty(
  id: string,
  data: UpdatePropertyInput
): Promise<Property> {
  return put<Property>(`/properties/${id}`, data);
}

/**
 * Delete property
 */
export async function deleteProperty(id: string): Promise<void> {
  return del<void>(`/properties/${id}`);
}
