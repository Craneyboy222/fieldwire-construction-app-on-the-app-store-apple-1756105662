export interface User {
  id: number;
  name: string;
  email: string;
  roleId: number;
}

export interface Project {
  id: number;
  name: string;
  ownerId: number;
}

export interface Task {
  id: number;
  projectId: number;
  description: string;
  assigneeId: number;
  status: string;
}

// Define other models as needed