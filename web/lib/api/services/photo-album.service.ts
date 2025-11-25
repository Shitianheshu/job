/**
 * Photo Album Service
 * Handles photo album-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface PhotoAlbum {
  id: string;
  constructionId: string;
  name: string;
  description: string | null;
  layout: string | null;
  photoIds: string | null;
  coverText: string | null;
  headerText: string | null;
  footerText: string | null;
  photosPerPage: number | null;
  columnsPerPage: number | null;
  construction?: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export interface CreatePhotoAlbumInput {
  constructionId: string;
  name: string;
  description?: string | null;
  layout?: string | null;
  photoIds?: string | null;
  coverText?: string | null;
  headerText?: string | null;
  footerText?: string | null;
  photosPerPage?: number | null;
  columnsPerPage?: number | null;
}

export interface UpdatePhotoAlbumInput {
  constructionId?: string;
  name?: string;
  description?: string | null;
  layout?: string | null;
  photoIds?: string | null;
  coverText?: string | null;
  headerText?: string | null;
  footerText?: string | null;
  photosPerPage?: number | null;
  columnsPerPage?: number | null;
}

interface PhotoAlbumQueryParams extends QueryParams {
  constructionId?: string;
}

/**
 * Get paginated list of photo albums
 */
export async function getPhotoAlbums(
  params?: PhotoAlbumQueryParams
): Promise<PaginatedResponse<PhotoAlbum>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<PhotoAlbum>>(`/photo-albums${queryString}`);
}

/**
 * Get single photo album by ID
 */
export async function getPhotoAlbum(id: string): Promise<PhotoAlbum> {
  return get<PhotoAlbum>(`/photo-albums/${id}`);
}

/**
 * Create new photo album
 */
export async function createPhotoAlbum(data: CreatePhotoAlbumInput): Promise<PhotoAlbum> {
  return post<PhotoAlbum>('/photo-albums', data);
}

/**
 * Update existing photo album
 */
export async function updatePhotoAlbum(
  id: string,
  data: UpdatePhotoAlbumInput
): Promise<PhotoAlbum> {
  return put<PhotoAlbum>(`/photo-albums/${id}`, data);
}

/**
 * Delete photo album
 */
export async function deletePhotoAlbum(id: string): Promise<void> {
  return del<void>(`/photo-albums/${id}`);
}
