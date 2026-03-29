# Governance Enforcement Spec

## 目的

这份文档用于明确 `Org / Approval / Budget` 等治理能力，在任务下发和执行过程中分别拦截哪些动作。

---

## 治理拦截层级

建议第一版把治理拦截分成三层：

1. `Pre-Dispatch`
2. `In-Run`
3. `Post-Run`

---

## Pre-Dispatch

这是最重要的拦截层，发生在任务进入 Harness 前。

### 检查项

- `Task.status` 是否允许执行
- `CommunicationPolicy` 是否允许当前交互
- 是否必须经 `MeetingRoom`
- 是否要求 `Approval`
- 是否超过最小预算边界

### 失败后的建议动作

- `Task -> blocked`
- `MeetingRoom -> waiting_input` 或 `blocked`
- 创建 `Approval.pending`
- 写入 `RoomEvent.blocker_raised`
- 写入 `AuditEvent`

---

## In-Run

执行中的治理主要关注运行中断和升级。

### 检查项

- Harness 是否请求了不允许的交互类型
- 是否触发高风险动作
- 是否需要中途人工批准

### 失败后的建议动作

- `HarnessRun -> blocked`
- `Task -> blocked`
- 生成 `Approval.pending`
- `MeetingRoom -> in_review` 或 `waiting_input`

---

## Post-Run

运行结束后，治理关注结果是否可进入系统主流程。

### 检查项

- 是否产出 `Report`
- 是否需要 `Review`
- 是否需要 `Approval`
- 是否存在预算或风险异常

### 失败后的建议动作

- `Task` 保持 `submitted`
- 创建 `Review.pending`
- 创建 `Approval.pending`
- 不允许直接 `approved`

---

## 拦截点与对象映射

### CommunicationPolicy

最主要生效点：

- `Pre-Dispatch`
- `In-Run`

### Approval

最主要生效点：

- `Pre-Dispatch`
- `Post-Run`

### Budget

第一版建议先做最小软拦截：

- `Pre-Dispatch`
- `Post-Run`

---

## 当前冻结建议

1. 任务没有通过预检，不得进入 Harness
2. 审批未通过，不得执行高风险任务
3. 执行后的结果未经 Review / Approval，不得直接标记为最终完成
4. 任何治理拦截都必须留下 `RoomEvent` 和 `AuditEvent`

