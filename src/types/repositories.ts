import { QueryResult } from './database';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  findAll(): Promise<QueryResult<User>>;
  create(user: User): Promise<QueryResult<User>>;
  update(id: number, user: Partial<User>): Promise<QueryResult<User>>;
  delete(id: number): Promise<void>;
}

export interface ProjectRepository {
  findById(id: number): Promise<QueryResult<Project>>;
  findAll(): Promise<QueryResult<Project>>;
  create(project: Project): Promise<QueryResult<Project>>;
  update(id: number, project: Partial<Project>): Promise<QueryResult<Project>>;
  delete(id: number): Promise<void>;
}

// Define other repositories as needed