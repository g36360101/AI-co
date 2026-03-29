# Org Page Spec

## 目的

这份文档用于定义 `AI-co` 中 `Org` 页面的职责、页面结构和最小能力边界。

`Org` 不是简单的组织架构展示页，而是：

> 组织结构 + 汇报链 + 协作边界 + 多 Agent 通信规则 的统一管理页

这份文档应服务于后续：

- UI 页面设计
- `Role / Agent / Policy` 数据建模
- Agent 间交互约束实现
- 会议室与任务分派规则设计

---

## 页面定位

`Org` 页回答的是：

- 这家公司内部是怎么组织起来的
- 哪些角色负责哪些职责
- 谁向谁汇报
- 哪些 Agent 可以直接沟通
- 哪些沟通必须经过会议室或 Manager 可见

因此，`Org` 是 `Dashboard` 的结构支撑页，是公司运行规则的显式表达。

---

## 核心原则

### 1. 先组织规则，后自由自治

AI-co 第一版强调“被管理的多 Agent 协作”，不是完全自由自治。

### 2. 角色优先于个体

很多规则应优先定义在 `Role` 层，而不是一开始就只绑到某个具体 Agent。

### 3. 通信不等于聊天

Agent 间交互不能只被理解为消息收发，还包括：

- 汇报
- 任务分派
- 审批请求
- 升级阻塞

### 4. 页面必须服务于治理

`Org` 页既要能“看结构”，也要能“改规则”。

---

## 页面目标

`Org` 页至少应帮助用户完成以下工作：

- 查看组织树
- 查看角色职责与汇报关系
- 查看 Agent 编组
- 配置多 Agent 之间的通信权限
- 配置汇报和可见性规则

---

## 页面结构建议

建议采用四段式布局：

1. 顶部概览区
2. 组织结构区
3. Agent 与角色映射区
4. 通信与汇报规则区

---

## 1. 顶部概览区

### 展示内容

- 页面标题：`Org`
- 当前公司名称
- 组织角色数量
- Agent 数量
- 当前规则数量

### 预留操作

- 新增角色
- 新增 Agent
- 新增规则

---

## 2. 组织结构区

### 目标

清晰展示角色和汇报链。

### 推荐展示方式

- 组织树
- 层级卡片
- 汇报线

### 组织层内容

每个角色节点建议显示：

- 角色名
- 角色职责摘要
- 上级角色
- 下属角色数量
- 当前 Agent 数量

### MVP 角色示例

- `Manager`
- `Research`
- `Builder`
- `Reviewer`

后续可再扩展：

- `CEO`
- `COO / PMO`
- `CTO`
- `Finance / Ops`

---

## 3. Agent 与角色映射区

### 目标

展示具体 Agent 如何落在组织结构中。

### 建议展示

每个角色下列出当前 Agent：

- Agent 名称
- 状态
- 当前任务数
- 管理者
- 允许参与的会议室或项目范围

### 该区域约束的数据对象

- `Role`
- `Agent`
- `AgentRoleBinding`
- `ManagerAgentRelation`

---

## 4. 通信与汇报规则区

这是 `Org` 页最重要的功能区之一。

### 页面目标

显式定义多 Agent 之间的：

- 单向通信
- 双向通信
- 汇报权限
- 可见性约束
- 是否必须在会议室中进行

### 建议展示方式

推荐使用以下两种视图之一，或同时支持：

- 规则列表视图
- 权限矩阵视图

### 规则列表视图字段建议

- `source`
- `target`
- `direction`
- `interaction_type`
- `allowed`
- `requires_room`
- `requires_manager_visibility`
- `notes`

### 权限矩阵视图说明

横轴和纵轴可为：

- 角色对角色
- Agent 对 Agent

矩阵单元格用于表示：

- 禁止
- 单向允许
- 双向允许
- 需会议室中转
- 需 Manager 可见

---

## 通信规则模型建议

建议第一版就把通信规则作为独立对象建模。

### 最小字段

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
- `created_at`
- `updated_at`

### 字段说明

#### source / target

可以先支持：

- 角色到角色
- 角色到 Agent
- Agent 到 Agent

MVP 可优先做角色级规则，Agent 级覆盖规则后补。

#### direction

建议枚举：

- `one_way`
- `two_way`

#### interaction_type

建议枚举：

- `message`
- `report`
- `task_assignment`
- `approval_request`
- `escalation`

#### allowed

表示该类交互是否允许发生。

#### requires_room

表示该交互是否必须在 `会议室` 中发生，而不是私下点对点直连。

#### requires_manager_visibility

表示该交互是否必须对指定 Manager 或管理层可见。

---

## 汇报规则定义

`Org` 中应明确区分“能沟通”和“能汇报”。

### 典型规则

- `Research` 可以向 `Manager` 汇报
- `Builder` 可以向 `Manager` 汇报
- `Reviewer` 可以向 `Manager` 汇报
- `Builder` 不一定能直接向 `Reviewer` 发自由消息
- `Builder` 可提交 `report` 给 `Reviewer`
- 跨层级升级必须对 `Manager` 可见

### 产品意义

这样可以避免系统退化成“所有 Agent 到处自由对话”的无治理模式。

---

## 与其他页面的关系

### 与 Dashboard 的关系

`Dashboard` 呈现运行结果，`Org` 定义运行规则。

### 与 会议室 的关系

若某类交互要求 `requires_room = true`，则必须通过 `会议室` 发起或留痕。

### 与 Tasks 的关系

任务分派权限可由 `Org` 中的角色关系和通信规则决定。

### 与 Agents 的关系

`Agents` 页关注个体状态，`Org` 页关注组织位置和规则边界。

---

## MVP 范围建议

### 必做

- 组织树展示
- 角色详情
- Agent 与角色映射
- 基础通信规则列表
- 单向 / 双向通信配置
- 基础汇报关系展示

### 可弱化

- 复杂拖拽式组织图编辑
- 可视化矩阵编辑器
- 规则版本管理

### 暂缓

- 多公司组织模板
- 复杂权限继承系统
- 细粒度多租户 RBAC

---

## UI 实现建议顺序

建议前端分三步实现：

1. 先做组织树和角色卡片
2. 再做 Agent 与角色映射
3. 最后做通信规则列表

如果时间允许，再补矩阵视图。

---

## 反向约束的数据对象

这张页面要求第一版优先建模：

- `Company`
- `Role`
- `Agent`
- `RoleRelation`
- `CommunicationPolicy`
- `ReportingPolicy`

如果没有这些对象，`Org` 页只能停留在静态展示层。

