# Collaboration Workflow

## 目的

这份文档用于明确 `AI-co` 当前阶段最核心的设计：`AI 协作工作流`。

它回答的问题是：

1. 用户如何与 AI 公司交互
2. 经理 Agent、员工 Agent、Reviewer Agent 如何协作
3. 任务如何从目标流转到执行、审核、归档
4. 聊天互动在系统中扮演什么角色
5. memory 在哪些节点读写，但不在这里提前做复杂 memory 设计

这份文档的定位是：

> 先把协作链条定清楚，再让 memory 从这条链条中长出来。

---

## 核心原则

### 1. 协作优先于单点回答

`AI-co` 不是让单个 Agent 回答问题，而是让多个 Agent 围绕同一个目标协作。

### 2. 会议室优先于单聊

系统的主要沟通载体不是一对一聊天，而是“会议室”。

### 3. 任务优先于消息

消息很重要，但消息不是一级业务对象。

一级业务对象应是：

- Goal
- Meeting Room
- Task
- Report
- Review
- Artifact

### 4. 汇报与审核优先于自由对话

自由对话可以存在，但正式协作必须沉淀为结构化对象。

### 5. memory 服务工作流

当前阶段，memory 的职责是支撑协作，而不是先独立设计成一套大系统。

---

## 工作流全景

一个完整协作链条如下：

1. 用户创建目标
2. 系统创建会议室
3. Manager Agent 进入会议室理解目标
4. 用户与多个 Agent 在会议室中多轮澄清
5. Manager Agent 生成任务拆解
6. 系统分配任务给对应角色 Agent
7. Worker Agent 执行任务
8. 必要时通过会议室或内部协作机制向其他 Agent 请求帮助
9. Worker Agent 提交结构化 Report
10. Reviewer Agent 或 Manager Agent 审核
11. 任务通过、返工或升级
12. 结果、产物、关键互动和决策归档
13. 记忆沉淀供未来协作复用

---

## 参与者模型

## 用户

职责：

- 提出目标
- 补充上下文
- 回答关键澄清
- 做高层决策
- 在必要时进行审批

## Manager Agent

职责：

- 理解目标
- 主导拆解
- 派发任务
- 协调团队
- 汇总结果
- 决定返工 / 升级 / 收尾

它是 AI 公司中的“经理层”。

## Worker Agent

职责：

- 执行具体任务
- 使用技能、工具和 sandbox
- 产生产物
- 提交结构化汇报

Worker 可以有不同角色：

- Research Agent
- Builder Agent
- Ops Agent
- Designer Agent

## Reviewer Agent

职责：

- 从质量和风险角度审核结果
- 提出通过、返工、阻塞建议

## Human Reviewer / Admin

职责：

- 处理高风险、高成本、高不确定性的场景
- 在必要时覆盖系统决策

---

## 会议室模型

## 为什么需要会议室

传统单聊模型只适合：

- 用户问
- 单个 Agent 回答

它不适合：

- 多 Agent 协作
- 用户参与团队讨论
- 任务拆解中的多轮澄清
- 任务执行中的协同和汇报

所以 `AI-co` 需要一个“会议室（Meeting Room）”模型。

---

## 会议室的定义

会议室是一个围绕共同目标持续存在的协作空间。

它同时承担 4 个角色：

- 沟通界面
- 上下文容器
- 组织协作空间
- 决策归档空间

一个会议室通常对应：

- 一个目标
- 一个项目
- 一个专题
- 一次关键协作过程

---

## 会议室中的参与者

会议室中可以有：

- 用户
- Manager Agent
- 0 到 N 个 Worker Agents
- 0 到 N 个 Reviewer Agents
- 必要时的其他人类参与者

会议室不要求所有 Agent 永远在线，但应该允许按需加入。

---

## 会议室中的消息类型

建议从一开始就区分消息类型，而不是所有内容都看作同一种 chat message。

### 1. 用户消息

用于：

- 发起目标
- 追加需求
- 回答澄清
- 做决策

### 2. Manager 消息

用于：

- 总结目标
- 提出拆解方案
- 分派任务
- 汇总阶段进展

### 3. Worker 消息

用于：

- 汇报进度
- 请求协作
- 提交中间发现
- 通知风险

### 4. Reviewer 消息

用于：

- 提出审核意见
- 说明返工理由
- 给出通过 / 阻塞判断

### 5. System 消息

用于：

- 任务已创建
- 任务已分配
- 报告已提交
- 审核已完成
- 预算告警

### 6. Decision 消息

用于：

- 记录正式决策
- 标记哪些讨论结果被系统采纳

---

## 会议室与任务的关系

会议室不是任务本身，但它与任务强相关。

建议关系如下：

- 一个 Goal 可以有一个主会议室
- 一个 Project 可以复用主会议室或拆分为多个专题会议室
- 一个 Task 可以：
  - 绑定主会议室
  - 或创建自己的子会议室

MVP 阶段建议简化为：

- 一个 Goal / Project 对应一个主会议室
- Task 不单独建房间，只在同一个会议室内通过上下文区分

后续再演进为：

- 主会议室 + 任务子会议室

---

## 正式协作状态机

## Stage 1：目标发起

触发者：

- 用户

输入：

- 目标描述
- 可选约束
- 可选上下文文件

输出：

- Goal
- Meeting Room

此时 memory 行为：

- 读取 company memory
- 读取 project memory（如已存在）
- 创建会话级上下文容器

---

## Stage 2：目标澄清

触发者：

- Manager Agent
- 用户

行为：

- Manager 在会议室中总结理解
- 提出澄清问题
- 用户补充需求
- 必要时其他 Agent 参与讨论

输出：

- Clarified Goal
- Goal Constraints
- Working Assumptions

此时 memory 行为：

- 读取 company / project / relevant team memory
- 将关键假设写入 meeting room working memory

---

## Stage 3：任务拆解

触发者：

- Manager Agent

行为：

- 将目标拆解成结构化任务
- 为每个任务指定：
  - owner role
  - priority
  - dependency
  - acceptance criteria

输出：

- Task List

此时 memory 行为：

- 读取 goal history / similar project memory
- 将拆解原则写入 project memory 或 working memory

---

## Stage 4：任务派发

触发者：

- System
- Manager Agent

行为：

- 将任务分配给具体 Agent
- 注入该 Agent 所需上下文

每个任务派发时建议注入：

- goal context
- project context
- task context
- agent memory
- team shared memory

输出：

- Assigned Task

此时 memory 行为：

- 从多层 memory 读取并打包执行上下文

---

## Stage 5：任务执行

触发者：

- Worker Agent

行为：

- 执行任务
- 调 tools / skills / sandbox
- 生成中间结果
- 必要时请求协作

输出：

- Artifacts
- Progress updates
- Draft conclusions

此时 memory 行为：

- 读取 task / project / agent / team memory
- 将关键中间结论写入 task working memory

---

## Stage 6：协作互动

触发者：

- Worker Agent
- Manager Agent
- Reviewer Agent

行为：

- 请求补充信息
- 请求评审
- 请求决策
- 请求跨角色协作

交互可以发生在：

- 会议室公开消息
- 系统内部结构化协作事件

MVP 阶段建议：

- 统一先走会议室

输出：

- Clarification answers
- Support inputs
- Review feedback

此时 memory 行为：

- 将关键互动写入会话记忆
- 将正式决策写入 decision memory

---

## Stage 7：汇报提交

触发者：

- Worker Agent

行为：

- 提交结构化 report

建议 report 至少包含：

- summary
- result
- artifacts
- risks
- blocked_by
- next_actions
- confidence

输出：

- Report

此时 memory 行为：

- 仅把“正式汇报”写入可长期保留的任务 / 项目记忆
- 不要把所有原始对话都直接提升为长期 memory

---

## Stage 8：审核与裁决

触发者：

- Reviewer Agent
- Manager Agent
- 必要时人类

行为：

- 审核 report
- 给出 verdict

结果：

- approved
- changes_requested
- blocked

此时 memory 行为：

- 写入 review history
- 写入 decision memory
- 若通过，则沉淀为项目记忆的一部分

---

## Stage 9：返工或升级

触发者：

- Manager Agent
- Reviewer Agent
- System

行为：

- 退回任务
- 重新分配
- 升级给更高权限角色
- 请求用户介入

输出：

- Rework task
- Escalation event

此时 memory 行为：

- 记录返工原因
- 记录升级原因
- 为后续类似任务提供经验

---

## Stage 10：归档与沉淀

触发者：

- System

行为：

- 归档 artifacts
- 固化决策记录
- 将关键信息写入相应层级 memory

输出：

- Archived task
- Memory updates
- Audit events

此时 memory 行为：

- 将任务级有效经验上升到项目级或团队级
- 将制度性结论上升到公司级

---

## 消息与结构化对象的边界

这个边界非常关键。

### 消息适合承载什么

- 即时沟通
- 澄清
- 讨论
- 中间状态更新

### 结构化对象适合承载什么

- Goal
- Task
- Report
- Review
- Artifact
- Audit Event
- Decision Record

原则：

> 聊天用来推进协作，结构化对象用来固定协作结果。

---

## 当前阶段对 memory 的最小要求

虽然当前先不做完整 memory 设计，但为了让工作流成立，至少要明确以下 5 类读取 / 写入点：

### 读取点

- 目标创建时读取 company / project memory
- 任务派发时读取 team / agent / project memory
- 任务执行时读取 task / project / agent memory
- 审核时读取历史 report / review / decision memory

### 写入点

- 澄清结束后写入 working assumptions
- 拆解完成后写入 decomposition notes
- 执行过程中写入关键中间结论
- report 提交后写入正式交付结果
- review 完成后写入裁决和返工原因
- 任务完成后写入项目级沉淀

---

## MVP 简化版工作流

为了避免一开始过重，MVP 阶段建议采用这个简化版：

1. 用户创建目标
2. 系统创建一个主会议室
3. Manager Agent 在会议室中澄清目标
4. Manager Agent 生成任务拆解
5. 系统派发给 2 到 4 个 Worker Agents
6. Workers 在同一会议室中更新进展与请求协作
7. Workers 提交结构化 reports
8. Reviewer / Manager 审核
9. 系统归档 artifacts 与关键记录

MVP 阶段不做：

- 多级会议室嵌套
- 复杂子会话系统
- 跨公司会议室
- 自动高级 memory 图谱

---

## 当前最重要的设计结论

### 结论 1

`AI-co` 的主交互入口应是会议室，而不是单聊。

### 结论 2

正式协作必须围绕 Task / Report / Review / Artifact 展开，而不是只围绕消息流。

### 结论 3

memory 目前先不要做“大而全”，而应围绕工作流中的读写节点逐步长出来。

### 结论 4

如果这份协作工作流没有先定下来，后续 memory、schema、UI 和 API 都会变得不稳定。

