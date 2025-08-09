import { User, Project, Report, Task, Media } from './models';

export interface UserRepository {
  getAllUsers: () => Promise<User[]>;
  getUserById: (id: number) => Promise<User | null>;
  createUser: (user: User) => Promise<User>;
}

export interface ProjectRepository {
  getAllProjects: () => Promise<Project[]>;
  getProjectById: (id: number) => Promise<Project | null>;
  createProject: (project: Project) => Promise<Project>;
}

export interface ReportRepository {
  getReportsByProjectId: (projectId: number) => Promise<Report[]>;
  createReport: (report: Report) => Promise<Report>;
}

export interface TaskRepository {
  getTasksByProjectId: (projectId: number) => Promise<Task[]>;
  createTask: (task: Task) => Promise<Task>;
}

export interface MediaRepository {
  getMediaByReportId: (reportId: number) => Promise<Media[]>;
  createMedia: (media: Media) => Promise<Media>;
}
