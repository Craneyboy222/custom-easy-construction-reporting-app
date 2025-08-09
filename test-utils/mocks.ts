export const mockUser = {
  id: 1,
  name: 'Mocked User',
  email: 'mockeduser@example.com',
  password_hash: 'hashed_password',
  role: 'user',
};

export const mockProject = {
  id: 1,
  name: 'Mocked Project',
  description: 'A mocked project description',
  start_date: new Date(),
  end_date: new Date(),
  user_id: 1,
};

export const mockTasks = [
  {
    id: 1,
    project_id: 1,
    description: 'Mocked Task',
    assigned_to: 1,
    status: 'open',
  },
];