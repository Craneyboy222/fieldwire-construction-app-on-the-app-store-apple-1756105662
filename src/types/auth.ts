/* Authentication types */

/**
 * Represents login credentials.
 */
export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Represents the authentication response.
 */
export interface AuthResponse {
  token: string;
  user: User;
}

/**
 * Represents registration details.
 */
export interface RegistrationDetails {
  username: string;
  email: string;
  password: string;
}
