/**
 * Event Service
 * Handles event-related API operations
 */

import { get, post, put, del, buildQueryString } from '../client';
import { PaginatedResponse, QueryParams } from '../types';

export interface Event {
  id: string;
  customerId: string;
  type: 'INQUIRY' | 'MEETING' | 'VISIT' | 'PHONE_CALL' | 'EMAIL' | 'ESTIMATE' | 'CONTRACT' | 'OTHER';
  title: string;
  description: string | null;
  eventDate: string;
  location: string | null;
  notes: string | null;
  customer?: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export interface CreateEventInput {
  customerId: string;
  type: 'INQUIRY' | 'MEETING' | 'VISIT' | 'PHONE_CALL' | 'EMAIL' | 'ESTIMATE' | 'CONTRACT' | 'OTHER';
  title: string;
  description?: string | null;
  eventDate: string;
  location?: string | null;
  notes?: string | null;
}

/**
 * Get paginated list of events
 */
export async function getEvents(
  params?: QueryParams
): Promise<PaginatedResponse<Event>> {
  const queryString = params ? buildQueryString(params) : '';
  return get<PaginatedResponse<Event>>(`/events${queryString}`);
}

/**
 * Create new event
 */
export async function createEvent(data: CreateEventInput): Promise<Event> {
  return post<Event>('/events', data);
}

/**
 * Delete event
 */
export async function deleteEvent(id: string): Promise<void> {
  return del<void>(`/events/${id}`);
}
