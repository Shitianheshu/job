/**
 * Document Folder Service
 * Handles document folder-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { DocumentFolder, PaginatedResponse, QueryParams } from '../types';

interface DocumentFolderQueryParams extends QueryParams {
  constructionId?: string;
}

/**
 * Get paginated list of document folders
 */
export async function getDocumentFolders(
  params?: DocumentFolderQueryParams
): Promise<PaginatedResponse<DocumentFolder>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<DocumentFolder>>(`/document-folders${queryString}`);
}

/**
 * Get single document folder by ID
 */
export async function getDocumentFolder(id: string): Promise<DocumentFolder> {
  return get<DocumentFolder>(`/document-folders/${id}`);
}

/**
 * Create new document folder
 */
export async function createDocumentFolder(data: {
  constructionId: string;
  name: string;
  description?: string;
}): Promise<DocumentFolder> {
  return post<DocumentFolder>('/document-folders', data);
}

/**
 * Update existing document folder
 */
export async function updateDocumentFolder(
  id: string,
  data: {
    name?: string;
    description?: string;
  }
): Promise<DocumentFolder> {
  return put<DocumentFolder>(`/document-folders/${id}`, data);
}

/**
 * Delete document folder
 */
export async function deleteDocumentFolder(id: string): Promise<void> {
  return del(`/document-folders/${id}`);
}
