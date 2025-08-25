# API Reference

This document provides a detailed reference for the API of the Enterprise Application.

## Authentication

### POST /login
- **Request Headers**:
  - `Content-Type`: application/json
- **Request Body**:
  - `username`: string (required)
  - `password`: string (required)
- **Response**:
  - **200 OK**: Returns a JWT token for authentication.
  - **401 Unauthorized**: Invalid credentials were provided.

### POST /register
- **Request Headers**:
  - `Content-Type`: application/json
- **Request Body**:
  - `username`: string (required)
  - `password`: string (required)
  - `email`: string (required)
- **Response**:
  - **201 Created**: Returns the user ID of the newly created account.
  - **400 Bad Request**: Missing or invalid fields.

## Projects

### GET /projects
- **Request Headers**:
  - `Authorization`: Bearer <token>
- **Response**:
  - **200 OK**: Returns a list of projects.

### POST /projects
- **Request Headers**:
  - `Content-Type`: application/json
  - `Authorization`: Bearer <token>
- **Request Body**:
  - `name`: string (required)
  - `description`: string (optional)
- **Response**:
  - **201 Created**: Returns the ID of the newly created project.
  - **400 Bad Request**: Missing or invalid fields.

### GET /projects/:id
- **Request Headers**:
  - `Authorization`: Bearer <token>
- **Response**:
  - **200 OK**: Returns the details of the specified project.
  - **404 Not Found**: Project not found.

### PUT /projects/:id
- **Request Headers**:
  - `Content-Type`: application/json
  - `Authorization`: Bearer <token>
- **Request Body**:
  - `name`: string (optional)
  - `description`: string (optional)
- **Response**:
  - **200 OK**: Returns the updated project details.
  - **404 Not Found**: Project not found.

### DELETE /projects/:id
- **Request Headers**:
  - `Authorization`: Bearer <token>
- **Response**:
  - **204 No Content**: Project successfully deleted.
  - **404 Not Found**: Project not found.
