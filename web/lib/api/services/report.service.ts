/**
 * Report Service
 * Handles report-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Report {
  id: string;
  title: string;
  content: string;
  reportType: string;
  reportDate: string;
  constructionId: string | null;
  construction?: {
    id: string;
    name: string;
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReportInput {
  title: string;
  content: string;
  reportType: string;
  reportDate: string;
  constructionId?: string | null;
}

export interface UpdateReportInput {
  title?: string;
  content?: string;
  reportType?: string;
  reportDate?: string;
  constructionId?: string | null;
}

interface ReportQueryParams extends QueryParams {
  constructionId?: string;
  reportType?: string;
}

/**
 * Get paginated list of reports
 */
export async function getReports(
  params?: ReportQueryParams
): Promise<PaginatedResponse<Report>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Report>>(`/reports${queryString}`);
}

/**
 * Get single report by ID
 */
export async function getReport(id: string): Promise<Report> {
  return get<Report>(`/reports/${id}`);
}

/**
 * Create new report
 */
export async function createReport(data: CreateReportInput): Promise<Report> {
  return post<Report>('/reports', data);
}

/**
 * Update existing report
 */
export async function updateReport(
  id: string,
  data: UpdateReportInput
): Promise<Report> {
  return put<Report>(`/reports/${id}`, data);
}

/**
 * Delete report
 */
export async function deleteReport(id: string): Promise<void> {
  return del<void>(`/reports/${id}`);
}
