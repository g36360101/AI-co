# Integration Architecture Draft: AI-co x autoresearch x HyperAgents

## 目的

这份文档用于把两个参考项目的思想，正式映射到 `AI-co` 当前架构里：

- `autoresearch`
- `HyperAgents`

它不是最终决策稿，而是一份用于评估的架构草案。目标是回答：

1. 这两个项目会在 `AI-co` 的哪里形成结合点
2. 如果结合，应该以什么对象和分层形式进入
3. 哪些部分适合近期吸收，哪些应后置
4. 这个方向会不会改变 `AI-co` 的产品本质

---

## 一、总判断

这两个参考项目都可以和 `AI-co` 结合，但进入位置不同：

- `autoresearch` 更适合进入 **组织运行层**
- `HyperAgents` 更适合进入 **执行与评估层**

因此：

- `autoresearch` 的核心价值是让 `AI-co` 从“管理 Agent 的控制台”升级为“运行可编程组织流程的系统”
- `HyperAgents` 的核心价值是让 `AI-co` 的 `Harness` 从“任务执行器”升级为“可比较、可回放、可评估的运行基础设施”

一句话概括：

> `AI-co` 的差异化，不是复制这两个项目，而是把它们放进一个可治理、可视化、可协作的控制平面中。

---

## 二、三者的角色分工

### 1. AI-co

`AI-co` 当前最明确的定位仍然是：

- 控制平面
- 协作平面
- 治理平面

它负责：

- `Dashboard`
- `会议室`
- `Org`
- `Goal / Task / Review / Approval`
- `HarnessRun` 的编排与可见性

### 2. autoresearch

`autoresearch` 的价值不在 UI，而在一种极强的工作循环抽象：

- 固定目标
- 固定预算
- 固定评估指标
- keep / discard
- 连续自治运行

所以它适合成为 `AI-co` 的：

- `Program`
- `Runbook`
- `Operating Procedure`

这类对象的灵感来源。

### 3. HyperAgents

`HyperAgents` 的价值不在控制台，而在执行和评估基础设施：

- task agent
- meta agent
- patch 产物
- domain harness
- run lineage
- staged evaluation

所以它适合成为 `AI-co` 的：

- `HarnessRun`
- `Evaluation`
- `Patch Artifact`
- `Run Comparison`
- `Execution Sandbox`

这类能力的灵感来源。

---

## 三、建议的结合方式

## 1. 上层结合：吸收 autoresearch

### 建议新增对象

建议在 `AI-co` 中新增一个工作循环对象，名字可以暂定为：

- `Program`

也可以后续改名为：

- `Runbook`
- `Operating Procedure`
- `Workflow Program`

### Program 的职责

`Program` 用来描述：

- 这个目标如何被持续推进
- 哪些角色参与
- 每轮运行的预算和边界
- 每轮运行的成功指标
- 什么结果应该 keep
- 什么结果应该 discard
- 什么时候升级给人类或 Manager

也就是说，`Program` 不是普通配置，而是“组织如何自动工作”的显式定义。

### 建议与现有对象的关系

- 一个 `Goal` 可以绑定一个 `Program`
- 一个 `Program` 可以创建多个 `Task`
- 一个 `Program` 可以在一个或多个 `MeetingRoom` 中运行
- 一个 `Program` 可以定义 `HarnessRun` 的调度策略

### 建议的最小字段

- `id`
- `company_id`
- `goal_id`
- `name`
- `description`
- `program_type`
- `success_metric`
- `evaluation_rule_json`
- `budget_policy_json`
- `execution_scope_json`
- `keep_discard_policy_json`
- `autonomy_level`
- `status`
- `created_at`
- `updated_at`

### 对现有页面的影响

- `Dashboard`
  - 展示活跃 Program 数量
  - 展示 Program 成功率、失败率、预算消耗

- `会议室`
  - 显示当前房间是否附属于某个 Program
  - 显示当前运行轮次、成功标准、最近一次 keep/discard 结果

- `Org`
  - Program 与组织规则联动
  - 哪些角色可发起 Program
  - 哪些角色可批准 keep/discard

### 吸收 autoresearch 的重点

建议重点吸收这 4 个思想：

1. `program.md` 思想
   - 把工作流程本身建模成一等对象

2. 固定预算
   - 每轮运行都不是无限制试错

3. 固定评估指标
   - 每个 Program 必须声明如何判断“更好”

4. keep / discard
   - 不是所有结果都自动进入系统主状态

---

## 2. 下层结合：吸收 HyperAgents

### 建议强化对象

建议把当前已有的 `HarnessRun` 从“执行记录”升级为“执行主对象”。

同时建议后续新增：

- `RunEvaluation`
- `RunArtifact`
- `RunLineage`

### HarnessRun 的升级方向

当前 `HarnessRun` 已经存在，但更像一次运行的基础状态对象。  
如果吸收 `HyperAgents` 思路，它应进一步承载：

- 本次运行的输入上下文
- patch / artifact
- 结构化评估结果
- 是否优于前一轮
- 是否被选为 best run
- parent/child 关系

### 建议新增对象

#### RunEvaluation

职责：

- 记录一次运行的评估结论
- 支持 staged evaluation
- 支持 pass/fail/scored 结果

最小字段建议：

- `id`
- `company_id`
- `harness_run_id`
- `evaluation_type`
- `status`
- `score`
- `summary`
- `metrics_json`
- `created_at`

#### RunArtifact

职责：

- 明确区分运行产出的文件、patch、diff、log、report

最小字段建议：

- `id`
- `company_id`
- `harness_run_id`
- `artifact_type`
- `path`
- `metadata_json`
- `created_at`

#### RunLineage

职责：

- 记录 run 之间的父子关系
- 支持最佳候选筛选和回退

最小字段建议：

- `id`
- `company_id`
- `parent_run_id`
- `child_run_id`
- `relation_type`
- `created_at`

### 对现有页面的影响

- `Dashboard`
  - 展示活跃运行数
  - 展示运行通过率
  - 展示最近失败的 run

- `会议室`
  - 每个关键结果可直接关联到具体 `HarnessRun`
  - 不是只看到“任务提交了”，而是看到“哪次运行产出了它”

- `Task`
  - 一个 `Task` 对应多个 `HarnessRun`
  - 任务状态不是单点事件，而是多轮运行的综合结果

- 未来可新增 `Runs` 页面
  - 查看 run 列表
  - 查看对比
  - 查看 lineage

### 吸收 HyperAgents 的重点

建议重点吸收这 5 个思想：

1. patch / diff 是一等产物
2. 运行必须进入 sandbox / harness
3. 结果必须评估，而不是只看是否“完成”
4. 同一个任务可有多轮运行
5. 运行之间可以存在 lineage 和 best-run 选择

---

## 四、建议的统一分层

如果把这两个方向都纳入 `AI-co`，建议分成 4 层：

### 第 1 层：Control Plane

由 `AI-co` 当前页面与核心对象组成：

- `Dashboard`
- `会议室`
- `Org`
- `Goals`
- `Tasks`
- `Inbox`

### 第 2 层：Program Layer

吸收 `autoresearch` 思路：

- `Program`
- `Runbook`
- keep / discard policy
- success metric
- budget policy

### 第 3 层：Execution Layer

吸收 `HyperAgents` 思路：

- `HarnessRun`
- `RunEvaluation`
- `RunArtifact`
- `RunLineage`
- sandbox / container execution

### 第 4 层：Domain Harness Layer

面向具体任务类型：

- coding harness
- research harness
- review harness
- synthesis harness

这层不是现在就要全做，但它决定了 `AI-co` 最终能不能从“通用协作工具”走向“真正的 agent operating system”。

---

## 五、统一流程示意

可以把未来的 `AI-co` 主流程理解成：

1. 用户创建 `Goal`
2. 用户或 Manager 选择/绑定 `Program`
3. `Program` 在 `MeetingRoom` 中运行
4. `Program` 产生一个或多个 `Task`
5. `Task` 进入治理预检
6. Control Plane 创建 `HarnessRun`
7. Harness 执行并产生 `RunArtifact`
8. 系统创建 `RunEvaluation`
9. Control Plane 根据 `Program` 的 keep/discard 规则决策
10. 结果进入：
   - `Task`
   - `RoomEvent`
   - `AuditEvent`
   - 必要时进入 `Review / Approval`

这套流程中：

- `autoresearch` 主要影响第 2、3、9 步
- `HyperAgents` 主要影响第 6、7、8 步

---

## 六、与当前 AI-co 的兼容性评估

### 兼容性强的部分

以下内容和当前架构高度兼容：

- `Program` 作为 `Goal` 上层对象
- `HarnessRun` 增强
- `RunEvaluation`
- `patch / artifact` 升级为显式对象
- `Task` 对应多轮 run

原因是这些都能自然接在当前已有对象上：

- `Goal`
- `MeetingRoom`
- `Task`
- `HarnessRun`
- `RoomEvent`
- `AuditEvent`

### 风险较高的部分

以下方向不建议现在直接推进：

- 完整 meta-agent 自我修改系统
- 自动 parent selection
- 完整 lineage 优化搜索
- 多 domain benchmark 平台化
- 全面无限自治循环

这些方向一旦过早引入，会把 `AI-co` 从产品开发拉向“研究平台工程”，风险很高。

---

## 七、建议的分阶段吸收顺序

## Phase 1：当前到 MVP

只吸收最必要部分：

- 强化 `HarnessRun`
- 新增 `RunEvaluation`
- 把 `patch / artifact / report` 进一步结构化
- 在 `会议室` 里显式显示 run 和结果关系

目标：

先把 `HyperAgents` 的执行评估思想，以最小形式接进来。

## Phase 2：MVP+1

再引入 `Program`

目标：

- 让 `Goal` 不只是目标，而是可自动推进的工作循环
- 让 `会议室` 真正成为 Program 的运行现场

此时再吸收 `autoresearch` 最合适。

## Phase 3：MVP+2

再考虑更强的自改进能力：

- staged evaluation
- run comparison
- lineage
- parent/child selection
- 半自治优化循环

---

## 八、建议冻结的架构原则

如果决定沿这条路演进，建议现在冻结以下原则：

1. `AI-co` 仍然是控制平面优先，不变成纯研究框架
2. `Program` 属于组织运行层，不属于底层 harness
3. `HarnessRun` 属于执行层，不直接暴露为业务目标
4. patch / report / artifact / evaluation 必须区分建模
5. 自治能力必须受 `Org / Approval / Budget` 约束

---

## 九、结论

这两个项目和 `AI-co` 的结合不是“替换关系”，而是“补强关系”。

- `autoresearch` 补强的是：`AI-co` 如何描述和运行持续自治工作流
- `HyperAgents` 补强的是：`AI-co` 如何执行、评估和筛选 agent 运行结果

因此更准确的架构方向是：

> `AI-co` 继续做控制平面，吸收 `autoresearch` 形成 Program 层，吸收 `HyperAgents` 形成更强的 Execution / Evaluation 层。

这个方向是成立的，但不建议一次性全部引入。  
最合理的顺序是：

1. 先强化 `HarnessRun`
2. 再引入 `Program`
3. 最后再考虑 lineage 和自我改进
