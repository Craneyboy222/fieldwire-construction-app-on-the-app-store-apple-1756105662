/* Indexes migration */

CREATE INDEX idx_projects_user_id ON Projects(user_id);
CREATE INDEX idx_tasks_project_id ON Tasks(project_id);
CREATE INDEX idx_blueprints_project_id ON Blueprints(project_id);
CREATE INDEX idx_photos_task_id ON Photos(task_id);
CREATE INDEX idx_files_task_id ON Files(task_id);
CREATE INDEX idx_reports_project_id ON Reports(project_id);
CREATE INDEX idx_issues_project_id ON Issues(project_id);
CREATE INDEX idx_rfis_project_id ON RFIs(project_id);
CREATE INDEX idx_submittals_project_id ON Submittals(project_id);
CREATE INDEX idx_schedules_project_id ON Schedules(project_id);
CREATE INDEX idx_notifications_user_id ON Notifications(user_id);

CREATE UNIQUE INDEX idx_users_email ON Users(email);