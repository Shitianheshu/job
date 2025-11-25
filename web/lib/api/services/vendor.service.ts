/**
 * Vendor Service
 * Handles vendor-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Vendor,
  CreateVendorInput,
  UpdateVendorInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface VendorQueryParams extends QueryParams {
  vendorType?: 'SUPPLIER' | 'SUBCONTRACTOR' | 'OTHER';
}

/**
 * Get paginated list of vendors
 */
export async function getVendors(
  params?: VendorQueryParams
): Promise<PaginatedResponse<Vendor>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Vendor>>(`/vendors${queryString}`);
}

/**
 * Get single vendor by ID
 */
export async function getVendor(id: string): Promise<Vendor> {
  return get<Vendor>(`/vendors/${id}`);
}

/**
 * Create new vendor
 */
export async function createVendor(data: CreateVendorInput): Promise<Vendor> {
  return post<Vendor>('/vendors', data);
}

/**
 * Update existing vendor
 */
export async function updateVendor(id: string, data: UpdateVendorInput): Promise<Vendor> {
  return put<Vendor>(`/vendors/${id}`, data);
}

/**
 * Delete vendor
 */
export async function deleteVendor(id: string): Promise<void> {
  return del<void>(`/vendors/${id}`);
}
