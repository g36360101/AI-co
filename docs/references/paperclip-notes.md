# Paperclip Notes

## 目的

这份文档用于整理 `Paperclip` 对 `AI-co` 的参考价值。

不是简单整理它有哪些功能，而是要回答：

1. Paperclip 解决的是哪个层级的问题？
2. Paperclip 对“AI 公司系统”的定义是什么？
3. AI-co 在哪些阶段应吸收它的设计？

---

## 项目定位

一句话描述：

> Paperclip 是一个“AI 公司控制平面”，用于组织、调度、治理和管理一群 Agent。

它更接近：

- `company orchestration system`
- `agent control plane`
- `organization-aware task manager`

它与 DeerFlow 这种 runtime 的本质差异是：

- DeerFlow 关注“Agent 怎么干活”
- Paperclip 关注“很多 Agent 怎么组成公司”

---

## 总体判断

### Paperclip 最值得借鉴的点

- 公司和组织是第一等对象
- goals、issues、agents、approvals、budgets 都有组织语义
- 它不是聊天工具，而是公司管理系统
- 它把长期运行、成本和治理都纳入核心能力

### Paperclip 不负责解决的问题

- 它不定义 Agent 本身如何变强
- 它不替代执行型 runtime
- 它不负责提供强 sandbox、强 coding runtime 或强 artifact execution

结论：

Paperclip 非常适合成为 `AI-co` 的“组织层与控制平面”参考，但不适合作为第一版执行引擎的唯一来源。

---

## 对 AI-co 最有价值的模块

## 1. Company Model

代码线索：

- `server/src/routes/companies`
- `packages/db/src/schema/*company*`
- `ui/src/pages/Companies.tsx`

作用：

- 以 company 作为系统的顶层组织与隔离单元

为什么重要：

- AI-co 终局不可能只停留在单任务或单项目
- company 是平台化和多组织运行的基础

是否直接复用：

- `强烈借鉴`

---

## 2. Org Chart / Reporting Lines

代码线索：

- `ui/src/pages/Org.tsx`
- `ui/src/pages/OrgChart.tsx`
- `agents` / `goals` / `projects` 相关 server routes

作用：

- 描述谁向谁汇报、谁管谁、谁承担什么角色

为什么重要：

- 这是普通 task system 与 AI 公司系统的根本区别

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- Phase 1 只需预留 manager chain
- Phase 3 再引入完整 org chart 可视化

---

## 3. Goal Alignment

代码线索：

- `server/src/routes/goals`
- `ui/src/pages/Goals.tsx`
- `ui/src/pages/GoalDetail.tsx`

作用：

- 保证任务始终有上位目标和公司语境

为什么重要：

- 如果任务没有目标祖先链，Agent 很快会沦为零散脚本

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- Task 必须绑定 Goal
- Manager 的拆解结果不应只有 task title，还要带 goal context

---

## 4. Ticket / Issue System

代码线索：

- `server/src/routes/issues`
- `ui/src/pages/Issues.tsx`
- `ui/src/pages/IssueDetail.tsx`

作用：

- 把 Agent 工作沉淀为可持续追踪的工单

为什么重要：

- 这使系统摆脱“临时聊天”，转向“可管理的工作对象”

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- AI-co 的一级对象应是 Task / Report / Review，不是聊天消息

---

## 5. Budget Controls

代码线索：

- `ui/src/pages/Costs.tsx`
- `ui/src/pages/AgentDetail.tsx`
- `packages/db/src/schema/*budget*`

作用：

- 给 Agent 或公司设置预算和成本边界

为什么重要：

- 长期运行的多 Agent 系统没有预算控制会失控

是否直接复用：

- `强烈借鉴，但后置到 Phase 4`

---

## 6. Governance / Approvals

代码线索：

- `ui/src/pages/Approvals.tsx`
- `ui/src/pages/ApprovalDetail.tsx`
- `server/src/routes/approvals`

作用：

- 让管理者审批、驳回、暂停、覆盖 Agent 决策

为什么重要：

- 它把“人类是董事会”正式制度化

是否直接复用：

- `强烈借鉴`

AI-co 启发：

- 第一版至少要有 report review
- 后续再演进为更完整 approval system

---

## 7. Heartbeats / Routines

代码线索：

- `ui/src/pages/Routines.tsx`
- `ui/src/pages/RoutineDetail.tsx`
- `server/src/startup-banner.ts`

作用：

- 定期唤醒 Agent 执行例行工作

为什么重要：

- 它让系统从“被动处理任务”变成“主动运营公司”

是否直接复用：

- `后期借鉴`

判断：

- MVP 阶段不做
- 但架构应预留 scheduler slot

---

## 8. Audit / Activity / Company Export

代码线索：

- `ui/src/pages/Activity.tsx`
- `ui/src/pages/CompanyExport.tsx`
- `server/src/routes/activity`

作用：

- 提供活动历史、可追踪性和可移植性

为什么重要：

- AI 公司必须可审计、可导出、可迁移

是否直接复用：

- `强烈借鉴`

---

## 9. Bring Your Own Agent / Adapter Layer

代码线索：

- `packages/adapters/*`
- `server/src/adapters`
- `server/package.json`

作用：

- 允许接入多种 agent runtime 和 provider

为什么重要：

- AI-co 中长期也不应被单一 runtime 绑死

是否直接复用：

- `中后期强烈借鉴`

判断：

- MVP 阶段 AI-co 先做内建 runtime
- 后期再加 adapter abstraction

---

## 建议重点阅读文件

- `README.md`
- `server/src/app.ts`
- `server/src/routes/*`
- `server/src/services/*`
- `packages/db/src/*`
- `ui/src/pages/*`
- `doc/`
- `docs/`

---

## 可直接吸收的设计

- company-first 的顶层建模
- goal-aware execution
- org chart 与 reporting line
- issue / task 化工作模型
- approvals / governance
- budget tracking
- audit / activity
- multi-company isolation
- bring-your-own-agent 思想

---

## 不建议直接照搬的设计

- MVP 阶段引入完整多公司
- 一开始就做完整 heartbeats / routines
- 过早做大而全控制平面
- 在执行层未稳定前先做复杂治理面板

---

## 对 AI-co 的具体启发

### Paperclip 怎么定义“公司”

- 公司不是聊天容器
- 公司是目标、角色、任务、预算、审批和审计共同构成的运行单位

### Paperclip 为什么比普通 task manager 更适合 Agent 组织

- 它不是只存任务，而是存组织语义
- 它考虑长期运行中的成本、审批和汇报关系

### AI-co 在 Phase 3、Phase 4 应重点借鉴哪些机制

- Goal hierarchy
- Org chart
- Review / approval
- Budget controls
- Audit / activity
- Scheduler / heartbeats

---

## 需要进一步验证的问题

- Paperclip 的 issue 模型与 AI-co 的 task / report 模型如何映射最合理
- Paperclip 的 company / project / goal 层级是否需要压缩为 AI-co 第一版结构
- Paperclip 的 budget / approval 哪部分适合最早落地
- Paperclip 的 adapter 机制何时引入，才不会拖慢 MVP
