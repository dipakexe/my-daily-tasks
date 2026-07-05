-- Seed: Run this after a user has signed up
-- Replace the UUID below with the actual user ID from auth.users

-- Insert a workspace
INSERT INTO workspaces (id, name, user_id)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'My Workspace',
  'REPLACE_WITH_USER_ID'
);

-- Insert projects
INSERT INTO projects (id, name, description, workspace_id)
VALUES
  (
    '00000000-0000-0000-0000-000000000010',
    'Website Redesign',
    'Redesign the company website with a modern look',
    '00000000-0000-0000-0000-000000000001'
  ),
  (
    '00000000-0000-0000-0000-000000000011',
    'Mobile App',
    'Build a cross-platform mobile application',
    '00000000-0000-0000-0000-000000000001'
  ),
  (
    '00000000-0000-0000-0000-000000000012',
    'API Development',
    'Develop RESTful APIs for the backend',
    '00000000-0000-0000-0000-000000000001'
  );

-- Insert issues for Website Redesign
INSERT INTO issues (title, description, status, priority, assignee, project_id)
VALUES
  ('Design homepage layout', 'Create wireframes and mockups for the homepage', 'todo', 'high', 'Alice', '00000000-0000-0000-0000-000000000010'),
  ('Implement responsive navigation', 'Build a mobile-first navigation bar', 'in_progress', 'medium', 'Bob', '00000000-0000-0000-0000-000000000010'),
  ('Set up CI/CD pipeline', 'Configure GitHub Actions for automatic deployment', 'done', 'high', '', '00000000-0000-0000-0000-000000000010'),
  ('Create color palette', 'Define primary, secondary, and accent colors', 'todo', 'low', 'Alice', '00000000-0000-0000-0000-000000000010'),
  ('Optimize images', 'Compress and convert images to WebP format', 'in_progress', 'medium', '', '00000000-0000-0000-0000-000000000010');

-- Insert issues for Mobile App
INSERT INTO issues (title, description, status, priority, assignee, project_id)
VALUES
  ('Set up React Native project', 'Initialize the React Native project with TypeScript', 'done', 'high', 'Charlie', '00000000-0000-0000-0000-000000000011'),
  ('Implement authentication flow', 'Build login and registration screens', 'in_progress', 'high', 'Charlie', '00000000-0000-0000-0000-000000000011'),
  ('Design onboarding screens', 'Create a smooth onboarding experience', 'todo', 'medium', 'Diana', '00000000-0000-0000-0000-000000000011'),
  ('Push notifications', 'Integrate push notification service', 'todo', 'low', '', '00000000-0000-0000-0000-000000000011');

-- Insert issues for API Development
INSERT INTO issues (title, description, status, priority, assignee, project_id)
VALUES
  ('Design database schema', 'Create the database schema and migrations', 'done', 'high', 'Eve', '00000000-0000-0000-0000-000000000012'),
  ('Implement user CRUD endpoints', 'Build REST endpoints for user management', 'in_progress', 'high', 'Eve', '00000000-0000-0000-0000-000000000012'),
  ('Add API documentation', 'Document all endpoints with Swagger', 'todo', 'medium', '', '00000000-0000-0000-0000-000000000012'),
  ('Rate limiting middleware', 'Add rate limiting to prevent abuse', 'todo', 'medium', 'Frank', '00000000-0000-0000-0000-000000000012');
