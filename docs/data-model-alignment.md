# Data Model Alignment

## 目的

这份文档用于把以下几份页面与交互规格，反推回 `AI-co` 的核心数据模型：

- `dashboard-ui-spec.md`
- `org-page-spec.md`
- `meeting-room-page-spec.md`
- `schema-draft.md`
- `user-flows.md`

它的目标不是重写 schema，而是明确：

- 哪些对象已经足够，可直接沿用
- 哪些对象需要新增
- 哪些对象需要提升优先级
- 哪些字段应该补充
- MVP 阶段哪些建模先做薄，哪些不能省

---

## 当前对齐结论

基于当前文档，`AI-co` 的第一版对象模型已经具备主骨架，但还存在两个关键缺口：

1. `会议室` 作为混合事件流页面，需要一个统一的 `RoomEvent`
2. `Org` 作为规则管理页，需要显式建模多 Agent 通信与汇报规则

因此，第一版数据模型建议从“已有协作骨架”升级为：

- `Company`
- `Role`
- `Agent`
- `Goal`
- `Project`
- `MeetingRoom`
- `RoomParticipant`
- `Message`
- `RoomEvent`
- `Task`
- `Report`
- `Review`
- `Approval`
- `Artifact`
- `DecisionRecord`
- `AuditEvent`
- `CommunicationPolicy`
- `ReportingPolicy`

其中：

- `RoomEvent` 是会议室时间线抽象
- `CommunicationPolicy / ReportingPolicy` 是 `Org` 页的规则基础

---

## 一、可直接沿用的核心对象

以下对象在 [schema-draft.md](/Users/lwl/Agent/AI-co/docs/schema-draft.md) 中已经具备第一版基础定义，可以继续沿用：

- `Company`
- `Role`
- `Agent`
- `Goal`
- `Project`
- `MeetingRoom`
- `RoomParticipant`
- `Message`
- `Task`
- `Report`
- `Review`
- `Approval`
- `Artifact`
- `DecisionRecord`
- `AuditEvent`

这些对象已经能支撑：

- Dashboard 总览
- Goals / Tasks / Agents 页面
- 会议室基础协作
- 审核和审批链路
- 审计留痕

但它们还不足以完整支撑新定义的 UI 和交互规格。

---

## 二、必须新增的对象

## 1. RoomEvent

### 为什么必须新增

如果只有 `Message`，会议室时间线会被迫把以下内容都伪装成消息：

- 任务创建
- 汇报提交
- 审核完成
- 审批动作
- 决策形成
- 阻塞升级

这会导致：

- 时间线语义混乱
- 前端渲染逻辑复杂
- 审计和回放成本高
- 结构化对象退化成聊天附件

### 建议职责

`RoomEvent` 作为会议室中的统一时间线事件，用于承接：

- 普通讨论
- 管理总结
- 结构化工作节点
- 系统提示

### 最小字段建议

- `id`
- `company_id`
- `meeting_room_id`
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

### event_type 建议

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

### 与 Message 的关系

- `Message` 仍保留，用于表达文本消息本身
- `RoomEvent` 作为时间线容器，可以引用 `Message`
- 不是所有 `RoomEvent` 都需要 `Message`
- 也不是所有 `Message` 都值得单独成为一级工作事件

### MVP 取舍建议

MVP 可以不把所有事件都拆成独立实体，但必须有 `RoomEvent` 表或等价抽象，否则会议室页很快会失控。

---

## 2. CommunicationPolicy

### 为什么必须新增

`Org` 页已经不只是看组织树，而是要管理：

- Agent 是否可直接沟通
- 沟通是单向还是双向
- 哪些交互必须进入会议室
- 哪些交互要求 Manager 可见

这些规则如果不成为独立对象，就只能散落在：

- 角色描述
- prompt
- 代码条件分支

后续几乎无法治理。

### 最小字段建议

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

### direction 建议

- `one_way`
- `two_way`

### interaction_type 建议

- `message`
- `task_assignment`
- `escalation`
- `context_request`

### MVP 建议

优先支持角色级规则：

- `source_role_id`
- `target_role_id`

Agent 级覆盖规则后补。

---

## 3. ReportingPolicy

### 为什么建议单独建模

“能说话”和“能汇报”不是一回事。

例如：

- `Builder` 不一定能直接找 `Reviewer` 自由聊天
- 但 `Builder` 可以向 `Reviewer` 提交报告
- `Research` 可以向 `Manager` 汇报
- 某些汇报必须抄送或默认对 Manager 可见

如果把汇报规则硬塞进 `CommunicationPolicy`，后面容易模糊。

### 最小字段建议

- `id`
- `company_id`
- `source_role_id`
- `source_agent_id`
- `target_role_id`
- `target_agent_id`
- `report_type`
- `allowed`
- `requires_room`
- `requires_manager_visibility`
- `requires_review`
- `created_at`
- `updated_at`

### report_type 建议

- `status_report`
- `delivery_report`
- `risk_report`
- `review_submission`
- `escalation_report`

### MVP 取舍建议

如果希望先收敛，也可以先不建独立表，先在 `CommunicationPolicy` 中用 `interaction_type = report` 承接。

但从产品语义上，最终仍建议拆开。

---

## 三、建议新增但可延后实现的对象

## 1. RoomRuleSnapshot

### 作用

记录会议室创建时继承到的组织规则快照。

### 为什么值得预留

如果 `Org` 规则发生变化，历史会议室是否立即受影响需要明确。

`RoomRuleSnapshot` 可以帮助后续回答：

- 历史会议室按创建时规则运行，还是跟随最新规则
- 回溯审计时，当时的规则是什么

### MVP 建议

先不建表，但在文档层明确这是后续很合理的演进对象。

---

## 2. RoleRelation

### 作用

用于显式表达组织结构中的汇报链或协作链。

### 为什么可能需要

当前 `Role.reports_to_role_id` 能解决简单树结构，但未来如果出现：

- 虚线汇报
- 多重协作关系
- 跨团队协调关系

单字段会不够。

### MVP 建议

第一版继续使用 `reports_to_role_id`，先不拆。

---

## 四、需要补字段的现有对象

## 1. MeetingRoom

当前定义可用，但建议补充：

- `state_summary`
- `last_event_at`
- `priority`
- `requires_user_input`
- `archived_at`

### 原因

会议室列表页需要：

- 高亮“待我处理”
- 按优先级和活跃度排序
- 区分进行中与归档房间

仅靠 `status` 不够。

---

## 2. RoomParticipant

建议补充：

- `visibility_scope`
- `can_post`
- `can_request_action`
- `can_view_private_notes`

### 原因

`Org` 中的规则需要在会议室层体现到参与者能力，不然前端无法判断某人能做什么。

---

## 3. Message

当前定义偏“聊天消息”，建议补充：

- `visibility_scope`
- `requires_ack`
- `source_event_id`

### 原因

- 某些消息不一定对所有参与者可见
- 某些系统消息可能需要确认
- 某些消息是某个结构化事件的表现层文本

---

## 4. Task

建议补充：

- `review_required`
- `approval_required`
- `blocked_reason`
- `due_at`

### 原因

Dashboard 的 `Pending Reviews`、会议室右栏和 Inbox 都需要这些状态信息。

---

## 5. Report

建议补充：

- `report_type`
- `room_id`

### 原因

- 报告不仅属于任务，也属于某次会议过程
- 不同汇报类型需要不同显示方式

---

## 6. Review

建议补充：

- `room_id`
- `status`

### 原因

会议室时间线和右栏摘要都可能需要通过会议室回看审核过程。

---

## 7. Approval

建议补充：

- `room_id`
- `priority`

### 原因

审批动作往往来自会议室上下文，且需要在 Inbox / Dashboard 聚合。

---

## 8. DecisionRecord

建议补充：

- `project_id`
- `impact_scope`
- `decision_status`

### 原因

用户在会议室里做出的决策，可能影响任务、项目或更高层目标，需要更明确的作用范围。

---

## 9. AuditEvent

建议补充：

- `room_id`
- `project_id`
- `goal_id`

### 原因

Dashboard 的 `Recent Activity` 和会议室时间线都需要更容易地按上下文聚合事件。

---

## 五、页面与对象映射

## Dashboard

Dashboard 主要依赖：

- `Agent`
- `Task`
- `Review`
- `Approval`
- `AuditEvent`
- `MeetingRoom`

### 对应区块

- `Active Agents` -> `Agent`
- `Open Tasks` -> `Task`
- `Pending Reviews` -> `Review` + `Approval`
- `Run Spend` -> 后续统计对象或聚合查询
- `Recent Activity` -> `AuditEvent`
- `Recent Tasks` -> `Task`

---

## 会议室

会议室主要依赖：

- `MeetingRoom`
- `RoomParticipant`
- `Message`
- `RoomEvent`
- `Task`
- `Report`
- `Review`
- `Approval`
- `DecisionRecord`

### 页面区块映射

- 左栏列表 -> `MeetingRoom`
- 主时间线 -> `RoomEvent` + `Message`
- 参与者区 -> `RoomParticipant`
- 关联任务 -> `Task`
- 最新报告 -> `Report`
- 待决策事项 -> `Approval` + `DecisionRecord`

---

## Org

Org 主要依赖：

- `Role`
- `Agent`
- `CommunicationPolicy`
- `ReportingPolicy`

### 页面区块映射

- 组织树 -> `Role`
- Agent 编组 -> `Agent`
- 通信规则列表 -> `CommunicationPolicy`
- 汇报规则 -> `ReportingPolicy`

---

## 六、MVP 最小建表建议

如果目标是尽快进入编码，建议把建表分为两层：

### 第一层：必须先建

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

### 第二层：可延后

- `reporting_policies`
- `task_assignments`
- `memory_pointers`
- `room_rule_snapshots`

### 说明

- 如果想继续收敛，`reporting_policies` 可先并入 `communication_policies`
- 但 `room_events` 不建议再延后

---

## 七、实现优先级建议

### 第一优先级

- `MeetingRoom`
- `RoomParticipant`
- `RoomEvent`
- `Task`
- `Report`
- `Review`
- `DecisionRecord`

这些对象决定会议室和任务闭环能不能成立。

### 第二优先级

- `Approval`
- `AuditEvent`
- `CommunicationPolicy`

这些对象决定治理和首页总览是否成立。

### 第三优先级

- `ReportingPolicy`
- `TaskAssignment`
- `MemoryPointer`

这些对象可以在 MVP 初版后补强。

---

## 八、建议对 schema-draft 做的最小更新

后续建议把 [schema-draft.md](/Users/lwl/Agent/AI-co/docs/schema-draft.md) 做以下最小补充：

1. 新增 `RoomEvent`
2. 新增 `CommunicationPolicy`
3. 说明 `ReportingPolicy` 是独立对象或并入策略
4. 给 `MeetingRoom / Message / Task / Report / Approval / DecisionRecord / AuditEvent` 补充与页面需求相关字段
5. 在 MVP 建表建议里加入 `room_events`

---

## 最终结论

当前 `AI-co` 的数据模型方向是对的，但从“协作骨架”进入“真正可做 UI 和编码”的阶段，还需要补两个核心抽象：

- `RoomEvent`：让会议室成为结构化协作时间线
- `CommunicationPolicy`：让 Org 成为可治理的协作规则页

如果没有这两个对象：

- 会议室会退化成聊天页
- Org 会退化成静态组织图

而有了这两个对象，`Dashboard / 会议室 / Org` 三个页面就能和后端模型真正闭环。

