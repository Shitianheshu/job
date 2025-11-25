/**
 * Memo Service
 * Handles memo-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Memo {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  constructionId: string | null;
  construction?: {
    id: string;
    name: string;
  };
  createdBy: string;
  creator?: {
    id: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateMemoInput {
  title: string;
  content: string;
  constructionId: string;
  isPinned?: boolean;
}

export interface UpdateMemoInput {
  title?: string;
  content?: string;
  isPinned?: boolean;
  constructionId?: string | null;
}

interface MemoQueryParams extends QueryParams {
  constructionId?: string;
  isPinned?: boolean;
}

/**
 * Get paginated list of memos
 */
export async function getMemos(
  params?: MemoQueryParams
): Promise<PaginatedResponse<Memo>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Memo>>(`/memos${queryString}`);
}

/**
 * Get single memo by ID
 */
export async function getMemo(id: string): Promise<Memo> {
  return get<Memo>(`/memos/${id}`);
}

/**
 * Create new memo
 */
export async function createMemo(data: CreateMemoInput): Promise<Memo> {
  return post<Memo>('/memos', data);
}

/**
 * Update existing memo
 */
export async function updateMemo(
  id: string,
  data: UpdateMemoInput
): Promise<Memo> {
  return put<Memo>(`/memos/${id}`, data);
}

/**
 * Delete memo
 */
export async function deleteMemo(id: string): Promise<void> {
  return del<void>(`/memos/${id}`);
}
