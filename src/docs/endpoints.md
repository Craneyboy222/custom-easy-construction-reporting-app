# API Endpoints Documentation

## User Management

### Retrieve All Users
- **URL**: `/api/users`
- **Method**: `GET`
- **Success Response**:
  - **Code**: `200`
  - **Content**: A JSON array of users.

### Create a New User
- **URL**: `/api/users`
- **Method**: `POST`
- **Data Params**: `name=[string]`, `email=[string]`, `password=[string]`, `role=[string]`
- **Success Response**:
  - **Code**: `201`
  - **Content**: JSON of the newly created user.

## Project Management

### Retrieve All Projects
- **URL**: `/api/projects`
- **Method**: `GET`
- **Success Response**:
  - **Code**: `200`
  - **Content**: A JSON array of projects.

### Create a New Project
- **URL**: `/api/projects`
- **Method**: `POST`
- **Data Params**: `name=[string]`, `description=[string]`, `start_date=[date]`, `end_date=[date]`, `user_id=[integer]`
- **Success Response**:
  - **Code**: `201`
  - **Content**: JSON of the newly created project.

## Report Management

### Retrieve Reports for a Project
- **URL**: `/api/reports`
- **Method**: `GET`
- **Params**: `project_id=[integer]`
- **Success Response**:
  - **Code**: `200`
  - **Content**: A JSON array of reports associated with the project.

### Create a New Report
- **URL**: `/api/reports`
- **Method**: `POST`
- **Data Params**: `project_id=[integer]`, `user_id=[integer]`, `report_date=[date]`, `content=[text]`
- **Success Response**:
  - **Code**: `201`
  - **Content**: JSON of the newly created report.
