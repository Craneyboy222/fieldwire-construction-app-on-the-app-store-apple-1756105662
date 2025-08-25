/* Constraints migration */

ALTER TABLE Tasks ADD CONSTRAINT chk_task_status CHECK (status IN ('pending', 'in_progress', 'completed'));
ALTER TABLE Issues ADD CONSTRAINT chk_issue_status CHECK (status IN ('open', 'closed', 'in_review'));
ALTER TABLE Submittals ADD CONSTRAINT chk_submittal_status CHECK (status IN ('pending', 'approved', 'rejected'));

ALTER TABLE Roles ADD CONSTRAINT chk_role_name CHECK (name IN ('Admin', 'Manager', 'Contributor', 'Viewer'));