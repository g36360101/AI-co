# Implementation Plan

## 目的

这份文档用于把路线图进一步转成工程动作。

和 `README.md` 的区别是：

- `README.md` 讲整体方向
- 这里讲“下一步具体做什么”

---

## 当前目标

当前目标不是立刻写完整产品，而是把 `AI-co` 的研发准备工作做扎实，并明确近期路线不被新抽象冲散。

阶段目标：

- 参考项目进工作区
- 参考项目拆解完成
- MVP 设计定稿
- 技术栈和仓库结构确定
- 当前参考方向采纳顺序冻结

同时明确：

- 哪些能力属于 V1 暂缓项
- 哪些能力属于 V1 之后必须进入的正式开发计划

---

## 当前待办

### 1. 引入参考项目

待完成：

- 将 `DeerFlow` 放入 `references/deerflow/`
- 将 `Paperclip` 放入 `references/paperclip/`

完成标准：

- 两个仓库代码都可本地浏览
- 文档入口明确

### 2. 完成参考拆解笔记与采纳判断

待完成：

- 补齐 `docs/references/deerflow-notes.md`
- 补齐 `docs/references/paperclip-notes.md`
- 补齐新增参考的拆解与采纳判断：
  - `autoresearch`
  - `HyperAgents`

完成标准：

- 每个参考项目至少提炼出：
  - 关键模块
  - 可借鉴点
  - 不建议照搬点
  - 对 AI-co 的启发
- 明确哪些内容进入当前 roadmap，哪些内容后置

### 3. 定稿 MVP

待完成：

- 收敛角色数量
- 收敛对象模型
- 收敛 UI 页面数量
- 收敛成功标准

完成标准：

- MVP spec 不再继续膨胀

### 4. 初始化代码骨架

待完成：

- 创建 backend
- 创建 frontend
- 创建数据库 schema 初稿
- 创建 `Agent Harness` 骨架
- 创建最小 README / dev script

完成标准：

- 可以开始进入真正编码阶段

### 5. 确认后续能力清单

待完成：

- 将以下能力明确纳入中长期开发计划：
  - 多公司
  - 复杂预算
  - heartbeat 调度
  - 全量 BYO agent adapter
  - Agent 聊天互动
  - 聊天记录管理

完成标准：

- 这些能力被明确标记为“V1 暂缓但后续必须纳入”

### 6. 冻结新增参考方向的吸收顺序

待完成：

- 明确 `HyperAgents` 只先吸收执行与评估层
- 明确 `autoresearch` 只作为后续 `Program / Runbook` 方向
- 明确当前不做 lineage、parent selection、完整自改进循环

完成标准：

- `README` 与开发计划对吸收顺序表述一致
- 新增参考不会改变 MVP 主线

---

## 推荐执行顺序

### Step 1

放入 DeerFlow 和 Paperclip 参考仓库。

### Step 2

阅读并补齐参考拆解文档。

### Step 3

用参考拆解结果反推：

- 哪些模块要先做
- 哪些模块先不做

并明确新增参考的采纳顺序：

- 先采纳 `HyperAgents` 中与 `HarnessRun / Evaluation / Artifact` 直接相关的部分
- 后采纳 `autoresearch` 中与 `Program / Runbook` 相关的部分
- 当前阶段不并行引入两套新抽象

### Step 4

完成 AI-co 自己的仓库骨架。

其中要明确：

- 顶层产品名仍为 `AI-co`
- 底层执行内核统一命名为 `Agent Harness`
- 如采用 Python 实现，目录命名优先使用 `harness-py`

### Step 5

开始实现 MVP 核心对象和任务闭环。

这里的主线固定为：

- `Dashboard`
- `会议室`
- `Org`
- `Task`
- `HarnessRun`
- `Review / Approval`

并优先补强：

- 执行状态可见性
- 结构化评估
- patch / artifact / report 的明确建模

### Step 6

在 MVP 稳定后，按正式路线继续推进：

- 多公司
- 复杂预算
- heartbeat 调度
- 全量 BYO agent adapter
- Agent 聊天互动
- 聊天记录系统
- `Program / Runbook`
- keep / discard policy
- run comparison / lineage

---

## 进入编码前的冻结项

建议在真正开始写代码前，冻结以下内容：

- MVP 角色集合
- MVP 对象模型
- MVP 页面列表
- MVP 成功标准
- 第一版技术栈
- 新参考方向的吸收顺序

原因：

- 这些如果反复变化，后面代码会很快失控

---

## 近期建议产出

建议下一个阶段优先完成这些文件：

- `docs/references/deerflow-notes.md`
- `docs/references/paperclip-notes.md`
- `docs/schema-draft.md`
- `docs/user-flows.md`
- `docs/post-v1-roadmap.md`
- `docs/integration-architecture-autoresearch-hyperagents.md`

同时建议补充一条工程约束：

- 新增文档和代码目录时，统一使用 `harness` 术语，不再把底层执行层对外命名为 `runtime`
- 当前阶段不新增 `Program` 主对象，不提前做自治循环配置页

---

## 下一阶段进入条件

当满足以下条件时，可以从“研究准备阶段”进入“正式开发阶段”：

- 参考项目都已纳入工作区
- 两份参考拆解文档已完成第一版
- MVP 规格稳定
- 代码目录结构确定
- 新参考方向的采纳顺序已冻结

---

## 当前路线冻结结论

基于当前评估，开发计划明确采用以下顺序：

### 当前正式纳入

- DeerFlow 的执行底座思路
- Paperclip 的组织治理思路
- Supermemory 的记忆基础设施思路
- HyperAgents 中与 `HarnessRun / Evaluation / Artifact` 有关的执行评估思路

### 明确后置

- autoresearch 的 `Program / Runbook` 工作循环对象
- HyperAgents 的 lineage、parent selection、完整自我改进循环

### 当前不做的原因

- 执行层尚未稳定前，引入 `Program` 会抬高抽象层并稀释 MVP
- 没有清晰评估层前，引入自治循环无法形成可靠闭环
- 同时推进两个新方向，会显著放大范围和实现风险
