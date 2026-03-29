insert into companies (
  id,
  name,
  slug,
  mission,
  description,
  status
) values (
  '11111111-1111-1111-1111-111111111111',
  'AI-co',
  'ai-co',
  'Build an AI company operating system.',
  'Seed company for local development.',
  'active'
);

insert into roles (
  id,
  company_id,
  name,
  description,
  reports_to_role_id,
  sort_order
) values
  (
    '22222222-2222-2222-2222-222222222221',
    '11111111-1111-1111-1111-111111111111',
    'Manager',
    'Owns task breakdown and coordination.',
    null,
    1
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    '11111111-1111-1111-1111-111111111111',
    'Research',
    'Collects background information and insights.',
    '22222222-2222-2222-2222-222222222221',
    2
  ),
  (
    '22222222-2222-2222-2222-222222222223',
    '11111111-1111-1111-1111-111111111111',
    'Builder',
    'Produces the main delivery outputs.',
    '22222222-2222-2222-2222-222222222221',
    3
  ),
  (
    '22222222-2222-2222-2222-222222222224',
    '11111111-1111-1111-1111-111111111111',
    'Reviewer',
    'Reviews deliverables and requests changes.',
    '22222222-2222-2222-2222-222222222221',
    4
  );

insert into agents (
  id,
  company_id,
  role_id,
  name,
  description,
  harness_type,
  provider,
  status,
  manager_agent_id
) values
  (
    '33333333-3333-3333-3333-333333333331',
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222221',
    'Manager Agent',
    'Coordinates the room and owns task planning.',
    'manager',
    'openai',
    'busy',
    null
  ),
  (
    '33333333-3333-3333-3333-333333333332',
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    'Research Agent',
    'Provides research support.',
    'worker',
    'openai',
    'idle',
    '33333333-3333-3333-3333-333333333331'
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222223',
    'Builder Agent',
    'Builds core project outputs.',
    'worker',
    'openai',
    'busy',
    '33333333-3333-3333-3333-333333333331'
  ),
  (
    '33333333-3333-3333-3333-333333333334',
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222224',
    'Reviewer Agent',
    'Reviews submissions and provides verdicts.',
    'reviewer',
    'openai',
    'idle',
    '33333333-3333-3333-3333-333333333331'
  );

insert into goals (
  id,
  company_id,
  title,
  description,
  priority,
  status,
  owner_role_id,
  created_by_actor_type,
  created_by_actor_id,
  success_criteria
) values (
  '44444444-4444-4444-4444-444444444441',
  '11111111-1111-1111-1111-111111111111',
  'Define AI-co MVP',
  'Freeze MVP scope and prepare the project for implementation.',
  'high',
  'active',
  '22222222-2222-2222-2222-222222222221',
  'user',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'Dashboard, Meeting Room, Org, schema and API are aligned.'
);

insert into projects (
  id,
  company_id,
  goal_id,
  name,
  description,
  status,
  owner_agent_id
) values (
  '55555555-5555-5555-5555-555555555551',
  '11111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444441',
  'V1 Planning',
  'Planning workstream for the first product version.',
  'active',
  '33333333-3333-3333-3333-333333333331'
);

insert into meeting_rooms (
  id,
  company_id,
  goal_id,
  project_id,
  title,
  description,
  room_type,
  status,
  state_summary,
  last_event_at,
  priority,
  requires_user_input,
  created_by_actor_type,
  created_by_actor_id
) values (
  '66666666-6666-6666-6666-666666666661',
  '11111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444441',
  '55555555-5555-5555-5555-555555555551',
  'V1 Planning Room',
  'Main room for aligning product scope and implementation readiness.',
  'project_room',
  'in_progress',
  'Planning is active and core specs are being frozen.',
  now(),
  'high',
  false,
  'user',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
);

insert into room_participants (
  room_id,
  participant_type,
  participant_id,
  role_in_room,
  visibility_scope,
  can_post,
  can_request_action
) values
  (
    '66666666-6666-6666-6666-666666666661',
    'agent',
    '33333333-3333-3333-3333-333333333331',
    'manager',
    'public',
    true,
    true
  ),
  (
    '66666666-6666-6666-6666-666666666661',
    'agent',
    '33333333-3333-3333-3333-333333333332',
    'worker',
    'public',
    true,
    false
  ),
  (
    '66666666-6666-6666-6666-666666666661',
    'agent',
    '33333333-3333-3333-3333-333333333333',
    'worker',
    'public',
    true,
    false
  ),
  (
    '66666666-6666-6666-6666-666666666661',
    'agent',
    '33333333-3333-3333-3333-333333333334',
    'reviewer',
    'public',
    true,
    false
  );

insert into communication_policies (
  company_id,
  source_role_id,
  target_role_id,
  direction,
  interaction_type,
  allowed,
  requires_room,
  requires_manager_visibility,
  notes
) values
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222222',
    '22222222-2222-2222-2222-222222222221',
    'one_way',
    'report',
    true,
    true,
    true,
    'Research can report to Manager through the room.'
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222223',
    '22222222-2222-2222-2222-222222222221',
    'one_way',
    'report',
    true,
    true,
    true,
    'Builder can report to Manager through the room.'
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222224',
    '22222222-2222-2222-2222-222222222221',
    'one_way',
    'report',
    true,
    true,
    true,
    'Reviewer can report to Manager through the room.'
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222223',
    '22222222-2222-2222-2222-222222222222',
    'two_way',
    'message',
    true,
    true,
    false,
    'Builder and Research can collaborate through a room.'
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    '22222222-2222-2222-2222-222222222223',
    '22222222-2222-2222-2222-222222222224',
    'one_way',
    'report',
    true,
    true,
    true,
    'Builder can submit reports to Reviewer via a room.'
  );

insert into tasks (
  id,
  company_id,
  goal_id,
  project_id,
  room_id,
  title,
  description,
  owner_role_id,
  assigned_agent_id,
  priority,
  status,
  acceptance_criteria,
  created_by_actor_type,
  created_by_actor_id
) values (
  '77777777-7777-7777-7777-777777777771',
  '11111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444441',
  '55555555-5555-5555-5555-555555555551',
  '66666666-6666-6666-6666-666666666661',
  'Draft Dashboard UI constraints',
  'Define the dashboard page structure and key blocks.',
  '22222222-2222-2222-2222-222222222221',
  '33333333-3333-3333-3333-333333333333',
  'high',
  'in_progress',
  'Dashboard sections and metrics are frozen.',
  'agent',
  '33333333-3333-3333-3333-333333333331'
);

insert into harness_runs (
  id,
  company_id,
  task_id,
  room_id,
  agent_id,
  status,
  trigger_type,
  workspace_ref,
  started_at,
  result_summary
) values (
  '99999999-9999-9999-9999-999999999991',
  '11111111-1111-1111-1111-111111111111',
  '77777777-7777-7777-7777-777777777771',
  '66666666-6666-6666-6666-666666666661',
  '33333333-3333-3333-3333-333333333333',
  'running',
  'task_dispatch',
  'workspace://demo/v1-planning-room/task-77777777',
  now(),
  'Dashboard constraints draft is in progress.'
);

insert into run_evaluations (
  id,
  company_id,
  harness_run_id,
  evaluation_type,
  status,
  score,
  summary,
  evaluator_type,
  evaluator_id,
  metrics_json
) values (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1',
  '11111111-1111-1111-1111-111111111111',
  '99999999-9999-9999-9999-999999999991',
  'manager_review',
  'passed',
  0.8400,
  'The run produced a usable first draft and can proceed to review.',
  'agent',
  '33333333-3333-3333-3333-333333333331',
  '{"quality":0.84,"review_required":true}'::jsonb
);

insert into artifacts (
  id,
  company_id,
  harness_run_id,
  task_id,
  created_by_agent_id,
  artifact_type,
  path,
  title,
  metadata_json
) values (
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1',
  '11111111-1111-1111-1111-111111111111',
  '99999999-9999-9999-9999-999999999991',
  '77777777-7777-7777-7777-777777777771',
  '33333333-3333-3333-3333-333333333333',
  'plan',
  'artifacts/dashboard/dashboard-ui-constraints.md',
  'Dashboard UI Constraints Draft',
  '{"source":"seed","kind":"draft"}'::jsonb
);

insert into audit_events (
  company_id,
  goal_id,
  project_id,
  room_id,
  actor_type,
  actor_id,
  action,
  target_type,
  target_id,
  metadata_json
) values (
  '11111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444441',
  '55555555-5555-5555-5555-555555555551',
  '66666666-6666-6666-6666-666666666661',
  'agent',
  '33333333-3333-3333-3333-333333333331',
  'task_created',
  'task',
  '77777777-7777-7777-7777-777777777771',
  '{"source":"seed"}'::jsonb
);

insert into messages (
  id,
  company_id,
  room_id,
  sender_type,
  sender_id,
  message_type,
  content
) values (
  '88888888-8888-8888-8888-888888888881',
  '11111111-1111-1111-1111-111111111111',
  '66666666-6666-6666-6666-666666666661',
  'agent',
  '33333333-3333-3333-3333-333333333331',
  'manager_update',
  'We are freezing the first implementation scope around Dashboard, Meeting Room and Org.'
);

insert into room_events (
  company_id,
  room_id,
  event_type,
  actor_type,
  actor_id,
  message_id,
  task_id,
  summary_text,
  metadata_json
) values (
  '11111111-1111-1111-1111-111111111111',
  '66666666-6666-6666-6666-666666666661',
  'manager_summary',
  'agent',
  '33333333-3333-3333-3333-333333333331',
  '88888888-8888-8888-8888-888888888881',
  '77777777-7777-7777-7777-777777777771',
  'The first implementation scope is now centered on Dashboard, Meeting Room and Org.',
  '{"source":"seed"}'::jsonb
);
