# State Machine Spec

## 目的

这份文档用于冻结 `AI-co` 第一版几个关键对象的状态流转规则。

它的目标是避免：

- 前端和后端对状态理解不一致
- 任务、会议室、审核、审批各自按不同逻辑推进
- API 落地时不断返工

本文件重点覆盖：

- `MeetingRoom`
- `Task`
- `Review`
- `Approval`
- 关键动作触发的 `RoomEvent` / `AuditEvent`

---

## 设计原则

### 1. 状态必须服务页面

状态设计首先要能支撑：

- `Dashboard`
- `会议室`
- `Inbox`

### 2. 状态要少而清楚

MVP 不追求非常细碎的状态，优先保证：

- 能判断当前阶段
- 能判断是否阻塞
- 能判断是否待人介入

### 3. 结构化对象状态优先于聊天文本

状态推进必须由结构化动作驱动，而不是靠读消息猜测。

---

## 一、MeetingRoom 状态机

## 状态集合

- `active`
- `waiting_input`
- `in_progress`
- `in_review`
- `blocked`
- `completed`
- `paused`
- `closed`
- `archived`

## 状态含义

### `active`

会议室已创建并处于可协作状态，但不强调当前具体阶段。

### `waiting_input`

当前推进依赖用户或指定参与者补充信息。

### `in_progress`

会议室当前处于正常推进阶段。

### `in_review`

当前有结果正在审核或等待结论。

### `blocked`

当前推进受阻，且短时间内不能自动恢复。

### `completed`

当前会议室围绕的核心目标已完成。

### `paused`

会议室暂时停止推进，但未关闭。

### `closed`

会议室已结束，不再继续推进，但仍保留可查看状态。

### `archived`

会议室归档，仅用于历史回看。

## 推荐流转

- `active -> in_progress`
- `active -> waiting_input`
- `in_progress -> in_review`
- `in_progress -> blocked`
- `in_progress -> waiting_input`
- `waiting_input -> in_progress`
- `blocked -> in_progress`
- `in_review -> in_progress`
- `in_review -> completed`
- `completed -> closed`
- `closed -> archived`
- `paused -> in_progress`

## 关键触发动作

### 进入 `waiting_input`

触发条件示例：

- 用户必须补充背景
- Manager 明确请求决策
- 审批依赖用户动作

### 进入 `in_review`

触发条件示例：

- 有 Report 提交并进入审核
- 有关键结果等待批准

### 进入 `blocked`

触发条件示例：

- 依赖信息缺失
- 依赖任务失败
- 关键审批被拒绝

### 进入 `completed`

触发条件示例：

- 当前会议室目标完成
- 关键任务闭环完成

---

## 二、Task 状态机

## 状态集合

- `draft`
- `queued`
- `in_progress`
- `blocked`
- `submitted`
- `approved`
- `rejected`
- `cancelled`

## 状态含义

### `draft`

任务已创建，但尚未进入正式执行。

### `queued`

任务已确定，等待被执行。

### `in_progress`

任务正在执行。

### `blocked`

任务当前无法推进。

### `submitted`

任务结果已提交，等待审核或审批。

### `approved`

任务已通过审核，视为完成。

### `rejected`

任务结果未通过，需要返工或终止。

### `cancelled`

任务被主动取消，不再继续推进。

## 推荐流转

- `draft -> queued`
- `queued -> in_progress`
- `in_progress -> blocked`
- `blocked -> in_progress`
- `in_progress -> submitted`
- `submitted -> approved`
- `submitted -> rejected`
- `rejected -> in_progress`
- `draft -> cancelled`
- `queued -> cancelled`
- `in_progress -> cancelled`

## 关键业务规则

### 规则 1

创建任务时默认进入 `draft` 或 `queued`。

建议：

- Manager 明确分派后直接进入 `queued`

### 规则 2

只要 Worker 开始正式处理，任务进入 `in_progress`。

### 规则 3

如果任务要求审核，提交结果后必须进入 `submitted`，不能直接 `approved`。

### 规则 4

`rejected` 不等于彻底失败，它可以重新回到 `in_progress`。

### 规则 5

`blocked` 必须带 `blocked_reason`。

---

## 三、Review 状态机

## 状态集合

- `pending`
- `completed`
- `superseded`

## verdict 集合

- `approved`
- `changes_requested`
- `blocked`

## 状态含义

### `pending`

审核已创建，但还未形成结论。

### `completed`

审核已形成结论。

### `superseded`

审核已被后续更新的审核覆盖。

## 推荐流转

- `pending -> completed`
- `completed -> superseded`

## 关键业务规则

### 规则 1

每次关键提交可产生新的 `Review`。

### 规则 2

如果任务返工并再次提交，新一轮审核建议新建 `Review`，旧审核标记为 `superseded`。

### 规则 3

`Review.completed + verdict=approved` 不自动等于任务通过，若任务要求额外审批，还需进入 `Approval`。

---

## 四、Approval 状态机

## 状态集合

- `pending`
- `approved`
- `rejected`
- `expired`
- `cancelled`

## 状态含义

### `pending`

审批已发起，等待审批人处理。

### `approved`

审批通过。

### `rejected`

审批拒绝。

### `expired`

审批在有效期内未被处理。

### `cancelled`

审批在处理前被撤销。

## 推荐流转

- `pending -> approved`
- `pending -> rejected`
- `pending -> expired`
- `pending -> cancelled`

## 关键业务规则

### 规则 1

高风险、高成本、最终交付等动作可要求 `Approval`。

### 规则 2

`Approval.rejected` 可以让：

- `Task` 转入 `blocked` 或 `rejected`
- `MeetingRoom` 转入 `waiting_input` 或 `blocked`

### 规则 3

`Approval.approved` 可以推进：

- `Task.submitted -> approved`
- `MeetingRoom.in_review -> completed` 或 `in_progress`

---

## 五、对象间联动规则

## 1. Task 与 Review

- `Task.submitted` 后可创建 `Review.pending`
- `Review.completed + approved`：
  - 若无额外审批，`Task -> approved`
  - 若有额外审批，保持 `Task = submitted`
- `Review.completed + changes_requested`：
  - `Task -> rejected`
- `Review.completed + blocked`：
  - `Task -> blocked`

## 2. Task 与 Approval

- 若 `approval_required = true`，则 `Task` 在 `submitted` 后不能直接完成
- `Approval.approved` 后，任务可进入 `approved`
- `Approval.rejected` 后，任务可进入 `rejected` 或 `blocked`

## 3. MeetingRoom 与 Task

- 创建任务时，会议室通常保持 `in_progress`
- 若关键任务提交审核，会议室可进入 `in_review`
- 若关键任务阻塞，会议室可进入 `blocked`
- 若会议室要求用户补充信息，会议室进入 `waiting_input`

## 4. MeetingRoom 与 Approval

- 当会议室内发起关键审批时，可进入 `in_review`
- 审批被拒后，可进入 `waiting_input` 或 `blocked`

---

## 六、事件写入规则

## 必须写入 RoomEvent 的动作

- 创建任务
- 更新任务状态
- 提交 Report
- 完成 Review
- 发起 Approval
- 完成 Approval
- 做出正式 Decision
- 提出 Blocker
- Manager 阶段总结
- 用户结构化干预

## 必须写入 AuditEvent 的动作

- 创建 Goal
- 创建 MeetingRoom
- 创建 Task
- Task 指派
- 提交 Report
- 完成 Review
- 完成 Approval
- 修改 CommunicationPolicy
- Override 行为

## 推荐映射

- `创建任务` -> `RoomEvent.task_created` + `AuditEvent.task_created`
- `提交报告` -> `RoomEvent.report_submitted` + `AuditEvent.report_submitted`
- `完成审核` -> `RoomEvent.review_completed` + `AuditEvent.review_completed`
- `完成审批` -> `RoomEvent.approval_completed` + `AuditEvent.approval_resolved`
- `形成决策` -> `RoomEvent.decision_made` + `AuditEvent.override_action` 或专用决策事件

---

## 七、Inbox 触发规则

以下情况建议进入 `Inbox`：

- `MeetingRoom.status = waiting_input`
- `Task.status = blocked` 且需要指定用户介入
- `Approval.status = pending`
- `Review.status = pending` 且需要人工审核

---

## 八、MVP 实现建议

第一版不要把所有流转都做成超复杂工作流引擎。

建议实现方式：

1. 先在 API 层显式控制关键流转
2. 每个关键动作统一触发：
   - 状态更新
   - `RoomEvent`
   - `AuditEvent`
3. 先保证 `Dashboard / 会议室 / Inbox` 能正确读取这些状态

---

## 九、当前冻结建议

开工前建议冻结以下内容：

- `MeetingRoom.status`
- `Task.status`
- `Review.status / verdict`
- `Approval.status`
- `RoomEvent.event_type`

如果这些仍持续变化，数据库、API 和前端会一起反复返工。

