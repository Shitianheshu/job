/**
 * User Service
 * Handles user-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface User {
  id: string;
  employeeId: string;
  email: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  lastLoginAt: string | null;
  twoFactorEnabled: boolean;
  employee?: {
    id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserInput {
  employeeId: string;
  email: string;
  password: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  twoFactorEnabled?: boolean;
}

export interface UpdateUserInput {
  employeeId?: string;
  email?: string;
  password?: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  twoFactorEnabled?: boolean;
}

/**
 * Get paginated list of users
 */
export async function getUsers(
  params?: QueryParams
): Promise<PaginatedResponse<User>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<User>>(`/users${queryString}`);
}

/**
 * Get single user by ID
 */
export async function getUser(id: string): Promise<User> {
  return get<User>(`/users/${id}`);
}

/**
 * Create new user
 */
export async function createUser(data: CreateUserInput): Promise<User> {
  return post<User>('/users', data);
}

/**
 * Update existing user
 */
export async function updateUser(
  id: string,
  data: UpdateUserInput
): Promise<User> {
  return put<User>(`/users/${id}`, data);
}

/**
 * Delete user
 */
export async function deleteUser(id: string): Promise<void> {
  return del<void>(`/users/${id}`);
}
