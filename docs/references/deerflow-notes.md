# DeerFlow Notes

## 目的

这份文档用于整理 `DeerFlow` 对 `AI-co` 的参考价值。

不是简单摘录 DeerFlow 的功能，而是要回答：

1. DeerFlow 的哪些设计可以直接借鉴？
2. DeerFlow 的哪些部分只适合参考、不适合照搬？
3. 如果把 DeerFlow 作为 `AI-co` 的早期底座，应重点复用哪些模块？

---

## 项目定位

一句话描述：

> DeerFlow 是一个面向复杂任务执行的 `super agent harness`，强项在于让 Agent 真正干活。

更准确地说，它是：

- 一个 `agent runtime`
- 一个 `execution workbench`
- 一个带 Web 工作台的执行底座

它解决的核心问题不是“如何管理一家公司”，而是：

- 一个 Agent 如何稳定执行复杂任务
- 如何组织 subagents、memory、sandbox、skills
- 如何把工具、文件、上下文、产物整合进同一条执行链

---

## 总体判断

### DeerFlow 最值得借鉴的点

- runtime 与 gateway 分层明确
- 执行层能力完整
- sandbox / artifact / working directory 设计成熟
- subagent 思路清晰
- memory、skills、tools 已经产品化
- 前后端工作台都具备，不是纯 SDK

### DeerFlow 解决不了的核心问题

- 公司不是第一等对象
- 组织结构不是第一等对象
- 预算和治理不是主设计目标
- 目标树与汇报链不足够强

结论：

DeerFlow 非常适合做 `AI-co` 的“AI 员工底座”参考，但不适合作为最终“AI 公司系统”的完整形态。

---

## 对 AI-co 最有价值的模块

## 1. Agent Runtime

位置：

- `backend/packages/harness/deerflow/agents`

作用：

- 提供主 Agent 运行入口
- 负责模型调用、工具调用与执行流转

为什么重要：

- AI-co 第一版最需要先解决“员工会干活”
- DeerFlow 在这一点上成熟度很高

是否直接复用：

- `强烈借鉴`

---

## 2. Lead Agent + Middleware Chain

位置：

- `backend/packages/harness/deerflow/agents/lead_agent`
- `backend/packages/harness/deerflow/agents/middlewares`

作用：

- 以主 Agent 为统一执行入口
- 用 middleware 组织 thread data、uploads、sandbox、memory、summary、todo 等横切能力

为什么重要：

- AI-co 的 worker runtime 也非常适合使用这种结构
- 这比把所有逻辑揉进单个 agent prompt 更稳定

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- 未来 worker runtime 应采用 middleware 思维
- manager orchestration 不建议直接塞进同一条 middleware，而应独立成 management layer

---

## 3. Sandbox

位置：

- `backend/packages/harness/deerflow/sandbox`
- `backend/packages/harness/deerflow/community/aio_sandbox`

作用：

- 提供受控命令执行和文件系统访问

为什么重要：

- 没有 sandbox，就没有真正的“执行型员工”
- Builder、Research、Ops 角色都依赖这层

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- AI-co 第一版应把以下概念作为第一等能力：
  - workspace
  - uploads
  - outputs
  - artifacts

---

## 4. Subagents

位置：

- `backend/packages/harness/deerflow/subagents`

作用：

- 让主 Agent 把任务分派给 specialist agents 执行

为什么重要：

- 这是 AI-co “经理 -> 员工”模式的最早原型

是否直接复用：

- `需要改造`

AI-co 启发：

- DeerFlow 的 subagents 更偏 delegated execution
- AI-co 要把它升级成 role-based organization execution
- 也就是从“帮忙干活的并行子代理”升级成“组织里有岗位的员工”

---

## 5. Skills / Tools

位置：

- `backend/packages/harness/deerflow/skills`
- `backend/packages/harness/deerflow/tools`
- `skills/`

作用：

- 给 Agent 注入能力、约束与工作方式

为什么重要：

- AI-co 未来不同岗位一定会需要不同能力包
- skills 非常适合作为角色能力层

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- 未来可形成三层 skill 模型：
  - role skills
  - department skills
  - company skills

---

## 6. Memory

位置：

- `backend/packages/harness/deerflow/agents/memory`
- `backend/packages/harness/deerflow/config/memory_config.py`

作用：

- 抽取和注入用户 / 对话上下文

为什么重要：

- 说明 DeerFlow 已经把“长期上下文”纳入核心能力，而不是临时提示词

是否直接复用：

- `部分借鉴`

AI-co 启发：

- AI-co 需要把 memory 从 user / thread 级，扩展到：
  - project scope
  - company scope
  - policy scope

---

## 7. Gateway API

位置：

- `backend/app/gateway`

作用：

- 把模型、skills、memory、uploads、artifacts 等能力暴露给前端

为什么重要：

- 这说明 DeerFlow 已经有 platform API 的分层意识

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- AI-co 未来也应该拆成：
  - control plane API
  - runtime API

---

## 8. Frontend Workspace

位置：

- `frontend/src/components/workspace`
- `frontend/src/core/*`

作用：

- 提供工作区式操作界面

为什么重要：

- 能为 AI-co 的 task workspace 提供 UI 参考

是否直接复用：

- `部分借鉴`

AI-co 启发：

- DeerFlow 的 UI 更偏 chat/workbench
- AI-co 第一版应更偏 task/report/agent dashboard

---

## 建议重点阅读文件

- `README_zh.md`
- `backend/README.md`
- `backend/docs/ARCHITECTURE.md`
- `backend/packages/harness/deerflow/agents/lead_agent/agent.py`
- `backend/app/gateway/app.py`
- `backend/packages/harness/deerflow/sandbox/*`
- `backend/packages/harness/deerflow/subagents/*`
- `backend/packages/harness/deerflow/skills/*`
- `frontend/src/components/workspace/*`

---

## 可直接吸收的设计

- `runtime + gateway + frontend` 三层结构
- sandbox 与独立工作区设计
- artifact 管理
- middleware 处理横切能力
- tools / skills / MCP 扩展模式
- subagent delegation 基本范式
- 产品化工作台结构

---

## 不建议直接照搬的设计

- thread-first 的顶层视角
- 用 thread 代替 project / task / company 的作用域
- 组织管理语义不足
- 预算、审批、治理能力较弱
- UI 过于偏聊天，不够偏控制台

---

## 对 AI-co 的具体启发

### DeerFlow 怎么帮助我们快速做出“AI 员工”

- 它告诉我们执行层需要什么
- 它证明 runtime、sandbox、tools、skills、artifacts 应同时存在
- 它提供了较成熟的 subagent 执行思路

### DeerFlow 哪些能力能作为 Phase 1 的核心

- runtime
- sandbox
- tools / skills
- artifacts
- basic memory

### DeerFlow 哪些设计会在 Phase 3 之后成为约束

- thread-first 数据模型
- 执行层强、组织层弱
- 缺少公司、预算、治理、审批等核心语义

---

## 需要进一步验证的问题

- DeerFlow 的 memory 是否足够承接组织级记忆
- DeerFlow 的 subagent 模型能否自然升级为组织角色
- DeerFlow 的 artifact / uploads 模型能否直接映射到 AI-co 的 task model
- DeerFlow 的前端中哪些组件值得复用，哪些应该重做
