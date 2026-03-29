# Schema Draft

## 目的

这份文档用于把 `collaboration-workflow.md` 和 `user-flows.md` 落成第一版对象模型草案。

它的目标不是直接生成数据库 migration，而是先回答：

1. AI-co 第一版必须有哪些核心对象
2. 这些对象之间是什么关系
3. 哪些字段是 MVP 必须的
4. 哪些字段是为后续 memory、聊天、预算、多公司预留的

这份文档应服务于后续：

- 数据库 schema 设计
- API 设计
- 前端状态模型
- Harness 输入输出约定

---

## 设计原则

### 1. 任务优先于消息

消息很重要，但消息不是顶层业务对象。

### 2. 会议室优先于单聊

聊天相关对象要围绕 `Meeting Room` 设计。

### 3. 结构化对象优先于自由文本

协作结果必须沉淀为结构化对象：

- Task
- Report
- Review
- Approval
- Decision Record

### 4. 先单公司，后多公司

MVP 只做单公司，但所有核心对象都建议预留 `company_id`。

### 5. 先预留 memory 挂载点，不提前做大而全 memory schema

当前阶段只做最小可挂接设计。

---

## 顶层对象清单

建议第一版围绕以下对象建模：

- Company
- Role
- Agent
- Goal
- Project
- MeetingRoom
- RoomParticipant
- Message
- RoomEvent
- Task
- TaskAssignment
- Report
- Review
- Approval
- Artifact
- DecisionRecord
- AuditEvent
- CommunicationPolicy
- HarnessRun

可选预留对象：

- MemoryPointer
- BudgetPolicy
- BudgetUsage
- AgentAdapter
- ReportingPolicy

---

## 关系总览

可以先按下面这组关系理解：

- 一个 `Company` 有多个 `Roles`
- 一个 `Company` 有多个 `Agents`
- 一个 `Company` 有多个 `Goals`
- 一个 `Goal` 生成一个或多个 `Projects`
- 一个 `Project` 对应一个主 `MeetingRoom`
- 一个 `MeetingRoom` 有多个 `Participants`
- 一个 `MeetingRoom` 有多条 `Messages`
- 一个 `MeetingRoom` 有多条 `RoomEvents`
- 一个 `Project` 下有多个 `Tasks`
- 一个 `Task` 可有一个或多个 `Reports`
- 一个 `Task` 可有一个或多个 `Reviews`
- 一个 `Task` 可有一个或多个 `Approvals`
- 一个 `Task` 可产出多个 `Artifacts`
- 一个 `Task` 可有多个 `HarnessRuns`
- 一个 `Goal / Task / Review / Approval` 可关联 `DecisionRecord`
- 所有关键对象都应产出 `AuditEvent`
- `Role / Agent` 之间的协作边界由 `CommunicationPolicy` 定义

---

## 1. Company

表示一个独立运行的 AI 公司。

建议字段：

- `id`
- `name`
- `slug`
- `mission`
- `description`
- `status`
- `created_at`
- `updated_at`

建议状态：

- `draft`
- `active`
- `paused`
- `archived`

后续预留：

- `budget_policy_id`
- `governance_mode`
- `memory_namespace`

---

## 2. Role

表示组织中的岗位，而不是具体 Agent 实例。

建议字段：

- `id`
- `company_id`
- `name`
- `description`
- `reports_to_role_id`
- `permissions`
- `default_skills`
- `sort_order`

MVP 典型值：

- `manager`
- `researcher`
- `builder`
- `reviewer`

---

## 3. Agent

表示具体运行的 Agent。

命名约定：

- 这里的底层执行内核统一叫 `Harness`
- 因此 schema 字段优先采用 `harness_*`
- 如果某个接入系统外部仍使用 `runtime` 术语，由 adapter 层完成转换

建议字段：

- `id`
- `company_id`
- `role_id`
- `name`
- `description`
- `harness_type`
- `provider`
- `status`
- `manager_agent_id`
- `config_json`
- `created_at`
- `updated_at`

建议状态：

- `idle`
- `busy`
- `blocked`
- `paused`
- `terminated`

后续预留：

- `provider_adapter_id`
- `budget_monthly_limit`
- `heartbeat_policy`
- `memory_scope_id`

---

## 4. Goal

表示目标。

建议字段：

- `id`
- `company_id`
- `title`
- `description`
- `priority`
- `status`
- `owner_role_id`
- `created_by_actor_type`
- `created_by_actor_id`
- `deadline`
- `success_criteria`
- `created_at`
- `updated_at`

建议状态：

- `draft`
- `active`
- `at_risk`
- `completed`
- `abandoned`

后续预留：

- `parent_goal_id`
- `goal_tree_path`

---

## 5. Project

Project 是 Goal 的执行容器。

建议字段：

- `id`
- `company_id`
- `goal_id`
- `name`
- `description`
- `status`
- `owner_agent_id`
- `created_at`
- `updated_at`

建议状态：

- `planned`
- `active`
- `review`
- `completed`
- `stalled`

后续预留：

- `memory_scope_id`
- `workspace_id`

---

## 6. MeetingRoom

Meeting Room 是聊天与协作的主要容器，也是 `会议室` 页面的一等对象。

建议字段：

- `id`
- `company_id`
- `goal_id`
- `project_id`
- `title`
- `description`
- `room_type`
- `status`
- `state_summary`
- `last_event_at`
- `priority`
- `requires_user_input`
- `created_by_actor_type`
- `created_by_actor_id`
- `created_at`
- `updated_at`

建议 room_type：

- `goal_room`
- `project_room`
- `task_room`
- `review_room`

建议状态：

- `active`
- `waiting_input`
- `in_progress`
- `in_review`
- `blocked`
- `completed`
- `paused`
- `closed`
- `archived`

后续预留：

- `parent_room_id`
- `memory_scope_id`

---

## 7. RoomParticipant

表示会议室参与者。

建议字段：

- `id`
- `room_id`
- `participant_type`
- `participant_id`
- `role_in_room`
- `visibility_scope`
- `can_post`
- `can_request_action`
- `can_view_private_notes`
- `joined_at`
- `left_at`

建议 participant_type：

- `user`
- `agent`
- `system`

建议 role_in_room：

- `owner`
- `manager`
- `worker`
- `reviewer`
- `observer`

---

## 8. Message

表示会议室中的消息。

建议字段：

- `id`
- `company_id`
- `room_id`
- `sender_type`
- `sender_id`
- `message_type`
- `content`
- `structured_payload_json`
- `related_goal_id`
- `related_task_id`
- `related_report_id`
- `visibility_scope`
- `requires_ack`
- `source_event_id`
- `created_at`

建议 sender_type：

- `user`
- `agent`
- `system`

建议 message_type：

- `user_input`
- `manager_update`
- `worker_update`
- `review_feedback`
- `system_event`
- `decision`
- `approval_action`
- `suggestion`
- `feedback`

说明：

- `content` 用于展示文本
- `structured_payload_json` 用于存放更明确的结构信息

后续预留：

- `reply_to_message_id`
- `thread_key`
- `importance_score`

---

## 9. RoomEvent

表示会议室中的统一时间线事件。

它的作用是承接“混合事件流”，避免把任务创建、汇报提交、审核结果、审批动作、决策记录都伪装成普通消息。

建议字段：

- `id`
- `company_id`
- `room_id`
- `event_type`
- `actor_type`
- `actor_id`
- `message_id`
- `task_id`
- `report_id`
- `review_id`
- `approval_id`
- `decision_record_id`
- `artifact_id`
- `summary_text`
- `metadata_json`
- `created_at`

建议 event_type：

- `discussion`
- `manager_summary`
- `task_created`
- `task_updated`
- `report_submitted`
- `review_completed`
- `approval_requested`
- `approval_completed`
- `decision_made`
- `blocker_raised`
- `system_notice`

说明：

- `Message` 继续承接文本消息
- `RoomEvent` 负责会议室时间线上的统一抽象
- 某些事件可以引用 `Message`
- 某些事件不需要 `Message` 也应能独立存在

---

## 10. Task

Task 是系统最关键的执行对象。

建议字段：

- `id`
- `company_id`
- `goal_id`
- `project_id`
- `room_id`
- `title`
- `description`
- `owner_role_id`
- `assigned_agent_id`
- `priority`
- `status`
- `acceptance_criteria`
- `review_required`
- `approval_required`
- `blocked_reason`
- `due_at`
- `created_by_actor_type`
- `created_by_actor_id`
- `created_at`
- `updated_at`

建议状态：

- `draft`
- `queued`
- `in_progress`
- `blocked`
- `submitted`
- `approved`
- `rejected`
- `cancelled`

后续预留：

- `parent_task_id`
- `task_order`
- `budget_cap`
- `memory_scope_id`

---

## 11. TaskAssignment

如果后续需要保留指派历史，不建议把所有指派变化都只塞进 Task。

建议字段：

- `id`
- `task_id`
- `assigned_agent_id`
- `assigned_by_actor_type`
- `assigned_by_actor_id`
- `assignment_reason`
- `created_at`

MVP 可选：

- MVP 阶段可以先不建表，只在 `Task.assigned_agent_id` 中保存当前结果
- 但应在后续预留 assignment history

---

## 12. Report

表示 Worker 的结构化汇报。

建议字段：

- `id`
- `company_id`
- `task_id`
- `room_id`
- `agent_id`
- `report_type`
- `summary`
- `result`
- `risks_json`
- `blocked_by_json`
- `next_actions_json`
- `confidence`
- `status`
- `created_at`

建议状态：

- `draft`
- `submitted`
- `accepted`
- `superseded`

说明：

- `summary` 适合人快速阅读
- `result` 适合表达核心交付
- `*_json` 字段先以简单 JSON 承接

建议 report_type：

- `status_report`
- `delivery_report`
- `risk_report`
- `review_submission`
- `escalation_report`

---

## 13. Review

表示 Reviewer 或 Manager 的审核结果。

建议字段：

- `id`
- `company_id`
- `task_id`
- `report_id`
- `room_id`
- `reviewer_type`
- `reviewer_id`
- `status`
- `verdict`
- `comments`
- `required_changes_json`
- `created_at`

建议 status：

- `pending`
- `completed`
- `superseded`

建议 verdict：

- `approved`
- `changes_requested`
- `blocked`

---

## 14. Approval

Approval 用于承接更正式的用户或系统审批动作。

建议字段：

- `id`
- `company_id`
- `room_id`
- `approval_type`
- `target_type`
- `target_id`
- `requested_by_actor_type`
- `requested_by_actor_id`
- `approver_type`
- `approver_id`
- `priority`
- `status`
- `decision_note`
- `created_at`
- `resolved_at`

建议 approval_type：

- `goal_start`
- `task_plan`
- `high_risk_action`
- `high_cost_action`
- `final_delivery`

建议 status：

- `pending`
- `approved`
- `rejected`
- `expired`
- `cancelled`

---

## 15. Artifact

表示任务产出物。

建议字段：

- `id`
- `company_id`
- `harness_run_id`
- `task_id`
- `report_id`
- `created_by_agent_id`
- `artifact_type`
- `path`
- `title`
- `metadata_json`
- `created_at`

建议 artifact_type：

- `document`
- `code`
- `image`
- `dataset`
- `plan`
- `report`

---

## 16. DecisionRecord

表示正式决策。

建议字段：

- `id`
- `company_id`
- `room_id`
- `goal_id`
- `project_id`
- `task_id`
- `decision_type`
- `decision_status`
- `impact_scope`
- `made_by_actor_type`
- `made_by_actor_id`
- `summary`
- `details`
- `source_message_id`
- `created_at`

建议 decision_type：

- `goal_decision`
- `task_direction`
- `approval_decision`
- `override_decision`

建议 decision_status：

- `proposed`
- `confirmed`
- `superseded`

为什么这个对象重要：

- 不是所有聊天都值得长期保存
- 但正式决策必须可追踪、可引用、可注入 memory

---

## 17. AuditEvent

表示系统中重要动作的审计事件。

建议字段：

- `id`
- `company_id`
- `goal_id`
- `project_id`
- `room_id`
- `actor_type`
- `actor_id`
- `action`
- `target_type`
- `target_id`
- `metadata_json`
- `created_at`

典型 action：

- `goal_created`
- `room_created`
- `task_created`
- `task_assigned`
- `report_submitted`
- `review_completed`
- `approval_resolved`
- `override_action`

---

## 18. CommunicationPolicy

表示组织结构中的多 Agent 通信规则。

这个对象主要服务于 `Org` 页面和协作治理，用来定义：

- 谁可以和谁沟通
- 沟通是单向还是双向
- 哪些沟通必须在 `会议室` 中发生
- 哪些沟通必须对 Manager 可见

建议字段：

- `id`
- `company_id`
- `source_role_id`
- `source_agent_id`
- `target_role_id`
- `target_agent_id`
- `direction`
- `interaction_type`
- `allowed`
- `requires_room`
- `requires_manager_visibility`
- `notes`
- `created_at`
- `updated_at`

建议 direction：

- `one_way`
- `two_way`

建议 interaction_type：

- `message`
- `report`
- `task_assignment`
- `approval_request`
- `escalation`
- `context_request`

说明：

- MVP 可优先做角色级规则
- Agent 级覆盖规则后续再补
- 如果后续需要把“汇报规则”从通信规则中拆出，可新增 `ReportingPolicy`

---

## 19. HarnessRun

表示某个 `Task` 在 `Agent Harness` 中的一次实际执行。

它的作用是把控制平面的任务对象，与 DeerFlow 风格的执行单元真正接起来。

建议字段：

- `id`
- `company_id`
- `task_id`
- `room_id`
- `agent_id`
- `status`
- `trigger_type`
- `workspace_ref`
- `started_at`
- `finished_at`
- `error_message`
- `result_summary`
- `created_at`
- `updated_at`

建议 status：

- `queued`
- `running`
- `blocked`
- `failed`
- `completed`
- `cancelled`

建议 trigger_type：

- `task_dispatch`
- `retry`
- `manual_rerun`
- `approval_resume`

说明：

- 一个 `Task` 可能会有多次 `HarnessRun`
- `HarnessRun` 用于记录实际执行过程
- `Task` 仍然是控制平面的业务对象

---

## Memory 挂载点预留

当前先不做完整 memory schema，但建议为未来预留以下挂载方式。

### 最小预留方案

对以下对象增加可关联 memory scope 的能力：

- Company
- Project
- MeetingRoom
- Task
- Agent

可以先不单独建完整 memory 表，而只预留：

- `memory_scope_id`

如果需要更显式的中间对象，可以先设计：

## 20. MemoryPointer

建议字段：

- `id`
- `owner_type`
- `owner_id`
- `scope_type`
- `scope_id`
- `memory_namespace`

作用：

- 帮助后续接入 memory provider
- 避免现在就把 memory 设计死

---

## 用户输入类型映射

为了支持 `user-flows.md` 和 `meeting-room-page-spec.md` 中的设计，建议把用户输入类型映射到 Message / RoomEvent / Approval / DecisionRecord 上。

### `context_input`

建议映射：

- `Message.message_type = user_input`
- `RoomEvent.event_type = discussion`

### `suggestion`

建议映射：

- `Message.message_type = suggestion`
- `RoomEvent.event_type = discussion`
- 后续可加 `suggestion_state`

### `feedback`

建议映射：

- `Message.message_type = feedback`
- `RoomEvent.event_type = discussion`

### `decision`

建议映射：

- `Message.message_type = decision`
- `RoomEvent.event_type = decision_made`
- 同时生成 `DecisionRecord`

### `approval`

建议映射：

- `Message.message_type = approval_action`
- `RoomEvent.event_type = approval_completed`
- 同时更新 `Approval`

### `override_action`

建议映射：

- `Message.message_type = approval_action` 或 `system_event`
- `RoomEvent.event_type = system_notice` 或 `decision_made`
- 同时写入 `DecisionRecord` + `AuditEvent`

---

## MVP 最小建表建议

如果按“尽快开工”的原则，第一版建议优先做这些表：

- `companies`
- `roles`
- `agents`
- `goals`
- `projects`
- `meeting_rooms`
- `room_participants`
- `messages`
- `room_events`
- `tasks`
- `reports`
- `reviews`
- `approvals`
- `artifacts`
- `decision_records`
- `audit_events`
- `communication_policies`
- `harness_runs`

MVP 可以暂缓：

- `task_assignments`
- `memory_pointers`
- `reporting_policies`
- `budget_policies`
- `budget_usages`
- `agent_adapters`

---

## 当前最重要的设计结论

### 结论 1

`MeetingRoom` 是聊天和协作的核心容器，`RoomEvent` 是会议室成为结构化时间线的关键抽象。

### 结论 2

`Task / Report / Review / Approval / DecisionRecord / CommunicationPolicy / HarnessRun` 必须是一等结构化对象。

### 结论 3

用户的建议、评价、审批、干预不能都混成普通消息，必须在 `Message` 和 `RoomEvent` 层都可区分。

### 结论 4

memory 当前阶段先预留挂载点，不要过早把完整 schema 锁死。
