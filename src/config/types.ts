/* TypeScript types */
export type UserRole = 'admin' | 'project_manager' | 'field_worker' | 'viewer';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  userId: number;
}

export interface Report {
  id: number;
  projectId: number;
  userId: number;
  reportDate: Date;
  content: string;
}

export interface Task {
  id: number;
  projectId: number;
  description: string;
  assignedTo: number;
  status: string;
}

export interface Media {
  id: number;
  reportId: number;
  mediaType: string;
  url: string;
}