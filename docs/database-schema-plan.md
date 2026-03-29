# Database Schema Plan

## 目的

这份文档用于把当前的对象模型和页面规格，收敛成第一版可执行的数据库表设计草案。

它的目标不是替代 ORM schema 文件，而是提前明确：

- 第一批必须建哪些表
- 每张表的职责是什么
- 主键与外键如何关联
- 哪些字段是 MVP 必须的
- 哪些索引应该优先建立
- 建表顺序如何安排

这份文档应作为后续：

- `packages/db` 建模
- migration 编写
- seed 数据准备
- API 设计

的直接输入。

---

## 设计范围

本草案优先覆盖以下三块最先会影响开发的能力：

- `Dashboard`
- `会议室`
- `Org`

因此，本草案重点关注：

- 协作对象
- 任务对象
- 审核与审批对象
- 审计对象
- 组织规则对象

---

## 技术假设

基于现有技术路线文档，默认采用：

- 数据库：`PostgreSQL`
- 控制平面后端：`TypeScript + Node.js`
- ORM 候选：`Drizzle` 或 `Prisma`

下面的字段类型会尽量用 PostgreSQL 语义表达：

- `uuid`
- `text`
- `varchar`
- `jsonb`
- `boolean`
- `integer`
- `timestamp with time zone`

---

## 建表分层

建议把第一版表分为四层。

### Layer 1：组织与基础对象

- `companies`
- `roles`
- `agents`
- `goals`
- `projects`

### Layer 2：协作现场对象

- `meeting_rooms`
- `room_participants`
- `messages`
- `room_events`

### Layer 3：执行与治理对象

- `tasks`
- `harness_runs`
- `run_evaluations`
- `reports`
- `reviews`
- `approvals`
- `artifacts`
- `decision_records`
- `audit_events`

### Layer 4：组织规则对象

- `communication_policies`

---

## 命名约定

### 主键

统一使用：

- `id uuid primary key`

### 时间字段

统一建议：

- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

若对象有明确完结时刻，再补：

- `resolved_at`
- `completed_at`
- `archived_at`

### 枚举策略

MVP 阶段建议优先使用：

- `varchar` + 应用层约束

而不是一开始就大量创建 PostgreSQL enum type。

原因：

- 迭代期状态变化快
- enum migration 成本较高

后续稳定后，再考虑提升为数据库 enum。

---

## 第一批核心表

## 1. companies

### 作用

表示一个独立运行的 AI 公司。

### 建议字段

- `id uuid primary key`
- `name varchar(120) not null`
- `slug varchar(120) not null unique`
- `mission text`
- `description text`
- `status varchar(32) not null`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `unique(slug)`
- `index(status)`

---

## 2. roles

### 作用

表示组织中的岗位，而不是具体 Agent。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `name varchar(80) not null`
- `description text`
- `reports_to_role_id uuid references roles(id)`
- `permissions jsonb not null default '{}'::jsonb`
- `default_skills jsonb not null default '[]'::jsonb`
- `sort_order integer not null default 0`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(reports_to_role_id)`
- `unique(company_id, name)`

### 备注

MVP 先用 `reports_to_role_id` 表达简单汇报树，复杂关系后续再拆。

---

## 3. agents

### 作用

表示实际运行的 Agent 实体。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `role_id uuid not null references roles(id)`
- `name varchar(120) not null`
- `description text`
- `harness_type varchar(64) not null`
- `provider varchar(64)`
- `status varchar(32) not null`
- `manager_agent_id uuid references agents(id)`
- `config_json jsonb not null default '{}'::jsonb`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(role_id)`
- `index(status)`
- `index(manager_agent_id)`

### 备注

`manager_agent_id` 用于表达 agent 级管理关系，和 `roles.reports_to_role_id` 形成“角色层 + 实例层”双层组织结构。

---

## 4. goals

### 作用

表示用户或系统发起的目标。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `title varchar(240) not null`
- `description text`
- `priority varchar(32) not null`
- `status varchar(32) not null`
- `owner_role_id uuid references roles(id)`
- `created_by_actor_type varchar(32) not null`
- `created_by_actor_id uuid not null`
- `deadline timestamptz`
- `success_criteria text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(status)`
- `index(priority)`
- `index(owner_role_id)`

---

## 5. projects

### 作用

表示 Goal 的执行容器。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `goal_id uuid not null references goals(id)`
- `name varchar(160) not null`
- `description text`
- `status varchar(32) not null`
- `owner_agent_id uuid references agents(id)`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(goal_id)`
- `index(status)`
- `index(owner_agent_id)`

---

## 6. meeting_rooms

### 作用

表示围绕某个 Goal / Project 持续存在的协作空间。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `goal_id uuid references goals(id)`
- `project_id uuid references projects(id)`
- `title varchar(240) not null`
- `description text`
- `room_type varchar(32) not null`
- `status varchar(32) not null`
- `state_summary text`
- `last_event_at timestamptz`
- `priority varchar(32) not null default 'normal'`
- `requires_user_input boolean not null default false`
- `created_by_actor_type varchar(32) not null`
- `created_by_actor_id uuid not null`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(goal_id)`
- `index(project_id)`
- `index(status)`
- `index(requires_user_input)`
- `index(last_event_at desc)`

### 备注

这个表直接服务：

- `会议室` 列表页
- `Dashboard` 需要关注区
- `Inbox` 中的待我介入判断

---

## 7. room_participants

### 作用

表示会议室参与者和会议室内权限。

### 建议字段

- `id uuid primary key`
- `room_id uuid not null references meeting_rooms(id)`
- `participant_type varchar(32) not null`
- `participant_id uuid not null`
- `role_in_room varchar(32) not null`
- `visibility_scope varchar(32) not null default 'public'`
- `can_post boolean not null default true`
- `can_request_action boolean not null default false`
- `can_view_private_notes boolean not null default false`
- `joined_at timestamptz not null default now()`
- `left_at timestamptz`

### 关键索引

- `index(room_id)`
- `index(participant_type, participant_id)`
- `index(role_in_room)`
- `unique(room_id, participant_type, participant_id)`

### 备注

这里的能力约束是会议室级的，来源可以是：

- `Org` 默认规则
- 会议室创建时的参与者配置

---

## 8. messages

### 作用

表示会议室中的文本消息或轻量结构化消息。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `room_id uuid not null references meeting_rooms(id)`
- `sender_type varchar(32) not null`
- `sender_id uuid not null`
- `message_type varchar(32) not null`
- `content text not null`
- `structured_payload_json jsonb not null default '{}'::jsonb`
- `related_goal_id uuid references goals(id)`
- `related_task_id uuid references tasks(id)`
- `related_report_id uuid references reports(id)`
- `visibility_scope varchar(32) not null default 'public'`
- `requires_ack boolean not null default false`
- `source_event_id uuid`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(room_id, created_at)`
- `index(company_id)`
- `index(message_type)`
- `index(sender_type, sender_id)`

### 备注

`messages` 保留，但不承担完整时间线语义。

---

## 9. room_events

### 作用

表示会议室中的统一时间线事件。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `room_id uuid not null references meeting_rooms(id)`
- `event_type varchar(40) not null`
- `actor_type varchar(32) not null`
- `actor_id uuid`
- `message_id uuid`
- `task_id uuid`
- `report_id uuid`
- `review_id uuid`
- `approval_id uuid`
- `decision_record_id uuid`
- `artifact_id uuid`
- `summary_text text`
- `metadata_json jsonb not null default '{}'::jsonb`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(room_id, created_at)`
- `index(company_id)`
- `index(event_type)`
- `index(task_id)`
- `index(report_id)`
- `index(review_id)`
- `index(approval_id)`

### 备注

`room_events` 是会议室页面成立的关键表，不建议省掉。

---

## 10. tasks

### 作用

表示系统中的执行任务。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `goal_id uuid references goals(id)`
- `project_id uuid references projects(id)`
- `room_id uuid references meeting_rooms(id)`
- `title varchar(240) not null`
- `description text`
- `owner_role_id uuid references roles(id)`
- `assigned_agent_id uuid references agents(id)`
- `priority varchar(32) not null`
- `status varchar(32) not null`
- `acceptance_criteria text`
- `review_required boolean not null default true`
- `approval_required boolean not null default false`
- `blocked_reason text`
- `due_at timestamptz`
- `created_by_actor_type varchar(32) not null`
- `created_by_actor_id uuid not null`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(goal_id)`
- `index(project_id)`
- `index(room_id)`
- `index(assigned_agent_id)`
- `index(status)`
- `index(priority)`
- `index(due_at)`

---

## 11. harness_runs

### 作用

表示某个 `Task` 在 `Agent Harness` 中的一次实际执行。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `task_id uuid not null references tasks(id)`
- `room_id uuid references meeting_rooms(id)`
- `agent_id uuid references agents(id)`
- `status varchar(32) not null`
- `trigger_type varchar(32) not null`
- `workspace_ref text`
- `started_at timestamptz`
- `finished_at timestamptz`
- `error_message text`
- `result_summary text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(task_id)`
- `index(room_id)`
- `index(agent_id)`
- `index(status)`
- `index(created_at desc)`

### 备注

这是把 DeerFlow 风格执行链路接入控制平面的最小表。

---

## 12. reports

### 作用

表示 Worker 的结构化汇报。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `task_id uuid not null references tasks(id)`
- `room_id uuid references meeting_rooms(id)`
- `agent_id uuid not null references agents(id)`
- `report_type varchar(40) not null`
- `summary text not null`
- `result text`
- `risks_json jsonb not null default '[]'::jsonb`
- `blocked_by_json jsonb not null default '[]'::jsonb`
- `next_actions_json jsonb not null default '[]'::jsonb`
- `confidence integer`
- `status varchar(32) not null`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(task_id)`
- `index(room_id)`
- `index(agent_id)`
- `index(status)`
- `index(report_type)`

### 备注

`confidence` MVP 可先约定为 `0-100` 整数，避免浮点语义不统一。

---

## 13. reviews

### 作用

表示 Reviewer 或 Manager 的审核行为。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `task_id uuid not null references tasks(id)`
- `report_id uuid references reports(id)`
- `room_id uuid references meeting_rooms(id)`
- `reviewer_type varchar(32) not null`
- `reviewer_id uuid not null`
- `status varchar(32) not null`
- `verdict varchar(32)`
- `comments text`
- `required_changes_json jsonb not null default '[]'::jsonb`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(task_id)`
- `index(report_id)`
- `index(room_id)`
- `index(status)`
- `index(verdict)`

---

## 14. approvals

### 作用

表示更正式的用户或系统审批动作。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `room_id uuid references meeting_rooms(id)`
- `approval_type varchar(40) not null`
- `target_type varchar(40) not null`
- `target_id uuid not null`
- `requested_by_actor_type varchar(32) not null`
- `requested_by_actor_id uuid not null`
- `approver_type varchar(32) not null`
- `approver_id uuid not null`
- `priority varchar(32) not null default 'normal'`
- `status varchar(32) not null`
- `decision_note text`
- `created_at timestamptz not null default now()`
- `resolved_at timestamptz`

### 关键索引

- `index(room_id)`
- `index(target_type, target_id)`
- `index(status)`
- `index(priority)`
- `index(approver_type, approver_id)`

---

## 15. artifacts

### 作用

表示任务产出物。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `harness_run_id uuid references harness_runs(id)`
- `task_id uuid references tasks(id)`
- `report_id uuid references reports(id)`
- `created_by_agent_id uuid references agents(id)`
- `artifact_type varchar(32) not null`
- `path text not null`
- `title varchar(240) not null`
- `metadata_json jsonb not null default '{}'::jsonb`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(harness_run_id)`
- `index(task_id)`
- `index(report_id)`
- `index(created_by_agent_id)`
- `index(artifact_type)`

---

## 16. decision_records

### 作用

表示正式形成的决策。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `room_id uuid references meeting_rooms(id)`
- `goal_id uuid references goals(id)`
- `project_id uuid references projects(id)`
- `task_id uuid references tasks(id)`
- `decision_type varchar(40) not null`
- `decision_status varchar(32) not null`
- `impact_scope varchar(32)`
- `made_by_actor_type varchar(32) not null`
- `made_by_actor_id uuid not null`
- `summary text not null`
- `details text`
- `source_message_id uuid`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(room_id)`
- `index(goal_id)`
- `index(project_id)`
- `index(task_id)`
- `index(decision_type)`
- `index(decision_status)`

---

## 17. audit_events

### 作用

表示系统中的审计与活动事件。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `goal_id uuid references goals(id)`
- `project_id uuid references projects(id)`
- `room_id uuid references meeting_rooms(id)`
- `actor_type varchar(32) not null`
- `actor_id uuid`
- `action varchar(64) not null`
- `target_type varchar(40) not null`
- `target_id uuid`
- `metadata_json jsonb not null default '{}'::jsonb`
- `created_at timestamptz not null default now()`

### 关键索引

- `index(company_id, created_at desc)`
- `index(goal_id)`
- `index(project_id)`
- `index(room_id)`
- `index(action)`
- `index(target_type, target_id)`

### 备注

`Dashboard` 的 `Recent Activity` 会高度依赖这张表。

---

## 18. communication_policies

### 作用

表示组织结构中的多 Agent 通信与协作规则。

### 建议字段

- `id uuid primary key`
- `company_id uuid not null references companies(id)`
- `source_role_id uuid references roles(id)`
- `source_agent_id uuid references agents(id)`
- `target_role_id uuid references roles(id)`
- `target_agent_id uuid references agents(id)`
- `direction varchar(16) not null`
- `interaction_type varchar(40) not null`
- `allowed boolean not null default true`
- `requires_room boolean not null default false`
- `requires_manager_visibility boolean not null default false`
- `notes text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

### 关键索引

- `index(company_id)`
- `index(source_role_id)`
- `index(target_role_id)`
- `index(source_agent_id)`
- `index(target_agent_id)`
- `index(interaction_type)`

### 备注

MVP 推荐优先使用角色级规则：

- `source_role_id`
- `target_role_id`

agent 级覆盖规则后补。

---

## 外键与依赖顺序

建议 migration 顺序如下：

1. `companies`
2. `roles`
3. `agents`
4. `goals`
5. `projects`
6. `meeting_rooms`
7. `room_participants`
8. `tasks`
9. `harness_runs`
10. `reports`
11. `reviews`
12. `approvals`
13. `artifacts`
14. `decision_records`
15. `audit_events`
16. `communication_policies`
17. `messages`
18. `room_events`

### 说明

之所以把 `messages` 和 `room_events` 放后面，是因为它们可能引用：

- `tasks`
- `reports`
- `reviews`
- `approvals`
- `decision_records`

如果你更偏向“先建协作壳子，再加引用列”，也可以拆成两轮 migration。

---

## MVP 可延后表

以下表建议先不做，避免初始化阶段过重：

- `task_assignments`
- `reporting_policies`
- `memory_pointers`
- `budget_policies`
- `budget_usages`
- `agent_adapters`

---

## 推荐种子数据

为了更快验证 UI 和流程，建议第一版准备最小 seed：

### 公司

- 1 个 `AI-co`

### 角色

- `Manager`
- `Research`
- `Builder`
- `Reviewer`

### Agents

- 1 个 Manager Agent
- 1 个 Research Agent
- 1 个 Builder Agent
- 1 个 Reviewer Agent

### Goals / Project / MeetingRoom

- 1 个 demo goal
- 1 个 demo project
- 1 个主会议室
- 1 条 demo harness run

### Policies

- `Research -> Manager` 允许单向汇报
- `Builder -> Manager` 允许单向汇报
- `Reviewer -> Manager` 允许单向汇报
- `Builder <-> Research` 允许在会议室内双向沟通
- `Builder -> Reviewer` 允许提交 `report`，但不允许自由消息直连

---

## 首批查询关注点

数据库设计时，建议提前考虑以下查询：

### Dashboard

- 活跃 agent 数
- open task 数
- pending review / approval 数
- 最近活动列表
- 最近任务列表

### 会议室

- 房间列表
- 房间详情
- 时间线事件分页
- 房间参与者列表
- 房间关联任务

### Harness

- 某个任务最近一次运行状态
- 某个房间下最近执行记录
- 执行失败列表

### Org

- 组织树
- 角色下 agent 列表
- 通信规则列表
- 指定角色之间是否允许某类交互

---

## 实施建议

如果下一步进入真正建模，我建议优先：

1. 先在 `packages/db` 中落这 18 张表的 ORM schema
2. 再补一个最小 seed
3. 然后先实现 3 组聚合查询：
   - Dashboard 聚合
   - MeetingRoom 时间线查询
   - Org 规则查询

这样前端首页、会议室页、Org 页就都能尽快挂上真实数据。
