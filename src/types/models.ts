export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  user_id: number;
}

export interface Report {
  id: number;
  project_id: number;
  user_id: number;
  report_date: Date;
  content: string;
}

export interface Task {
  id: number;
  project_id: number;
  description: string;
  assigned_to: number;
  status: string;
}

export interface Media {
  id: number;
  report_id: number;
  media_type: string;
  url: string;
}
