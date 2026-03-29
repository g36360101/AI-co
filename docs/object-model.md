# Object Model

## 设计原则

`AI-co` 的对象模型必须优先服务于“组织化协作”。

这意味着不能只围绕消息或 prompt 设计，而要围绕：

- 公司
- 目标
- 角色
- Agent
- 任务
- 汇报
- 预算
- 审计

---

## Company

表示一个独立运行的 AI 公司。

建议字段：

- `id`
- `name`
- `mission`
- `status`
- `description`
- `default_budget_limit`
- `governance_mode`
- `created_at`
- `updated_at`

建议状态：

- `draft`
- `active`
- `paused`
- `archived`

---

## Department

表示公司内部部门。

建议字段：

- `id`
- `company_id`
- `name`
- `description`
- `head_role_id`

---

## Role

表示组织角色，而非具体 Agent 实例。

建议字段：

- `id`
- `company_id`
- `department_id`
- `name`
- `description`
- `reports_to_role_id`
- `permissions`
- `default_skills`
- `default_budget_cap`

典型角色：

- `CEO`
- `CTO`
- `Manager`
- `Researcher`
- `Builder`
- `Reviewer`

---

## Agent

表示实际运行的 Agent 实体。

命名约定：

- 在架构层，这类底层执行能力统一称为 `Harness`
- 因此对象字段优先使用 `harness_*`
- 如果后续接入外部系统仍沿用 `runtime` 命名，可在适配层做映射，而不回流污染核心对象模型

建议字段：

- `id`
- `company_id`
- `role_id`
- `name`
- `harness_type`
- `provider`
- `model_profile`
- `status`
- `config`
- `heartbeat_policy`
- `budget_limit`
- `manager_agent_id`
- `created_at`

建议状态：

- `idle`
- `busy`
- `blocked`
- `paused`
- `terminated`

---

## Goal

表示目标体系中的节点。

建议字段：

- `id`
- `company_id`
- `parent_goal_id`
- `title`
- `description`
- `owner_role_id`
- `priority`
- `status`
- `success_criteria`
- `deadline`

建议状态：

- `draft`
- `active`
- `at_risk`
- `completed`
- `abandoned`

---

## Project

Project 是 Goal 的执行容器，用来承接一组任务。

建议字段：

- `id`
- `company_id`
- `goal_id`
- `name`
- `description`
- `status`
- `owner_agent_id`
- `context_summary`

建议状态：

- `planned`
- `active`
- `review`
- `completed`
- `stalled`

---

## Task

Task 是系统最核心的执行对象。

建议字段：

- `id`
- `company_id`
- `project_id`
- `goal_id`
- `parent_task_id`
- `assigned_agent_id`
- `requested_by_agent_id`
- `title`
- `description`
- `priority`
- `status`
- `acceptance_criteria`
- `input_context`
- `budget_cap`
- `started_at`
- `completed_at`

建议状态：

- `queued`
- `in_progress`
- `blocked`
- `submitted`
- `approved`
- `rejected`
- `cancelled`

---

## Dependency

用于表达任务依赖关系。

建议字段：

- `id`
- `task_id`
- `depends_on_task_id`
- `dependency_type`

建议类型：

- `hard`
- `soft`
- `informational`

---

## Report

Report 是员工向经理汇报的标准载体。

建议字段：

- `id`
- `task_id`
- `agent_id`
- `summary`
- `result`
- `risks`
- `blocked_by`
- `next_actions`
- `confidence`
- `created_at`

建议规则：

- 每个可交付任务至少有一份 report
- 报告必须结构化
- 审核不能直接基于自由文本聊天完成

---

## Review

Review 表示对 Report 或 Task 的审核行为。

建议字段：

- `id`
- `task_id`
- `report_id`
- `reviewer_agent_id`
- `verdict`
- `comments`
- `required_rework`
- `created_at`

建议 verdict：

- `approved`
- `changes_requested`
- `blocked`

---

## Artifact

Artifact 表示任务产出物。

建议字段：

- `id`
- `task_id`
- `created_by_agent_id`
- `path`
- `artifact_type`
- `metadata`
- `review_status`
- `created_at`

建议类型：

- `document`
- `code`
- `dataset`
- `image`
- `report`
- `plan`

---

## Memory Item

Memory 用于承接长期上下文。

建议字段：

- `id`
- `scope_type`
- `scope_id`
- `content`
- `memory_type`
- `importance`
- `expires_at`
- `source_type`
- `source_id`

建议 scope：

- `company`
- `project`
- `agent`
- `user`

建议 memory_type：

- `policy`
- `fact`
- `preference`
- `decision`
- `context`

---

## Budget Ledger

用于记录成本与预算使用。

建议字段：

- `id`
- `company_id`
- `agent_id`
- `task_id`
- `usage_type`
- `amount`
- `unit`
- `metadata`
- `created_at`

建议 usage_type：

- `tokens`
- `tool_harness`
- `sandbox`
- `external_api`

---

## Audit Event

所有关键动作都应写入审计事件。

建议字段：

- `id`
- `company_id`
- `actor_type`
- `actor_id`
- `action`
- `target_type`
- `target_id`
- `metadata`
- `created_at`

典型动作：

- `goal_created`
- `task_assigned`
- `task_submitted`
- `review_approved`
- `review_rejected`
- `agent_paused`
- `budget_limit_hit`

---

## 状态关系建议

### Task 生命周期

```text
queued -> in_progress -> submitted -> approved
queued -> in_progress -> submitted -> rejected -> queued
queued -> in_progress -> blocked
queued -> cancelled
```

### Goal 生命周期

```text
draft -> active -> completed
draft -> active -> at_risk
active -> abandoned
```

### Agent 生命周期

```text
idle -> busy -> idle
idle -> paused
busy -> blocked
blocked -> busy
any -> terminated
```

---

## 作用域原则

为了避免上下文和权限混乱，建议从一开始就区分 4 个作用域：

- `company scope`
- `project scope`
- `task scope`
- `agent scope`

所有记忆、权限、预算、审计和上下文注入，最好都明确属于哪个 scope。

---

## MVP 最小对象集

第一版真正必须实现的对象只有这些：

- Company
- Role
- Agent
- Goal
- Task
- Report
- Artifact
- Audit Event

可以延后实现的对象：

- Department
- Dependency
- Review
- Budget Ledger
- Memory Item
