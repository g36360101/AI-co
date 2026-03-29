create extension if not exists pgcrypto;

create table companies (
  id uuid primary key default gen_random_uuid(),
  name varchar(120) not null,
  slug varchar(120) not null unique,
  mission text,
  description text,
  status varchar(32) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_companies_status on companies(status);

create table roles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name varchar(80) not null,
  description text,
  reports_to_role_id uuid references roles(id) on delete set null,
  permissions jsonb not null default '{}'::jsonb,
  default_skills jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, name)
);

create index idx_roles_company_id on roles(company_id);
create index idx_roles_reports_to_role_id on roles(reports_to_role_id);

create table agents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  role_id uuid not null references roles(id) on delete restrict,
  name varchar(120) not null,
  description text,
  harness_type varchar(64) not null,
  provider varchar(64),
  status varchar(32) not null,
  manager_agent_id uuid references agents(id) on delete set null,
  config_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_agents_company_id on agents(company_id);
create index idx_agents_role_id on agents(role_id);
create index idx_agents_status on agents(status);
create index idx_agents_manager_agent_id on agents(manager_agent_id);

create table goals (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  title varchar(240) not null,
  description text,
  priority varchar(32) not null,
  status varchar(32) not null,
  owner_role_id uuid references roles(id) on delete set null,
  created_by_actor_type varchar(32) not null,
  created_by_actor_id uuid not null,
  deadline timestamptz,
  success_criteria text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_goals_company_id on goals(company_id);
create index idx_goals_status on goals(status);
create index idx_goals_priority on goals(priority);
create index idx_goals_owner_role_id on goals(owner_role_id);

create table projects (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  goal_id uuid not null references goals(id) on delete cascade,
  name varchar(160) not null,
  description text,
  status varchar(32) not null,
  owner_agent_id uuid references agents(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_projects_company_id on projects(company_id);
create index idx_projects_goal_id on projects(goal_id);
create index idx_projects_status on projects(status);
create index idx_projects_owner_agent_id on projects(owner_agent_id);

create table meeting_rooms (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  goal_id uuid references goals(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  title varchar(240) not null,
  description text,
  room_type varchar(32) not null,
  status varchar(32) not null,
  state_summary text,
  last_event_at timestamptz,
  priority varchar(32) not null default 'normal',
  requires_user_input boolean not null default false,
  created_by_actor_type varchar(32) not null,
  created_by_actor_id uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_meeting_rooms_company_id on meeting_rooms(company_id);
create index idx_meeting_rooms_goal_id on meeting_rooms(goal_id);
create index idx_meeting_rooms_project_id on meeting_rooms(project_id);
create index idx_meeting_rooms_status on meeting_rooms(status);
create index idx_meeting_rooms_requires_user_input on meeting_rooms(requires_user_input);
create index idx_meeting_rooms_last_event_at on meeting_rooms(last_event_at desc);

create table room_participants (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references meeting_rooms(id) on delete cascade,
  participant_type varchar(32) not null,
  participant_id uuid not null,
  role_in_room varchar(32) not null,
  visibility_scope varchar(32) not null default 'public',
  can_post boolean not null default true,
  can_request_action boolean not null default false,
  can_view_private_notes boolean not null default false,
  joined_at timestamptz not null default now(),
  left_at timestamptz
);

create unique index uq_room_participants_unique_member
  on room_participants(room_id, participant_type, participant_id);
create index idx_room_participants_room_id on room_participants(room_id);
create index idx_room_participants_participant on room_participants(participant_type, participant_id);
create index idx_room_participants_role_in_room on room_participants(role_in_room);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  goal_id uuid references goals(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  room_id uuid references meeting_rooms(id) on delete set null,
  title varchar(240) not null,
  description text,
  owner_role_id uuid references roles(id) on delete set null,
  assigned_agent_id uuid references agents(id) on delete set null,
  priority varchar(32) not null,
  status varchar(32) not null,
  acceptance_criteria text,
  review_required boolean not null default true,
  approval_required boolean not null default false,
  blocked_reason text,
  due_at timestamptz,
  created_by_actor_type varchar(32) not null,
  created_by_actor_id uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_tasks_company_id on tasks(company_id);
create index idx_tasks_goal_id on tasks(goal_id);
create index idx_tasks_project_id on tasks(project_id);
create index idx_tasks_room_id on tasks(room_id);
create index idx_tasks_assigned_agent_id on tasks(assigned_agent_id);
create index idx_tasks_status on tasks(status);
create index idx_tasks_priority on tasks(priority);
create index idx_tasks_due_at on tasks(due_at);

create table harness_runs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  task_id uuid not null references tasks(id) on delete cascade,
  room_id uuid references meeting_rooms(id) on delete set null,
  agent_id uuid references agents(id) on delete set null,
  status varchar(32) not null,
  trigger_type varchar(32) not null,
  workspace_ref text,
  started_at timestamptz,
  finished_at timestamptz,
  error_message text,
  result_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_harness_runs_task_id on harness_runs(task_id);
create index idx_harness_runs_room_id on harness_runs(room_id);
create index idx_harness_runs_agent_id on harness_runs(agent_id);
create index idx_harness_runs_status on harness_runs(status);
create index idx_harness_runs_created_at on harness_runs(created_at desc);

create table run_evaluations (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  harness_run_id uuid not null references harness_runs(id) on delete cascade,
  evaluation_type varchar(40) not null,
  status varchar(32) not null,
  score numeric(10,4),
  summary text not null,
  evaluator_type varchar(32) not null,
  evaluator_id uuid,
  metrics_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_run_evaluations_run_id on run_evaluations(harness_run_id);
create index idx_run_evaluations_status on run_evaluations(status);
create index idx_run_evaluations_created_at on run_evaluations(created_at desc);

create table reports (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  task_id uuid not null references tasks(id) on delete cascade,
  room_id uuid references meeting_rooms(id) on delete set null,
  agent_id uuid not null references agents(id) on delete restrict,
  report_type varchar(40) not null,
  summary text not null,
  result text,
  risks_json jsonb not null default '[]'::jsonb,
  blocked_by_json jsonb not null default '[]'::jsonb,
  next_actions_json jsonb not null default '[]'::jsonb,
  confidence integer,
  status varchar(32) not null,
  created_at timestamptz not null default now()
);

create index idx_reports_task_id on reports(task_id);
create index idx_reports_room_id on reports(room_id);
create index idx_reports_agent_id on reports(agent_id);
create index idx_reports_status on reports(status);
create index idx_reports_report_type on reports(report_type);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  task_id uuid not null references tasks(id) on delete cascade,
  report_id uuid references reports(id) on delete set null,
  room_id uuid references meeting_rooms(id) on delete set null,
  reviewer_type varchar(32) not null,
  reviewer_id uuid not null,
  status varchar(32) not null,
  verdict varchar(32),
  comments text,
  required_changes_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_reviews_task_id on reviews(task_id);
create index idx_reviews_report_id on reviews(report_id);
create index idx_reviews_room_id on reviews(room_id);
create index idx_reviews_status on reviews(status);
create index idx_reviews_verdict on reviews(verdict);

create table approvals (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  room_id uuid references meeting_rooms(id) on delete set null,
  approval_type varchar(40) not null,
  target_type varchar(40) not null,
  target_id uuid not null,
  requested_by_actor_type varchar(32) not null,
  requested_by_actor_id uuid not null,
  approver_type varchar(32) not null,
  approver_id uuid not null,
  priority varchar(32) not null default 'normal',
  status varchar(32) not null,
  decision_note text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create index idx_approvals_room_id on approvals(room_id);
create index idx_approvals_target on approvals(target_type, target_id);
create index idx_approvals_status on approvals(status);
create index idx_approvals_priority on approvals(priority);
create index idx_approvals_approver on approvals(approver_type, approver_id);

create table artifacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  harness_run_id uuid references harness_runs(id) on delete set null,
  task_id uuid references tasks(id) on delete set null,
  report_id uuid references reports(id) on delete set null,
  created_by_agent_id uuid references agents(id) on delete set null,
  artifact_type varchar(32) not null,
  path text not null,
  title varchar(240) not null,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_artifacts_harness_run_id on artifacts(harness_run_id);
create index idx_artifacts_task_id on artifacts(task_id);
create index idx_artifacts_report_id on artifacts(report_id);
create index idx_artifacts_created_by_agent_id on artifacts(created_by_agent_id);
create index idx_artifacts_artifact_type on artifacts(artifact_type);

create table decision_records (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  room_id uuid references meeting_rooms(id) on delete set null,
  goal_id uuid references goals(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  task_id uuid references tasks(id) on delete set null,
  decision_type varchar(40) not null,
  decision_status varchar(32) not null,
  impact_scope varchar(32),
  made_by_actor_type varchar(32) not null,
  made_by_actor_id uuid not null,
  summary text not null,
  details text,
  source_message_id uuid,
  created_at timestamptz not null default now()
);

create index idx_decision_records_room_id on decision_records(room_id);
create index idx_decision_records_goal_id on decision_records(goal_id);
create index idx_decision_records_project_id on decision_records(project_id);
create index idx_decision_records_task_id on decision_records(task_id);
create index idx_decision_records_decision_type on decision_records(decision_type);
create index idx_decision_records_decision_status on decision_records(decision_status);

create table audit_events (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  goal_id uuid references goals(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  room_id uuid references meeting_rooms(id) on delete set null,
  actor_type varchar(32) not null,
  actor_id uuid,
  action varchar(64) not null,
  target_type varchar(40) not null,
  target_id uuid,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_audit_events_company_created_at on audit_events(company_id, created_at desc);
create index idx_audit_events_goal_id on audit_events(goal_id);
create index idx_audit_events_project_id on audit_events(project_id);
create index idx_audit_events_room_id on audit_events(room_id);
create index idx_audit_events_action on audit_events(action);
create index idx_audit_events_target on audit_events(target_type, target_id);

create table communication_policies (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  source_role_id uuid references roles(id) on delete set null,
  source_agent_id uuid references agents(id) on delete set null,
  target_role_id uuid references roles(id) on delete set null,
  target_agent_id uuid references agents(id) on delete set null,
  direction varchar(16) not null,
  interaction_type varchar(40) not null,
  allowed boolean not null default true,
  requires_room boolean not null default false,
  requires_manager_visibility boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_communication_policies_company_id on communication_policies(company_id);
create index idx_communication_policies_source_role_id on communication_policies(source_role_id);
create index idx_communication_policies_target_role_id on communication_policies(target_role_id);
create index idx_communication_policies_source_agent_id on communication_policies(source_agent_id);
create index idx_communication_policies_target_agent_id on communication_policies(target_agent_id);
create index idx_communication_policies_interaction_type on communication_policies(interaction_type);

create table messages (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  room_id uuid not null references meeting_rooms(id) on delete cascade,
  sender_type varchar(32) not null,
  sender_id uuid not null,
  message_type varchar(32) not null,
  content text not null,
  structured_payload_json jsonb not null default '{}'::jsonb,
  related_goal_id uuid references goals(id) on delete set null,
  related_task_id uuid references tasks(id) on delete set null,
  related_report_id uuid references reports(id) on delete set null,
  visibility_scope varchar(32) not null default 'public',
  requires_ack boolean not null default false,
  source_event_id uuid,
  created_at timestamptz not null default now()
);

create index idx_messages_room_id_created_at on messages(room_id, created_at);
create index idx_messages_company_id on messages(company_id);
create index idx_messages_message_type on messages(message_type);
create index idx_messages_sender on messages(sender_type, sender_id);

create table room_events (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  room_id uuid not null references meeting_rooms(id) on delete cascade,
  event_type varchar(40) not null,
  actor_type varchar(32) not null,
  actor_id uuid,
  message_id uuid references messages(id) on delete set null,
  task_id uuid references tasks(id) on delete set null,
  report_id uuid references reports(id) on delete set null,
  review_id uuid references reviews(id) on delete set null,
  approval_id uuid references approvals(id) on delete set null,
  decision_record_id uuid references decision_records(id) on delete set null,
  artifact_id uuid references artifacts(id) on delete set null,
  summary_text text,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_room_events_room_id_created_at on room_events(room_id, created_at);
create index idx_room_events_company_id on room_events(company_id);
create index idx_room_events_event_type on room_events(event_type);
create index idx_room_events_task_id on room_events(task_id);
create index idx_room_events_report_id on room_events(report_id);
create index idx_room_events_review_id on room_events(review_id);
create index idx_room_events_approval_id on room_events(approval_id);
