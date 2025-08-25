/* TypeScript types */
export type UserRole = 'admin' | 'manager' | 'user';
export type NotificationType = 'info' | 'warning' | 'error';
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
}
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  assignedTo: User;
  dueDate: Date;
}
// Add more types as needed.