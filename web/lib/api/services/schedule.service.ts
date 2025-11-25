/**
 * Schedule Service
 * Handles schedule-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import {
  Schedule,
  CreateScheduleInput,
  UpdateScheduleInput,
  PaginatedResponse,
  QueryParams,
} from '../types';

interface ScheduleQueryParams extends QueryParams {
  constructionId?: string;
  processId?: string;
  assignedTo?: string;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

/**
 * Get paginated list of schedules
 */
export async function getSchedules(
  params?: ScheduleQueryParams
): Promise<PaginatedResponse<Schedule>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Schedule>>(`/schedules${queryString}`);
}

/**
 * Get single schedule by ID
 */
export async function getSchedule(id: string): Promise<Schedule> {
  return get<Schedule>(`/schedules/${id}`);
}

/**
 * Create new schedule
 */
export async function createSchedule(data: CreateScheduleInput): Promise<Schedule> {
  return post<Schedule>('/schedules', data);
}

/**
 * Update existing schedule
 */
export async function updateSchedule(
  id: string,
  data: UpdateScheduleInput
): Promise<Schedule> {
  return put<Schedule>(`/schedules/${id}`, data);
}

/**
 * Delete schedule
 */
export async function deleteSchedule(id: string): Promise<void> {
  return del<void>(`/schedules/${id}`);
}
