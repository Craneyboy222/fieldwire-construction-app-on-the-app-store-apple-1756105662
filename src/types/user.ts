/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  roles: Role[];
  notifications: Notification[];
}

/**
 * Represents a role associated with a user.
 */
export interface Role {
  id: number;
  name: string;
  permissions: string[];
}

/**
 * Represents a notification for a user.
 */
export interface Notification {
  id: number;
  userId: number;
  message: string;
  read: boolean;
  createdAt: Date;
}
