# MVP Spec

## MVP 目标

第一版 `AI-co` 的目标不是做完整 AI 公司，而是验证下面这件事：

> 一个经理 Agent 能否把目标拆解给多个员工 Agent，并通过结构化汇报和审核机制完成闭环。

---

## MVP 范围

### 包含

- 单公司
- 单组织树
- 3 到 4 个 Agent 角色
- 高层目标创建
- 任务拆解与分派
- 基于 `Agent Harness` 的任务执行
- 结构化报告
- 人工或 Agent 审核
- 基础 artifact 管理
- 基础日志与审计

### 不包含

- 多公司
- 复杂预算系统
- 完整 heartbeat 调度
- 模板市场
- 多租户权限体系
- 手机端优化

---

## MVP 角色

建议固定 4 个角色。

### Manager Agent

职责：

- 接收目标
- 生成任务
- 分派任务
- 组织审核
- 决定通过或返工

### Research Agent

职责：

- 搜集背景信息
- 形成分析摘要
- 给 Builder 提供材料

### Builder Agent

职责：

- 执行主要交付工作
- 生成代码、文档、方案或其他产物

### Reviewer Agent

职责：

- 评估交付结果
- 提出修改建议
- 给出通过或退回意见

---

## MVP 用户流程

### 流程 1：创建目标

用户在控制台输入一个目标，例如：

- “做一个 SaaS 官网原型”
- “研究某个市场并输出报告”
- “完成某功能的代码改造方案”

系统行为：

- 创建 Goal
- 创建一个 Project
- 触发 Manager Agent 进行拆解

### 流程 2：经理拆解

Manager Agent 输出：

- 任务列表
- 每个任务的 owner role
- 验收标准
- 依赖关系

系统行为：

- 创建 Tasks
- 指定 assigned_agent

### 流程 3：员工执行

Worker Agent 接收任务后：

- 获取任务上下文
- 通过 `Agent Harness` 使用 tools / skills / sandbox 执行
- 输出 artifact
- 生成结构化 report

### 流程 4：审核

Reviewer 或 Manager 对 Report 进行审核。

结果可能是：

- `approved`
- `changes_requested`
- `blocked`

### 流程 5：归档

审核通过后：

- 任务状态变为完成
- 产物归档
- 关键信息写入记忆或历史记录

---

## MVP 页面

建议 MVP 只做 5 个页面。

### 1. Dashboard

展示：

- 当前公司
- 活跃目标
- 活跃任务
- Agent 状态

### 2. Goals

展示：

- 目标列表
- 目标详情
- 目标下任务

### 3. Tasks

展示：

- 任务列表
- 任务状态
- 指派对象
- 报告与产物入口

### 4. Agents

展示：

- Agent 列表
- 角色
- 当前状态
- 最近任务

### 5. Task Detail

展示：

- 任务描述
- 上下文
- 报告
- 审核记录
- 产物

---

## MVP 后端能力

### 必需

- Goal CRUD
- Task CRUD
- Agent CRUD
- Report 创建与查询
- Artifact 元数据管理
- 审计事件记录
- Manager orchestration service
- Worker harness adapter

命名约定：

- MVP 中所有底层执行能力统一归入 `Agent Harness`
- 如果实现中仍出现 `runtime` 目录或进程命名，将其视为 harness 的内部实现，而不是顶层产品概念

### 可选

- 基础 memory 注入
- 简单 token 统计

---

## MVP 数据要求

第一版最少需要这些表或集合：

- companies
- roles
- agents
- goals
- projects
- tasks
- reports
- artifacts
- audit_events

---

## MVP 报告格式

这是第一版最重要的结构之一。

建议所有 worker report 使用统一结构：

```json
{
  "summary": "完成了什么",
  "result": "核心结果",
  "artifacts": ["artifact-1", "artifact-2"],
  "risks": ["风险1", "风险2"],
  "blocked_by": [],
  "next_actions": ["下一步1"],
  "confidence": 0.82
}
```

如果没有统一 report schema，就很难形成真正的管理闭环。

---

## MVP 成功标准

第一版完成后，应至少满足以下标准：

### 标准 1

用户可以提交一个高层目标。

### 标准 2

Manager Agent 可以自动拆成多个任务。

### 标准 3

多个 worker Agent 可以分别执行任务并提交结构化报告。

### 标准 4

Manager 或 Reviewer 可以审核并要求返工。

### 标准 5

任务过程和产物可以在 UI 中被追踪和查看。

---

## MVP 验证场景

建议至少准备 3 条演示链路。

### 场景 1：研究报告

目标：

- 研究一个主题并输出总结文档

涉及角色：

- Manager
- Research
- Reviewer

### 场景 2：简单开发任务

目标：

- 修改一个小型代码库中的单个功能

涉及角色：

- Manager
- Builder
- Reviewer

### 场景 3：方案设计

目标：

- 输出一个结构化方案文档

涉及角色：

- Manager
- Research
- Builder
- Reviewer

---

## MVP 风险控制

### 1. 不要做太多角色

先用 4 个以内角色，避免 prompt 和流程爆炸。

### 2. 不要过早做复杂预算

第一版只需要记录用量，不急着做复杂财务模型。

### 3. 不要先做复杂组织图

第一版只需要简单 manager -> workers 关系。

### 4. 不要用自由文本代替结构化对象

任务、报告、审核都必须有明确字段。

---

## 推荐的实现顺序

### 第一步

搭建数据库和 API，先让对象跑起来。

### 第二步

做 Manager 拆解和 Worker 执行的最小闭环。

### 第三步

做 Report 和 Review。

### 第四步

做 UI 可视化。

### 第五步

再补 Artifact、Memory、Audit。

---

## 交付物清单

MVP 最终建议至少包含：

- 可运行的前端控制台
- 基础后端服务
- 4 个角色配置
- 1 套任务执行闭环
- 结构化报告系统
- 演示数据或演示流程
- 开发说明文档
