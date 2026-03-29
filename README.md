# AI-co

## 项目定位

`AI-co` 的目标不是再做一个单点 Agent，而是逐步演进出一个可以长期运行、可管理、可治理、可扩展的“AI 公司系统”。

这个系统的核心设想是：

- 用 `DeerFlow` 一类系统作为早期执行底座，先把“AI 员工能干活”做扎实
- 吸收 `Paperclip` 一类系统的组织管理思想，逐步补齐“AI 公司如何被管理”
- 最终形成一个能够承接目标、拆解任务、管理团队、控制预算、沉淀记忆、持续运转的多 Agent 公司操作系统

一句话描述：

> 先做能执行的 AI 员工，再做能管理 AI 员工的 AI 公司。

更具体地说，`AI-co` 希望同时具备 4 种产品属性：

- 它拥有一个 `Agent Harness`，作为底层执行与编排内核，让 Agent 真正执行任务
- 它是一个 `AI team collaboration system`，能让多个 Agent 按角色协同工作
- 它是一个 `AI company control plane`，能让人类管理者管理组织、预算、审批和运行状态
- 它是一个 `memory-native system`，让公司、项目、小组和个体 Agent 都拥有连续记忆

其中，`memory-native system` 不是附加卖点，而是整个系统成立的前提。

需要特别强调的是：

- Agent 真正执行任务，不能只依赖当前 prompt，必须依赖 memory
- 多 Agent 协同工作，不能只依赖即时消息，必须依赖多层 memory
- 公司级 AI 系统想长期运行，不能只依赖日志，必须依赖可检索、可继承、可治理的 memory 基础设施

换句话说：

- 没有 memory，Agent 只能“临时回答”
- 没有 memory，Agent 很难“持续执行”
- 没有 memory，多 Agent 很难“稳定协作”
- 没有 memory，公司系统很难“形成组织连续性”

在 `AI-co` 中，memory 的地位应等同于 harness、协作和控制平面本身。

它直接决定：

- Agent 是否理解项目历史
- Agent 是否知道自己的职责与边界
- 小组成员是否共享一致上下文
- Manager 是否能基于过去决策继续推进任务
- 公司是否拥有真正的制度、经验和长期知识

因此，`AI-co` 不是“带 memory 的 Agent 系统”，而是：

> 一个把 memory 当作执行基础、协作基础、组织基础的 AI 公司系统。

`AI-co` 的核心定位不是：

- 普通聊天机器人
- 单个 Agent 的工作台
- 只做 prompt orchestration 的轻量编排器

而是：

> 一个以“组织化协作 + 持续执行 + 记忆沉淀 + 治理控制”为核心的 AI 公司系统。

---

## 为什么要这样做

纯 Agent 系统通常有两个常见问题：

1. 单个 Agent 能力不错，但一旦进入长期、多任务、多角色协作场景，就开始失控
2. 有了多个 Agent 之后，又缺少组织结构、治理机制、预算控制和长期状态管理

`AI-co` 要解决的是第二阶段的问题，但实现路径不能倒过来。

如果一开始就直接做“公司管理面板”，却没有稳定的 Agent 执行能力，最后只会得到一套漂亮的空壳。
所以正确顺序应该是：

1. 先让 Agent 真正会做事
2. 再让多个 Agent 协同做事
3. 再把这套协作体系提升为“组织”
4. 最终形成可长期运行的 AI 公司系统

---

## 参考项目的角色分工

`AI-co` 以五个参考方向作为设计基础，但进入时机和作用层级不同。

### DeerFlow 提供什么

`DeerFlow` 是一个强执行的 Agent runtime / workbench / harness，解决"员工怎么干活"的问题。

它提供的关键参考价值包括：

- 主 Agent 与子 Agent 机制
- sandbox 执行环境
- 工具调用与 skills 扩展
- 文件上传、输出产物、工作区
- 前后端工作台

它适合回答的问题是：

> 一个 AI 员工，怎样稳定地把任务做完？

### Paperclip 提供什么

`Paperclip` 是一个 Agent 公司控制平面，解决"公司怎么被管理"的问题。

它提供的关键参考价值包括：

- 组织架构图
- 角色与汇报关系
- goals 与上下文层级对齐
- 预算管理
- governance / approval
- audit log
- heartbeat 调度
- 多公司隔离

它适合回答的问题是：

> 一群 AI 员工，怎样像一家公司一样被组织和管理？

### Supermemory 提供什么

`Supermemory` 是一套面向 AI Agent 的记忆与上下文基础设施，解决"公司怎么积累经验、Agent 怎么记住事情"的问题。

它提供的关键参考价值包括：

- **Memory API**：从对话和任务执行中自动提取知识，形成持续更新的记忆图谱
- **Agent Profiles**：静态事实（角色、职责、偏好）与动态上下文（近期活动）的组合
- **语义检索 RAG**：支持文本、PDF、URL 等多模态内容的混合检索
- **containerTag 作用域隔离**：天然支持 company / team / project / agent 四层记忆隔离
- **知识图谱演化**：记忆条目之间形成 updates / extends / derives 关系，而非静态文档堆积

它适合回答的问题是：

> Agent 和 AI 公司，怎样积累跨任务、跨项目、跨时间的连续记忆？

这正是 `AI-co` 中 AgentMemory 系统最核心的问题。

### autoresearch 提供什么

`autoresearch` 不是产品界面参考，而是一种极度收敛的自治工作循环参考，解决“组织如何持续试验、评估和保留结果”的问题。

它提供的关键参考价值包括：

- `program.md` 式的组织运行规则
- 固定预算与固定评估指标
- keep / discard 循环
- 连续自治运行
- 极限收敛的执行范围

它适合回答的问题是：

> 一套 AI 组织流程，怎样在明确边界内持续运行并不断产生更优结果？

### HyperAgents 提供什么

`HyperAgents` 不是前台产品参考，而是执行与评估基础设施参考，解决“Agent 运行结果如何被严格执行、比较和筛选”的问题。

它提供的关键参考价值包括：

- `TaskAgent / MetaAgent` 分层
- patch / diff 作为一等产物
- domain harness
- sandbox / container 执行
- run lineage
- staged evaluation

它适合回答的问题是：

> Agent 的一次执行，怎样被隔离、评估、比较，并纳入持续优化流程？

### AI-co 的五参考组合思路

`AI-co` 不直接照搬任何一个，而是采用“控制平面优先、执行层逐步增强、自治层后置引入”的组合路线：

| 参考项目 | 解决的核心问题 | 对应 AI-co 的架构层 |
|---|---|---|
| DeerFlow | AI 员工怎么干活 | Agent Harness Layer |
| Paperclip | AI 公司怎么被管理 | Company + Management Layer |
| Supermemory | AI 公司怎么积累记忆 | Context & Memory Layer |
| autoresearch | AI 组织流程如何持续运行 | Program / Runbook Layer |
| HyperAgents | Agent 运行如何评估与筛选 | Execution & Evaluation Layer |

演进路线：

- **Phase 1**：先做稳固的 `Agent Harness`，让 Agent 真正能完成任务
- **Phase 2**：引入 Paperclip 风格的组织与治理能力
- **Phase 3**：强化 `HarnessRun / Evaluation / Artifact`，吸收 HyperAgents 的执行与评估思想
- **Phase 4**：在执行层稳定后，引入 `Program / Runbook`，吸收 autoresearch 的工作循环思想
- **贯穿始终**：以 Supermemory 作为记忆基础设施，从 Phase 1 起逐步深化
- **最终目标**：控制平面、执行评估层、记忆层和 Program 层在统一系统中协同运转，形成真正可持续的 AI 公司

### 当前采纳判断

这五个参考方向中，当前应明确区分“近期采纳”和“后续吸收”。

近期正式纳入路线的：

- DeerFlow 的执行底座思想
- Paperclip 的组织与治理思想
- Supermemory 的记忆基础设施思想
- HyperAgents 中与 `HarnessRun / Evaluation / Artifact` 直接相关的执行评估思想

明确后置到 MVP 之后的：

- autoresearch 的 `Program / Runbook / keep-discard` 工作循环对象
- HyperAgents 的 lineage、parent selection、完整自我改进循环

也就是说，当前项目不采用“双线并进”策略。

当前冻结路线是：

1. 先把控制平面和执行闭环做实
2. 先补强执行与评估层
3. 再引入更高层的自治工作循环

这样做的原因很直接：

- 没有稳定执行层，`Program` 会退化成高级配置页面
- 没有明确评估层，自治循环无法形成可靠闭环
- 同时引入两套新抽象，会显著冲散 MVP 边界

### 分层命名约定

为了避免把整个 `AI-co` 误解成单纯的 Agent 执行底座，项目中的命名约定调整为：

- `AI-co`：整个项目 / 整个 AI 公司系统
- `Agent Harness`：底层执行与编排内核
- `Management Layer`：任务拆解、分派、审核、升级
- `Company Control Plane`：组织、预算、治理、观测
- `Context & Memory Layer`：长期记忆与上下文基础设施

其中，`Harness` 在本项目中专指底层执行层，覆盖：

- Agent execution
- subagents orchestration
- tools / skills / sandbox
- workspace / artifacts / run context

也就是说，`AI-co` 不是一个 harness；它是一个以上层组织与治理为目标、以下层 harness 为执行基础的 AI 公司系统。

---

## 产品愿景

`AI-co` 的远景是一套可以长期运行的 AI 公司系统，具备以下能力：

- 接收高层目标，而不是只接收单个 prompt
- 自动拆解目标并生成可执行任务树
- 按组织结构把任务分派给不同角色 Agent
- 让 Agent 拥有长期上下文、项目记忆和领域技能
- 通过预算、审批、审计、节奏调度来维持稳定运行
- 形成“战略 -> 项目 -> 任务 -> 执行 -> 汇报 -> 复盘”的闭环

未来系统的典型角色可能包括：

- `CEO Agent`
- `COO / PMO Agent`
- `CTO Agent`
- `Research Agent`
- `Engineer Agent`
- `Designer Agent`
- `Growth / Marketing Agent`
- `Finance / Ops Agent`
- `QA / Review Agent`
- `Knowledge / Memory Agent`

---

## 软件最终形态

`AI-co` 最终呈现出来，不应该只是一个聊天窗口或一组 Agent 列表，而应是一套“正在运行的 AI 公司界面”。

从产品感受上，它最终应该呈现为下面这种状态：

- 打开系统后，首先看到的是一家公司，而不是一个会话
- 每家公司都有自己的使命、目标树、组织结构、角色分工、预算和制度
- 每个 Agent 都像真实员工一样拥有岗位、上级、职责范围、记忆、工作记录和当前任务
- 每个项目都能追溯到更高层目标，每个任务都能追溯到项目、责任人和审批记录
- 管理者能从控制台看到：
  - 当前活跃目标
  - 各个 Agent 的工作状态
  - 哪些任务待审批
  - 哪些任务被阻塞
  - 成本与预算消耗
  - 关键聊天互动和决策过程
- Agent 不只是回复一句话，而是会：
  - 接任务
  - 执行任务
  - 产生产物
  - 输出汇报
  - 进入审核或返工
- 软件中的聊天能力，不应只是“用户对单个 Agent 聊天”，而应通过一个“会议室”系统来实现：
  - 一个会议室中可以同时存在用户和多个 Agent
  - 用户可以在会议室里发起目标、追问、补充上下文、插入决策
  - 多个 Agent 可以围绕同一目标进行多轮讨论、分工、澄清、汇报和协作
  - 会议室既是沟通界面，也是任务上下文和组织互动的承载空间
- 系统具备持续性：
  - Agent 有历史
  - 项目有记忆
  - 小组有共享上下文
  - 公司有制度和长期知识

最终，`AI-co` 应该同时像：

- 一个公司操作系统
- 一个 AI 组织控制台
- 一个以任务和汇报为核心的协作平台
- 一个支持“用户 + 多 Agent + 多轮对话”的会议室式协作系统

它既要让人类管理者“看见公司在运转”，也要让 Agent “知道自己为什么做、该和谁协作、历史上做过什么”。

### 会议室式聊天系统

`AI-co` 的聊天功能最终建议通过“会议室（Meeting Room）”模型实现，而不是传统单聊模式。

会议室的核心设想是：

- 一个会议室服务于一个目标、一个项目、一个主题，或一次特定协作
- 会议室中可以加入：
  - 用户
  - Manager Agent
  - Worker Agents
  - Reviewer Agent
  - 必要时的外部 Agent / 人类参与者
- 所有参与者围绕同一上下文进行多轮互动
- 互动不是孤立消息，而是会影响：
  - 任务拆解
  - 任务分派
  - 审核决策
  - 记忆沉淀
  - 审计追踪

会议室应承担以下作用：

- 作为用户和 AI 组织之间的主要沟通入口
- 作为多个 Agent 横向协作和纵向汇报的可见界面
- 作为任务与决策上下文的承载容器
- 作为聊天记录、决策记录和组织互动历史的统一归档空间

---

## AI 协作工作流

`AI-co` 的核心不是多个 Agent 同时存在，而是多个 Agent 能以稳定、可解释、可管理的方式协作。

一个完整的协作工作流建议如下：

### 1. 目标输入

- 人类管理者或上层 Agent 提出目标
- 系统将目标挂载到 Company / Goal / Project 层级上

### 2. 经理拆解

- Manager Agent 读取目标、上下文、制度约束和预算信息
- 输出结构化任务树：
  - 任务内容
  - 责任角色
  - 优先级
  - 依赖关系
  - 验收标准

### 3. 任务派发

- 系统根据组织角色和汇报关系，将任务分配给对应 Agent
- 任务在派发时自动附带：
  - goal context
  - project context
  - team shared memory
  - agent personal memory

### 4. Agent 执行

- Worker Agent 在受控 runtime 中执行任务
- 使用 skills、tools、sandbox、files、knowledge 和 memory
- 生成中间结论、产物和状态更新

### 5. Agent 间互动协作

- Agent 可以向同级或上下游 Agent 发起协作互动
- 协作形式包括：
  - 请求补充信息
  - 请求评审
  - 请求决策
  - 请求资源或上下文
- 所有关键聊天互动都应该可追踪、可归档、可审计

这一阶段的互动界面，最终建议以“会议室”方式呈现，而不是散落的点对点聊天：

- 同一个任务或目标可以对应一个会议室
- 用户和多个 Agent 可以在会议室中进行多轮对话
- 会议室中的讨论既服务于沟通，也服务于任务流转和记忆沉淀

### 6. 汇报与审核

- Worker Agent 输出结构化 report
- Reviewer Agent 或 Manager Agent 进行审核
- 审核结果进入：
  - approved
  - changes_requested
  - blocked

### 7. 返工或升级

- 如果结果不合格，任务退回
- 如果遇到超预算、高风险、权限问题，则升级到更高层角色或人类管理者

### 8. 归档与记忆沉淀

- 任务完成后，产物、结论、决策和关键互动写入 memory / history / audit
- 后续同类工作可以复用这些知识和上下文

### 9. 周期性运营

- heartbeats / routines 定期唤醒 Agent
- 公司进入持续运营模式，而不是一次性任务模式

这条工作流的重点不是“对话”，而是：

> 让 Agent 之间形成像真实组织一样的协作、汇报、审核和知识沉淀闭环。

---

## 总体架构设想

从上到下可以分成 5 层。

### 1. Company Layer

这一层描述“公司是什么”。

核心对象：

- Company
- Mission
- Goals
- Departments
- Roles
- Org Chart
- Policies
- Budgets

这层决定：

- 公司要做什么
- 谁向谁汇报
- 哪些角色存在
- 哪些行为需要审批
- 每个角色能花多少钱、能调用什么资源

### 2. Management Layer

这一层描述“公司如何运转”。

核心能力：

- Goal decomposition
- Task assignment
- Priority management
- Approval workflows
- Heartbeats / scheduling
- Escalation
- Review loops
- Audit trails

这层对应“经理体系”。

### 3. Agent Harness Layer

这一层描述“员工怎么工作”。

核心能力：

- Agent execution
- Subagents
- Tool use
- Sandbox
- Skills
- File operations
- Artifacts
- Session continuity

这层会优先借鉴 DeerFlow 的思路。

### 4. Context & Memory Layer

这一层描述"公司如何记住事情"，是整个系统持续运转的基础设施。

核心能力：

- User memory
- Project memory
- Company memory
- Agent personal memory
- Team shared memory
- Policy memory
- Task history
- Conversation history
- Decision memory
- Knowledge retrieval
- Contradiction resolution
- Context summarization

**Supermemory 在这一层的角色：**

`Supermemory` 将作为这一层的核心引擎，提供生产级别的记忆存储与检索能力。它以 `containerTag` 作为作用域隔离机制，天然映射 AI-co 的四层记忆结构：

```
company:{company_id}        → 公司记忆
team:{team_id}              → 小组共享记忆
project:{project_id}        → 项目记忆
agent:{agent_id}            → Agent 独立记忆
task:{task_id}              → 任务与会话记忆
```

早期可以用 Supermemory SDK 的 `add()` / `profile()` / `search()` 三个核心接口完成 80% 的记忆需求，无需从零建设自定义 Vector DB。

这一层未来要演进成完整的 `AgentMemory` 系统，而不是简单的历史记录缓存。

### 5. Observability & Control Layer

这一层描述“如何看见和控制这家公司”。

核心能力：

- Agent status
- Token / budget usage
- Work traces
- Task lifecycle
- Approval status
- Failure alerts
- Governance actions
- Cost dashboards

---

## 核心对象模型

---

## AgentMemory 系统

`AI-co` 的 memory 不是附属功能，而是公司持续运转的基础设施。

目标不是“记住聊天内容”，而是：

> 让个体 Agent、工作小组、项目和公司都拥有连续、可检索、可治理的记忆。

### AgentMemory 的层次

建议至少包含以下几层。

### 1. 项目记忆

记录：

- 项目背景
- 关键目标
- 历史方案
- 重要产物
- 已做过的决策
- 已知风险和约束

作用：

- 避免项目内重复探索
- 让新任务自动继承历史上下文

### 2. Agent 独立记忆

记录：

- Agent 的工作偏好
- 个人职责边界
- 历史执行风格
- 失败经验
- 常用技能与工具习惯

作用：

- 让每个 Agent 保持角色连续性
- 让 Agent 更像“员工”而不是每次初始化的新实例

### 3. 小组工作公共记忆

记录：

- 小组共享事实
- 小组内部约定
- 正在推进的协作状态
- 关键讨论结论
- 待同步事项

作用：

- 让同组 Agent 在协作时拥有共享上下文
- 降低同一小组内部的沟通损耗

### 4. 公司记忆

记录：

- 公司使命与长期目标
- 组织制度
- 通用知识库
- 历史战略决策
- 预算与治理规则

作用：

- 让整个系统始终在统一公司语境下运行

### 5. 任务与会话记忆

记录：

- 当前任务上下文
- 聊天互动记录
- 审批和审核记录
- 关键中间结论

作用：

- 保证任务执行过程可追溯
- 为后续复盘、审计和自动总结提供依据

### AgentMemory 的关键能力

一个完善的 AgentMemory 系统应支持：

- 分层作用域：
  - company
  - team
  - project
  - agent
  - task / chat
- 检索与注入
- 时间衰减与遗忘
- 冲突检测
- 事实更新
- 决策沉淀
- 权限控制
- 审计与可见性控制

### 对 AI-co 的意义

如果没有完善的 AgentMemory 系统，AI-co 最终只能成为“多 Agent 任务系统”；
只有把记忆做成基础设施，它才可能真正成为“持续运转的 AI 公司系统”。

---

为了避免后期“很多能力都做了，但系统概念混乱”，建议一开始就围绕以下对象建模。

### Company

字段建议：

- `id`
- `name`
- `mission`
- `status`
- `budget_policy`
- `governance_policy`
- `created_at`

### Goal

字段建议：

- `id`
- `company_id`
- `title`
- `description`
- `priority`
- `owner_role`
- `status`
- `parent_goal_id`
- `success_criteria`

### Agent

字段建议：

- `id`
- `company_id`
- `name`
- `role`
- `manager_agent_id`
- `runtime_type`
- `model_profile`
- `skills`
- `permissions`
- `budget_limit`
- `heartbeat_policy`
- `status`

### Task

字段建议：

- `id`
- `company_id`
- `goal_id`
- `assigned_agent_id`
- `title`
- `description`
- `status`
- `priority`
- `acceptance_criteria`
- `dependencies`
- `budget_cap`
- `started_at`
- `completed_at`

### Report

字段建议：

- `id`
- `task_id`
- `agent_id`
- `summary`
- `outputs`
- `risks`
- `blocked_by`
- `next_actions`
- `verdict`

### Artifact

字段建议：

- `id`
- `task_id`
- `path`
- `type`
- `created_by_agent_id`
- `review_status`

### Audit Event

字段建议：

- `id`
- `company_id`
- `actor_type`
- `actor_id`
- `action`
- `target_type`
- `target_id`
- `metadata`
- `created_at`

---

## 目标产品形态

`AI-co` 最终希望同时拥有 3 个使用面。

### 1. 公司控制台

面向人类管理者。

包括：

- 公司概览
- 目标树
- 组织结构图
- 预算与成本面板
- 任务流转面板
- 审批中心
- 审计日志

### 2. Agent 工作台

面向 Agent 与技术人员。

包括：

- Agent 详情页
- 当前上下文
- 可用技能与工具
- 最近任务
- 汇报记录
- 运行日志

### 3. 运营视图

面向长期运营。

包括：

- 每日 / 每周例行任务
- heartbeat 状态
- 异常告警
- 失败重试
- SLA / 成本监控

---

## 发展路线图

## Phase 0：项目准备期

目标：

- 明确 AI-co 的目标边界
- 搭建知识资料库
- 收敛第一版技术路线

阶段输出：

- 项目总说明文档
- 参考项目清单
- 架构草图
- 第一版开发计划

当前阶段重点：

- 将 `DeerFlow` 和 `Paperclip` 作为核心参考项目纳入同一工作区
- 建立自己的设计文档、术语表、对象模型和路线图

---

## Phase 1：AI 员工底座

目标：

- 先做一个强执行的单公司、多角色 Agent runtime
- 重点验证：Agent 能否稳定完成真实任务

阶段重点能力：

- 基础 Web 控制台
- 主 Agent + 子 Agent 机制
- sandbox 执行
- tools / skills 体系
- 文件与产物管理
- **基础 Memory 接入**（通过 Supermemory SDK 实现 task 和 agent 作用域的记忆存取）
- 手动任务派发

成功标准：

- 能定义 3 到 5 种角色 Agent
- 能从单个高层任务拆成多个执行任务
- 能让不同 Agent 并发工作并回传结构化报告
- 能保留工作区和输出产物
- **Agent 能在任务执行后自动写入记忆，下次执行时能检索到历史上下文**

建议优先借鉴：

- DeerFlow 的 runtime、sandbox、skills、artifact 思路
- Supermemory 的 Memory API（先用 task + agent 两个作用域）

---

## Phase 2：经理-员工协作闭环

目标：

- 把系统从“多 Agent 能干活”升级为“经理能管理员工”

阶段重点能力：

- Manager Agent
- Worker Agent roles
- 结构化 task model
- 结构化 report model
- 验收与返工机制
- 状态流转
- 任务依赖
- review / approval loop

成功标准：

- 经理能自动拆解目标
- 工作者能按角色执行
- 每个任务都能产出可审阅报告
- 经理能决定通过、返工、升级处理

这是 AI-co 的第一个关键里程碑。

---

## Phase 3：组织层与目标层

目标：

- 从项目执行系统升级成“公司系统”

阶段重点能力：

- Company / Department / Role 建模
- Goal hierarchy
- Org chart
- Reporting lines
- Goal-aware task generation
- 跨项目上下文继承

成功标准：

- 同一个公司下可管理多个目标和项目
- 不同 Agent 的任务与目标层级有明确映射
- 每项任务都能追溯到更高层 business goal
- **Agent 能跨项目检索历史决策和组织经验，形成真正的组织记忆**

建议优先借鉴：

- Paperclip 的 goal alignment、org chart、reporting line 思路
- Supermemory 的 Profile API 和多 containerTag 分层检索机制

---

## Phase 4：治理、预算与节奏调度

目标：

- 让 AI 公司能长期运行而不失控

阶段重点能力：

- Agent budget limits
- Cost tracking
- Approval policies
- Heartbeats / cron-like scheduling
- Company / project level budget policies
- Budget alerts and stop policies
- Pause / resume / terminate
- Risk controls
- Immutable audit trail
- Agent chat interaction governance
- Chat history retention and traceability

成功标准：

- 能限制单个 Agent 或单个项目的预算
- 能追踪成本和活动历史
- 能通过审批机制阻止高风险行为
- 能按节奏定期运行重复任务
- 能查看关键 Agent 聊天互动与历史记录
- 能基于预算与聊天轨迹做问题审计

这是从“能工作”走向“可运营”的关键阶段。

---

## Phase 5：多公司与模板化平台

目标：

- 从单一 AI 公司系统升级为平台

阶段重点能力：

- Multi-company isolation
- Portable company templates
- Skill packs
- Policy packs
- Role presets
- Marketplace / template import
- Full BYO agent adapter support
- Cross-company agent provider management

成功标准：

- 一套部署支持多个公司
- 公司配置可导入导出
- 能快速创建预置“AI 公司模板”
- 能接入多种外部 Agent runtime 并统一纳管

---

## MVP 范围建议

为了避免项目过早膨胀，第一版 MVP 建议只做下面这些。

### MVP 目标

在一个单公司环境中，实现“经理派发任务给员工 Agent，并回收结构化汇报”的完整闭环。

### MVP 包含

- 单公司
- 4 个角色以内的 Agent
- 目标 -> 任务拆解
- Manager Agent 派单
- Worker Agent 执行
- 结构化 report
- 基础 artifact 管理
- 基础日志
- 手动 approval

### MVP 不做

- 多公司
- 复杂预算体系
- 模板市场
- 高级审批流
- heartbeat 调度
- 全量 BYO agent adapter
- Agent 聊天互动界面
- 聊天记录管理与检索
- 手机端优化
- 外部 Agent 接入全兼容

---

## 推荐角色设计

MVP 阶段建议只保留最少但有代表性的角色。

### 1. Manager Agent

职责：

- 理解用户目标
- 拆解任务
- 分派任务
- 判断汇报是否合格
- 组织返工或升级

### 2. Research Agent

职责：

- 收集信息
- 形成分析摘要
- 输出研究结论

### 3. Builder Agent

职责：

- 执行具体产出任务
- 写代码、改文件、生成内容或操作环境

### 4. Reviewer Agent

职责：

- 质量审查
- 风险识别
- 给出通过 / 返工建议

如果后续扩展，可追加：

- Ops Agent
- Memory Agent
- Finance Agent
- Growth Agent

---

## 推荐技术路线

## 早期阶段

建议：

- 后端：TypeScript 或 Python 均可，但如果打算吸收更多 DeerFlow 思路，Python runtime 会更顺
- 前端：React / Next.js
- 数据库：PostgreSQL
- 队列 / 调度：先用数据库 + 轻量调度，后面再上专业队列
- Sandbox：容器或受控本地执行
- **记忆层：Supermemory**（替代自建 Vector DB，快速获得生产级 AgentMemory 能力）

### 三参考项目的技术映射

| 参考项目 | 提供的技术能力 | AI-co 中的落地方式 |
|---|---|---|
| DeerFlow | Python harness, LangGraph, tools, sandbox, skills | `apps/harness-py` 执行层 |
| Paperclip | TypeScript 控制平面, 组织对象模型, approval flow | `apps/api` 控制平面 |
| Supermemory | Memory API, Profile API, RAG, containerTag 隔离 | `backend/memory` 记忆服务 |

**Supermemory 集成示例（TypeScript）**

```typescript
import { Supermemory } from 'supermemory';

const memory = new Supermemory({ apiKey: process.env.SUPERMEMORY_API_KEY });

// 存入 Agent 执行记忆（task 作用域）
await memory.add({
  content: taskReport,
  containerTag: `task:${taskId}`,
  metadata: { agentId, goalId, type: 'report' }
});

// 检索 Agent 的项目历史（project 作用域）
const context = await memory.profile({
  containerTag: `project:${projectId}`,
  query: '这个项目之前做过哪些决策？'
});
```

### 为什么不要一开始做得太重

因为 AI 公司系统的最大风险不是技术组件不够，而是系统抽象过早复杂化。

第一阶段更重要的是：

- 把对象模型定稳
- 把任务闭环跑通
- 把报告和审批机制做好
- 把“经理真的能管员工”这件事验证清楚

---

## 建议的目录规划

当前 `AI-co` 工作区后续可以演进成如下结构：

```text
AI-co/
├── README.md
├── docs/
│   ├── vision.md
│   ├── architecture.md
│   ├── object-model.md
│   ├── roadmap.md
│   ├── mvp-spec.md
│   └── references/
│       ├── deerflow-notes.md
│       └── paperclip-notes.md
├── references/
│   ├── deerflow/
│   └── paperclip/
├── backend/
├── frontend/
└── scripts/
```

当你后面把参考项目放进来时，建议不要直接把所有思考都记在仓库里，而是同时维护：

- `references/`：放参考代码
- `docs/references/`：放你自己的拆解笔记

这样更利于沉淀自己的设计，而不是只停留在“看过源码”。

---

## 12 周开发计划

下面是一份偏现实、适合个人或小团队的 12 周计划。

## 第 1-2 周：设计与资料沉淀

目标：

- 建立项目文档体系
- 明确对象模型与 MVP 边界

任务：

- 整理 DeerFlow 拆解笔记
- 整理 Paperclip 拆解笔记
- 输出术语表
- 输出对象模型
- 输出 MVP 清单

里程碑：

- 形成统一设计语言

## 第 3-4 周：基础骨架

目标：

- 搭建最小前后端骨架

任务：

- 初始化 monorepo
- 建立数据库 schema 初稿
- 建立基础 API
- 做最小控制台页面
- 做 Agent / Task / Report 三类对象 CRUD

里程碑：

- 可以手动创建 Agent、任务、报告

## 第 5-6 周：执行层打通

目标：

- 建立 Agent runtime 与任务执行闭环

任务：

- 接入一个主执行 Agent
- 接入 worker agents
- 接入工具与受控执行环境
- 接入 artifact 存储
- 打通任务执行与结果写回

里程碑：

- 一个任务可以被 agent 接收、执行并产出报告

## 第 7-8 周：经理闭环

目标：

- 实现 Manager Agent 派单与审核

任务：

- 实现目标拆解
- 实现任务分派
- 实现结构化 report schema
- 实现返工与复审流转

里程碑：

- 经理可以驱动 2 到 3 个 worker 完成一个中等复杂任务

## 第 9-10 周：目标和组织层

目标：

- 增加公司、目标、角色、汇报关系

任务：

- 实现 company / goal / org chart 数据模型
- 实现任务与目标追溯
- 实现 agent manager chain

里程碑：

- 任务流转与组织结构正式关联

## 第 11 周：预算与审计

目标：

- 增加治理能力

任务：

- 记录 token / 成本
- 增加预算上限
- 增加审计事件
- 增加基础审批动作

里程碑：

- 系统初步具备“可控性”

## 第 12 周：整理与演示

目标：

- 形成对外可演示版本

任务：

- 补文档
- 清理流程
- 准备 demo 场景
- 验证 2 到 3 条完整业务链路

里程碑：

- 拥有可展示的 AI 公司原型

---

## 开发优先级

建议始终按这个优先级推进：

1. 任务闭环
2. 结构化报告
3. 经理审核
4. 组织关系
5. 预算治理
6. 模板化与平台化

原因是：

- 没有任务闭环，组织图没有意义
- 没有报告，经理无法管理
- 没有审核，系统不能形成管理闭环
- 没有组织关系，就还不是公司
- 没有治理，长期运行一定失控

---

## 风险与注意事项

### 1. 过早做“公司外观”，忽略执行真实性

最常见的风险是 UI 很完整，但 Agent 做不成事。

### 2. 角色太多

MVP 阶段角色一多，调度和 prompt 都会迅速失控。

### 3. 缺少统一报告格式

没有结构化汇报，就没有真正的“管理”。

### 4. 缺少作用域隔离

用户、项目、公司、任务四层上下文必须区分清楚。

### 5. 预算与循环失控

长期运行系统必须很早就考虑成本、超时和暂停机制。

---

## 近期行动建议

接下来建议按下面顺序推进。

### Step 1

把 `DeerFlow` 和 `Paperclip` 仓库都放进这个工作区，作为参考源代码。

### Step 2

补齐以下文档：

- `docs/vision.md`
- `docs/architecture.md`
- `docs/object-model.md`
- `docs/mvp-spec.md`

### Step 3

先不要立刻开写全部代码，先做一个“对象模型 + 交互流”的纸面版本：

- 用户提交目标
- 经理拆解任务
- 员工执行
- 员工汇报
- 经理审核
- 产出归档

### Step 4

在 MVP 里只支持 1 个公司、1 条目标链、3 到 4 个 Agent 角色。

### Step 5

等 MVP 跑顺后，再逐步引入：

- budgets
- org chart
- heartbeats
- audit logs
- multi-company
- full BYO agent adapter
- agent chat interaction
- chat history retention and search

---

## 当前文档的作用

这份文档是 `AI-co` 的项目总说明与第一版路线图。

它的用途是：

- 帮助后续所有设计和实现保持同一个方向
- 给未来引入参考项目提供统一坐标
- 避免项目一开始就陷入“框架选型焦虑”
- 把注意力放在真正重要的问题上：

> 如何把“会做事的 Agent”演进成“能运转的 AI 公司”
