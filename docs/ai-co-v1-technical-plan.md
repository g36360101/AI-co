# AI-co V1 Technical Plan

## 目标

这份文档用于反推出 `AI-co` 第一版的仓库结构和技术方案。

原则：

- 执行层借鉴 DeerFlow
- 组织层借鉴 Paperclip
- 第一版只做最小可用“经理-员工闭环”

---

## 核心判断

### 为什么不直接复制 DeerFlow

因为 DeerFlow 强在执行，不强在组织。

### 为什么不直接复制 Paperclip

因为 Paperclip 强在组织，不强在执行。

### AI-co V1 的正确方向

做一个“两层系统”：

- `Control Plane`
  负责公司、目标、任务、汇报、审核、审计

- `Agent Harness`
  负责 Agent 执行、tools、skills、sandbox、artifacts

这就是 AI-co 第一版最关键的设计取舍。

---

## V1 技术路线建议

建议采用：

- 前端：`Next.js + React + TypeScript`
- 控制平面后端：`TypeScript + Node.js + PostgreSQL`
- Harness 执行层：`Python`
- 跨层通信：`HTTP + Job model`

### 为什么这样分

#### 前端用 TypeScript

因为：

- 组织控制台、任务面板、审批流都偏 Web 产品

#### 控制平面后端用 TypeScript

因为：

- 参考 Paperclip 后，管理层对象和平台 API 更适合走 TS/Node 栈
- 更利于快速做管理台和平台逻辑

#### Harness 用 Python

因为：

- 参考 DeerFlow，Agent runtime / harness、LangGraph、sandbox、tooling 在 Python 侧更成熟
- 后续接模型、工具和技能体系更顺

---

## V1 仓库结构建议

建议一开始就使用 monorepo：

```text
AI-co/
├── README.md
├── docs/
├── references/
├── apps/
│   ├── web/
│   ├── api/
│   └── harness-py/
├── packages/
│   ├── shared-types/
│   ├── db/
│   ├── ui/
│   ├── sdk/
│   └── config/
├── scripts/
├── docker/
└── infra/
```

---

## 各目录职责

## `apps/web`

技术建议：

- Next.js
- React
- Tailwind

职责：

- Dashboard
- Goals
- Tasks
- Agents
- Reports
- Approvals

MVP 页面建议：

- `/`
- `/goals`
- `/tasks`
- `/agents`
- `/tasks/[id]`

---

## `apps/api`

技术建议：

- Node.js
- Fastify 或 Express
- PostgreSQL
- Drizzle 或 Prisma

职责：

- Company / Goal / Task / Agent / Report / Artifact API
- Review / Approval API
- Audit API
- Harness orchestration API

建议模块：

- `src/routes`
- `src/services`
- `src/domain`
- `src/adapters`
- `src/jobs`

---

## `apps/harness-py`

技术建议：

- Python 3.12+
- FastAPI
- LangGraph / LangChain

职责：

- Manager harness flow
- Worker harness flow
- Tool registry
- Sandbox execution
- Skills loading
- Artifact creation

建议模块：

- `runtime/agents`
- `runtime/tools`
- `runtime/skills`
- `runtime/sandbox`
- `runtime/memory`
- `runtime/api`

说明：

- 目录名建议升级为 `harness-py`
- Python 包内部可以继续保留 `runtime/*` 子目录，以承接常见实现语义
- 对外架构命名统一为 `Agent Harness`

---

## `packages/shared-types`

职责：

- Company
- Goal
- Task
- Report
- Review
- Agent

作用：

- 统一 web 和 api 的核心对象理解

---

## `packages/db`

职责：

- schema
- migrations
- seed
- query helpers

建议最小表：

- companies
- roles
- agents
- goals
- projects
- tasks
- reports
- artifacts
- audit_events

---

## `packages/ui`

职责：

- 通用组件
- 状态标签
- 任务列表组件
- 审核组件
- 产物展示组件

---

## `packages/sdk`

职责：

- 封装前端调 API
- 封装 API 调 runtime

---

## 模块边界建议

### Control Plane 负责

- 公司
- 角色
- 任务
- 报告
- 审批
- 审计
- 成本记录

### Harness 负责

- 执行
- 推理
- 工具
- 文件
- sandbox
- 产物生成

### 边界原则

- runtime 不直接定义公司制度
- control plane 不直接承载模型细节

---

## V1 核心 API 建议

### Goals

- `POST /goals`
- `GET /goals`
- `GET /goals/:id`

### Tasks

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `POST /tasks/:id/assign`
- `POST /tasks/:id/submit`

### Reports

- `POST /reports`
- `GET /tasks/:id/reports`

### Reviews

- `POST /tasks/:id/reviews`

### Agents

- `GET /agents`
- `GET /agents/:id`
- `POST /agents`

### Runtime

- `POST /runtime/manager/decompose-goal`
- `POST /runtime/tasks/:id/run`
- `POST /runtime/tasks/:id/review`

---

## V1 任务流

### 1. 用户创建 Goal

API 层：

- 创建 goal
- 创建 project
- 触发 manager runtime

### 2. Manager runtime 拆解

runtime：

- 接收 goal
- 输出 task drafts

API 层：

- 保存 tasks

### 3. Worker 执行 Task

API 层：

- 触发 runtime 执行任务

runtime：

- 载入上下文
- 调工具
- 生成 artifacts
- 生成 structured report

### 4. Review

API 层：

- 写 review verdict
- 更新 task 状态

---

## V1 数据流原则

建议所有 agent 的结果都经过结构化对象，而不是只保留聊天记录。

最重要的落库对象是：

- `task`
- `report`
- `review`
- `artifact`
- `audit_event`

聊天记录可以保留，但不应成为系统主对象。

---

## 第一版技术选择建议

### Web

- Next.js
- React Query
- Tailwind
- Zod

### API

- Fastify 或 Express
- Drizzle + PostgreSQL
- Zod

### Runtime

- FastAPI
- LangGraph
- Pydantic

### DevOps

- Docker Compose
- Postgres

---

## 暂缓项

V1 不建议一开始做：

- 多公司
- heartbeat scheduler
- 复杂 budget policy
- 插件系统
- BYO agent adapter 全量支持
- Agent 聊天互动界面
- 聊天记录归档、检索与治理
- 外部知识库 / external memory provider

原因：

- 这些都重要，但不是 MVP 闭环成立的前提

注意：

- 以上项目属于 `V1 暂缓`
- 它们不是“不会做”，而是 `V1 之后必须纳入`

### V1 之后必须纳入的能力

- 多公司
- 复杂预算与预算策略
- heartbeat 调度
- 全量 BYO agent adapter
- Agent 聊天互动
- 聊天记录保留、检索、审计

---

## 第一版最重要的三个里程碑

### Milestone 1

Goal -> Task -> Report 跑通。

### Milestone 2

Manager -> Worker -> Reviewer 闭环成立。

### Milestone 3

Web 控制台可以追踪任务、报告和产物。

---

## 对未来的兼容性预留

为了未来能接近 Paperclip 式终局，V1 应提前预留：

- `company_id`
- `role_id`
- `manager_agent_id`
- `goal_id`
- `budget_cap`
- `audit_event`
- `chat_thread_id`
- `chat_message_id`
- `provider_adapter_id`

为了未来能保持 DeerFlow 式执行力，V1 应提前预留：

- sandbox abstraction
- artifact abstraction
- skill abstraction
- runtime adapter boundary
- interaction log abstraction

---

## 最后结论

AI-co V1 最合理的形态不是：

- 纯 DeerFlow 复制品
- 纯 Paperclip 复制品

而是：

> 一个 `Paperclip 风格控制平面` + `DeerFlow 风格执行 runtime` 的组合式系统。

先用这套结构做出：

- 一个会派活的经理
- 几个真的能干活的员工
- 一个能看见任务、报告和审核结果的管理台

这就是 AI-co 第一版应该追求的最小成功。
