/**
 * Photo Service
 * Handles photo-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Photo {
  id: string;
  title: string;
  description: string | null;
  fileName: string;
  filePath: string;
  fileSize: number;
  width: number | null;
  height: number | null;
  takenAt: string | null;
  constructionId: string | null;
  construction?: {
    id: string;
    name: string;
  };
  uploadedBy: string;
  url: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePhotoInput {
  title: string;
  description?: string | null;
  constructionId?: string | null;
  folderId?: string | null;
  takenAt?: string | null;
  file: File;
}

export interface UpdatePhotoInput {
  title?: string;
  description?: string | null;
  constructionId?: string | null;
  takenAt?: string | null;
}

interface PhotoQueryParams extends QueryParams {
  constructionId?: string;
}

/**
 * Get paginated list of photos
 */
export async function getPhotos(
  params?: PhotoQueryParams
): Promise<PaginatedResponse<Photo>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Photo>>(`/photos${queryString}`);
}

/**
 * Get single photo by ID
 */
export async function getPhoto(id: string): Promise<Photo> {
  return get<Photo>(`/photos/${id}`);
}

/**
 * Create new photo
 */
export async function createPhoto(data: CreatePhotoInput): Promise<Photo> {
  const formData = new FormData();
  formData.append('title', data.title);
  if (data.description) formData.append('description', data.description);
  if (data.constructionId) formData.append('constructionId', data.constructionId);
  if (data.folderId) formData.append('folderId', data.folderId);
  if (data.takenAt) formData.append('takenAt', data.takenAt);
  formData.append('file', data.file);

  return post<Photo>('/photos', formData);
}

/**
 * Update existing photo
 */
export async function updatePhoto(
  id: string,
  data: UpdatePhotoInput
): Promise<Photo> {
  return put<Photo>(`/photos/${id}`, data);
}

/**
 * Delete photo
 */
export async function deletePhoto(id: string): Promise<void> {
  return del<void>(`/photos/${id}`);
}
