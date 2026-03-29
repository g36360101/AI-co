# API Draft

## 目的

这份文档用于定义 `AI-co` 第一版的首批 API 草案。

它的目标不是输出完整 OpenAPI，而是先明确：

- 哪些接口是 MVP 必需的
- 每个页面依赖哪些接口
- 控制平面后端负责哪些职责
- 输入输出数据大致长什么样

这份文档应服务于后续：

- `apps/api` 路由设计
- `packages/shared-types` 类型定义
- 前端页面数据接入
- API 优先级排序

---

## 设计原则

### 1. 先做页面驱动接口

第一版接口优先服务于：

- `Dashboard`
- `会议室`
- `Org`
- `Goals`
- `Tasks`

### 2. 先做 Control Plane API

本阶段优先定义控制平面接口，不把 `harness-py` 的内部执行接口混进来。

但需要保留最小的 Harness 编排接口，用于：

- 任务下发
- 运行状态回传
- 运行结果回传

### 3. 聚合接口与对象接口并存

第一版需要同时提供：

- 页面聚合接口
- 基础对象 CRUD 接口

### 4. 输出优先稳定结构，不追求一步到位

MVP 先保证字段足够页面使用，后续再逐步扩充。

---

## API 分组

建议首批按以下模块分组：

- `dashboard`
- `meeting-rooms`
- `org`
- `goals`
- `tasks`
- `agents`
- `inbox`

---

## 一、Dashboard API

## 1. 获取 Dashboard 总览

### 路径

`GET /api/dashboard/overview`

### 用途

用于首页首屏和主要信息区块。

### Query

- `companyId`
- `timeRange` 可选，例如 `7d` / `30d`

### 返回建议

```json
{
  "company": {
    "id": "cmp_1",
    "name": "AI-co"
  },
  "metrics": {
    "activeAgents": 4,
    "openTasks": 8,
    "pendingReviews": 3,
    "runSpend": {
      "amount": 0,
      "currency": "USD",
      "period": "month"
    }
  },
  "needsAttentionCount": 2
}
```

### 依赖对象

- `companies`
- `agents`
- `tasks`
- `reviews`
- `approvals`

---

## 2. 获取 Recent Activity

### 路径

`GET /api/dashboard/recent-activity`

### Query

- `companyId`
- `limit`

### 返回建议

```json
{
  "items": [
    {
      "id": "evt_1",
      "action": "task_created",
      "actor": {
        "type": "agent",
        "id": "agt_1",
        "name": "Manager Agent"
      },
      "target": {
        "type": "task",
        "id": "tsk_1",
        "title": "Draft homepage spec"
      },
      "createdAt": "2026-03-28T08:00:00Z"
    }
  ]
}
```

### 依赖对象

- `audit_events`

---

## 3. 获取 Recent Tasks

### 路径

`GET /api/dashboard/recent-tasks`

### Query

- `companyId`
- `limit`

### 返回建议

```json
{
  "items": [
    {
      "id": "tsk_1",
      "title": "Define meeting room page",
      "status": "in_progress",
      "priority": "high",
      "assignedAgent": {
        "id": "agt_2",
        "name": "Builder Agent"
      },
      "updatedAt": "2026-03-28T08:10:00Z"
    }
  ]
}
```

### 依赖对象

- `tasks`
- `agents`

---

## 4. 获取 Needs Attention

### 路径

`GET /api/dashboard/needs-attention`

### Query

- `companyId`
- `limit`

### 返回建议

```json
{
  "items": [
    {
      "type": "blocked_task",
      "id": "tsk_2",
      "title": "Clarify org rules",
      "reason": "Waiting for user input"
    }
  ]
}
```

### 依赖对象

- `tasks`
- `meeting_rooms`
- `approvals`

---

## 二、Meeting Rooms API

## 1. 获取会议室列表

### 路径

`GET /api/meeting-rooms`

### Query

- `companyId`
- `status` 可选
- `group` 可选，示例：`active` / `needs_input` / `archived`
- `limit`

### 返回建议

```json
{
  "items": [
    {
      "id": "room_1",
      "title": "Homepage planning room",
      "status": "waiting_input",
      "priority": "high",
      "requiresUserInput": true,
      "goal": {
        "id": "goal_1",
        "title": "Define AI-co MVP"
      },
      "project": {
        "id": "prj_1",
        "name": "V1 Planning"
      },
      "lastEventAt": "2026-03-28T08:20:00Z",
      "participantSummary": {
        "count": 4
      }
    }
  ]
}
```

### 依赖对象

- `meeting_rooms`
- `goals`
- `projects`
- `room_participants`

---

## 2. 创建会议室

### 路径

`POST /api/meeting-rooms`

### 请求体建议

```json
{
  "companyId": "cmp_1",
  "goalId": "goal_1",
  "projectId": "prj_1",
  "title": "Homepage planning room",
  "description": "Main room for homepage planning",
  "roomType": "project_room",
  "participants": [
    {
      "participantType": "agent",
      "participantId": "agt_1",
      "roleInRoom": "manager"
    }
  ]
}
```

### 结果

- 创建 `meeting_rooms`
- 创建 `room_participants`
- 写入 `audit_events`

---

## 3. 获取会议室详情

### 路径

`GET /api/meeting-rooms/:roomId`

### 返回建议

```json
{
  "id": "room_1",
  "title": "Homepage planning room",
  "description": "Main room for homepage planning",
  "status": "in_progress",
  "goal": {
    "id": "goal_1",
    "title": "Define AI-co MVP"
  },
  "project": {
    "id": "prj_1",
    "name": "V1 Planning"
  },
  "summary": {
    "stateSummary": "Planning in progress",
    "requiresUserInput": false
  }
}
```

### 用途

- 中栏顶部
- 右栏目标摘要
- 控制条状态显示

---

## 4. 获取会议室参与者

### 路径

`GET /api/meeting-rooms/:roomId/participants`

### 返回建议

```json
{
  "items": [
    {
      "participantType": "agent",
      "participantId": "agt_1",
      "name": "Manager Agent",
      "roleInRoom": "manager",
      "canPost": true,
      "canRequestAction": true
    }
  ]
}
```

### 依赖对象

- `room_participants`
- `agents`

---

## 5. 获取会议室时间线

### 路径

`GET /api/meeting-rooms/:roomId/timeline`

### Query

- `cursor` 可选
- `limit`

### 返回建议

```json
{
  "items": [
    {
      "id": "revt_1",
      "eventType": "manager_summary",
      "createdAt": "2026-03-28T08:30:00Z",
      "actor": {
        "type": "agent",
        "id": "agt_1",
        "name": "Manager Agent"
      },
      "summaryText": "Scope is now frozen for MVP",
      "linkedObjects": {
        "messageId": "msg_1",
        "taskId": null,
        "reportId": null
      }
    }
  ],
  "nextCursor": null
}
```

### 依赖对象

- `room_events`
- `messages`
- `tasks`
- `reports`
- `reviews`
- `approvals`
- `decision_records`

---

## 6. 发送会议室消息

### 路径

`POST /api/meeting-rooms/:roomId/messages`

### 请求体建议

```json
{
  "senderType": "user",
  "senderId": "usr_1",
  "messageType": "user_input",
  "content": "Please keep the homepage scope tight.",
  "structuredPayload": {}
}
```

### 结果

- 写入 `messages`
- 写入对应 `room_events`
- 写入 `audit_events`

---

## 7. 发送结构化会议动作

### 路径

`POST /api/meeting-rooms/:roomId/actions`

### 作用

用于承接比普通消息更明确的用户或 Agent 输入。

### actionType 建议

- `add_context`
- `request_task_breakdown`
- `request_summary`
- `make_decision`
- `override_direction`
- `request_approval`

### 请求体建议

```json
{
  "actorType": "user",
  "actorId": "usr_1",
  "actionType": "make_decision",
  "payload": {
    "summary": "Freeze homepage scope",
    "details": "Do not expand beyond dashboard, meeting room and org."
  }
}
```

### 结果

根据 `actionType` 可能会：

- 写入 `room_events`
- 创建 `decision_records`
- 创建或更新 `approvals`
- 写入 `audit_events`

---

## 8. 获取会议室关联任务

### 路径

`GET /api/meeting-rooms/:roomId/tasks`

### Query

- `status` 可选

### 返回建议

```json
{
  "items": [
    {
      "id": "tsk_1",
      "title": "Define dashboard page",
      "status": "in_progress",
      "priority": "high"
    }
  ]
}
```

---

## 三、Org API

## 1. 获取组织概览

### 路径

`GET /api/org/overview`

### Query

- `companyId`

### 返回建议

```json
{
  "company": {
    "id": "cmp_1",
    "name": "AI-co"
  },
  "stats": {
    "roleCount": 4,
    "agentCount": 4,
    "policyCount": 5
  }
}
```

---

## 2. 获取组织树

### 路径

`GET /api/org/roles`

### Query

- `companyId`

### 返回建议

```json
{
  "items": [
    {
      "id": "role_manager",
      "name": "Manager",
      "reportsToRoleId": null,
      "agentCount": 1
    }
  ]
}
```

### 依赖对象

- `roles`
- `agents`

---

## 3. 获取角色下 Agent 列表

### 路径

`GET /api/org/roles/:roleId/agents`

### 返回建议

```json
{
  "items": [
    {
      "id": "agt_2",
      "name": "Builder Agent",
      "status": "busy",
      "managerAgentId": "agt_1"
    }
  ]
}
```

---

## 4. 获取通信规则列表

### 路径

`GET /api/org/policies`

### Query

- `companyId`
- `sourceRoleId` 可选
- `targetRoleId` 可选
- `interactionType` 可选

### 返回建议

```json
{
  "items": [
    {
      "id": "pol_1",
      "sourceRole": "Builder",
      "targetRole": "Reviewer",
      "direction": "one_way",
      "interactionType": "report",
      "allowed": true,
      "requiresRoom": true,
      "requiresManagerVisibility": true
    }
  ]
}
```

### 依赖对象

- `communication_policies`
- `roles`

---

## 5. 创建通信规则

### 路径

`POST /api/org/policies`

### 请求体建议

```json
{
  "companyId": "cmp_1",
  "sourceRoleId": "role_builder",
  "targetRoleId": "role_reviewer",
  "direction": "one_way",
  "interactionType": "report",
  "allowed": true,
  "requiresRoom": true,
  "requiresManagerVisibility": true,
  "notes": "Builder can submit reports to reviewer only via room."
}
```

### 结果

- 创建 `communication_policies`
- 写入 `audit_events`

---

## 6. 更新通信规则

### 路径

`PATCH /api/org/policies/:policyId`

### 可更新字段

- `direction`
- `interactionType`
- `allowed`
- `requiresRoom`
- `requiresManagerVisibility`
- `notes`

---

## 四、Goals API

## 1. 获取目标列表

### 路径

`GET /api/goals`

### Query

- `companyId`
- `status` 可选

---

## 2. 创建目标

### 路径

`POST /api/goals`

### 请求体建议

```json
{
  "companyId": "cmp_1",
  "title": "Define AI-co MVP",
  "description": "Freeze first version scope",
  "priority": "high",
  "successCriteria": "MVP scope is documented and approved."
}
```

### 结果

建议同步触发：

- 创建 `goals`
- 创建默认 `projects`
- 创建主 `meeting_rooms`
- 写入 `audit_events`

---

## 3. 获取目标详情

### 路径

`GET /api/goals/:goalId`

---

## 五、Tasks API

## 1. 获取任务列表

### 路径

`GET /api/tasks`

### Query

- `companyId`
- `projectId` 可选
- `roomId` 可选
- `status` 可选
- `assignedAgentId` 可选

---

## 2. 创建任务

### 路径

`POST /api/tasks`

### 请求体建议

```json
{
  "companyId": "cmp_1",
  "goalId": "goal_1",
  "projectId": "prj_1",
  "roomId": "room_1",
  "title": "Draft dashboard information architecture",
  "description": "Define dashboard sections and navigation",
  "ownerRoleId": "role_manager",
  "assignedAgentId": "agt_2",
  "priority": "high",
  "acceptanceCriteria": "Page sections are frozen."
}
```

### 结果

- 创建 `tasks`
- 创建 `room_events`，类型为 `task_created`
- 写入 `audit_events`

---

## 3. 获取任务详情

### 路径

`GET /api/tasks/:taskId`

---

## 4. 更新任务状态

### 路径

`PATCH /api/tasks/:taskId/status`

### 请求体建议

```json
{
  "status": "submitted",
  "blockedReason": null
}
```

### 结果

- 更新 `tasks`
- 写入 `room_events`
- 写入 `audit_events`

---

## 5. 提交 Report

### 路径

`POST /api/tasks/:taskId/reports`

### 请求体建议

```json
{
  "roomId": "room_1",
  "agentId": "agt_2",
  "reportType": "delivery_report",
  "summary": "Dashboard UI spec has been drafted.",
  "result": "The document is ready for review.",
  "risks": [],
  "blockedBy": [],
  "nextActions": ["Request review"]
}
```

### 结果

- 创建 `reports`
- 创建 `room_events`，类型为 `report_submitted`
- 写入 `audit_events`

---

## 6. 提交 Review

### 路径

`POST /api/tasks/:taskId/reviews`

### 请求体建议

```json
{
  "roomId": "room_1",
  "reportId": "rpt_1",
  "reviewerType": "agent",
  "reviewerId": "agt_4",
  "verdict": "approved",
  "comments": "Looks good."
}
```

### 结果

- 创建 `reviews`
- 创建 `room_events`，类型为 `review_completed`
- 写入 `audit_events`

---

## 六、Harness Orchestration API

这组接口不是对用户页面直接暴露的业务 API，而是控制平面与 Harness 之间的最小编排接口。

## 1. 获取 HarnessRun 列表

### 路径

`GET /api/internal/harness-runs`

### 用途

- 查看当前系统中的运行实例
- 为后续 Runs 页面或调试视图提供基础数据

## 2. 获取 HarnessRun 详情

### 路径

`GET /api/internal/harness-runs/:runId`

### 用途

- 查看某次运行的基础状态
- 作为 evaluation / artifact 列表的上级对象

## 3. 下发任务到 Harness

### 路径

`POST /api/internal/harness-runs`

### 用途

- 创建 `HarnessRun`
- 记录任务进入执行层

### 结果

- 创建 `harness_runs`
- 更新 `Task.status`
- 写入 `AuditEvent`

## 4. 更新运行状态

### 路径

`POST /api/internal/harness-runs/:runId/status`

### 用途

- 由 Harness 回传运行中状态

### 结果

- 更新 `harness_runs.status`
- 必要时更新 `Task.status`
- 写入 `RoomEvent`

## 5. 提交运行结果

### 路径

`POST /api/internal/harness-runs/:runId/result`

### 用途

- 由 Harness 回传结果、报告、产物、错误

### 结果

- 更新 `harness_runs`
- 创建 `reports`
- 创建 `artifacts`
- 写入 `RoomEvent`
- 写入 `AuditEvent`

## 6. 获取运行评估列表

### 路径

`GET /api/internal/harness-runs/:runId/evaluations`

### 用途

- 查看一次运行对应的评估记录

## 7. 创建运行评估

### 路径

`POST /api/internal/harness-runs/:runId/evaluations`

### 用途

- 记录 Manager / Reviewer / System 对运行结果的结构化判断

## 8. 获取运行产物列表

### 路径

`GET /api/internal/harness-runs/:runId/artifacts`

### 用途

- 查看一次运行生成的 patch / plan / document 等产物

## 9. 创建运行产物

### 路径

`POST /api/internal/harness-runs/:runId/artifacts`

### 用途

- 由 Harness 回传并登记一次运行生成的产物

---

## 七、Agents API

## 1. 获取 Agent 列表

### 路径

`GET /api/agents`

### Query

- `companyId`
- `roleId` 可选
- `status` 可选

---

## 2. 获取 Agent 详情

### 路径

`GET /api/agents/:agentId`

---

## 八、Inbox API

## 1. 获取 Inbox 列表

### 路径

`GET /api/inbox`

### Query

- `companyId`
- `viewerType`
- `viewerId`

### 返回建议

```json
{
  "items": [
    {
      "id": "ibx_1",
      "type": "approval",
      "title": "Final delivery requires approval",
      "status": "pending",
      "target": {
        "type": "task",
        "id": "tsk_1"
      }
    }
  ]
}
```

### 聚合来源

- `approvals`
- `tasks`
- `meeting_rooms`

---

## 优先级建议

如果只做最小可用 API，建议先做下面这 10 个：

1. `GET /api/dashboard/overview`
2. `GET /api/dashboard/recent-activity`
3. `GET /api/meeting-rooms`
4. `GET /api/meeting-rooms/:roomId`
5. `GET /api/meeting-rooms/:roomId/timeline`
6. `POST /api/meeting-rooms/:roomId/actions`
7. `GET /api/org/roles`
8. `GET /api/org/policies`
9. `POST /api/tasks`
10. `POST /api/tasks/:taskId/reports`

---

## 建议的下一步

有了这份 API 草案后，最适合继续推进的是：

1. 把这些接口转成 `shared-types`
2. 在 `apps/api` 中建立 route 分组
3. 先实现 Dashboard、MeetingRoom、Org 三组最小接口
