/**
 * Authentication and Token Management
 * Handles token storage, retrieval, and validation for Laravel API
 */

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export interface AuthUser {
  id: string;
  employeeId: string;
  email: string;
  status: string;
  lastLoginAt: string | null;
  twoFactorEnabled: boolean;
  created_at: string;
  updated_at: string;
  employee?: {
    id: string;
    employeeCode: string;
    name: string;
    kana: string | null;
    departmentId: string;
    email: string;
    phone: string | null;
    hireDate: string;
    retirementDate: string | null;
    isActive: boolean;
    notes: string | null;
  };
}

export interface LoginResponse {
  user: AuthUser;
  token: string;
}

/**
 * Store authentication token in localStorage
 */
export function setToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

/**
 * Retrieve authentication token from localStorage
 */
export function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

/**
 * Remove authentication token from localStorage
 */
export function removeToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

/**
 * Store user data in localStorage
 */
export function setUser(user: AuthUser): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

/**
 * Retrieve user data from localStorage
 */
export function getUser(): AuthUser | null {
  if (typeof window !== 'undefined') {
    const userData = localStorage.getItem(USER_KEY);
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch (e) {
        console.error('Failed to parse user data:', e);
        return null;
      }
    }
  }
  return null;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getToken() !== null;
}

/**
 * Clear all authentication data
 */
export function clearAuth(): void {
  removeToken();
}
