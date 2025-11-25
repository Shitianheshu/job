/**
 * TypeScript Type Definitions for Laravel API Responses
 * Auto-generated types based on Laravel models and API responses
 */

import { AuthUser } from './auth';

// ===== Common Types =====

export interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

// ===== Customer Types =====

export interface Customer {
  id: string;
  customerCode: string;
  salesRepId: string | null;
  name: string;
  kana: string | null;
  postalCode: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  representative: string | null;
  contactPerson: string | null;
  customerType: 'INDIVIDUAL' | 'CORPORATE';
  businessStartDate: string | null;
  creditLimit: number | null;
  paymentTerms: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  properties?: Property[];
}

export interface CreateCustomerInput {
  customerCode: string;
  name: string;
  kana?: string | null;
  customerType: 'INDIVIDUAL' | 'CORPORATE';
  postalCode?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  representative?: string | null;
  contactPerson?: string | null;
  salesRepId?: string | null;
  businessStartDate?: string | null;
  creditLimit?: number | null;
  paymentTerms?: string | null;
  notes?: string | null;
}

export type UpdateCustomerInput = Partial<CreateCustomerInput>;

// ===== Property Types =====

export interface Property {
  id: string;
  customerId: string;
  name: string;
  postalCode: string | null;
  address: string | null;
  propertyType: 'OFFICE_BUILDING' | 'HOUSE' | 'APARTMENT' | null;
  structure: string | null;
  floors: number | null;
  totalFloorArea: number | null;
  buildYear: number | null;
  owner: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
  constructions?: Construction[];
}

export interface CreatePropertyInput {
  customerId: string;
  name: string;
  postalCode?: string | null;
  address?: string | null;
  propertyType?: 'OFFICE_BUILDING' | 'HOUSE' | 'APARTMENT' | null;
  structure?: string | null;
  floors?: number | null;
  totalFloorArea?: number | null;
  buildYear?: number | null;
  owner?: string | null;
  notes?: string | null;
}

export type UpdatePropertyInput = Partial<CreatePropertyInput>;

// ===== Construction Types =====

export interface Construction {
  id: string;
  customerId: string;
  propertyId: string;
  constructionTypeId: string | null;
  managerId: string | null;
  name: string;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  actualEndDate: string | null;
  budget: number | null;
  spent: number | null;
  progress: number | null;
  status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';
  notes: string | null;
  detailsRichText: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
  property?: Property;
  constructionType?: ConstructionType;
  manager?: Employee;
  schedules?: Schedule[];
}

export interface CreateConstructionInput {
  customerId: string;
  propertyId?: string | null;
  constructionTypeId?: string | null;
  managerId?: string | null;
  name: string;
  location?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  actualEndDate?: string | null;
  budget?: number | null;
  spent?: number | null;
  progress?: number | null;
  status?: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';
  notes?: string | null;
  detailsRichText?: string | null;
}

export type UpdateConstructionInput = Partial<CreateConstructionInput>;

// ===== Organization Types =====

export interface Organization {
  id: string;
  code: string;
  name: string;
  kana: string | null;
  postalCode: string | null;
  prefecture: string | null;
  city: string | null;
  address: string | null;
  building: string | null;
  phone: string | null;
  fax: string | null;
  email: string | null;
  representativeName: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  departments?: Department[];
}

export interface CreateOrganizationInput {
  code: string;
  name: string;
  kana?: string | null;
  postalCode?: string | null;
  prefecture?: string | null;
  city?: string | null;
  address?: string | null;
  building?: string | null;
  phone?: string | null;
  fax?: string | null;
  email?: string | null;
  representativeName?: string | null;
  notes?: string | null;
}

export type UpdateOrganizationInput = Partial<CreateOrganizationInput>;

// ===== Department Types =====

export interface Department {
  id: string;
  organizationId: string;
  code: string;
  name: string;
  parentDepartmentId: string | null;
  managerEmployeeId: string | null;
  phone: string | null;
  email: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  organization?: Organization;
  parentDepartment?: Department;
  managerEmployee?: Employee;
  employees?: Employee[];
}

export interface CreateDepartmentInput {
  organizationId: string;
  code: string;
  name: string;
  parentDepartmentId?: string | null;
  managerEmployeeId?: string | null;
  phone?: string | null;
  email?: string | null;
  notes?: string | null;
}

export type UpdateDepartmentInput = Partial<CreateDepartmentInput>;

// ===== Employee Types =====

export interface Employee {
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
  created_at: string;
  updated_at: string;
  department?: Department;
  user?: AuthUser;
}

export interface CreateEmployeeInput {
  employeeCode: string;
  name: string;
  kana?: string | null;
  departmentId: string;
  email: string;
  phone?: string | null;
  hireDate: string;
  retirementDate?: string | null;
  isActive?: boolean;
  notes?: string | null;
}

export type UpdateEmployeeInput = Partial<CreateEmployeeInput>;

// ===== Schedule Types =====

export interface Schedule {
  id: string;
  constructionId: string;
  name: string;
  description: string | null;
  startDate: string;
  endDate: string;
  actualStartDate: string | null;
  actualEndDate: string | null;
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';
  progress: number | null;
  assignedTo: string | null;
  parentId: string | null;
  order: number | null;
  isDraft: boolean;
  created_at: string;
  updated_at: string;
  construction?: Construction;
  assignee?: Employee;
  parent?: Schedule;
  children?: Schedule[];
}

export interface CreateScheduleInput {
  constructionId: string;
  name: string;
  description?: string | null;
  startDate: string;
  endDate: string;
  actualStartDate?: string | null;
  actualEndDate?: string | null;
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';
  progress?: number | null;
  assignedTo?: string | null;
  parentId?: string | null;
  order?: number | null;
  isDraft?: boolean;
}

export type UpdateScheduleInput = Partial<CreateScheduleInput>;

// ===== Milestone Types =====

export interface Milestone {
  id: string;
  constructionId: string;
  name: string;
  targetDate: string;
  completedDate: string | null;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';
  notes: string | null;
  created_at: string;
  updated_at: string;
  construction?: Construction;
}

export interface CreateMilestoneInput {
  constructionId: string;
  name: string;
  targetDate: string;
  completedDate?: string | null;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';
  notes?: string | null;
}

export type UpdateMilestoneInput = Partial<CreateMilestoneInput>;

// ===== Vendor Types =====

export interface Vendor {
  id: string;
  code: string;
  name: string;
  kana: string | null;
  vendorType: 'SUPPLIER' | 'SUBCONTRACTOR' | 'OTHER';
  phone: string | null;
  fax: string | null;
  email: string | null;
  postalCode: string | null;
  prefecture: string | null;
  city: string | null;
  address: string | null;
  building: string | null;
  contactPerson: string | null;
  paymentTerms: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  materials?: Material[];
}

export interface CreateVendorInput {
  code: string;
  name: string;
  kana?: string | null;
  vendorType: 'SUPPLIER' | 'SUBCONTRACTOR' | 'OTHER';
  phone?: string | null;
  fax?: string | null;
  email?: string | null;
  postalCode?: string | null;
  prefecture?: string | null;
  city?: string | null;
  address?: string | null;
  building?: string | null;
  contactPerson?: string | null;
  paymentTerms?: string | null;
  notes?: string | null;
}

export type UpdateVendorInput = Partial<CreateVendorInput>;

// ===== Material Types =====

export interface Material {
  id: string;
  code: string;
  name: string;
  unit: string | null;
  standardPrice: number | null;
  preferredVendorId: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  preferredVendor?: Vendor;
}

export interface CreateMaterialInput {
  code: string;
  name: string;
  unit?: string | null;
  standardPrice?: number | null;
  preferredVendorId?: string | null;
  notes?: string | null;
}

export type UpdateMaterialInput = Partial<CreateMaterialInput>;

// ===== Construction Type Types =====

export interface ConstructionType {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
  constructions?: Construction[];
  processes?: Process[];
}

export interface CreateConstructionTypeInput {
  name: string;
  description?: string | null;
}

export type UpdateConstructionTypeInput = Partial<CreateConstructionTypeInput>;

// ===== Process Types =====

export interface Process {
  id: string;
  constructionTypeId: string;
  name: string;
  description: string | null;
  order: number;
  standardDays: number | null;
  created_at: string;
  updated_at: string;
  constructionType?: ConstructionType;
  schedules?: Schedule[];
}

export interface CreateProcessInput {
  constructionTypeId: string;
  name: string;
  description?: string | null;
  order: number;
  standardDays?: number | null;
}

export type UpdateProcessInput = Partial<CreateProcessInput>;

// ===== Role Types =====

export interface Role {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
  permissions?: Permission[];
}

export interface CreateRoleInput {
  name: string;
  description?: string | null;
}

export type UpdateRoleInput = Partial<CreateRoleInput>;

// ===== Permission Types =====

export interface Permission {
  id: string;
  name: string;
  description: string | null;
  resource: string | null;
  action: string | null;
  created_at: string;
  updated_at: string;
  roles?: Role[];
}

export interface CreatePermissionInput {
  name: string;
  description?: string | null;
  resource?: string | null;
  action?: string | null;
}

export type UpdatePermissionInput = Partial<CreatePermissionInput>;

// ===== Budget Types =====

export interface BudgetCategory {
  id: string;
  constructionId: string;
  category: string;
  budget: number;
  actual: number | null;
  created_at: string;
  updated_at: string;
  construction?: Construction;
  items?: BudgetItem[];
}

export interface CreateBudgetCategoryInput {
  constructionId: string;
  category: string;
  budget: number;
  actual?: number | null;
}

export type UpdateBudgetCategoryInput = Partial<CreateBudgetCategoryInput>;

export interface BudgetItem {
  id: string;
  categoryId: string;
  name: string;
  quantity: number | null;
  unit: string | null;
  unitPrice: number | null;
  amount: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  category?: BudgetCategory;
}

export interface CreateBudgetItemInput {
  categoryId: string;
  name: string;
  quantity?: number | null;
  unit?: string | null;
  unitPrice?: number | null;
  amount?: number | null;
  notes?: string | null;
}

export type UpdateBudgetItemInput = Partial<CreateBudgetItemInput>;

// ===== Schedule Dependency Types =====

export interface ScheduleDependency {
  id: string;
  fromId: string;
  toId: string;
  type: 'FINISH_TO_START' | 'START_TO_START' | 'FINISH_TO_FINISH' | 'START_TO_FINISH';
  lag: number | null;
  created_at: string;
  updated_at: string;
  from?: Schedule;
  to?: Schedule;
}

export interface CreateScheduleDependencyInput {
  fromId: string;
  toId: string;
  type: 'FINISH_TO_START' | 'START_TO_START' | 'FINISH_TO_FINISH' | 'START_TO_FINISH';
  lag?: number | null;
}

export type UpdateScheduleDependencyInput = Partial<CreateScheduleDependencyInput>;

// ===== Query Parameters Types =====

export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface SearchParams {
  search?: string;
}

export type QueryParams = PaginationParams & SortParams & SearchParams;

// ===== Folder Types =====

export interface PhotoFolder {
  id: string;
  constructionId: string;
  name: string;
  parentId: string | null;
  order: number;
  created_at: string;
  updated_at: string;
  construction?: Construction;
  parent?: PhotoFolder;
}

export interface DocumentFolder {
  id: string;
  constructionId: string;
  name: string;
  parentId: string | null;
  order: number;
  created_at: string;
  updated_at: string;
  construction?: Construction;
  parent?: DocumentFolder;
}
