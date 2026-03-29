# Architecture

## 架构目标

`AI-co` 的架构设计要同时满足两类需求：

- 让 Agent 真正能做事
- 让一群 Agent 能被组织和管理

因此架构不能只做 harness，也不能只做管理层，而要分层清晰。

---

## 五层架构

## 1. Company Layer

这一层描述公司本身。

关注对象：

- Company
- Mission
- Goals
- Departments
- Roles
- Reporting Lines
- Policies
- Budget Rules

职责：

- 定义组织结构
- 定义角色与汇报关系
- 定义公司级目标和规则

这一层回答的是：

> 我们是谁，我们的目标是什么，谁管谁。

---

## 2. Management Layer

这一层描述管理流程。

关注能力：

- Goal decomposition
- Task generation
- Task assignment
- Review / approval
- Escalation
- Scheduling / heartbeats
- Governance actions

职责：

- 把目标拆解成任务
- 把任务分配给角色和 Agent
- 驱动审核、返工、升级
- 确保工作不断推进

这一层回答的是：

> 公司怎么运转，经理怎么管理团队。

---

## 3. Agent Harness Layer

这一层描述 Agent 的实际工作环境，也就是 AI-co 的底层执行与编排内核。

关注能力：

- Agent execution
- Subagents
- Tool use
- Skills
- Sandboxed execution
- File workspace
- Artifact creation

职责：

- 让 Agent 能真正执行任务
- 支持受控工具调用和文件操作
- 管理子 Agent 与执行上下文

命名说明：

- 这一层在概念上继续包含 runtime 能力
- 但在项目命名上统一称为 `Harness`
- 因为它不只是“运行时”，还承担执行编排、工具接入、sandbox、工作区与产物管理

这一层回答的是：

> 员工如何工作。

---

## 4. Context & Memory Layer

这一层描述系统如何记住事情。

关注能力：

- User memory
- Project memory
- Company memory
- Policy memory
- Retrieval
- Summarization
- Context injection

职责：

- 保留长期上下文
- 给 Agent 提供必要背景
- 维护项目和组织知识

这一层回答的是：

> 这家公司如何积累经验，而不是每次重新开始。

---

## 5. Observability & Control Layer

这一层描述如何观测、治理和干预系统。

关注能力：

- Cost tracking
- Audit logs
- Agent status
- Run traces
- Alerts
- Approvals
- Pause / resume / terminate

职责：

- 让人类管理者看见系统状态
- 让系统可控、可审计、可回滚

这一层回答的是：

> 这家公司出了问题时，谁能看见，谁能干预。

---

## 核心流转

一个理想的业务链路可以描述为：

1. 人类提出高层目标
2. Manager Agent 将目标拆解为可执行任务
3. 系统根据角色和汇报链分派任务
4. Worker Agent 在 harness 中执行工作
5. Worker 输出报告与产物
6. Reviewer 或 Manager 进行审核
7. 审核通过后进入归档与记忆沉淀
8. 失败任务进入返工、升级或终止流程

---

## 核心模块建议

## backend/company

负责：

- company
- goals
- departments
- roles
- policies

## backend/management

负责：

- decomposition
- task assignment
- review flow
- escalation
- scheduling

## backend/harness

负责：

- agent runtime / harness core
- tool registry
- sandbox
- artifact pipeline

## backend/memory

负责：

- memory store
- retrieval
- context packing
- summarization

## backend/observability

负责：

- audit
- budget usage
- run traces
- notifications

## frontend/console

负责：

- 公司概览
- 组织图
- 目标树
- 预算与治理

## frontend/workbench

负责：

- 任务详情
- Agent 详情
- 报告与产物
- 执行记录

---

## MVP 架构原则

在 MVP 阶段，不做过度架构设计，建议遵循：

### 原则 1

单公司优先。

### 原则 2

组织树可以先简单，但任务模型必须明确。

### 原则 3

报告模型必须先于复杂 UI。

### 原则 4

预算和审计至少留好数据接口。

### 原则 5

管理层和 harness 层要逻辑分开，避免后期难拆。

---

## 早期技术判断

### 前端

建议使用：

- Next.js
- React
- TypeScript

理由：

- 管理台和工作台都适合 Web
- 后续适合加实时状态、任务面板和组织图

### 后端

建议允许两种路线：

- Python harness + TypeScript platform
- 或纯 TypeScript 平台化实现

如果先参考 DeerFlow，早期 harness 倾向 Python 会更顺。

### 数据层

建议：

- PostgreSQL 作为主存储
- 后期增加队列或调度器

### Harness 层

建议：

- sandbox 必须是第一等能力
- artifact 和文件系统要从一开始纳入设计

---

## 未来兼容性考虑

架构上应允许未来接入：

- DeerFlow 风格 harness
- Paperclip 风格组织控制
- OpenCode / Codex / Claude Code / OpenClaw 这类外部 agent
- 外部记忆层，如 supermemory
- 外部知识库和 MCP 工具

这意味着系统设计应尽量采用：

- 清晰的 domain model
- 独立的 harness adapter
- 独立的 agent provider abstraction
- 独立的 memory provider abstraction
