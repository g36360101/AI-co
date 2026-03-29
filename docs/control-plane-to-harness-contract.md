# Control Plane To Harness Contract

## 目的

这份文档用于定义 `AI-co` 中 `Control Plane` 与 `Agent Harness` 之间的最小交互契约。

它要解决的核心问题是：

- 控制平面如何把任务下发给 Harness
- 组织治理规则如何在执行前生效
- Harness 如何把执行结果、状态和产物回传给控制平面
- DeerFlow 风格的执行层，怎样真正受 Paperclip 风格的管理层约束

---

## 设计原则

### 1. Control Plane 决定“该不该做”

控制平面负责：

- 目标
- 任务
- 审核
- 审批
- 组织规则
- 预算边界

### 2. Harness 决定“怎么做”

Harness 负责：

- Agent 执行
- tools / skills / sandbox
- workspace
- artifact 生成
- 过程日志和运行状态

### 3. 任务不是直接进 Harness

任何任务在进入 Harness 前，都必须先经过控制平面的结构化校验。

### 4. 执行结果必须回流治理层

Harness 不能只返回一段文本。

至少必须把这些信息回传：

- 运行状态
- 产物
- 错误
- 结构化报告
- 关键事件

---

## 分层边界

## Control Plane 负责

- 创建和更新 `Goal`
- 创建和更新 `Task`
- 判断任务是否允许下发
- 检查 `CommunicationPolicy`
- 检查 `Approval`
- 检查预算与风险门槛
- 创建 `HarnessRun`
- 接收 Harness 回传并更新：
  - `Task`
  - `Report`
  - `Artifact`
  - `RoomEvent`
  - `AuditEvent`

## Harness 负责

- 接收可执行任务载荷
- 在 sandbox / workspace 中执行
- 选择和调用 tools / skills
- 生成结构化结果
- 回传运行状态
- 回传 artifacts
- 回传错误和阻塞原因

---

## 最小执行流程

1. 用户或 Manager 创建任务
2. Control Plane 校验任务是否允许下发
3. Control Plane 创建 `HarnessRun`
4. Control Plane 向 Harness 发起运行请求
5. Harness 接收请求并开始执行
6. Harness 更新运行状态
7. Harness 产生 artifact / report / error
8. Control Plane 接收结果并更新核心对象
9. Control Plane 写入 `RoomEvent` 与 `AuditEvent`

---

## 下发前校验

任务在进入 Harness 前，至少应经过下面几类校验。

### 1. 组织规则校验

- 该任务是否允许由当前 `assigned_agent` 执行
- 当前执行是否违反 `CommunicationPolicy`
- 是否需要通过 `MeetingRoom` 发起，而不是私下直达
- 是否要求 Manager 可见

### 2. 审批校验

- 该任务是否需要 `Approval`
- 若审批未通过，任务不得进入执行
- 若任务属于高风险动作，应阻断下发并转入审批

### 3. 预算校验

即使第一版不做复杂预算，也建议预留最小校验点：

- 任务是否声明 `budget_cap`
- 角色或 Agent 是否有执行上限
- 若超限，进入 `blocked` 或 `pending approval`

### 4. 状态校验

- 只有 `queued` 或允许重试的 `Task` 才能下发
- `cancelled / approved / archived` 状态不能再次下发

---

## 下发载荷

建议控制平面传给 Harness 的最小载荷如下：

```json
{
  "runId": "run_1",
  "task": {
    "id": "task_1",
    "title": "Draft dashboard IA",
    "description": "Define dashboard sections and information structure",
    "acceptanceCriteria": "Dashboard sections are frozen"
  },
  "agent": {
    "id": "agent_1",
    "role": "Builder",
    "harnessType": "worker"
  },
  "context": {
    "companyId": "company_1",
    "goalId": "goal_1",
    "projectId": "project_1",
    "roomId": "room_1"
  },
  "executionPolicy": {
    "requiresManagerVisibility": true,
    "requiresRoom": true,
    "budgetCap": null
  }
}
```

---

## Harness 回传内容

Harness 至少应支持回传以下几类结果。

### 1. 运行状态更新

- `queued`
- `running`
- `blocked`
- `failed`
- `completed`
- `cancelled`

### 2. 结构化报告

至少应能映射到：

- `Report.summary`
- `Report.result`
- `Report.risks_json`
- `Report.blocked_by_json`
- `Report.next_actions_json`

### 3. 产物

至少应能映射到：

- `Artifact.path`
- `Artifact.artifact_type`
- `Artifact.metadata_json`

### 4. 错误和阻塞信息

- 失败原因
- 是否可重试
- 是否需要用户输入
- 是否需要审批或升级

---

## 最小执行对象：HarnessRun

为了让控制平面真正“看见 DeerFlow 风格的执行过程”，第一版建议新增：

- `HarnessRun`

它的作用是：

- 连接 `Task` 与 Harness 的一次实际执行
- 记录执行状态
- 记录 workspace / artifact 上下文
- 记录失败与重试信息

---

## RoomEvent 与 Harness 的关系

以下 Harness 结果建议映射成 `RoomEvent`：

- run started -> `system_notice`
- run blocked -> `blocker_raised`
- run completed -> `system_notice`
- report submitted -> `report_submitted`
- artifact created -> `system_notice`

---

## 当前冻结建议

1. 任务下发前必须经过控制平面校验
2. 下发时必须创建 `HarnessRun`
3. Harness 必须回传结构化运行状态
4. Harness 必须回传可落库的报告与产物信息
5. 关键运行结果必须进入 `RoomEvent` 与 `AuditEvent`

