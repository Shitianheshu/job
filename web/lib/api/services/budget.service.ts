/**
 * Budget Service
 * Handles budget category and budget item API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  BudgetCategory,
  CreateBudgetCategoryInput,
  UpdateBudgetCategoryInput,
  BudgetItem,
  CreateBudgetItemInput,
  UpdateBudgetItemInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface BudgetCategoryQueryParams extends QueryParams {
  constructionId?: string;
}

interface BudgetItemQueryParams extends QueryParams {
  categoryId?: string;
}

// ===== Budget Category Functions =====

/**
 * Get paginated list of budget categories
 */
export async function getBudgetCategories(
  params?: BudgetCategoryQueryParams
): Promise<PaginatedResponse<BudgetCategory>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<BudgetCategory>>(`/budget-categories${queryString}`);
}

/**
 * Get single budget category by ID
 */
export async function getBudgetCategory(id: string): Promise<BudgetCategory> {
  return get<BudgetCategory>(`/budget-categories/${id}`);
}

/**
 * Create new budget category
 */
export async function createBudgetCategory(
  data: CreateBudgetCategoryInput
): Promise<BudgetCategory> {
  return post<BudgetCategory>('/budget-categories', data);
}

/**
 * Update existing budget category
 */
export async function updateBudgetCategory(
  id: string,
  data: UpdateBudgetCategoryInput
): Promise<BudgetCategory> {
  return put<BudgetCategory>(`/budget-categories/${id}`, data);
}

/**
 * Delete budget category
 */
export async function deleteBudgetCategory(id: string): Promise<void> {
  return del<void>(`/budget-categories/${id}`);
}

// ===== Budget Item Functions =====

/**
 * Get paginated list of budget items
 */
export async function getBudgetItems(
  params?: BudgetItemQueryParams
): Promise<PaginatedResponse<BudgetItem>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<BudgetItem>>(`/budget-items${queryString}`);
}

/**
 * Get single budget item by ID
 */
export async function getBudgetItem(id: string): Promise<BudgetItem> {
  return get<BudgetItem>(`/budget-items/${id}`);
}

/**
 * Create new budget item
 */
export async function createBudgetItem(
  data: CreateBudgetItemInput
): Promise<BudgetItem> {
  return post<BudgetItem>('/budget-items', data);
}

/**
 * Update existing budget item
 */
export async function updateBudgetItem(
  id: string,
  data: UpdateBudgetItemInput
): Promise<BudgetItem> {
  return put<BudgetItem>(`/budget-items/${id}`, data);
}

/**
 * Delete budget item
 */
export async function deleteBudgetItem(id: string): Promise<void> {
  return del<void>(`/budget-items/${id}`);
}
