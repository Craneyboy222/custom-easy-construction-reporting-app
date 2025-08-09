/* Database types */

/**
 * Interface representing a Project entity.
 */
export interface Project {
  id: number;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  userId: number;
}

/**
 * Interface representing a Report entity.
 */
export interface Report {
  id: number;
  projectId: number;
  userId: number;
  reportDate: Date;
  content: string;
}

/**
 * Interface representing a Task entity.
 */
export interface Task {
  id: number;
  projectId: number;
  description: string;
  assignedTo: number;
  status: string;
}

/**
 * Interface representing a Media entity.
 */
export interface Media {
  id: number;
  reportId: number;
  mediaType: 'photo' | 'video';
  url: string;
}
