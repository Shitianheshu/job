/**
 * Employee Service
 * Handles employee-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Employee,
  CreateEmployeeInput,
  UpdateEmployeeInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface EmployeeQueryParams extends QueryParams {
  departmentId?: string;
  isActive?: boolean;
}

/**
 * Get paginated list of employees
 */
export async function getEmployees(
  params?: EmployeeQueryParams
): Promise<PaginatedResponse<Employee>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Employee>>(`/employees${queryString}`);
}

/**
 * Get single employee by ID
 */
export async function getEmployee(id: string): Promise<Employee> {
  return get<Employee>(`/employees/${id}`);
}

/**
 * Create new employee
 */
export async function createEmployee(data: CreateEmployeeInput): Promise<Employee> {
  return post<Employee>('/employees', data);
}

/**
 * Update existing employee
 */
export async function updateEmployee(
  id: string,
  data: UpdateEmployeeInput
): Promise<Employee> {
  return put<Employee>(`/employees/${id}`, data);
}

/**
 * Delete employee
 */
export async function deleteEmployee(id: string): Promise<void> {
  return del<void>(`/employees/${id}`);
}
