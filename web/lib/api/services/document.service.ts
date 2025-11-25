/**
 * Document Service
 * Handles document-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Document {
  id: string;
  title: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  version: number;
  isPublic: boolean;
  constructionId: string | null;
  construction?: {
    id: string;
    name: string;
  };
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDocumentInput {
  title: string;
  constructionId?: string | null;
  isPublic?: boolean;
  file: File;
}

export interface UpdateDocumentInput {
  title?: string;
  isPublic?: boolean;
  constructionId?: string | null;
}

interface DocumentQueryParams extends QueryParams {
  constructionId?: string;
}

/**
 * Get paginated list of documents
 */
export async function getDocuments(
  params?: DocumentQueryParams
): Promise<PaginatedResponse<Document>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Document>>(`/documents${queryString}`);
}

/**
 * Get single document by ID
 */
export async function getDocument(id: string): Promise<Document> {
  return get<Document>(`/documents/${id}`);
}

/**
 * Create new document
 */
export async function createDocument(data: CreateDocumentInput): Promise<Document> {
  const formData = new FormData();
  formData.append('title', data.title);
  if (data.constructionId) formData.append('constructionId', data.constructionId);
  if (data.isPublic !== undefined) formData.append('isPublic', String(data.isPublic));
  formData.append('file', data.file);

  return post<Document>('/documents', formData);
}

/**
 * Update existing document
 */
export async function updateDocument(
  id: string,
  data: UpdateDocumentInput
): Promise<Document> {
  return put<Document>(`/documents/${id}`, data);
}

/**
 * Delete document
 */
export async function deleteDocument(id: string): Promise<void> {
  return del<void>(`/documents/${id}`);
}
