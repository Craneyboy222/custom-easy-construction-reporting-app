# API Reference for Construction Reporting App

This document provides detailed information about the API endpoints available in the Construction Reporting App.

## Authentication
- All endpoints require a valid JWT token. Include the token in the `Authorization` header as `Bearer <token>`.

## Error Handling
- **400 Bad Request**: The request could not be understood by the server due to malformed syntax.
- **401 Unauthorized**: The request requires user authentication.
- **404 Not Found**: The server has not found anything matching the Request-URI.
- **500 Internal Server Error**: The server encountered an unexpected condition which prevented it from fulfilling the request.

## Endpoints

### Users
- **GET /api/users**: Retrieve all users.
- **POST /api/users**: Create a new user. Requires `name`, `email`, `password`, and `role` in the request body.

### Projects
- **GET /api/projects**: Retrieve all projects.
- **POST /api/projects**: Create a new project. Requires `name`, `description`, `start_date`, `end_date`, and `user_id` in the request body.

### Reports
- **GET /api/reports**: Retrieve reports for a project. Requires `project_id` as a query parameter.
- **POST /api/reports**: Create a new report. Requires `project_id`, `user_id`, `report_date`, and `content` in the request body.

### Tasks
- **GET /api/tasks**: Retrieve tasks for a project. Requires `project_id` as a query parameter.
- **POST /api/tasks**: Create a new task. Requires `project_id`, `description`, `assigned_to`, and `status` in the request body.

### Media
- **GET /api/media**: Retrieve media associated with a report. Requires `report_id` as a query parameter.
- **POST /api/media**: Upload media to a report. Requires `report_id`, `media_type`, and `url` in the request body.

For further details, refer to the [OpenAPI Specification](openapi.yaml).