# API Endpoints Documentation

This document provides an overview of the API endpoints available in the Enterprise Application.

## Authentication

### POST /login
- **Description**: Allows users to log in to the application.
- **Request Body**:
  - `username`: string
  - `password`: string
- **Response**:
  - `token`: string (JWT)

### POST /register
- **Description**: Allows users to register for a new account.
- **Request Body**:
  - `username`: string
  - `password`: string
  - `email`: string
- **Response**:
  - `id`: string (User ID)

## Projects

### GET /projects
- **Description**: Retrieves a list of all projects.
- **Response**:
  - List of projects with `id`, `name`, and `description`

### POST /projects
- **Description**: Creates a new project.
- **Request Body**:
  - `name`: string
  - `description`: string
- **Response**:
  - Newly created project ID

### GET /projects/:id
- **Description**: Retrieves details of a specific project.
- **Response**:
  - Project details including `id`, `name`, `description`

### PUT /projects/:id
- **Description**: Updates details of a specific project.
- **Request Body**:
  - `name`: string (optional)
  - `description`: string (optional)
- **Response**:
  - Updated project details

### DELETE /projects/:id
- **Description**: Deletes a specific project.
- **Response**:
  - Confirmation of deletion

## Tasks

### GET /projects/:id/tasks
- **Description**: Retrieves tasks for a specific project.
- **Response**:
  - List of tasks with `id`, `name`, `status`

### POST /projects/:id/tasks
- **Description**: Creates a new task for a project.
- **Request Body**:
  - `name`: string
  - `description`: string
  - `dueDate`: string (ISO 8601 format)
- **Response**:
  - Newly created task ID
