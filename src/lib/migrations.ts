export const migrations = [
  'CREATE TABLE IF NOT EXISTS Users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100), password_hash VARCHAR(255), role VARCHAR(50))',
  'CREATE TABLE IF NOT EXISTS Projects (id SERIAL PRIMARY KEY, name VARCHAR(100), description TEXT, start_date DATE, end_date DATE, user_id INT, FOREIGN KEY (user_id) REFERENCES Users(id))',
  'CREATE TABLE IF NOT EXISTS Reports (id SERIAL PRIMARY KEY, project_id INT, user_id INT, report_date DATE, content TEXT, FOREIGN KEY (project_id) REFERENCES Projects(id), FOREIGN KEY (user_id) REFERENCES Users(id))',
  'CREATE TABLE IF NOT EXISTS Tasks (id SERIAL PRIMARY KEY, project_id INT, description TEXT, assigned_to INT, status VARCHAR(50), FOREIGN KEY (project_id) REFERENCES Projects(id), FOREIGN KEY (assigned_to) REFERENCES Users(id))',
  'CREATE TABLE IF NOT EXISTS Media (id SERIAL PRIMARY KEY, report_id INT, media_type VARCHAR(50), url VARCHAR(255), FOREIGN KEY (report_id) REFERENCES Reports(id))'
];