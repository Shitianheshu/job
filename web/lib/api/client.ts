/**
 * API Client for Laravel Backend
 * Centralized HTTP client with authentication and error handling
 */

import { getToken, removeToken } from './auth';

// API base URL - use environment variable or default to localhost:9009
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9009/api';

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

export class ApiClientError extends Error {
  public statusCode: number;
  public errors?: Record<string, string[]>;

  constructor(message: string, statusCode: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export interface ApiRequestOptions extends RequestInit {
  requireAuth?: boolean;
}

/**
 * Make an authenticated API request
 */
export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { requireAuth = true, headers = {}, body, ...fetchOptions } = options;

  // Build request headers
  const requestHeaders: HeadersInit = {
    'Accept': 'application/json',
    ...headers,
  };

  // Only set Content-Type for non-FormData requests
  // FormData will automatically set the correct Content-Type with boundary
  if (!(body instanceof FormData)) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  // Add authentication token if required
  if (requireAuth) {
    const token = getToken();
    if (!token) {
      throw new ApiClientError('No authentication token found', 401);
    }
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  // Build full URL
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers: requestHeaders,
      body,
    });

    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      if (!response.ok) {
        throw new ApiClientError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status
        );
      }
      return {} as T;
    }

    // Parse JSON response
    const data = await response.json();

    // Handle error responses
    if (!response.ok) {
      // Handle 401 Unauthorized - clear token and redirect to login
      if (response.status === 401) {
        removeToken();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }

      throw new ApiClientError(
        data.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        data.errors
      );
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError) {
      throw new ApiClientError('Network error: Unable to reach server', 0);
    }

    throw new ApiClientError('An unexpected error occurred', 500);
  }
}

/**
 * GET request
 */
export async function get<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'GET' });
}

/**
 * POST request
 */
export async function post<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'POST',
    body: data instanceof FormData ? data : (data ? JSON.stringify(data) : undefined),
  });
}

/**
 * PUT request
 */
export async function put<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
}

/**
 * PATCH request
 */
export async function patch<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'PATCH',
    body: data ? JSON.stringify(data) : undefined,
  });
}

/**
 * DELETE request
 */
export async function del<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'DELETE' });
}

/**
 * Build query string from params object
 */
export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

/**
 * Download a file with authentication
 */
export async function downloadFile(
  endpoint: string,
  filename: string,
  options?: ApiRequestOptions
): Promise<void> {
  const { requireAuth = true, ...fetchOptions } = options || {};

  // Build request headers
  const requestHeaders: HeadersInit = {
    'Accept': 'application/pdf, application/octet-stream',
  };

  // Add authentication token if required
  if (requireAuth) {
    const token = getToken();
    if (!token) {
      throw new ApiClientError('No authentication token found', 401);
    }
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  // Build full URL
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers: requestHeaders,
    });

    if (!response.ok) {
      // Handle 401 Unauthorized - clear token and redirect to login
      if (response.status === 401) {
        removeToken();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }

      throw new ApiClientError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status
      );
    }

    // Get the blob from response
    const blob = await response.blob();

    // Create download link
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError) {
      throw new ApiClientError('Network error: Unable to reach server', 0);
    }

    throw new ApiClientError('An unexpected error occurred', 500);
  }
}
