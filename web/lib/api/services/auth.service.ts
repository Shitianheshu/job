/**
 * Authentication Service
 * Handles user authentication and registration
 */

import { get, post } from '../client';
import { setToken, setUser, removeToken, LoginResponse, AuthUser } from '../auth';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  employeeId: string;
  email: string;
  password: string;
  password_confirmation: string;
}

/**
 * Login user and store authentication data
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await post<LoginResponse>('/auth/login', credentials, {
    requireAuth: false,
  });

  // Store token and user data
  setToken(response.token);
  setUser(response.user);

  return response;
}

/**
 * Register new user
 */
export async function register(data: RegisterData): Promise<LoginResponse> {
  const response = await post<LoginResponse>('/auth/register', data, {
    requireAuth: false,
  });

  // Store token and user data
  setToken(response.token);
  setUser(response.user);

  return response;
}

/**
 * Logout current user
 */
export async function logout(): Promise<void> {
  try {
    await post('/auth/logout', {});
  } finally {
    // Clear local storage even if API call fails
    removeToken();
  }
}

/**
 * Get current authenticated user
 */
export async function getCurrentUser(): Promise<AuthUser> {
  const response = await get<{ user: AuthUser }>('/auth/me');
  return response.user;
}
