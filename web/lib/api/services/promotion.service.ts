/**
 * Promotion Service
 * Handles promotion-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Promotion {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  status: 'DRAFT' | 'ACTIVE' | 'EXPIRED';
  startDate: string;
  endDate: string | null;
  targetCustomerIds: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreatePromotionInput {
  title: string;
  description?: string | null;
  content?: string | null;
  status: 'DRAFT' | 'ACTIVE' | 'EXPIRED';
  startDate: string;
  endDate?: string | null;
  targetCustomerIds?: string | null;
}

/**
 * Get paginated list of promotions
 */
export async function getPromotions(
  params?: QueryParams
): Promise<PaginatedResponse<Promotion>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Promotion>>(`/promotions${queryString}`);
}

/**
 * Create new promotion
 */
export async function createPromotion(data: CreatePromotionInput): Promise<Promotion> {
  return post<Promotion>('/promotions', data);
}

/**
 * Delete promotion
 */
export async function deletePromotion(id: string): Promise<void> {
  return del<void>(`/promotions/${id}`);
}
