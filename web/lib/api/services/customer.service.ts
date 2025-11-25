/**
 * Customer Service
 * Handles customer-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Customer,
  CreateCustomerInput,
  UpdateCustomerInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

/**
 * Get paginated list of customers
 */
export async function getCustomers(
  params?: QueryParams
): Promise<PaginatedResponse<Customer>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Customer>>(`/customers${queryString}`);
}

/**
 * Get single customer by ID
 */
export async function getCustomer(id: string): Promise<Customer> {
  return get<Customer>(`/customers/${id}`);
}

/**
 * Create new customer
 */
export async function createCustomer(data: CreateCustomerInput): Promise<Customer> {
  return post<Customer>('/customers', data);
}

/**
 * Update existing customer
 */
export async function updateCustomer(
  id: string,
  data: UpdateCustomerInput
): Promise<Customer> {
  return put<Customer>(`/customers/${id}`, data);
}

/**
 * Delete customer
 */
export async function deleteCustomer(id: string): Promise<void> {
  return del<void>(`/customers/${id}`);
}
