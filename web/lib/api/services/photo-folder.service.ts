/**
 * Photo Folder Service
 * Handles photo folder-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PhotoFolder, PaginatedResponse, QueryParams } from '../types';

interface PhotoFolderQueryParams extends QueryParams {
  constructionId?: string;
}

/**
 * Get paginated list of photo folders
 */
export async function getPhotoFolders(
  params?: PhotoFolderQueryParams
): Promise<PaginatedResponse<PhotoFolder>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<PhotoFolder>>(`/photo-folders${queryString}`);
}

/**
 * Get single photo folder by ID
 */
export async function getPhotoFolder(id: string): Promise<PhotoFolder> {
  return get<PhotoFolder>(`/photo-folders/${id}`);
}

/**
 * Create new photo folder
 */
export async function createPhotoFolder(data: {
  constructionId: string;
  name: string;
  description?: string;
}): Promise<PhotoFolder> {
  return post<PhotoFolder>('/photo-folders', data);
}

/**
 * Update existing photo folder
 */
export async function updatePhotoFolder(
  id: string,
  data: {
    name?: string;
    description?: string;
  }
): Promise<PhotoFolder> {
  return put<PhotoFolder>(`/photo-folders/${id}`, data);
}

/**
 * Delete photo folder
 */
export async function deletePhotoFolder(id: string): Promise<void> {
  return del(`/photo-folders/${id}`);
}
